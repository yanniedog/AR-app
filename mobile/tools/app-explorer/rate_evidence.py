"""Replay native Rates checkpoints against dated publications and independent bank responses."""
import json
import re
import subprocess
import sys
import zlib
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta, datetime, timezone
from decimal import Decimal
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from rate_movement_claims import CHANGE, verify_advertised_metric

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'scripts'))
from market_launch_evidence import RATES_FROM_MARKET, market_launch_observation

from retail_rates import corroborate_payment_conflicts, retail_checks
from rate_tier_identity import tier_identity
from tcu_disclosures import ACCOUNTS as TCU_ACCOUNTS, current_disclosures
from rate_sources import DELIVERY, REGISTER, bank_receipt, edition, fetch, financial_brands, normal, number, published_source_digest

CHECKPOINTS = {
    'switch to savings': ('Savings', 'Savings'), 'open savings search': ('Savings', 'Savings'),
    'verify Macquarie result': ('Savings', 'Savings'), 'clear query and restore results': ('Savings', 'Savings'),
    'open term deposits': ('TD', 'Term deposits'), 'verify term deposit rates': ('TD', 'Term deposits'),
    'restore home loans': ('Mortgage', 'Home loans'),
}
METRIC = re.compile(r', (Comparison rate|Advertised rate|Rate|Public payable rate|Calculated payable rate|Last verified pricing|Pricing unresolved) ')
SECTIONS = ('Mortgage', 'Savings', 'TD')
CONDITIONS = ('rate_type', 'term', 'term_months', 'interest_payment', 'balance_min', 'balance_max',
              'loan_purpose', 'repayment_type', 'lvr_tier', 'ongoing_rate', 'account_class', 'feature_set')


def visible(node, size, keyboard):
    x, y, right, bottom = node['bounds']
    if keyboard and keyboard[0] <= x and keyboard[2] >= right and keyboard[1] <= y and keyboard[3] >= bottom:
        return False
    return (node['pkg'] == 'com.eyex.australianrates' and node['enabled'] and
            max(x, 0) < min(right, size[0]) and max(y, 0) < min(bottom, size[1]))



def rate_checkpoint_plan(steps):
    checkpoints = dict(CHECKPOINTS)
    if 'switch to savings and see a priced account' in steps:
        checkpoints['switch to savings and see a priced account'] = checkpoints.pop('switch to savings')
        checkpoints['switch to term deposits and see a priced offer'] = ('TD', 'Term deposits')
    # The normal session opens Market first; its explicit next action opens
    # Rates. Older captures and protected paired sessions instead use the
    # historical open-app name for a real priced Mortgage checkpoint.
    for name in ('open app', RATES_FROM_MARKET, 'scroll rates 1', 'scroll rates 2', 'scroll rates back',
                 'switch to home loans', 'restore rates list after scrolls'):
        if name in steps and not (name == 'open app' and RATES_FROM_MARKET in steps):
            checkpoints[name] = ('Mortgage', 'Home loans')
    return checkpoints


def market_launch_checkpoint(directory, steps):
    # Do not infer this mode from a missing product or a Market-like label.
    # It is selected only for the explicitly named Market-to-Rates journey.
    if RATES_FROM_MARKET not in steps:
        return None
    step = steps.get('open app', {})
    path = directory / 'ui' / (step.get('slug', '') + '.nodes.json')
    capture = json.loads(path.read_text()) if path.is_file() else None
    return market_launch_observation(capture, step)


def catalog(core):
    by_label = defaultdict(list)
    products = defaultdict(list)
    for section in SECTIONS:
        for row in core['sections'][section]['rates']:
            name = normal(f"{row['product_name']}, {row['provider']}")
            by_label[section, name, row.get('rate_index')].append(row)
            products[section, row['product_key']].append(row)
    return by_label, products


def matches_quote(value, fraction):
    tolerance = Decimal(1).scaleb(value.as_tuple().exponent) / 2
    return abs(value - fraction * 100) <= tolerance


def _whole_months(row):
    """Use only unambiguous calendar terms with a corroborating month count."""
    term = re.fullmatch(r'P([1-9][0-9]{0,3})([MY])', str(row.get('term')))
    if not term:
        return None
    months = int(term[1]) * (12 if term[2] == 'Y' else 1)
    return months if str(row.get('term_months')) == str(months) else None


