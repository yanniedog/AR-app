"""Replay native Rates checkpoints against dated publications and independent bank responses."""
import hashlib
import json
import re
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta, datetime, timezone
from decimal import Decimal
from pathlib import Path

from retail_rates import retail_checks
from rate_sources import DELIVERY, REGISTER, bank_receipt, edition, fetch, normal, number

CHECKPOINTS = {
    'switch to savings': ('Savings', 'Savings'), 'open savings search': ('Savings', 'Savings'),
    'verify Macquarie result': ('Savings', 'Savings'), 'clear query and restore results': ('Savings', 'Savings'),
    'open term deposits': ('TD', 'Term deposits'), 'verify term deposit rates': ('TD', 'Term deposits'),
    'restore home loans': ('Mortgage', 'Home loans'),
}
METRIC = re.compile(r', (Comparison rate|Advertised rate|Rate|Public payable rate|Calculated payable rate|Last verified pricing|Pricing unresolved) ')
CHANGE = re.compile(r', (Best advertised|Rate) ([↑↓]) (\d+(?:,\d{3})*(?:\.\d+)?) bps · ([^,]+)')
SECTIONS = ('Mortgage', 'Savings', 'TD')
CONDITIONS = ('rate_type', 'term', 'term_months', 'interest_payment', 'balance_min', 'balance_max',
              'loan_purpose', 'repayment_type', 'lvr_tier', 'ongoing_rate', 'account_class', 'feature_set')


def visible(node, size, keyboard):
    x, y, right, bottom = node['bounds']
    if keyboard and keyboard[0] <= x and keyboard[2] >= right and keyboard[1] <= y and keyboard[3] >= bottom:
        return False
    return (node['pkg'] == 'com.eyex.australianrates' and node['enabled'] and
            max(x, 0) < min(right, size[0]) and max(y, 0) < min(bottom, size[1]))


def catalog(core):
    by_label = defaultdict(list)
    products = defaultdict(list)
    for section in SECTIONS:
        for row in core['sections'][section]['rates']:
            name = normal(f"{row['product_name']}, {row['provider']}")
            by_label[section, name, row.get('rate_index')].append(row)
            products[section, row['product_key']].append(row)
    return by_label, products


def deposit_membership(groups):
    records = [json.dumps([key, sorted((row.get('rate_index') for row in rows), key=lambda i: -1 if i is None else i)],
                          separators=(',', ':'), ensure_ascii=False) for key, rows in groups.items()]
    records.sort(key=lambda text: text.encode('utf-16-be'))
    return hashlib.sha256('\n'.join(records).encode('utf-8')).hexdigest()


def deposit_population(directory, step, groups, bound):
    expected_products, expected_tiers = len(groups), sum(len(rows) for rows in groups.values())
    path = directory / 'ui' / (step.get('slug', '') + '.nodes.json')
    receipt = dict(expectedProducts=expected_products, expectedTiers=expected_tiers, state='unverified')
    if not path.is_file() or step.get('error') or not bound:
        return receipt
    capture = json.loads(path.read_text())
    nodes = [n for n in capture['nodes'] if visible(n, capture['size'], step.get('keyboardBounds'))]
    labels = [n['text'] or n['desc'] for n in nodes if n['id'] == 'published-deposit-count']
    if len(labels) != 1:
        return receipt
    counts = re.fullmatch(r'([\d,]+) / ([\d,]+) products · ([\d,]+) rates', labels[0])
    if not counts:
        return receipt
    shown, total, tiers = (int(n.replace(',', '')) for n in counts.groups())
    product_visible = any(n['id'] == 'published-deposit-product' and n['clickable'] for n in nodes)
    model_digests = {n['id'].removeprefix('published-deposit-data-') for n in nodes
                     if n['id'].startswith('published-deposit-data-')}
    if not model_digests:
        return dict(receipt, displayedProducts=shown, totalProducts=total, displayedTiers=tiers, productVisible=product_visible)
    membership_matches = model_digests == {deposit_membership(groups)}
    equal = (shown, total, tiers) == (expected_products, expected_products, expected_tiers)
    return dict(receipt, displayedProducts=shown, totalProducts=total, displayedTiers=tiers,
                productVisible=product_visible, listMembershipMatches=membership_matches,
                state='matched' if equal and product_visible and membership_matches else 'differs')


def matches_quote(value, fraction):
    tolerance = Decimal(1).scaleb(value.as_tuple().exponent) / 2
    return abs(value - fraction * 100) <= tolerance


