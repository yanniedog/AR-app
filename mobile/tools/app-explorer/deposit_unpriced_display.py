"""Read every visible unpriced Savings card and reconcile it to the same published details edition."""
import argparse
from concurrent.futures import Future
import hashlib
import json
import re
import time
import subprocess
from threading import Thread
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote
from zipfile import ZIP_DEFLATED, ZipFile

from rate_sources import DELIVERY, edition, fetch
from savings_display import PACKAGE, adb, hierarchy, keyboard_hidden, launcher_alert, rect, resource, tap


def published_keys(core, details):
    if core['run_date'] != details['run_date']:
        raise ValueError('Core and details use different dates')
    priced = {row['product_key'] for section in core['sections'].values() for row in section.get('rates', [])}
    return {key: item['displayIdentity'] for key, item in details['products'].items()
            if key not in priced and item.get('displayIdentity', {}).get('productCategory') == 'TRANS_AND_SAVINGS_ACCOUNTS'}


def label(node):
    return node.get('content-desc') or node.get('text') or ''


def wait_screen(out, name, predicate, timeout=120, recover_launch=False):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        xml, nodes = hierarchy()
        if recover_launch and not nodes:
            dismiss = launcher_alert(xml)
            if dismiss:
                (out / 'pixel-launcher-anr.xml').write_bytes(xml)
                (out / 'pixel-launcher-anr.png').write_bytes(adb('exec-out', 'screencap', '-p'))
                tap(dismiss)
                adb('shell', 'am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
                recover_launch = False
                continue
        result = predicate(nodes)
        if result:
            (out / (name + '.xml')).write_bytes(xml)
            return result
        time.sleep(0.5)
    (out / (name + '-timeout.xml')).write_bytes(xml)
    raise ValueError('Missing native screen ' + name)


def control(out, name, text, selected=None, recover_launch=False):
    return wait_screen(out, name, lambda nodes: next((n for n in nodes if label(n) == text
        and n.get('clickable') == 'true' and n.get('enabled') == 'true'
        and (selected is None or n.get('selected') == selected)), None), recover_launch=recover_launch)


def savings_filter(out):
    """A refresh can remove a status strip between hierarchy capture and the native tap."""
    previous = None

    def settled(nodes):
        nonlocal previous
        controls = [n for n in nodes if label(n) == 'Temporary filters'
                    and n.get('clickable') == 'true' and n.get('enabled') == 'true'
                    and n.get('visible-to-user') != 'false']
        if (len(controls) != 1 or not any(resource(n) == 'rate-card-Savings' for n in nodes)
                or any(label(n) == 'Updated' or label(n).startswith('Updated · Observed:') for n in nodes)):
            previous = None
            return None
        bounds = rect(controls[0])
        if previous == bounds:
            return controls[0]
        previous = bounds
        return None

    return wait_screen(out, 'filters', settled)


def unpriced_confirmation(nodes, total):
    """Require both the selected availability and its exact published count."""
    def enabled(text):
        return [n for n in nodes if label(n) == text and n.get('visible-to-user') != 'false'
                and n.get('clickable') == 'true' and n.get('enabled') == 'true']

    toggle = enabled('No listed rate')
    if len(toggle) != 1 or toggle[0].get('selected') != 'true':
        return None
    buttons = enabled(f"Show {total:,} {'Product' if total == 1 else 'products'}")
    return buttons[0] if len(buttons) == 1 else None


def unpriced_frame_state(nodes):
    """Small diagnostic projection, independent of confirmation acceptance."""
    controls = [n for n in nodes if n.get('visible-to-user') != 'false'
                and n.get('clickable') == 'true' and n.get('enabled') == 'true']
    availability = {}
    for text in ('Listed rate', 'No listed rate'):
        availability[text] = [{'selected': n.get('selected'), 'bounds': rect(n)}
                              for n in controls if label(n) == text]
    footer = []
    for n in controls:
        match = re.fullmatch(r'Show ([\d,]+) (Rate|rates|Product|products)', label(n))
        if match:
            footer.append({'count': int(match[1].replace(',', '')), 'noun': match[2].lower(),
                           'bounds': rect(n)})
    listed, unlisted = availability['Listed rate'], availability['No listed rate']
    selection = 'unknown'
    if len(listed) == len(unlisted) == 1:
        if listed[0]['selected'] == 'true' and unlisted[0]['selected'] == 'false':
            selection = 'listed'
        elif listed[0]['selected'] == 'false' and unlisted[0]['selected'] == 'true':
            selection = 'unlisted'
    return {'selection': selection, 'availability': availability, 'footer': footer}


def write_unpriced_trace(out, toggle, total, start, deadline, elapsed, button, snapshot):
    """Derive compact diagnostics only after the original gate and XML output."""
    tap_start, tap_complete, pending, frames = snapshot
    cutoff = min(deadline, start + elapsed)
    events = []
    def event(kind, stamp, **fields):
        if stamp is not None and stamp <= cutoff:
            events.append({'event': kind, 'elapsed': round(stamp - start, 6), **fields})
    event('tap-start', tap_start)
    event('tap-complete', tap_complete)
    last_state = last_sha = None
    for began, completed, xml in frames:
        event('hierarchy-start', began)
        if completed > cutoff:
            continue
        nodes = [n.attrib for n in ET.fromstring(xml).iter('node') if n.get('package') == PACKAGE]
        state = unpriced_frame_state(nodes)
        event('hierarchy-complete', completed, state=state)
        last_state, last_sha = state, hashlib.sha256(xml).hexdigest()
    event('hierarchy-start', pending)
    diagnostic = {
        'firstAttempt': 'matched' if button is not None and elapsed <= 10 else 'failed',
        'budgetSeconds': 10, 'elapsedSeconds': elapsed, 'expectedProducts': total,
        'targetBounds': rect(toggle), 'targetSelected': toggle.get('selected'),
        'events': events, 'lastCompletedState': last_state,
        'lastCompletedHierarchySha256': last_sha,
    }
    (out / 'first-unpriced-confirmation-trace.json').write_text(json.dumps(diagnostic), encoding='utf-8')


def select_unpriced(out, toggle, total):
    """Bound the whole interaction, including a stalled Android hierarchy read."""
    start = time.monotonic()
    deadline = start + 10
    result = Future()
    latest = b''
    # One writer, immutable bounded references only. Reading this tuple never
    # waits for the observer. No parsing, projection, locks or I/O on the gate.
    snapshot = (None, None, None, ())

    def observe():
        nonlocal latest, snapshot
        try:
            tap_start = time.monotonic()
            snapshot = (tap_start, None, None, ())
            tap(toggle)
            tap_complete = time.monotonic()
            snapshot = (tap_start, tap_complete, None, ())
            while time.monotonic() < deadline:
                began = time.monotonic()
                snapshot = (tap_start, tap_complete, began, snapshot[3])
                latest, nodes = hierarchy()
                completed = time.monotonic()
                snapshot = (tap_start, tap_complete, None,
                            (*snapshot[3][-23:], (began, completed, latest)))
                button = unpriced_confirmation(nodes, total)
                if button:
                    result.set_result(button)
                    return
                time.sleep(min(0.5, max(0, deadline - time.monotonic())))
            result.set_result(None)
        except Exception as error:
            result.set_exception(error)

    # Android can block inside a single RPC. No later tap or screenshot is
    # permitted on timeout, including when the RPC eventually returns.
    Thread(target=observe, daemon=True).start()
    try:
        button = result.result(timeout=max(0, deadline - time.monotonic()))
    except TimeoutError:
        button = None
    elapsed = time.monotonic() - start
    frozen = snapshot
    try:
        if button is None or elapsed > 10:
            (out / 'verified-unpriced-count-timeout.xml').write_bytes(latest)
            raise ValueError('Unpriced confirmation did not render within 10 seconds')
        (out / 'verified-unpriced-count.xml').write_bytes(latest)
        (out / 'confirmation-timing.json').write_text(json.dumps({'seconds': elapsed}), encoding='utf-8')
        return button
    finally:
        # The immutable view cannot incorporate later daemon updates. A
        # completed frame past the cutoff is omitted, never backdated.
        try:
            write_unpriced_trace(out, toggle, total, start, deadline, elapsed, button, frozen)
        except Exception:
            pass  # Best-effort diagnostic cannot change gate acceptance.

def check_rows(nodes, expected):
    rows = {}
    for n in nodes:
        rid = resource(n)
        if not rid.startswith('product-unlisted:') or n.get('clickable') != 'true' or n.get('visible-to-user') == 'false':
            continue
        key = unquote(rid.removeprefix('product-unlisted:'))
        if key not in expected or key in rows:
            raise ValueError('Unexpected or duplicate native unpriced product ' + key)
        display = expected[key]
        observed = label(n)
        if not all(display.get(field) and display[field].casefold() in observed.casefold() for field in ('name', 'provider')):
            raise ValueError('Native card has the wrong lender or product name: ' + key)
        rows[key] = observed
    return rows


def edition_view(xml, marker):
    containers = [n for n in ET.fromstring(xml).iter('node') if n.get('package') == PACKAGE
                  and resource(n.attrib) == marker and n.get('visible-to-user') != 'false']
    if len(containers) != 1:
        raise ValueError('Unpriced cards are not bound to the requested verified edition and page')
    return [n.attrib for n in containers[0].iter('node') if n.get('package') == PACKAGE]


def observe_cache(out, core_sha, details_sha, *, timeout=65, receipt='cache-observations.json'):
    # Rendering verified details can precede the asynchronous disk write. Preserve
    # all actual cache observations, including a delayed or conflicting digest.
    observations = []
    deadline = time.monotonic() + timeout
    while True:
        try:
            meta = json.loads(adb('exec-out', 'cat', '/data/user/0/' + PACKAGE + '/files/payload/core-meta.json'))
            observation = {'coreSha': meta.get('coreSha'), 'detailsSha': meta.get('detailsSha')}
        except (subprocess.SubprocessError, ValueError) as error:
            observation = {'error': str(error)}
        observations.append(observation)
        (out / receipt).write_text(json.dumps(observations), encoding='utf-8')
        if (observation.get('coreSha'), observation.get('detailsSha')) == (core_sha, details_sha):
            return
        if time.monotonic() >= deadline:
            raise ValueError('Disk metadata did not confirm the expected core and details edition')
        time.sleep(2)


def run(args):
    out = args.out
    out.mkdir(parents=True, exist_ok=True)
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    day = index['latest_date']
    core, source = edition(index, day)
    details, asset = edition(index, day, 'details')
    expected = published_keys(core, details)
    del details
    installed = adb('shell', 'pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
    apk_sha = hashlib.sha256(args.apk.read_bytes()).hexdigest()
    if apk_sha != hashlib.sha256(adb('exec-out', 'cat', installed)).hexdigest():
        raise ValueError('The installed APK differs')
    adb('shell', 'am', 'start', '-S', '-W', '-a', 'android.intent.action.VIEW', '-d', 'arrates://browse', PACKAGE)
    tap(control(out, 'savings-tab', 'Savings', recover_launch=True))
    def showing_savings(nodes):
        if any(resource(n) == 'rate-card-Savings' for n in nodes):
            return True
        # The installation banner may move the tabs between hierarchy capture and tap.
        # Retry only when Android positively reports that another section is selected.
        other = any(n.get('selected') == 'true' and label(n) in ('Home loans', 'Term deposits') for n in nodes)
        savings = next((n for n in nodes if other and label(n) == 'Savings' and n.get('clickable') == 'true'
                       and n.get('enabled') == 'true' and n.get('selected') != 'true'), None)
        if savings is not None:
            tap(savings)
        return False
    wait_screen(out, 'priced-savings', showing_savings, 240)
    # Allow for transfer, decode and asynchronous persistence before the UI
    # action. Neither this check nor the final disk check proves rendering.
    observe_cache(out, source['sha256'], asset['sha256'], timeout=240, receipt='pre-filter-cache.json')
    tap(savings_filter(out))
    toggle = control(out, 'unpriced-control', 'No listed rate')
    total = len(expected)
    tap(select_unpriced(out, toggle, total))
    if total:
        wait_screen(out, 'unpriced-handset', lambda nodes: check_rows(nodes, expected))
    else:
        wait_screen(out, 'empty-unpriced', lambda nodes: any(label(n) in ('No products', 'No matches') for n in nodes)
                    and not check_rows(nodes, expected))
    (out / 'handset.png').write_bytes(adb('exec-out', 'screencap', '-p'))
    adb('shell', 'wm', 'size', '720x4800')
    def marker(page):
        return json.dumps(['unlisted-catalogue', source['tag'], source['sha256'], asset['sha256'], 'Savings', page], separators=(',', ':'))
    seen, pages = {}, []
    offset = 0
    with ZipFile(out / 'native-pages.zip', 'w', ZIP_DEFLATED) as archive:
        while offset < total:
            expected_marker = marker(len(pages) + 1)
            def next_page(nodes):
                if not any(resource(n) == expected_marker for n in nodes):
                    return None
                for n in nodes:
                    m = re.fullmatch(r'([\d,]+)–([\d,]+) / ([\d,]+) products?', label(n))
                    if m:
                        lo, hi, count = (int(v.replace(',', '')) for v in m.groups())
                        if lo == offset + 1 and count == total:
                            rows = check_rows(nodes, expected)
                            if len(rows) == hi - lo + 1:
                                return hi, rows, nodes
                return None
            tag = 'products-' + str(offset + 1)
            archive.writestr(tag + '-ime.txt', keyboard_hidden())
            hi, rows, nodes = wait_screen(out, tag, next_page)
            native_page = (out / (tag + '.xml')).read_bytes()
            if check_rows(edition_view(native_page, expected_marker), expected) != rows:
                raise ValueError('An unpriced card was outside the edition-bound list')
            if any(not (0 <= rect(n)[0] < rect(n)[2] <= 720 and 0 < rect(n)[1] < rect(n)[3] < 4800)
                   for n in nodes if resource(n).startswith('product-unlisted:')):
                raise ValueError('An unpriced card is clipped at the display edge')
            if set(rows).intersection(seen) or not offset < hi <= total:
                raise ValueError('Duplicate product or invalid page range')
            archive.writestr(tag + '-ime-after.txt', keyboard_hidden())
            archive.writestr(tag + '.xml', (out / (tag + '.xml')).read_bytes())
            seen.update(rows)
            pages.append(dict(first=offset + 1, last=hi, keys=list(rows)))
            offset = hi
            if hi < total:
                tap(next(n for n in nodes if label(n) == 'Next page' and n['enabled'] == 'true'))
            elif not any(label(n) == 'Next page' and n.get('enabled') == 'false' for n in nodes):
                raise ValueError('Last page has no disabled Next control')
    if not total:
        edition_view((out / 'empty-unpriced.xml').read_bytes(), marker(1))
    if set(seen) != set(expected):
        raise ValueError('Unpriced Savings product identities are missing')
    observe_cache(out, source['sha256'], asset['sha256'])
    result = dict(status='matched', sourceSha=args.source_sha, apkSha256=apk_sha, tag=source['tag'],
                  coreSha256=source['sha256'], detailsSha256=asset['sha256'], expectedProducts=total,
                  observedProducts=len(seen), pages=pages, observed=seen, missing=[], extra=[])
    (out / 'summary.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--apk', type=Path, required=True)
    parser.add_argument('--source-sha', required=True)
    parser.add_argument('--out', type=Path, required=True)
    run(parser.parse_args())