def _distinct_term_card(node, control, band, candidates, row, spoken):
    """Short Save labels need independent, non-price evidence from the same card."""
    containers = [n for n in band if n.get('id') == 'compact-product-row']
    if len(containers) != 1:
        return False
    left, top, right, bottom = containers[0]['bounds']
    for item in (node, control):
        x, y, end_x, end_y = item['bounds']
        if not (left <= x < end_x <= right and top <= y < end_y <= bottom):
            return False

    months = _whole_months(row)
    terms = [_whole_months(peer) for peer in candidates]
    if months is None or None in terms or terms.count(months) != 1:
        return False
    if sum(peer.get('product_id') == row['product_id'] for peer in candidates) != 1:
        return False
    if any(row.get(field) not in (None, '') for field in ('balance_min', 'balance_max')):
        return False
    term = f'{months} mo' if months % 12 else ('1 yr' if months == 12 else f'{months // 12} yrs')
    payment = row.get('interest_payment')
    if payment not in ('monthly', 'quarterly', 'annually'):
        return False
    # The native control omits technical identifiers when its label is already
    # distinct. Never accept a truncated or contrary explicit product ID here.
    prefix = re.escape(f"{row['product_name']}, {row['provider']}, Rate ") + r'[0-9]+(?:\.[0-9]+)?%'
    # ProductCard can append its unresolved-condition warning to the same
    # offer. Keep that warning in the captured label. No other text, bands
    # or additional terms may intervene before the exact tier.
    caption = (re.escape(f", {term} · {payment.capitalize()}")
               + r'(?: · Conditions: Unverified)?' + re.escape(f", Tier #{row['rate_index']}"))
    return bool(re.fullmatch(prefix, spoken) and re.match(prefix + caption + r'(?:,|$)', node['desc']))


def exact_save_target(node, nodes, candidates):
    """Resolve a collision only from one fully aligned native product action.

    Require the full product key and index in the control ID plus either
    its spoken product ID or a uniquely identifying term on the same row.
    Never use the published price to identify an offer.
    """
    from urllib.parse import quote

    if node.get('id') != 'rate-card-TD' or len(candidates) < 2:
        return candidates
    left, top, right, bottom = node['bounds']
    if right <= left or bottom <= top or min(left, top) < 0:
        return candidates
    # Only one card in the band. A cropped or transitioning row may be
    # missing controls, or have several. None of those is a unique binding.
    band = [n for n in nodes if n['bounds'][1] < bottom and n['bounds'][3] > top]
    if sum(n.get('id') == 'rate-card-TD' for n in band) != 1:
        return candidates
    controls = [n for n in band if str(n.get('id', '')).startswith('rate-save:')]
    if len(controls) != 1:
        return candidates
    control = controls[0]
    x, y, x2, y2 = control['bounds']
    if (not control['clickable'] or not (right <= x < x2 and top <= y < y2 <= bottom)
            or abs((top + bottom) - (y + y2)) > 2):
        return candidates
    action, _, spoken = control['desc'].partition(', ')
    if action not in ('Save', 'Remove'):
        return candidates
    matches = []
    for row in candidates:
        key, product, tier = row.get('product_key'), row.get('product_id'), row.get('rate_index')
        if not isinstance(key, str) or not key or type(tier) is not int or tier <= 0:
            return candidates
        if not isinstance(product, str) or not product.strip():
            return candidates
        encoded = quote(key, safe="~()*!.'-_")
        if control['id'] != f'rate-save:{encoded}:{tier}':
            continue
        name = f"{row['product_name']}, {row['provider']}, "
        if (spoken.startswith(name) and node['desc'].startswith(name) and
                spoken.endswith(f', Rate index {tier}, Product ID {product}')):
            matches.append(row)
        elif _distinct_term_card(node, control, band, candidates, row, spoken):
            matches.append(row)
    if len(matches) != 1:
        return candidates
    if sum(row['product_key'] == matches[0]['product_key'] for row in candidates) != 1:
        return candidates
    return matches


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
        if bound and section == 'TD' and len(candidates) > 1:
            candidates = exact_save_target(node, nodes, candidates)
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
        try:
            verify_advertised_metric(entry)
        except ValueError as error:
            errors.append(str(error))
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


