"""Scroll the installed app and reconcile visible Savings tier text to an immutable core."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from functools import lru_cache
from decimal import Decimal
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from rate_sources import DELIVERY, edition, fetch

PACKAGE = 'com.eyex.australianrates'


def adb(*args):
    return subprocess.check_output(['adb', *args], timeout=45)


def diagnostic(*args):
    try:
        return subprocess.run(['adb', *args], timeout=20, stdout=subprocess.PIPE,
                              stderr=subprocess.STDOUT, check=False).stdout
    except (OSError, subprocess.TimeoutExpired) as error:
        return str(error).encode()


@lru_cache(maxsize=1)
def android_device():
    import uiautomator2
    return uiautomator2.connect(os.environ.get('ANDROID_SERIAL'))


def hierarchy():
    # A persistent native UIAutomation session avoids reconnecting Android's
    # accessibility service between every scroll and footer press.
    for attempt in range(5):
        xml = android_device().dump_hierarchy(compressed=False).encode('utf-8')
        nodes = list(ET.fromstring(xml).iter('node'))
        if nodes:
            return xml, [n.attrib for n in nodes if n.get('package') == PACKAGE]
        time.sleep(0.4)
    raise RuntimeError('Android did not return a fresh complete hierarchy')


def resource(node):
    return node['resource-id'].removeprefix(PACKAGE + ':id/')


def rect(node):
    return tuple(map(int, re.findall(r'-?\d+', node['bounds'])))


def tap(node):
    x, y, right, bottom = rect(node)
    adb('shell', 'input', 'tap', str((x + right) // 2), str((y + bottom) // 2))


def launcher_alert(xml):
    root = ET.fromstring(xml)
    title = root.find(".//node[@package='android'][@resource-id='android:id/alertTitle']")
    if title is None or title.get('text') != "Pixel Launcher isn't responding":
        return None
    close = root.find(".//node[@package='android'][@resource-id='android:id/aerr_close']")
    return close.attrib if close is not None and close.get('text') == 'Close app' else None


def norm_search_text(value):
    return re.sub(r'\s+', ' ', re.sub(r'[^A-Za-z0-9 ]+', ' ', value or '')).strip()


def dismiss_covering_overlay(nodes, xml, archive, attempt, prefix='open'):
    """Clear sheets/settings that cover Rates/catalogue controls.

    Update banners are intentionally not handled here during open_tiers: a sticky
    downloading banner must not starve catalogue navigation when
    open-deposit-catalogue is already visible. During select_precise_tier the
    banner is dismissed separately so Install cannot cover the tier list.
    A finished native Alert ("Update failed" / OK) does block the catalogue and must
    be cleared; KEYCODE_BACK alone leaves that dialog up during precision selection.
    """
    controls = [node for node in nodes if node.get('clickable') == 'true' and node.get('enabled') == 'true']
    update_failed = any(
        (n.get('resource-id') or '').endswith('id/alert_title') and n.get('text') == 'Update failed'
        for n in nodes
    )
    if update_failed:
        ok = next((n for n in controls if n.get('resource-id') == 'android:id/button1' and n.get('text') == 'OK'), None)
        if ok:
            archive.writestr(f'{prefix}-{attempt:03}-update-failed.xml', xml)
            tap(ok)
            time.sleep(0.4)
            return True
    close_account = next((n for n in controls if n.get('content-desc') == 'Close Account'), None)
    if close_account:
        archive.writestr(f'{prefix}-{attempt:03}-close-account.xml', xml)
        tap(close_account)
        time.sleep(0.4)
        return True
    close_filters = next((n for n in controls if n.get('content-desc') == 'Close Temporary filters'), None)
    if close_filters:
        archive.writestr(f'{prefix}-{attempt:03}-close-filters.xml', xml)
        tap(close_filters)
        time.sleep(0.4)
        return True
    if b'Install unknown apps' in xml or b'Allow from this source' in xml:
        archive.writestr(f'{prefix}-{attempt:03}-leave-unknown-apps.xml', xml)
        adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
        time.sleep(0.6)
        return True
    return False


def catalogue_destination_available(controls):
    return any(
        resource(n) in ('open-published-deposit-tiers', 'open-deposit-catalogue')
        or (n.get('content-desc') == 'All published products' and n.get('class') == 'android.widget.Button')
        for n in controls
    )


def open_tiers(tab, prefix, archive):
    deadline = time.monotonic() + 180
    adb('shell', 'am', 'start', '-S', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
    attempt = 0
    recovered_launcher = False
    update_dismissals = 0
    while time.monotonic() < deadline:
        attempt += 1
        xml, nodes = hierarchy()
        if any(resource(node).startswith(prefix) for node in nodes):
            archive.writestr('tiers-ready.xml', xml)
            return
        if dismiss_covering_overlay(nodes, xml, archive, attempt):
            continue
        controls = [node for node in nodes if node['clickable'] == 'true' and node['enabled'] == 'true']
        dismiss_update = next((n for n in controls if n.get('content-desc') == 'Dismiss update banner'), None)
        # Only clear an update banner when it is the only thing to do. A sticky
        # "Downloading…" banner previously looped dismiss forever and never tapped
        # All published products even though that control stayed on screen.
        if dismiss_update and update_dismissals < 2 and not catalogue_destination_available(controls):
            archive.writestr(f'open-{attempt:03}-dismiss-update.xml', xml)
            tap(dismiss_update)
            update_dismissals += 1
            time.sleep(0.4)
            continue
        target_tab = next((n for n in controls if tab in (n['content-desc'], n['text'])), None)
        if target_tab and target_tab.get('selected') != 'true':
            archive.writestr(f'open-{attempt:03}-section.xml', xml)
            tap(target_tab)
            time.sleep(0.4)
            continue
        # A cold launch, hydration or banner transition may consume a tap. Advance
        # only when the destination is actually present in a fresh hierarchy.
        for label, predicate in (
            ('all-rates', lambda n: resource(n) == 'open-published-deposit-tiers'),
            ('all-products', lambda n: resource(n) == 'open-deposit-catalogue'),
            ('back-to-products', lambda n: n['content-desc'] == 'All published products' and n['class'] == 'android.widget.Button'),
            ('section', lambda n: tab in (n['content-desc'], n['text'])),
        ):
            control = next((n for n in controls if predicate(n)), None)
            if control:
                archive.writestr(f'open-{attempt:03}-{label}.xml', xml)
                tap(control)
                time.sleep(2)
                break
        else:
            if not nodes and not recovered_launcher:
                dismiss = launcher_alert(xml)
                if dismiss:
                    archive.writestr(f'launcher-{attempt:03}.xml', xml)
                    tap(dismiss)
                    recovered_launcher = True
                    adb('shell', 'am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
        time.sleep(0.4)
    archive.writestr('navigation-timeout.xml', xml)
    raise RuntimeError('Could not reach the published tier list for the requested section and core')


def verify_catalogue_return(section, archive):
    """Verify Back from all tiers to product groups and from groups to the originating Rates tab."""
    for stage, identifier in [('groups', 'open-published-deposit-tiers'), ('rates', 'open-deposit-catalogue')]:
        adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
        deadline = time.monotonic() + 45
        while time.monotonic() < deadline:
            xml, nodes = hierarchy()
            on_route = any(resource(n) == identifier and n.get('visible-to-user') != 'false' for n in nodes)
            selected = any(n.get('selected') == 'true' and section in (n.get('text'), n.get('content-desc')) for n in nodes)
            if on_route and (stage == 'groups' or selected):
                archive.writestr('back-to-' + stage + '.xml', xml)
                break
            time.sleep(0.4)
        else:
            archive.writestr('back-timeout-' + stage + '.xml', xml)
            raise ValueError('Back did not return to ' + stage)


def clear_published_search(nodes):
    clear = next((n for n in nodes if n.get('content-desc') == 'Clear search'
                  and n.get('clickable') == 'true' and n.get('enabled') == 'true'), None)
    if clear:
        tap(clear)
        time.sleep(0.4)
        return True
    return False


def enter_search(query, prefix, products, tiers, archive, alternatives=()):
    """Type a query the in-app catalogue can match and wait for frozen product/tier counts.

    `alternatives` are fallback (query, products, tiers) triples tried after a typed
    query settles on zero hits or never reaches the expected counts.
    """
    attempts = [(query, products, tiers), *[option for option in alternatives if option[0] != query]]
    overall = time.monotonic() + 90
    update_dismissals = 0
    last_xml = b''
    for attempt, (query, products, tiers) in enumerate(attempts, start=1):
        if not re.fullmatch(r'[A-Za-z0-9 ]+', query):
            raise ValueError('Android search input requires letters, digits and spaces')
        deadline = min(overall, time.monotonic() + 45)
        typed = False
        while time.monotonic() < deadline:
            xml, nodes = hierarchy()
            last_xml = xml
            if not any(resource(n).startswith(prefix) for n in nodes):
                time.sleep(0.3)
                continue
            # The verified APK action can take hardware key focus as the
            # banner changes state. Re-read bounds after closing the banner.
            dismiss = next((n for n in nodes if n.get('content-desc') == 'Dismiss update banner'
                            and n.get('clickable') == 'true' and n.get('enabled') == 'true'), None)
            if dismiss and update_dismissals < 2:
                update_dismissals += 1
                archive.writestr(f'search-dismiss-update-{update_dismissals}.xml', xml)
                tap(dismiss)
                time.sleep(0.4)
                continue
            field = next((n for n in nodes if n['class'] == 'android.widget.EditText'), None)
            count = next((n['text'] for n in nodes if resource(n) == 'published-deposit-count'), '')
            counts = re.fullmatch(r'([\d,]+) / [\d,]+ products · ([\d,]+) rates', count)
            observed = tuple(int(v.replace(',', '')) for v in counts.groups()) if counts else None
            settled = observed == (products, tiers)
            if field and field['text'] == query and settled:
                archive.writestr(f'search-ready-{attempt:02}.xml' if attempt > 1 else 'search-ready.xml', xml)
                return query, products, tiers
            if field and field['text'] == query and observed == (0, 0) and typed:
                # Punctuation-stripped queries can type cleanly but match nothing in-app.
                archive.writestr(f'search-empty-{attempt:02}.xml', xml)
                clear_published_search(nodes)
                break
            if field and field['text'] not in ('', 'Search', query):
                if not clear_published_search(nodes):
                    if field.get('focused') == 'true':
                        adb('shell', 'input', 'keycombination', '113', '29')
                        adb('shell', 'input', 'keyevent', '67')
                    else:
                        tap(field)
                typed = False
                time.sleep(0.3)
                continue
            if field and field['text'] in ('', 'Search'):
                if field.get('focused') != 'true':
                    tap(field)
                    time.sleep(0.3)
                    continue
                # The catalogue filters on change. Enter can activate Install
                # if focus moves. Callers verify the IME inset before reading.
                adb('shell', 'input', 'text', query.replace(' ', '%s'))
                typed = True
                time.sleep(0.5)
        else:
            continue
    archive.writestr('search-timeout.xml', last_xml)
    raise RuntimeError('Search did not settle on the published tier list')


def keyboard_hidden():
    # The app's accessibility hierarchy can include text behind an IME window.
    # Require Android's separate compositor inset to be hidden before counting.
    for attempt in range(4):
        frames = adb('shell', 'dumpsys window displays | grep "type=ime frame="').splitlines()
        states = [re.findall(rb'\bvisible=(true|false)\b', line) for line in frames]
        if states and all(state == [b'false'] for state in states):
            return b'\n'.join(frame.strip() for frame in frames)
        if not states or not all(state == [b'true'] for state in states):
            raise ValueError('Could not establish unambiguous Android keyboard inset visibility')
        if attempt == 0:
            adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
        time.sleep(0.4)
    raise ValueError('The software keyboard covers the tier viewport')


def exact_percent(rate):
    if rate is None or rate == '':
        return None
    number = Decimal(str(rate))
    if not number.is_finite() or number < 0:
        return None
    return number if number > 1 else number * 100


def matches_text(text, row):
    label, separator, amount = text.rpartition(' · Advertised rate · ')
    if not separator or label.casefold() != (row['product_name'] + ' · ' + row['provider']).casefold():
        return False
    expected = exact_percent(row.get('rate'))
    if expected is None:
        return amount == 'Unknown'
    return bool(re.fullmatch(r'[0-9]+(?:\.[0-9]+)?%', amount)) and Decimal(amount[:-1]) == expected


def selection_search_options(row, rows):
    """Rank typeable queries that are literal substrings of the published name/provider.

    In-app search matches raw catalogue text. Punctuation-stripped phrases such as
    "Foreign Currency Account Business" are not substrings of
    "Foreign Currency Account (Business)" and settle on zero hits.
    """
    terms = set(re.findall(r"[A-Za-z0-9]+(?: [A-Za-z0-9]+)*", row["product_name"]))
    terms.update(re.findall(r"[A-Za-z0-9]+(?: [A-Za-z0-9]+)*", row["provider"]))
    for value in (row["product_name"], row["provider"]):
        cleaned = norm_search_text(value)
        raw = value.casefold()
        # Keep the longest cleaned prefix that the live search box can still match.
        parts = cleaned.split()
        for length in range(len(parts), 0, -1):
            candidate = ' '.join(parts[:length])
            if candidate.casefold() in raw:
                terms.add(candidate)
                break
    def population(term):
        query = term.casefold()
        return [r for r in rows if query in r["product_name"].casefold() or query in r["provider"].casefold()]
    ranked = []
    for term in terms:
        if not re.fullmatch(r'[A-Za-z0-9 ]+', term):
            continue
        matches = population(term)
        if not matches:
            continue
        ranked.append((term, len({r["product_key"] for r in matches}), len(matches)))
    ranked.sort(key=lambda item: (item[1], item[2], -len(item[0]), item[0]))
    return ranked


def selection_search(row, rows):
    # Use the most selective typeable substring of the published name or provider.
    # The result is only a navigation aid; the chosen button and selected hero
    # still have to match the full immutable product key and tier occurrence.
    options = selection_search_options(row, rows)
    return options[0] if options else None


def transient_refresh(nodes):
    """The short success banner changes the catalogue's top inset on dismissal."""
    return any(n.get('visible-to-user') != 'false' and
               re.match(r'^Updated\s+\u00b7\s+Observed:', n.get('text', '')) for n in nodes)