def checkpoint(capture, step, section, tab, by_label, bound=True):
    nodes = [n for n in capture['nodes'] if visible(n, capture['size'], step.get('keyboardBounds'))]
    selected = [n['desc'] for n in nodes if n['clickable'] and n['selected'] and n['desc'] in ('Home loans', 'Savings', 'Term deposits')]
    rows, errors = [], []
    if selected != [tab]:
        errors.append('Selected category differs or is absent')
    for node in nodes:
        label = node['desc']
        metric = METRIC.search(label)
        if not node['clickable'] or not metric or label.startswith(('Save, ', 'Remove, ')):
            continue
        tier = re.search(r', Tier #(\d+)(?:,|$)', label)
        lookup = section, normal(label[:metric.start()]), int(tier[1]) if tier else None
        candidates = by_label.get(lookup, [])
        if len(candidates) != 1:
            other = [s for s in SECTIONS if s != section and (s, *lookup[1:]) in by_label]
            state = 'ambiguous_identity' if candidates else 'unmatched_identity'
            if bound and not candidates and other:
                state = 'wrong_category'
                errors.append('Product belongs to another category: ' + ', '.join(other))
            rows.append({'label': label, 'state': state})
            continue
        row = candidates[0]
        claim = CHANGE.search(label)
        entry = dict(product=row['product_key'], provider=row['provider'], tier=row.get('rate_index'), label=label)
        if claim:
            entry['movement'] = {'basis': 'product_best' if claim[1] == 'Best advertised' else 'selected_tier',
                                 'bps': float(claim[3].replace(',', '')) * (1 if claim[2] == '↑' else -1), 'dateLabel': claim[4]}
        if step['name'] == 'verify Macquarie result' and 'macquarie' not in normal(label[:metric.start()]):
            errors.append('Unrelated product in Macquarie search results')
        observed = re.match(r'(\d+(?:\.\d+)?)%', label[metric.end():])
        field = 'comparison_rate' if metric[1] == 'Comparison rate' else 'rate'
        expected = number(row.get(field))
        if not observed or metric[1] not in ('Comparison rate', 'Advertised rate', 'Rate') or expected is None:
            entry['state'] = 'price_basis_unverified'
        else:
            # Compare at the precision actually quoted on the APK.
            value = Decimal(observed[1])
            entry.update(field=field, coreFraction=str(expected), displayedPercent=str(value),
                         state='matched' if matches_quote(value, expected) else 'rate_differs')
            if not bound:
                entry['state'] = 'date_only_match' if entry['state'] == 'matched' else 'edition_unverified'
            elif entry['state'] == 'rate_differs':
                errors.append('Displayed rate differs from published tier')
        rows.append(entry)
    if not rows:
        errors.append('No visible product rows')
    keys = [(r['product'], r['tier']) for r in rows if 'product' in r]
    if len(keys) != len(set(keys)):
        errors.append('Duplicate product tier visible in this capture')
    return dict(section=section, step=step['name'], capture=step['slug'], errors=sorted(set(errors)), rows=rows)


def quote_check(directory, step, section, by_label, bound):
    path = directory / 'ui' / (step.get('slug', '') + '.nodes.json')
    label = step.get('tapped', '')
    metric = METRIC.search(label)
    tier = re.search(r', Tier #(\d+)(?:,|$)', label)
    result = dict(section=section, capture=step.get('slug'), tapped=label, state='unverified')
    if not path.is_file() or not metric or not tier or step.get('error'):
        return result
    candidates = by_label.get((section, normal(label[:metric.start()]), int(tier[1])), [])
    if len(candidates) != 1:
        return result
    capture = json.loads(path.read_text())
    labels = {normal(n['text'] or n['desc']) for n in capture['nodes']
              if visible(n, capture['size'], step.get('keyboardBounds'))}
    row = candidates[0]
    price = re.match(r'(\d+(?:\.\d+)?%)', label[metric.end():])
    field = {'Rate': 'rate', 'Advertised rate': 'rate', 'Comparison rate': 'comparison_rate'}.get(metric[1])
    expected = number(row.get(field)) if field else None
    if not price or expected is None:
        return result
    source_matches = matches_quote(Decimal(price[1][:-1]), expected)
    required = [row['product_name'], row['provider'], metric[1], price[1]]
    missing = [label for label in required if normal(label) not in labels]
    if missing:
        state = 'detail_differs'
    elif bound:
        state = 'matched' if source_matches else 'detail_differs'
    else:
        state = 'date_only_match' if source_matches else 'edition_unverified'
    return {**result, 'product': row['product_key'], 'tier': row['rate_index'], 'missing': missing,
            'publishedField': field, 'publishedFraction': str(expected), 'state': state}