def unique_tier(rows, identity):
    """Require one financial descriptor and one local index, as on the device."""
    matches = [row for row in rows if tier_identity(row) == identity]
    if len(matches) != 1:
        return None
    tier = matches[0].get('rate_index')
    if type(tier) is not int or tier < 1 or sum(row.get('rate_index') == tier for row in rows) != 1:
        return None
    return matches[0]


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
            if previous != (date.fromisoformat(day) - timedelta(days=1)).isoformat():
                receipt['reason'] = 'missing_previous_calendar_day'
                continue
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
        selected = receipt['basis'] == 'selected_tier'
        if selected:
            current = products.get(key[:2], [])
            row = next((r for r in current if r.get('rate_index') == receipt['tier']), None)
            if row is None:
                continue
            identity = tier_identity(row)
            if unique_tier(current, identity) is None:
                continue
        pairs = []
        for day in (previous, key[2]):
            groups, source = records[day]
            rows_on_day = groups.get(key[:2], [])
            if selected:
                winner = unique_tier(rows_on_day, identity)
                winners = [winner] if winner is not None else []
                price = number(winner.get(receipt['metric'])) if winner is not None else None
            else:
                price, winners = best(key[0], rows_on_day)
                if len(winners) != 1 or unique_tier(rows_on_day, tier_identity(winners[0])) is None:
                    price = None
            receipt.setdefault('observations', []).append(dict(day=day, **source, rate=str(price) if price is not None else None,
                tiers=[{k: r[k] for k in ('rate_index', *CONDITIONS) if k in r} for r in winners]))
            pairs.append((price, winners))
        (old, before), (new, after) = pairs
        if old is None or new is None:
            continue
        if tier_identity(before[0]) != tier_identity(after[0]):
            receipt['state'] = 'best_tier_conditions_changed'
            continue
        delta = (new - old) * 10000
        receipt['observedBps'] = float(delta)
        if abs(delta - Decimal(str(key[3]))) > Decimal('0.05'):
            receipt['state'] = 'movement_differs'
        elif receipt['basis'] == 'selected_tier':
            receipt['state'] = 'selected_tier_core_delta_matches'
        else:
            receipt['state'] = 'product_best_delta_matches'
    return list(claims.values())


def edition_product_sources(index, day, jobs):
    keys = {rows[0]['product_key'] for _, rows in jobs}
    deposits = {rows[0]['product_key'] for section, rows in jobs if section in ('TD', 'Savings')}
    if not keys:
        return {}, None
    try:
        details, source = edition(index, day, 'details')
        if not isinstance(details, dict) or details.get('schema_version') != 1 or not isinstance(details.get('products'), dict):
            return {}, None
        sources = {}
        for key in keys:
            detail = details['products'].get(key)
            digest = published_source_digest(detail)
            if key in deposits and isinstance(detail, dict) and any(
                    field in detail for field in ('offerEvidence', 'offerEvidenceStatus', 'offerTerms')):
                # A product may have no separate rate conditions. Preserve a
                # broken envelope too, so it cannot become a legacy match.
                from deposit_offer_evidence import bindings
                digest, _ = bindings(detail, digest, None, None)
                sources[key] = {'sha256': digest, 'offerDetail': detail}
                continue
            if digest:
                conditions = detail['rateConditions']
                tier_pointers = defaultdict(set)
                for entry in conditions['entries']:
                    if not isinstance(entry, dict):
                        continue
                    rate_index = entry.get('rateIndex')
                    family = entry.get('rateFamily')
                    if type(rate_index) is int and rate_index > 0 and family in ('lending', 'deposit'):
                        pointer = entry.get('rateSourcePointer')
                        tier_pointers[family, rate_index].add(pointer if isinstance(pointer, str) else None)
                bound_tiers = {tier for tier, pointers in tier_pointers.items() if
                               pointers == {f'/data/{tier[0]}Rates/{tier[1] - 1}'}}
                sources[key] = {'sha256': digest, 'boundTiers': bound_tiers}
        return sources, source['sha256']
    except (ValueError, KeyError, TypeError, OSError, EOFError, zlib.error, subprocess.TimeoutExpired):
        return {}, None