def confirm_tier_action(nodes, page, wanted, search, archive, attempt):
    """Return the tapped identity, None to scroll or False to rescan after a layout change."""
    candidates = [n for n in nodes if resource(n).startswith('["published-deposit-details",')
                  and json.loads(resource(n)) == wanted]
    if len(candidates) > 1:
        raise ValueError('Ambiguous tier action in the published Savings catalogue')
    if not candidates:
        return None
    button, = candidates
    origin = resource(page), resource(button), button['bounds']
    if not unchanged_tier_button(nodes, origin):
        left, top, right, bottom = rect(page)
        x, y, r, b = rect(button)
        if left <= x < r <= right and top < y < b < bottom and button.get('visible-to-user') != 'false':
            raise ValueError('Selected tier action has no unique enabled product details button')
        return None
    keyboard_hidden()
    image = adb('exec-out', 'screencap', '-p')
    xml, fresh = hierarchy()
    selected = unchanged_tier_button(fresh, origin)
    inputs = [n for n in fresh if n.get('class') == 'android.widget.EditText'
              and n.get('visible-to-user') != 'false']
    if (selected is None or transient_refresh(fresh) or
            any(n.get('content-desc') == 'Dismiss update banner' or
                n.get('resource-id', '').endswith('id/alert_title') for n in fresh) or
            (search and (len(inputs) != 1 or inputs[0].get('text') != search[0]))):
        archive.writestr(f'select-{attempt:03}-layout.xml', xml)
        return False
    tap(selected)
    archive.writestr('button.xml', xml)
    archive.writestr('button.png', image)
    return origin