def claim_date(label, device_day):
    if label in ('today', 'yesterday') or re.fullmatch(r'\d+ days ago', label):
        if not device_day:
            return None
        days = 0 if label == 'today' else 1 if label == 'yesterday' else int(label.split()[0])
        return (date.fromisoformat(device_day) - timedelta(days=days)).isoformat()
    try:
        return datetime.strptime(label.replace('Sept ', 'Sep '), '%d %b %Y').date().isoformat()
    except ValueError:
        return None


def best(section, rows):
    rates = [(number(r['rate']), r) for r in rows if number(r.get('rate')) is not None]
    if not rates:
        return None, []
    price = (min if section == 'Mortgage' else max)(n for n, _ in rates)
    return price, [r for n, r in rates if n == price]


def tier_identity(row):
    # Prices, timestamps and array positions can change without changing the offer.
    observation = {'rate', 'comparison_rate', 'ongoing_rate', 'last_updated', 'rate_index',
                   'exact_alert_eligible', 'bank_rate_tier'}
    return {k: v for k, v in row.items() if k not in observation}


def movement_receipts(checks, index, device_days, products):
    wanted = defaultdict(set)
    claims = {}
    dates = sorted(index['dates'])
    for check in checks:
        for row in check['rows']:
            movement = row.get('movement')
            if not movement:
                continue
            day = claim_date(movement['dateLabel'], device_days.get(check['step']))
            selected = movement['basis'] == 'selected_tier'
            key = (check['section'], row['product'], day, movement['bps'], movement['dateLabel'],
                   row['tier'] if selected else None, row.get('field') if selected else None, movement['basis'])
            if key in claims:
                continue
            receipt = dict(section=key[0], product=key[1], **movement, day=day, state='history_unavailable')
            if selected:
                receipt.update(tier=row['tier'], metric=row.get('field'))
            claims[key] = receipt
            if day not in dates or dates.index(day) == 0:
                continue
            previous = dates[dates.index(day) - 1]
            receipt['previous'] = previous
            for target in [previous, day]:
                wanted[target].add(key[:2])

    def fetch_day(day):
        try:
            core, source = edition(index, day)
            groups = defaultdict(list)
            for section in SECTIONS:
                for row in core['sections'][section]['rates']:
                    key = section, row['product_key']
                    if key in wanted[day]:
                        groups[key].append(row)
            return day, (groups, source)
        except Exception as error:
            return day, ({}, {'error': str(error)})

    with ThreadPoolExecutor(max_workers=3) as pool:
        records = dict(pool.map(fetch_day, wanted))
    for key, receipt in claims.items():
        previous = receipt.get('previous')
        if not previous:
            continue
        pairs = []
        for day in (previous, key[2]):
            groups, source = records[day]
            rows_on_day = groups.get(key[:2], [])
            if receipt['basis'] == 'selected_tier':
                current = [r for r in products[key[:2]] if r.get('rate_index') == receipt['tier']]
                winners = [r for r in rows_on_day if len(current) == 1 and tier_identity(r) == tier_identity(current[0])]
                price = number(winners[0].get(receipt['metric'])) if len(winners) == 1 else None
            else:
                price, winners = best(key[0], rows_on_day)
            receipt.setdefault('observations', []).append(dict(day=day, **source, rate=str(price) if price is not None else None,
                tiers=[{k: r[k] for k in ('rate_index', *CONDITIONS) if k in r} for r in winners]))
            pairs.append((price, winners))
        (old, before), (new, after) = pairs
        if old is None or new is None:
            continue
        delta = (new - old) * 10000
        receipt['observedBps'] = float(delta)
        overlap = any(tier_identity(a) == tier_identity(b) for a in before for b in after)
        if abs(delta - Decimal(str(key[3]))) > Decimal('0.05'):
            receipt['state'] = 'movement_differs'
        elif receipt['basis'] == 'selected_tier':
            receipt['state'] = 'selected_tier_core_delta_matches'
        elif not overlap:
            receipt['state'] = 'best_tier_conditions_changed'
        else:
            receipt['state'] = 'product_best_delta_matches'
    return list(claims.values())


