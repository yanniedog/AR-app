"""Exercise repayment-scope transitions and paging through native Mortgage controls."""
import re
import time
import xml.etree.ElementTree as ET
from decimal import Decimal

from paired_financial_android import Native, PACKAGE, bounds, shell


CARD = re.compile(r', (Comparison rate|Advertised rate|Rate) (\d+(?:\.\d+)?)%')
TIER = re.compile(r', Tier #(\d+)(?:,|$)')


def capture_transition(device, stem, raw, previous, updating, current):
    """Keep every hierarchy and photograph changes without hammering the emulator."""
    stem.with_suffix('.xml').write_text(raw, encoding='utf-8')
    if current or (updating and raw != previous):
        device.screenshot(str(stem.with_suffix('.png')))
    elif updating:
        # Leave time for native work once pending is proven. Keep checking
        # every observed frame for stale repayments before deduplication.
        time.sleep(0.2)


def caption(node):
    return node.get('content-desc') or node.get('text') or ''


def locate(frame, label):
    def matches(node):
        displayed = caption(node)
        if label == 'Temporary filters':
            return re.fullmatch(r'Temporary filters(?: \([1-9]\d*\))?', displayed) is not None
        return displayed == label
    return next((node for node in frame.nodes if matches(node) and node.get('clickable') == 'true'), None)


def verified_count(frame):
    return next((n for n in frame.nodes if n.get('clickable') == 'true' and
                 re.fullmatch(r'Show [\d,]+ rates?', caption(n), re.I)), None)


def cards(nodes, by_identity):
    observed = []
    for node in nodes:
        label = caption(node)
        if node.get('package') != PACKAGE or node.get('clickable') != 'true' or label.startswith(('Save, ', 'Remove, ')):
            continue
        match = CARD.search(label)
        if not match:
            continue
        tier = TIER.search(label)
        if not tier:
            raise ValueError('Visible Mortgage card has no tier identity')
        matched = by_identity.get((label[:match.start()].casefold(), int(tier[1])), [])
        if len(matched) != 1:
            raise ValueError('Mortgage card identity is absent or ambiguous: ' + label)
        row = matched[0]
        field = 'comparison_rate' if match[1] == 'Comparison rate' else 'rate'
        if row.get(field) is None:
            raise ValueError('Published tier has no corresponding price')
        percent = Decimal(match[2])
        expected = Decimal(str(row[field])) * 100
        if abs(percent - expected) > Decimal(1).scaleb(percent.as_tuple().exponent) / 2:
            raise ValueError('Mortgage price differs from the published selected tier')
        observed.append(dict(product=row['product_key'], tier=row['rate_index'], percent=match[2],
                             repayment=row.get('repayment_type'), rateType=row.get('rate_type')))
    return observed


def scroll_to(ui, label, direction):
    for _ in range(35):
        frame = ui.snapshot('find-control')
        node = locate(frame, label)
        if node is not None:
            return frame, node
        ui.scroll(frame, direction)
    raise ValueError('Unreachable control: ' + label)