def select_precise_tier(row, rows, source, stem):
    """Use the ordinary handset catalogue, search and tier-specific product action."""
    prefix = 'published-deposit-tiers-Savings-' + source['sha256'] + '-'
    with ZipFile(stem.with_suffix('.navigation.zip'), 'w', ZIP_DEFLATED) as archive:
        open_tiers('Savings', prefix, archive)
        options = selection_search_options(row, rows)
        search = None
        if options:
            primary, *fallback = options
            search = enter_search(primary[0], prefix, primary[1], primary[2], archive, alternatives=fallback)
        keyboard_hidden()
        wanted = ['published-deposit-details', row['product_key'], row['rate_index']]
        deadline = time.monotonic() + 150
        attempt = 0
        saw_tiers = False
        while time.monotonic() < deadline:
            attempt += 1
            xml, nodes = hierarchy()
            if dismiss_covering_overlay(nodes, xml, archive, attempt, prefix='select'):
                continue
            # Keep Install from opening the package-installer permission screen
            # while this loop is hunting a specific tier under a live update banner.
            dismiss_update = next((n for n in nodes if n.get('content-desc') == 'Dismiss update banner'
                                   and n.get('clickable') == 'true' and n.get('enabled') == 'true'), None)
            if dismiss_update:
                archive.writestr(f'select-{attempt:03}-dismiss-update.xml', xml)
                tap(dismiss_update)
                time.sleep(0.4)
                continue
            bodies = [n for n in nodes if resource(n).startswith(prefix)]
            inputs = [n for n in nodes if n['class'] == 'android.widget.EditText' and n['text'] == (search[0] if search else 'Search')]
            if bodies:
                saw_tiers = True
            elif saw_tiers:
                # A swipe can open Product details. Back out and keep hunting the
                # exact tier button in the filtered catalogue list.
                archive.writestr(f'select-recover-{attempt:03}.xml', xml)
                adb('shell', 'input', 'keyevent', 'KEYCODE_BACK')
                time.sleep(0.6)
                continue
            if len(bodies) != 1 or (search and not inputs) or transient_refresh(nodes):
                time.sleep(0.4)
                continue
            left, top, right, bottom = rect(bodies[0])
            origin = confirm_tier_action(nodes, bodies[0], wanted, search, archive, attempt)
            if origin:
                return origin
            if origin is False:
                # Re-read the list without swiping or reusing stale coordinates.
                time.sleep(0.4)
                continue
            forward = next((n for n in nodes if n.get('content-desc') == 'Next page' and
                            n.get('enabled') == 'true' and top < rect(n)[1] < rect(n)[3] < bottom), None)
            if forward:
                tap(forward)
                time.sleep(0.7)
            else:
                # Keep the gesture on the left gutter so Product details buttons
                # on the right of each row are not treated as taps.
                x = str(left + max(24, (right - left) // 8))
                height = bottom - top
                adb('shell', 'input', 'swipe', x, str(top + height * 3 // 4), x, str(top + height // 2), '600')
        archive.writestr('timeout.xml', xml)
    raise ValueError('Could not select the exact published Savings product and tier: ' + repr(wanted))


def page_forward_button(nodes, page_id):
    """Require fresh bounds on the same visible catalogue page after a scroll."""
    pages = [n for n in nodes if resource(n).startswith('published-deposit-tiers-')]
    if len(pages) != 1 or resource(pages[0]) != page_id or pages[0].get('visible-to-user') == 'false':
        return None
    left, top, right, bottom = rect(pages[0])
    controls = [n for n in nodes if n.get('content-desc') == 'Next page' and n.get('enabled') == 'true'
                and n.get('visible-to-user') != 'false']
    if len(controls) != 1:
        return None
    x, y, r, b = rect(controls[0])
    return controls[0] if left <= x < r <= right and top <= y < b <= bottom else None


def unchanged_tier_button(nodes, origin):
    """Retry a missed Android tap only on the original visible page, key, tier and bounds."""
    page_id, button_id, bounds = origin
    pages = [n for n in nodes if resource(n).startswith('published-deposit-tiers-')]
    if len(pages) != 1 or resource(pages[0]) != page_id or pages[0].get('visible-to-user') == 'false':
        return None
    if any(resource(n).startswith('["rate-evidence",') or resource(n) == 'selected-offer-rate' for n in nodes):
        return None
    buttons = [n for n in nodes if resource(n) == button_id]
    if len(buttons) != 1:
        return None
    button = buttons[0]
    if (button.get('content-desc') != 'Product details' or button.get('clickable') != 'true' or
            button.get('enabled') != 'true' or button.get('visible-to-user') == 'false' or button['bounds'] != bounds):
        return None
    left, top, right, bottom = rect(pages[0])
    x, y, r, b = rect(button)
    return button if left <= x < r <= right and top < y < b < bottom else None


def verify_selected_precision(rows, source, out):
    """Read the selected product hero for each rate exceeding normal three-digit display precision."""
    adb('shell', 'wm', 'size', '720x1600')
    adb('shell', 'wm', 'density', '320')
    evidence = out / 'selected-precision'
    evidence.mkdir()
    expected = [(row, exact_percent(row.get('rate'))) for row in rows]
    ledger = []
    for row, amount in expected:
        if amount is None or len(amount.normalize().as_tuple().digits) <= 3:
            continue
        key, tier = row['product_key'], row['rate_index']
        identity = ['rate-evidence', source['tag'], source['sha256'], 'Savings', key, tier]
        stem = evidence / f'{len(ledger) + 1:03d}'
        origin = select_precise_tier(row, rows, source, stem)
        start = time.monotonic()
        deadline, retries = start + 90, 0
        while time.monotonic() < deadline:
            keyboard_hidden()
            xml, nodes = hierarchy()
            if origin and retries < 2:
                button = unchanged_tier_button(nodes, origin)
                if button is None:
                    # Once the source screen changes, never tap through to another route.
                    origin = None
                elif time.monotonic() - start >= 4 * (retries + 1):
                    retries += 1
                    stem.with_suffix(f'.retry-{retries}.xml').write_bytes(xml)
                    tap(button)
                    time.sleep(0.4)
                    continue
            candidates = [n for n in ET.fromstring(xml).iter('node') if n.get('package') == PACKAGE and
                          n.get('resource-id', '').startswith('["rate-evidence",') and
                          json.loads(n.get('resource-id')) == identity]
            prices = [n for group in candidates for n in group.iter('node')
                      if n.get('resource-id') == 'selected-offer-rate' and n.get('visible-to-user') != 'false']
            if len(prices) == 1:
                node = prices[0].attrib
                left, top, right, bottom = rect(node)
                if 0 <= left < right <= 720 and 0 < top < bottom < 1600:
                    break
            time.sleep(0.4)
        else:
            stem.with_suffix('.xml').write_bytes(xml)
            raise ValueError('No visible selected price for ' + repr(identity))
        keyboard_hidden()
        stem.with_suffix('.xml').write_bytes(xml)
        stem.with_suffix('.png').write_bytes(adb('exec-out', 'screencap', '-p'))
        text = node.get('text', '')
        if not re.fullmatch(r'\d+(?:\.\d+)?%', text) or Decimal(text[:-1]) != amount:
            raise ValueError('Selected deposit differs from the published precise rate: ' + repr((identity, text, amount)))
        ledger.append(dict(identity=identity, rate=text, expected=str(amount), tapRetries=retries))
    (evidence / 'observed.json').write_text(json.dumps(ledger, indent=2), encoding='utf-8')


def _stationary_tiers(container, nodes):
    """Two frames may prove reflow only while the same old page stays still."""
    if container.get('visible-to-user') == 'false':
        return None
    box = rect(container)
    left, top, right, bottom = box
    visible = []
    for node in nodes:
        if node.get('visible-to-user') == 'false' or not resource(node).startswith('["published-deposit-tier",'):
            continue
        x, y, r, b = rect(node)
        if left <= x < r <= right and top < y < b < bottom:
            visible.append((resource(node), x, y, r, b))
    return (resource(container), box, tuple(visible)) if visible else None


def pending_page_transition(nodes, page_id, already_pressed, footer_frame):
    """One dispatched page advance owns the transition until exact new page is seen."""
    if already_pressed:
        # An accessibility dump can still show identical old footer bounds
        # while the new page mounts. A second coordinate tap may hit a tier.
        return 'wait', None, None
    pages = [n for n in nodes if resource(n).startswith('published-deposit-tiers-')]
    if len(pages) != 1 or resource(pages[0]) != page_id:
        return 'wait', None, None
    control = page_forward_button(nodes, page_id)
    if control:
        return 'tap', control, None
    # Reacquire only before any page advance has been dispatched.
    left, top, right, bottom = rect(pages[0])
    next_page = int(page_id.rsplit('-', 2)[1]) + 1
    labels = ('Next page', 'Page ' + str(next_page))
    controls = [n for n in nodes if n.get('content-desc') in labels and n.get('enabled') == 'true'
                and n.get('visible-to-user') != 'false' and top <= rect(n)[1] < rect(n)[3] <= bottom]
    frame = None if controls else _stationary_tiers(pages[0], nodes)
    stable = frame is not None and frame == footer_frame
    return ('swipe' if stable else 'wait'), None, (None if stable else frame)


def verify(args):
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    core, source = edition(index, args.day or index['latest_date'])
    term = args.query.casefold()
    rows = [row for row in core['sections'][args.section]['rates'] if
            term in row['provider'].casefold() or term in row['product_name'].casefold()]
    expected = {(row['product_key'], row.get('rate_index')): row for row in rows}
    if len(expected) != len(rows) or (not rows and not term):
        raise ValueError('The edition has missing or ambiguous deposit tier identities')
    installed = adb('shell', 'pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    digest = hashlib.sha256(adb('exec-out', 'cat', installed)).hexdigest()
    if digest != hashlib.sha256(args.apk.read_bytes()).hexdigest():
        raise ValueError('The installed APK differs from the supplied APK')
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    receipt = {'section': args.section, 'query': args.query, 'edition': source, 'apkSha256': digest, 'sourceSha': args.source_sha,
               'expectedProducts': len({key for key, _ in expected}), 'expectedTiers': len(rows)}
    seen, errors = {}, {}
    if not rows:
        receipt.update(status='no published tiers for this query', observedTiers=0, observedProducts=0)
        (out / 'summary.json').write_text(json.dumps(receipt, indent=2), encoding='utf-8')
        return
    try:
        with ZipFile(out / 'native-hierarchies.zip', 'w', ZIP_DEFLATED) as archive:
            prefix = f"published-deposit-tiers-{args.section}-{source['sha256']}-"
            open_tiers('Savings' if args.section == 'Savings' else 'Term deposits', prefix, archive)
            if getattr(args, 'selected_precision', False) and args.section == 'Savings' and not args.query:
                verify_catalogue_return('Savings', archive)
                with ZipFile(out / 'reopened-catalogue.zip', 'w', ZIP_DEFLATED) as reopened:
                    open_tiers('Savings', prefix, reopened)
            if args.query:
                enter_search(args.query, prefix, receipt['expectedProducts'], len(rows), archive)
            next_page, page_keys, shown_range = 1, set(), None
            receipt['pages'] = []
            receipt['pageTransitions'] = []
            blank_frames = 0
            footer_frame = None
            previous, same, transition_waits = None, 0, 0
            transition_pressed = False
            expected_page_count = None
            # Include room for short pages and asynchronous page transitions.
            for page in range(1, 6 * len(expected) + 8):
                archive.writestr(f'ime-{page:04}.txt', keyboard_hidden())
                xml, nodes = hierarchy()
                archive.writestr(f'viewport-{page:04}.xml', xml)
                if page == 1 or page % 20 == 0:
                    memory = diagnostic('shell', 'dumpsys', 'meminfo', PACKAGE)
                    archive.writestr(f'memory-{page:04}.txt', memory)
                lists = [n for n in nodes if resource(n).startswith(prefix)]
                if not lists and receipt['pages'] and any(resource(n) == 'published-deposit-count' for n in nodes):
                    # The keyed scroll container is remounted at the top of the new page.
                    # Keep those transient frames as evidence and never credit any row in them.
                    if not any(resource(n).startswith('published-deposit-tiers-') for n in nodes) and blank_frames < 5:
                        blank_frames += 1
                        footer_frame = None
                        receipt['pageTransitions'].append(page)
                        time.sleep(0.4)
                        continue
                if len(lists) != 1:
                    raise ValueError('Visible tier list is missing or bound to a different section or core')
                blank_frames = 0
                current_page, pages = map(int, resource(lists[0]).removeprefix(prefix).split('-'))
                if expected_page_count is None:
                    expected_page_count = pages
                elif pages != expected_page_count:
                    raise ValueError('Published tier page count changed during traversal')
                if current_page == next_page - 1 and transition_waits < 8:
                    transition_waits += 1
                    action, control, footer_frame = pending_page_transition(
                        nodes, resource(lists[0]), transition_pressed, footer_frame)
                    if action == 'tap':
                        transition_pressed = True
                        tap(control)
                    elif action == 'swipe':
                        left, top, right, bottom = rect(lists[0])
                        x, height = (left + right) // 2, bottom - top
                        adb('shell', 'input', 'swipe', str(x), str(top + height * 4 // 5),
                            str(x), str(top + height // 4), '1000')
                    time.sleep(min(4, transition_waits))
                    continue
                footer_frame = None
                if current_page != next_page:
                    raise ValueError(f'Expected page {next_page}, observed {current_page}')
                transition_pressed = False
                left, top, right, bottom = rect(lists[0])
                for node in nodes:
                    if node.get('visible-to-user') == 'false' or not resource(node).startswith('["published-deposit-tier",'):
                        continue
                    x, y, r, b = rect(node)
                    if not (left <= x < r <= right and top < y < b < bottom):
                        continue
                    _, key, index = json.loads(resource(node))
                    tier = key, index
                    page_keys.add(tier)
                    # Read visible TextView characters, never a hidden accessibility label.
                    text = node['text']
                    row = expected.get(tier)
                    if not row or node['class'] != 'android.widget.TextView' or not matches_text(text, row):
                        errors[tier] = {'key': tier, 'viewport': page, 'displayed': text,
                                        'publishedRow': row}
                    seen.setdefault(tier, {'productKey': key, 'rateIndex': index, 'text': text, 'viewport': page, 'bounds': [x, y, r, b]})
                for node in nodes:
                    match = re.fullmatch(r'([\d,]+)–([\d,]+) / ([\d,]+) rates', node['text'])
                    if match:
                        shown_range = tuple(int(n.replace(',', '')) for n in match.groups())
                if page == 1:
                    (out / 'first.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                if page == 1 or page % 20 == 0:
                    print(f'Viewport {page}: {len(seen)} / {len(expected)} tier identities', flush=True)
                forward = next((n for n in nodes if n['content-desc'] == 'Next page' and
                                top <= rect(n)[1] < rect(n)[3] <= bottom), None)
                if forward and shown_range:
                    first, last, total = shown_range
                    prior = receipt['pages'][-1]['last'] if receipt['pages'] else 0
                    if first != prior + 1 or total != len(expected) or last - first + 1 != len(page_keys):
                        raise ValueError(f'Page {current_page} displayed {len(page_keys)} distinct tiers for {shown_range}')
                    receipt['pages'].append(dict(page=current_page, first=first, last=last, observed=len(page_keys)))
                    if current_page == pages:
                        if last != total or forward['enabled'] != 'false':
                            raise ValueError('Final page does not reach the published total')
                        (out / 'last.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                        receipt['viewports'] = page
                        break
                    if forward['enabled'] != 'true':
                        raise ValueError(f'Page {current_page} has no enabled next page')
                    # Let the final scroll release the footer before pressing Next.
                    time.sleep(1.5)
                    # Late facts can put the last page shortcut at the previous
                    # Next coordinate. Never send a tap from the pre-wait tree.
                    fresh_xml, fresh_nodes = hierarchy()
                    archive.writestr(f'footer-{page:04}.xml', fresh_xml)
                    fresh_forward = page_forward_button(fresh_nodes, resource(lists[0]))
                    if fresh_forward:
                        transition_pressed = True
                        tap(fresh_forward)
                    # Otherwise let the bounded transition loop reacquire the
                    # footer. It grants no credit for tiers on the old page.
                    next_page, page_keys, shown_range = current_page + 1, set(), None
                    previous, same, transition_waits = None, 0, 0
                    continue
                signature = tuple((n['text'], n['bounds']) for n in nodes if n['text'])
                same = same + 1 if signature == previous else 0
                if same >= 3:
                    raise ValueError(f'Page {current_page} stopped scrolling before its footer')
                previous = signature
                x, height = (left + right) // 2, bottom - top
                adb('shell', 'input', 'swipe', str(x), str(top + height * 4 // 5),
                    str(x), str(top + height // 4), '1000')
            else:
                raise ValueError('Did not reach the end of the tier list')
    except Exception as error:
        receipt['failure'] = str(error)
        (out / 'failure.png').write_bytes(diagnostic('exec-out', 'screencap', '-p'))
        (out / 'android-exit-info.txt').write_bytes(diagnostic('shell', 'dumpsys', 'activity', 'exit-info', PACKAGE))
        (out / 'android-memory.txt').write_bytes(diagnostic('shell', 'dumpsys', 'meminfo', PACKAGE))
        (out / 'android-js.txt').write_bytes(diagnostic('logcat', '-b', 'main', '-d', '-t', '1200', '-v', 'threadtime', 'ReactNative:W', 'ReactNativeJS:W', '*:S'))
        (out / 'android-crash.txt').write_bytes(diagnostic('logcat', '-b', 'crash', '-d', '-v', 'threadtime'))
        events = diagnostic('logcat', '-b', 'events', '-d', '-v', 'threadtime').splitlines()
        (out / 'android-events.txt').write_bytes(b'\n'.join(line for line in events if
            PACKAGE.encode() in line or b'am_low_memory' in line))
        raise
    finally:
        receipt.update(observedProducts=len({key for key, _ in seen}), observedTiers=len(seen),
                       missing=[list(k) for k in expected if k not in seen], differences=list(errors.values()))
        receipt['status'] = 'incomplete' if 'failure' in receipt or receipt['missing'] else 'differs' if errors else 'matched'
        (out / 'observed.json').write_text(json.dumps(list(seen.values()), ensure_ascii=False, indent=2), encoding='utf-8')
        (out / 'summary.json').write_text(json.dumps(receipt, ensure_ascii=False, indent=2), encoding='utf-8')
    if receipt['missing'] or errors:
        raise ValueError(f"{len(receipt['missing'])} missing identities, {len(errors)} differing tier rows")
    if getattr(args, 'selected_precision', False) and args.section == 'Savings' and not args.query:
        verify_selected_precision(rows, source, out)
    print(f"Verified {receipt['observedProducts']} products and {len(seen)} visible tier texts.")


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apk', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--source-sha', required=True)
    parser.add_argument('--day')
    parser.add_argument('--section', choices=['Savings', 'TD'], default='Savings')
    parser.add_argument('--query', default='')
    parser.add_argument('--selected-precision', action='store_true')
    verify(parser.parse_args())