def bank_checks(products, observed, day):
    brands = defaultdict(list)
    for b in json.loads(fetch(REGISTER, 'x-v: 1'))['data']:
        brands[normal(b['brandName'])].append(b)
    groups = defaultdict(list)
    for key, rows in products.items():
        groups[rows[0]['provider'], key[0]].append(key)
    keys = set(observed)
    for key, rows in products.items():
        first = rows[0]
        if key[0] == 'TD' and ('notice saver' in normal(first['product_name']) or
                               (first['provider'] == 'Traditional Credit Union' and first['product_id'] == 'TCU0030')):
            keys.add(key)
    for candidates in groups.values():
        keys.add(sorted(candidates)[date.fromisoformat(day).toordinal() % len(candidates)])
    jobs = [(s, products[s, k]) for s, k in sorted(keys)]
    with ThreadPoolExecutor(max_workers=6) as pool:
        return list(pool.map(lambda job: bank_receipt(job, brands), jobs))


def displayed_edition(directory, report, day, sha):
    # Each cold launch must report the same core. Mixed, missing and cleared
    # identities make this run date-only, including pre-digest APKs.
    log = (directory / 'logcat.txt').read_text(errors='replace')
    chunks = {slug: body for slug, body in re.findall(r'^===== ([^\n]+) =====\n(.*?)(?=^===== |\Z)', log, re.M | re.S)}
    steps = report['steps']
    sessions = [s for s in steps if s.get('session')]
    if not sessions:
        # Targeted screenshots run in their own script driver. Its independently
        # logged cold launch can bind that report without borrowing a later run.
        # Inspect every later chunk as well so a cleared or replaced core makes
        # the whole screenshot report unbound.
        if not any(s.get('activityStartMs') is not None for s in steps):
            return 'date_only'
    # The binding certifies the complete report, so inspect later non-session
    # captures too. A cleared or mixed core anywhere makes every capture unbound.
    sessions = steps
    markers = []
    launches = 0
    active = False
    for step in sessions:
        body = chunks.get(step.get('slug'))
        if body is None:
            return 'date_only'
        if (step.get('activityStartMs') is not None and
                step.get('launchKind', 'warm' if step.get('name') == 'warm resume' else 'cold') == 'cold'):
            active = False
            launches += 1
        for match in re.finditer(r'payload-run-date: (shown=\d{4}-\d{2}-\d{2}(?: core=(?:[0-9a-f]{64}|unknown))?|cleared)\b', body):
            markers.append(match[1])
            active = match[1] == f'shown={day} core={sha}'
        if not active:
            return 'date_only'
    return 'core_sha256' if launches and set(markers) == {f'shown={day} core={sha}'} else 'date_only'


def bind(directory, result):
    report = json.loads((directory / 'report.json').read_text())
    day = report['freshness']['shown']
    index = json.loads(fetch(DELIVERY + 'app-payload-latest/dates-index.json'))
    core, source = edition(index, day)
    binding = displayed_edition(directory, report, day, source['sha256'])
    result.update(source=source, shownDate=day, captureBinding=binding)
    return report, index, core, source, binding