def bank_checks(products, observed, day, index):
    register = json.loads(fetch(REGISTER, 'x-v: 2', 'x-min-v: 2'))
    brands = financial_brands(register['data'])
    groups = defaultdict(list)
    for key, rows in products.items():
        groups[rows[0]['provider'], key[0]].append(key)
    keys = set(observed)
    for candidates in groups.values():
        keys.add(sorted(candidates)[date.fromisoformat(day).toordinal() % len(candidates)])
    tcu_keys = {key for key, rows in products.items() if key[0] == 'Savings' and rows[0]['provider'] == 'Traditional Credit Union'
                and rows[0]['product_id'] in TCU_ACCOUNTS}
    keys.update(tcu_keys)
    disclosures = current_disclosures(fetch) if tcu_keys else {}
    jobs = [(s, products[s, k]) for s, k in sorted(keys)]
    sources, details_sha = edition_product_sources(index, day, jobs)
    def check(job):
        evidence = sources.get(job[1][0]['product_key'], {})
        return bank_receipt(job, brands, evidence.get('sha256'), details_sha, disclosures,
                            evidence.get('boundTiers'), offer_detail=evidence.get('offerDetail'))

    with ThreadPoolExecutor(max_workers=6) as pool:
        return list(pool.map(check, jobs))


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
    result.update(checkpoints=[], sectionCoverage={})
    steps = {s['name']: s for s in report['steps'] if s.get('session')}
    observed = set()
    launch = market_launch_checkpoint(directory, steps)
    if launch is not None:
        result['marketLaunch'] = launch
    checkpoints = rate_checkpoint_plan(steps)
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
    result['retailCheckedAt'] = datetime.now(timezone.utc).isoformat()
    result['retail'] = retail_checks(products)
    result['movements'] = movement_receipts(result['checkpoints'], index, {k:v.get('deviceDay') for k,v in steps.items()}, products)
    result['bankCheckedAt'] = datetime.now(timezone.utc).isoformat()
    try:
        result['banks'] = bank_checks(products, observed, day, index)
    except Exception as error:
        result['banks'] = []
        result['bankError'] = str(error)
    corroborate_payment_conflicts(result['banks'], result['retail'])
    rows = [r for c in result['checkpoints'] for r in c['rows']]
    bank_counts = Counter()
    for b in result['banks']:
        bank_counts.update(b.get('counts', {}))
    result['missingBalanceBandCount'] = sum(len(bank.get('missingBalanceBands', [])) for bank in result['banks'])
    states = Counter(m['state'] for m in result['movements'])
    result.update(rowStates=dict(Counter(r['state'] for r in rows)), movementStates=dict(states),
                  bankRowStates=dict(bank_counts), bankProductStates=dict(Counter(b['state'] for b in result['banks'])))
    retail = Counter()
    for page in result['retail']:
        retail.update(page.get('counts', {}))
    result['retailStates'] = dict(retail)
    if any(b.get('offerComparison') in ('invalid', 'differs') or b.get('bankBandErrors') for b in result['banks']):
        result['outcome'] = 'findings'
    elif retail['retail_rate_differs'] or retail['payment_frequency_differs'] or any(c['errors'] for c in result['checkpoints']) or (bound and states['movement_differs']) or bank_counts['value_absent'] or bank_counts['payment_frequency_differs'] or bank_counts['retail_scope_differs'] or any(
            q['state'] == 'detail_differs' for q in result['quotes']):
        result['outcome'] = 'findings'
    elif (result['missingBalanceBandCount'] or not bound or not result['banks'] or retail['unverified'] or any(p.get('error') or p.get('missingProducts') for p in result['retail']) or
          any(q['state'] != 'matched' for q in result['quotes']) or any(r['state'] != 'matched' for r in rows) or any(b['state'] != 'read' for b in result['banks']) or
          bank_counts['unmatched_scope'] or bank_counts['source_unit_unverified'] or bank_counts['source_payment_conflict'] or
          bank_counts['source_payment_unverified'] or bank_counts['retail_scope_unverified'] or states['history_unavailable'] or states['best_tier_conditions_changed']):
        result['outcome'] = 'incomplete'
    else:
        result['outcome'] = 'sample_matched'
    if launch is not None and launch['errors']:
        # A bad initial route must remain a finding, not a skipped quote.
        result['outcome'] = 'findings'


def log_bank_findings(banks):
    providers = defaultdict(Counter)
    examples = {}
    occurrences = Counter()
    for bank in banks:
        key = (bank['section'], bank['provider'])
        counts = bank.get('counts', {}) if bank['state'] == 'read' else {bank['state']: 1}
        providers[key].update({name: n for name, n in counts.items() if n and name != 'value_present'})
        for diff in bank.get('differences', []):
            label = (*key, diff['state'], diff.get('paymentReason'))
            occurrences[label] += 1
            examples.setdefault(label, {field: diff.get(field) for field in ('published', 'payment', 'term')})
    for (section, provider), counts in sorted(providers.items(), key=lambda item: -sum(item[1].values()))[:40]:
        if counts:
            print(json.dumps(dict(section=section, provider=provider, states=counts)))
    for (section, provider, state, reason), n in occurrences.most_common(30):
        print(json.dumps(dict(section=section, provider=provider, state=state, rows=n,
                              paymentReason=reason, **examples[section, provider, state, reason])))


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
    log_bank_findings(result.get('banks', []))