def run(behavior, directory, core):
    if behavior != 'rates-filter-paging':
        raise ValueError('Unsupported paging behavior')
    by_identity = {}
    for row in core['sections']['Mortgage']['rates']:
        identity = (f"{row['product_name']}, {row['provider']}".casefold(), row.get('rate_index'))
        by_identity.setdefault(identity, []).append(row)
    ui = Native(directory)
    ui.open_initial('/browse')
    frame, tab = scroll_to(ui, 'Home loans', 'up')
    ui.tap(tab)
    first = ui.wait('mortgage-first-page', lambda f: bool(cards(f.nodes, by_identity)))
    before = cards(first.nodes, by_identity)
    if not all(r['repayment'] in ('PRINCIPAL_AND_INTEREST', 'PRINCIPAL_INTEREST', 'PI', 'P&I') for r in before):
        raise ValueError('Baseline has no unambiguous P&I scope')

    # Leading-page cards can paint while results still say Updating; the pager
    # lives in the list footer below the fold. Hunt it with scrolls, and retry a
    # transient Refresh failed once so resultRows can settle.
    deadline = time.monotonic() + 180
    next_page = None
    while time.monotonic() < deadline:
        frame = ui.snapshot('mortgage-pagination')
        next_page = locate(frame, 'Next page')
        if next_page is not None or frame.find(rid='rates-pagination') is not None:
            break
        retry = next(
            (
                node for node in frame.nodes
                if node.get('text') == 'Retry' and node.get('clickable') == 'true'
                and any((n.get('text') or '').startswith('Refresh failed') for n in frame.nodes)
            ),
            None,
        )
        if retry is not None:
            ui.tap(retry)
            continue
        if any((node.get('text') or '') == 'Updating' for node in frame.nodes):
            time.sleep(0.5)
            continue
        ui.scroll(frame, 'down')
    else:
        raise RuntimeError('Android did not show mortgage-pagination: observed views did not match')
    if next_page is None:
        frame, next_page = scroll_to(ui, 'Next page', 'down')
    if next_page.get('enabled') != 'true' or locate(frame, 'Page 1') is None:
        raise ValueError('Expected page 1 with an enabled Next')
    ui.tap(next_page)
    # The ordinary pager scrolls to the top on page changes.
    second = ui.wait('next-page-products', lambda f: bool(cards(f.nodes, by_identity)) and
                     not {r['product'] + ':' + str(r['tier']) for r in cards(f.nodes, by_identity)}.intersection(
                         r['product'] + ':' + str(r['tier']) for r in before))
    page_two = cards(second.nodes, by_identity)
    _, filters = scroll_to(ui, 'Temporary filters', 'up')
    ui.tap(filters)
    _, io = scroll_to(ui, 'Interest only', 'down')
    ui.tap(io)
    frame = ui.wait('changed-draft-count-withheld', lambda f: locate(f, 'Apply') is not None)
    if any(re.fullmatch(r'Show [\d,]+ rates?', caption(n), re.I) for n in frame.nodes):
        raise ValueError('Counter still reports the stale prior scope')
    # Set up the fast native hierarchy reader before applying the new request.
    # Standard UIAutomator idle waits can entirely skip the asynchronous transition.
    device = ui.device
    device.jsonrpc.setConfigurator({'waitForIdleTimeout': 0, 'waitForSelectorTimeout': 0})
    device.dump_hierarchy(compressed=False)
    left, top, right, bottom = bounds(locate(frame, 'Apply'))
    device.click((left + right) // 2, (top + bottom) // 2)
    pending = False
    previous = None
    samples = []
    deadline = time.monotonic() + 30
    while time.monotonic() < deadline:
        raw = device.dump_hierarchy(compressed=False)
        nodes = [n for n in ET.fromstring(raw).iter('node') if n.get('package') == PACKAGE and n.get('visible-to-user') != 'false']
        if any(caption(n) == 'Close Temporary filters' for n in nodes):
            continue
        # 'Updating' can also be a per-card repayment text. Only the workspace
        # marker accompanied by disappearance of the previous scope is evidence.
        current = cards(nodes, by_identity)
        updating = any(caption(n) == 'Updating' for n in nodes)
        if any(r['repayment'] not in ('INTEREST_ONLY', 'IO') for r in current):
            raise ValueError('Stale P&I card rendered after applying the IO draft')
        stem = directory / ('transition-' + str(len(samples)))
        capture_transition(device, stem, raw, previous, updating, current)
        previous = raw
        samples.append(dict(updating=updating, rows=current))
        pending |= updating and not current
        if current and not updating:
            break
    if not pending:
        raise ValueError(f'Missing pending Mortgage scope across {len(samples)} samples')
    if not samples[-1]['rows'] or samples[-1]['updating']:
        # Diagnostics only. A late result cannot rescue a failed transition.
        time.sleep(15)
        late = ui.snapshot('mortgage-after-timeout')
        visible = len(cards(late.nodes, by_identity))
        updating = any(caption(n) == 'Updating' for n in late.nodes)
        raise ValueError(f'Mortgage scope still pending after 30s across {len(samples)} samples. '
                         f'Follow-up after 15s: {visible} cards, Updating={updating}')
    ready = ui.wait('settled-interest-only-results', lambda f: bool(cards(f.nodes, by_identity)) and
                    not any(caption(n) == 'Updating' for n in f.nodes))
    fresh = cards(ready.nodes, by_identity)
    if any(r['repayment'] not in ('INTEREST_ONLY','IO') for r in fresh):
        raise ValueError('Settled Mortgage results contain a different repayment type')
    frame, _ = scroll_to(ui, 'Next page', 'down')
    page = locate(frame, 'Page 1')
    if page is None or page.get('selected') != 'true':
        raise ValueError('Filter did not reset page two to page one')

    _, filters = scroll_to(ui, 'Temporary filters', 'up')
    ui.tap(filters)
    applied_scope = ui.wait('interest-only-result-count', lambda f: verified_count(f) is not None)
    expected_count = caption(verified_count(applied_scope))
    # The sheet restores its last scroll position when reopened. Start from its top facet.
    scroll_to(ui, 'Listed rate', 'up')
    _, fixed = scroll_to(ui, 'Fixed', 'down')
    ui.tap(fixed)
    frame = ui.wait('fixed-draft', lambda f: (locate(f, 'Fixed') is not None and locate(f, 'Fixed').get('selected') == 'true'))
    ui.tap(locate(frame, 'Reset'))
    frame = ui.wait('reset-draft', lambda f: locate(f, 'Fixed') is not None and locate(f, 'Fixed').get('selected') != 'true')
    _, io = scroll_to(ui, 'Interest only', 'down')
    if io.get('selected') != 'true':
        raise ValueError('Temporary Reset lost the saved repayment scope')
    frame = ui.wait('reset-count', lambda f: verified_count(f) is not None and caption(verified_count(f)) == expected_count)
    apply = verified_count(frame)
    ui.tap(apply)
    # Unchanged effective filters preserve the result list position. The sticky search
    # controls occupy the upper half of the handset; swipe inside the vertical list.
    ui.wait('reset-sheet-closed', lambda f: locate(f, 'Temporary filters') is not None)
    for _ in range(35):
        restored = ui.snapshot('restore-reset-viewport')
        page_one = locate(restored, 'Page 1')
        if page_one is not None and page_one.get('selected') != 'true':
            raise ValueError('Reset returned to another Mortgage page')
        if locate(restored, 'Edit') is not None and cards(restored.nodes, by_identity) == fresh:
            break
        lists = [n for n in restored.nodes if n.get('scrollable') == 'true' and
                 n.get('class') == 'android.widget.ScrollView' and n.get('package') == PACKAGE]
        if len(lists) != 1:
            raise ValueError('Reset results lack an unambiguous vertical scroll container')
        left, top, right, bottom = bounds(lists[0])
        x = (left + right) // 2
        height = bottom - top
        shell('input', 'swipe', str(x), str(top + height // 5), str(x), str(top + height * 4 // 5), '470')
    else:
        raise ValueError('The original edition-bound Mortgage rows and prices did not return after Reset')
    return dict(firstPage=before, secondPage=page_two, transitions=samples, applied=fresh,
                resetRows=cards(restored.nodes, by_identity), resetCount=caption(apply))