def run(directory, result):
    report, index, core, source, binding = bind(directory, result)
    bound = binding == 'core_sha256'
    by_label, products = catalog(core)
    day = result['shownDate']
    coverage = core.get('coverage') or {}
    counts = coverage.get('counts') or {}
    result.update(checkpoints=[], sectionCoverage={}, upstreamCoverage={
        'observation': source['observationState'], 'providersFailed': counts.get('providers_failed'),
        'providersPartial': counts.get('providers_partial'), 'providerFailures': coverage.get('provider_failures')})
    steps = {s['name']: s for s in report['steps'] if s.get('session')}
    observed = set()
    checkpoints = dict(CHECKPOINTS)
    if 'switch to savings and see a priced account' in steps:
        checkpoints['switch to savings and see a priced account'] = checkpoints.pop('switch to savings')
        checkpoints['switch to term deposits and see a priced offer'] = ('TD', 'Term deposits')
    # Other known Rates destinations supply extra visible products and movement
    # claims. A skipped optional destination cannot replace a required capture.
    for name in ('open app', 'scroll rates 1', 'scroll rates 2', 'scroll rates back', 'switch to home loans'):
        if name in steps:
            checkpoints[name] = ('Mortgage', 'Home loans')
    for name, (section, tab) in checkpoints.items():
        step = steps.get(name, {})
        path = directory / 'ui' / (step.get('slug', '') + '.nodes.json')
        if not path.is_file():
            check = dict(step=name, section=section, rows=[], errors=['Checkpoint missing'])
        else:
            check = checkpoint(json.loads(path.read_text()), step, section, tab, by_label, bound)
            if step.get('error'):
                check['errors'].append(step['error'])
        observed.update((section, r['product']) for r in check['rows'] if 'product' in r)
        result['checkpoints'].append(check)
    result['quotes'] = [quote_check(directory, steps.get(name, {}), section, by_label, bound) for name, section in
                        [('open product', 'Mortgage'), ('inspect savings quote', 'Savings'), ('inspect term deposit quote', 'TD')]]
    for section in SECTIONS:
        keys = {k for s, k in products if s == section}
        captured = {k for s, k in observed if s == section}
        banks = {products[section, k][0]['provider'] for k in keys}
        seen = {products[section, k][0]['provider'] for k in captured}
        result['sectionCoverage'][section] = dict(publishedProducts=len(keys), capturedProducts=len(captured),
            publishedBanks=len(banks), capturedBanks=len(seen), banksWithoutUICapture=sorted(banks - seen))
    result['depositPopulation'] = {section: deposit_population(directory, steps.get(name, {}),
        {key: rows for (category, key), rows in products.items() if category == section}, bound)
        for section, name in [('Savings', 'verify published savings population'), ('TD', 'verify published term deposit population')]}
    result['retailCheckedAt'] = datetime.now(timezone.utc).isoformat()
    result['retail'] = retail_checks(products)
    result['movements'] = movement_receipts(result['checkpoints'], index, {k:v.get('deviceDay') for k,v in steps.items()}, products)
    result['bankCheckedAt'] = datetime.now(timezone.utc).isoformat()
    try:
        result['banks'] = bank_checks(products, observed, day)
    except Exception as error:
        result['banks'] = []
        result['bankError'] = str(error)
    rows = [r for c in result['checkpoints'] for r in c['rows']]
    bank_counts = Counter()
    for b in result['banks']:
        bank_counts.update(b.get('counts', {}))
    states = Counter(m['state'] for m in result['movements'])
    result.update(rowStates=dict(Counter(r['state'] for r in rows)), movementStates=dict(states),
                  bankRowStates=dict(bank_counts), bankProductStates=dict(Counter(b['state'] for b in result['banks'])))
    retail = Counter()
    for page in result['retail']:
        retail.update(page.get('counts', {}))
    result['retailStates'] = dict(retail)
    populations = {entry['state'] for entry in result['depositPopulation'].values()}
    if any(b.get('disclosureFindings') for b in result['banks']) or result['bankProductStates'].get('bank_responses_disagree') or 'differs' in populations or retail['retail_rate_differs'] or retail['payment_frequency_differs'] or any(c['errors'] for c in result['checkpoints']) or (bound and states['movement_differs']) or bank_counts['value_absent'] or any(
            q['state'] == 'detail_differs' for q in result['quotes']):
        result['outcome'] = 'findings'
    elif (source['observationState'] != 'complete' or counts.get('providers_failed') != 0 or counts.get('providers_partial') != 0 or
          'unverified' in populations or not bound or not result['banks'] or retail['unverified'] or any(p.get('error') or p.get('missingProducts') for p in result['retail']) or
          any(q['state'] != 'matched' for q in result['quotes']) or any(r['state'] != 'matched' for r in rows) or any(b['state'] != 'read' for b in result['banks']) or
          bank_counts['unmatched_scope'] or bank_counts['source_unit_unverified'] or states['history_unavailable'] or states['best_tier_conditions_changed']):
        result['outcome'] = 'incomplete'
    else:
        result['outcome'] = 'sample_matched'


if __name__ == '__main__':
    directory = Path(sys.argv[1])
    result = {'schema': 1, 'outcome': 'incomplete'}
    try:
        if '--binding-only' in sys.argv[2:]:
            bind(directory, result)
            result['outcome'] = 'binding_verified' if result['captureBinding'] == 'core_sha256' else 'incomplete'
        else:
            run(directory, result)
    except Exception as error:
        result['error'] = str(error)
    (directory / 'rate-evidence.json').write_text(json.dumps(result, ensure_ascii=False, indent=1) + '\n')
    print('Rate evidence:', result['outcome'], result.get('error', ''))
