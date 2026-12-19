"""Read immutable AR-local editions and independently query registered bank CDR endpoints."""
import gzip
import hashlib
import io
import ipaddress
import socket
import json
import re
import subprocess
import time
from collections import defaultdict
from decimal import Decimal, InvalidOperation
from urllib.parse import quote, urlsplit

from tcu_disclosures import compare_tier
from cdr_rate_terms import payment_agrees, payment_identity, payment_state, published_term, structured_payment

DELIVERY = 'https://ar-app-data.jkokavec.workers.dev/v1/release/'
REGISTER = 'https://api.cdr.gov.au/cdr-register/v1/all/data-holders/brands/summary'
MAX_BYTES = 8 * 1024 * 1024
# Dual-schema details carry both product representations. Match the publisher's
# compressed budget and Android's payloadUtf8 inflation ceiling for this file only.
DETAILS_MAX_BYTES = 12 * 1024 * 1024
DETAILS_MAX_INFLATED_BYTES = 192 * 1024 * 1024
DETAILS_URL = re.compile(re.escape(DELIVERY) +
                         r'app-payload-([0-9]{4}-[0-9]{2}-[0-9]{2})-r[0-9]{6}/details-\1-[a-f0-9]{12}\.json\.gz')
MAX_REGISTER_CANDIDATES = 3
FETCH_ATTEMPTS = 3
TRANSIENT_HTTP = frozenset({429, 502, 503})


def _curl_http_status(stderr):
    for line in reversed(stderr.splitlines()):
        if line.startswith(b'http_status='):
            try:
                return int(line.split(b'=', 1)[1])
            except ValueError:
                return None
    return None


def _curl_error(stderr):
    lines = [line.decode(errors='replace') for line in stderr.splitlines() if not line.startswith(b'http_status=')]
    return '\n'.join(lines).strip()[:220]


def published_source_digest(detail):
    conditions = detail.get('rateConditions') if isinstance(detail, dict) else None
    if not isinstance(conditions, dict) or conditions.get('schemaVersion') != 1:
        return None
    entries, digest = conditions.get('entries'), conditions.get('sourceSha256')
    return digest if isinstance(entries, list) and entries and isinstance(digest, str) and re.fullmatch(r'[0-9a-f]{64}', digest) else None


def fetch(url, *headers, public_bank=False, product_probe=False):
    details = not public_bank and not product_probe and DETAILS_URL.fullmatch(url)
    limit = DETAILS_MAX_BYTES if details else MAX_BYTES
    seconds = 60 if details else 25
    cmd = ['curl', '--silent', '--show-error', '--fail', '--proto', '=https',
           '--connect-timeout', '12', '--max-time', str(seconds), '--max-filesize', str(limit)]
    if public_bank:
        host = urlsplit(url).hostname
        addresses = [ipaddress.ip_address(entry[4][0]) for entry in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)]
        if not addresses or any(not ip.is_global or ip.is_multicast for ip in addresses):
            raise ValueError('Register endpoint does not resolve exclusively to public addresses')
        # Direct HTTPS with the validated IP pinned while TLS checks the registered name.
        ip = next((ip for ip in addresses if ip.version == 4), addresses[0])
        address = str(ip) if ip.version == 4 else f'[{ip}]'
        cmd.extend(['--noproxy', '*', '--resolve', f'{host}:443:{address}'])
    # Always record the HTTP status so DELIVERY 502/503/429 can be retried and
    # product probes can distinguish a confirmed 404 from other curl failures.
    cmd.extend(['--write-out', '%{stderr}\nhttp_status=%{http_code}'])
    for header in headers:
        cmd.extend(['-H', header])
    for attempt in range(FETCH_ATTEMPTS):
        result = subprocess.run([*cmd, '--', url], capture_output=True, timeout=seconds + 5)
        status = _curl_http_status(result.stderr)
        if product_probe:
            if result.returncode == 22 and status == 404:
                return None
            if result.returncode == 0 and status != 200:
                raise ValueError('Unexpected product response status')
        if result.returncode == 0:
            if len(result.stdout) > limit:
                raise ValueError('Response exceeds download limit')
            return result.stdout
        if status in TRANSIENT_HTTP and attempt + 1 < FETCH_ATTEMPTS:
            time.sleep(0.5 * (2 ** attempt))
            continue
        raise ValueError(_curl_error(result.stderr) or f'curl {result.returncode}')


def verified(data, digest):
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError('Published SHA-256 differs from downloaded bytes')
    return data


def edition(index, day, asset_key='core'):
    head = index['revision_heads'][day]
    tag = f'app-payload-{day}-r{head["revision"]:06d}'
    canonical = f'https://github.com/yanniedog/AR-local/releases/download/{tag}/'
    if head['manifest_url'] != canonical + 'manifest.json':
        raise ValueError('Unbound archive revision')
    manifest = json.loads(verified(fetch(DELIVERY + tag + '/manifest.json'), head['manifest_sha256']))
    asset = manifest['files'][asset_key]
    if (manifest['run_date'] != day or manifest['tag'] != tag or
            not re.fullmatch(r'[\w.-]+\.json\.gz', asset['name']) or asset['url'] != canonical + asset['name']):
        raise ValueError(f'Unbound {asset_key} asset')
    url = DELIVERY + tag + '/' + asset['name']
    is_details = asset_key == 'details' and DETAILS_URL.fullmatch(url)
    compressed_limit = DETAILS_MAX_BYTES if is_details else MAX_BYTES
    inflated_limit = DETAILS_MAX_INFLATED_BYTES if is_details else 64 * 1024 * 1024
    if type(asset['bytes']) is not int or not 0 < asset['bytes'] <= compressed_limit:
        raise ValueError(f'Invalid {asset_key} size')
    compressed = verified(fetch(url), asset['sha256'])
    if len(compressed) != asset['bytes']:
        raise ValueError(f'Invalid {asset_key} size')
    with gzip.GzipFile(fileobj=io.BytesIO(compressed)) as stream:
        data = stream.read(inflated_limit + 1)
    if len(data) > inflated_limit:
        raise ValueError(f'Invalid {asset_key} size')
    content = json.loads(data)
    if content['run_date'] != day:
        raise ValueError(f'Wrong {asset_key} observation date')
    return content, {'tag': tag, 'sha256': asset['sha256'], 'url': asset['url']}


def normal(value):
    return ' '.join(value.casefold().split())


def number(value):
    if value is None or not re.fullmatch(r'\d+(?:\.\d+)?', str(value)):
        return None
    return Decimal(str(value))


def financial_brands(records):
    """Index the published provider directory without inferring an ambiguous holder."""
    groups = defaultdict(list)
    for brand in records:
        if not set(brand['industries']).intersection({'banking', 'non-bank-lending'}):
            continue
        # AR-local sanitizes reserved filename characters when allocating provider directories.
        directory = re.sub(r'[<>:"/\\|?*\x00-\x1f]', '_', brand['brandName'].strip()).strip(' .')
        if directory:
            groups[normal(directory)].append(brand)
    aliases = defaultdict(list)
    for directory, holders in groups.items():
        if len(holders) < 2:
            continue
        for brand in holders:
            uri = brand.get('productBaseUri') or brand.get('publicBaseUri')
            if not isinstance(uri, str):
                continue
            try:
                host = urlsplit(uri).hostname
            except (TypeError, ValueError):
                continue
            if host:
                aliases[directory + '_' + host.replace('.', '_')].append(brand)
    for alias, holders in aliases.items():
        groups[alias].extend(holders)
    return groups


def single_product_term_months(product, rows, entries):
    """A single untiered rate can inherit an explicit, unambiguous product maturity."""
    if len(rows) != 1 or len(entries) != 1:
        return None
    row, entry = rows[0], entries[0]
    if (published_term(row.get('term')) or row.get('balance_min') is not None or row.get('balance_max') is not None or
            entry.get('additionalValue') or entry.get('additionalInfo') or entry.get('additionalInfoUri') or entry.get('tiers') or
            not structured_payment(entry) or not row.get('interest_payment') or row['interest_payment'] == 'unknown'):
        return None
    if any(c.get('constraintType') not in ('MIN_BALANCE', 'MAX_BALANCE') for c in product.get('constraints', [])):
        return None
    name = product.get('name')
    description = product.get('description')
    if not isinstance(name, str) or not isinstance(description, str) or name != row.get('product_name'):
        return None
    term = re.fullmatch(r'Term deposit ([1-9]\d*) months?', name, re.IGNORECASE)
    disclosure = re.fullmatch(r'Term deposit maturing in ([1-9]\d*) months?\.?', description, re.IGNORECASE)
    if term and disclosure and term[1] == disclosure[1] and number(row.get('term_months')) == int(term[1]):
        return int(term[1])
    return None


def _deposit_bounds(low, high):
    lower, upper = number(low), number(high)
    if lower is None or upper is None or lower > upper:
        return None
    return lower, upper


def missing_whole_balance_bands(rows, entries):
    """Describe missing exact bands without granting a successful price match.

    A bank may give one rate several ranges. A single matching range never
    demonstrates that the remaining ranges made it into the app. This checks
    only bounded, disjoint whole-balance tiers of the same product and term.
    """
    published = set()
    for row in rows:
        band = _deposit_bounds(row.get('balance_min'), row.get('balance_max'))
        term = published_term(row.get('term'))
        if band and term and row.get('rate_type'):
            published.add((row['rate_type'], term, row.get('currency'), band))

    missing = []
    for index, entry in enumerate(entries, 1):
        tiers = entry.get('tiers')
        term = published_term(entry.get('additionalValue'))
        if (not isinstance(tiers, list) or len(tiers) < 2 or not term
                or entry.get('depositRateType') != 'FIXED'):
            continue
        bands = [_deposit_bounds(t.get('minimumValue'), t.get('maximumValue')) for t in tiers
                 if isinstance(t, dict) and t.get('unitOfMeasure') == 'DOLLAR'
                 and t.get('rateApplicationMethod') == 'WHOLE_BALANCE']
        if len(bands) != len(tiers) or None in bands:
            continue
        ordered = sorted(bands)
        if any(left[1] >= right[0] for left, right in zip(ordered, ordered[1:])):
            continue
        for position, band in enumerate(bands, 1):
            if ('FIXED', term, entry.get('currency'), band) not in published:
                missing.append(dict(sourceRate=index, sourceBand=position, term=term,
                                    currency=entry.get('currency'), balanceMin=str(band[0]),
                                    balanceMax=str(band[1])))
    return missing


def same_deposit_band(item, entry):
    tiers = entry.get('tiers', [])
    if not isinstance(tiers, list) or any(not isinstance(t, dict) for t in tiers):
        return False

    def bound(value):
        return None if isinstance(value, str) and not value.strip() else value

    bounds = tuple(bound(item.get(key)) for key in ('balance_min', 'balance_max'))
    dollar = [t for t in tiers if t.get('unitOfMeasure') == 'DOLLAR']
    duration = [t for t in tiers if t.get('unitOfMeasure') in ('MONTH', 'DAY')]
    if len(dollar) + len(duration) != len(tiers) or len(duration) > 1:
        return False
    if duration:
        from cdr_rate_terms import _term_units
        time = duration[0]
        units = _term_units(published_term(item.get('term')))
        pos = 0 if time['unitOfMeasure'] == 'MONTH' else 1
        if not units or units[1 - pos] or not units[pos]:
            return False
        low = number(time.get('minimumValue'))
        high = number(time.get('maximumValue'))
        if (low is None or units[pos] < low or
                ('maximumValue' in time and (high is None or high < units[pos]))):
            return False
    if not dollar:
        return bounds == (None, None)
    if bounds == (None, None):
        return False
    matched = 0
    for tier in dollar:
        source = tuple(bound(tier.get(key)) for key in ('minimumValue', 'maximumValue'))
        if any(key in tier and value is None for key, value in zip(('minimumValue', 'maximumValue'), source)):
            continue
        if not all((a is None and b is None) or (number(a) is not None and number(a) == number(b))
                   for a, b in zip(bounds, source)):
            continue
        if 'currency' in tier and (
                not currency_compatible(item, tier)
                or ('currency' in entry and tier.get('currency') != entry.get('currency'))):
            continue
        if None in source or number(source[0]) <= number(source[1]):
            matched += 1
    return matched == 1


def published_source_tier(row):
    """CDR array position for a published row, including an expanded sibling band."""
    value = row.get('source_rate_index', row.get('rate_index'))
    return value if type(value) is int and value > 0 else None


def currency_compatible(item, entry):
    # An omitted bank currency permits a price comparison only. The receipt
    # keeps the financial scope unverified until currency is corroborated.
    if 'currency' not in entry:
        return True
    currency = entry['currency']
    return (isinstance(currency, str) and bool(re.fullmatch(r'[A-Z]{3}', currency))
            and currency == item.get('currency'))


def matching_rates(section, item, entries, payment=True, product_term_months=None):
    """Bank rates in the published row's rate family and term. With payment, a term deposit
    rate must also not contradict the published interest cadence."""
    candidates = []
    term = published_term(item.get('term'))
    if section == 'TD' and not term and product_term_months is None:
        return []
    for index, entry in enumerate(entries):
        if entry.get('lendingRateType', entry.get('depositRateType')) != item.get('rate_type'):
            continue
        if any(item.get(key) and item[key] != entry.get(field)
               for key, field in [('loan_purpose', 'loanPurpose'), ('repayment_type', 'repaymentType')]):
            continue
        if term and published_term(entry.get('additionalValue')) != term:
            continue
        if section == 'TD' and (not same_deposit_band(item, entry)
                                or not currency_compatible(item, entry)):
            continue
        payment_term = term or (f'P{product_term_months}M' if product_term_months is not None else None)
        if payment and section == 'TD' and payment_agrees(entry, item.get('interest_payment'), payment_term) is False:
            continue
        candidates.append((index, entry))
    return candidates


def registered_product_index(brands, provider):
    matches = brands.get(normal(provider), [])
    if len(matches) != 1:
        return None, 'register_brand_unresolved'
    return product_index(matches[0])


def product_index(brand):
    endpoint = brand.get('productBaseUri')
    if not endpoint:
        return None, 'register_product_endpoint_unavailable'
    if not isinstance(endpoint, str):
        return None, 'invalid_register_endpoint'
    try:
        base = urlsplit(endpoint)
    except ValueError:
        return None, 'invalid_register_endpoint'
    if (base.scheme != 'https' or not base.hostname or not re.fullmatch(r'[a-z0-9.-]+', base.hostname) or
            base.netloc.lower() not in (base.hostname, base.hostname + ':443') or base.query or base.fragment or
            'identity' in base.path.lower().split('/')):
        return None, 'invalid_register_endpoint'
    root = base.geturl().rstrip('/')
    if not root.endswith('/cds-au/v1/banking/products'):
        if not root.endswith('/cds-au/v1'):
            root += '/cds-au/v1'
        root += '/banking/products'
    return root, None


def ambiguous_product_body(row, candidates, digest):
    # Resolve only when exactly one registered holder serves the published bytes and
    # every alternative explicitly lacks the product. An outage or changed body is inconclusive.
    if not 2 <= len(candidates) <= MAX_REGISTER_CANDIDATES or not isinstance(digest, str) or not re.fullmatch(r'[0-9a-f]{64}', digest):
        return None
    roots = [product_index(brand)[0] for brand in candidates]
    if None in roots or len({urlsplit(root).hostname.rstrip('.') for root in roots}) != len(roots):
        return None
    match = None
    others = []
    for root in roots:
        url = root + '/' + quote(row['product_id'], safe='')
        body = fetch(url, 'x-v: 7', 'x-min-v: 3', 'Accept: application/json', public_bank=True, product_probe=True)
        if body is None:
            others.append(url)
        elif match is not None or hashlib.sha256(body).hexdigest() != digest:
            return None
        else:
            match = (url, body)
    if match:
        return (*match, others)
    return None


def source_tier_set(indices, known, sets):
    # The raw digest and one-based indices address exact elements of this bank
    # response. Retain each set once, including an empty set for no scope.
    key = tuple(indices)
    if key not in known:
        spans = []
        for index in key:
            if spans and spans[-1][1] == index - 1:
                spans[-1][1] = index
            else:
                spans.append([index, index])
        known[key] = len(sets)
        sets.append(spans)
    return known[key]


def _signed_number(value):
    if isinstance(value, bool) or not isinstance(value, (int, float, Decimal, str)):
        return None
    text = value.strip() if isinstance(value, str) else str(value)
    if not re.fullmatch(r'[+-]?[0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]{1,4})?', text):
        return None
    try:
        parsed = Decimal(text)
    except InvalidOperation:
        return None
    return parsed if parsed.is_finite() else None


def _bank_band_errors(entries):
    """Report the bank's own limits, independent of any app-to-source join."""
    for i, entry in enumerate(entries):
        tiers = entry.get('tiers', [])
        path = f'/data/depositRates/{i}/tiers'
        if not isinstance(tiers, list):
            yield dict(pointer=path, reason='invalid_tier_list')
            continue
        for j, tier in enumerate(tiers):
            if not isinstance(tier, dict) or tier.get('unitOfMeasure') != 'DOLLAR':
                continue
            low, high = _signed_number(tier.get('minimumValue')), _signed_number(tier.get('maximumValue'))
            if low is not None and high is not None and high < low:
                yield dict(pointer=f'{path}/{j}', reason='maximum_below_minimum',
                           minimum=str(low), maximum=str(high))


def _deposit_occurrences(detail, body, digest, published, rows, *, trace_null_tiers=False):
    """The full offered schedule must agree before using any occurrence by position."""
    from deposit_offer_evidence import bindings
    data = json.loads(body, parse_float=Decimal)['data']
    expected, receipts = bindings(detail, published_source_digest(detail), data, digest,
                                  trace_null_tiers=trace_null_tiers)
    published_indexes = [row.get('rate_index') for row in rows]
    indexes = [published_source_tier(row) for row in rows]
    if (not receipts or any(type(i) is not int or i <= 0 for i in published_indexes)
            or len(set(published_indexes)) != len(published_indexes)
            or any(i not in receipts for i in indexes)):
        return 'invalid', {}
    if trace_null_tiers:
        return 'invalid', {i: receipts[i]['rateSourcePointer'] for i in dict.fromkeys(indexes)
                           if receipts[i]['state'] == 'sibling_position_only'}
    if expected != published:
        return 'invalid', {}
    if expected != digest:
        return 'unverified', {}
    if any(proof['state'] != 'matches' for proof in receipts.values()):
        return 'differs', {}
    return 'matches', {i: receipts[i]['rateSourcePointer'] for i in dict.fromkeys(indexes)}


def bank_receipt(job, brands, source_digest=None, details_sha=None, disclosures=None, bound_tiers=None, *,
                 offer_detail=None):
    section, rows = job
    row = rows[0]
    receipt = dict(section=section, provider=row['provider'], product=row['product_key'])
    invalid = offer_detail is not None and not source_digest
    if invalid:
        unavailable = (offer_detail.get('offerEvidenceStatus') == 'retained_source_unavailable'
                       and 'offerEvidence' not in offer_detail and 'offerTerms' not in offer_detail)
        if unavailable:
            return {**receipt, 'state': 'published_offer_unavailable', 'detailsSha256': details_sha}
        receipt.update(offerComparison='invalid', detailsSha256=details_sha)
    root, error = registered_product_index(brands, row['provider'])
    try:
        if error == 'register_brand_unresolved' and source_digest:
            match = ambiguous_product_body(row, brands.get(normal(row['provider']), []), source_digest)
            if not match:
                return {**receipt, 'state': error}
            url, body, others = match
            receipt.update(url=url, sourceSha256=source_digest, detailsSha256=details_sha, otherCandidate404s=others)
        elif error:
            return {**receipt, 'state': error}
        else:
            url = root + '/' + quote(row['product_id'], safe='')
            receipt['url'] = url
            body = fetch(url, 'x-v: 7', 'x-min-v: 3', 'Accept: application/json', public_bank=True)
        observed_sha = hashlib.sha256(body).hexdigest()
        receipt.update(bankResponseSha256=observed_sha, coreUpdated=row.get('last_updated'))
        if source_digest:
            receipt.update(publishedSourceSha256=source_digest, detailsSha256=details_sha,
                           sourceComparison='same_bytes' if source_digest == observed_sha else 'different_bytes')
        else:
            receipt['sourceComparison'] = 'published_digest_unavailable'
        product = json.loads(body)['data']
        if product['productId'] != row['product_id'] or product.get('productCategory') != row['category']:
            return {**receipt, 'state': 'product_identity_unresolved'}
        field = 'lendingRates' if section == 'Mortgage' else 'depositRates'
        entries = product.get(field)
        if not entries:
            return {**receipt, 'state': 'no_bank_rates'}
        if not isinstance(entries, list) or any(not isinstance(e, dict) for e in entries):
            return {**receipt, 'state': 'bank_response_unavailable', 'error': 'malformed rate array'}
        updated = product.get('lastUpdated')
        receipt.update(bankUpdated=updated, sourceField=field)
        if field == 'depositRates':
            issues = list(_bank_band_errors(entries))
            if issues:
                receipt['bankBandErrors'] = issues
        if invalid:
            if field == 'depositRates' and any(issue['reason'] == 'invalid_tier_list' for issue in issues):
                _, siblings = _deposit_occurrences(offer_detail, body, observed_sha, source_digest, rows,
                                                   trace_null_tiers=True)
                if siblings:
                    receipt.update(verifiedSiblingPointers=list(siblings.values()),
                                   publishedSourceSha256=observed_sha, sourceComparison='same_bytes')
            return {**receipt, 'state': 'published_offer_invalid'}
        pointers = {}
        if offer_detail is not None:
            comparison, pointers = _deposit_occurrences(offer_detail, body, observed_sha, source_digest, rows)
            receipt['offerComparison'] = comparison
            if comparison in ('invalid', 'differs'):
                return {**receipt, 'state': 'published_offer_' + comparison}
            bound_tiers = {('deposit', index) for index in pointers}
        product_term = single_product_term_months(product, rows, entries) if section == 'TD' else None
        if product_term is not None:
            receipt['productTermEvidence'] = {'months': product_term, 'name': product['name'],
                                              'description': product['description']}
        counts, cdr_counts = {}, {}
        differences = []
        observations, tier_sets, known_sets = [], [], {}
        for item in rows:
            # Compare values in the same rate family and CDR fixed term. Position alone
            # cannot identify a tier across editions. A match proves value presence only.
            # The cadence is checked separately so a rate paid on another cadence is not reported as absent.
            scope = matching_rates(section, item, entries, payment=False, product_term_months=product_term)
            tier = published_source_tier(item)
            family = 'lending' if section == 'Mortgage' else 'deposit'
            if (observed_sha == source_digest and bound_tiers and tier and (family, tier) in bound_tiers):
                # A condition entry pins this released tier to an array element
                # in these exact bank bytes. Another offer cannot supply its value.
                scope = [(i, entry) for i, entry in scope if i == tier - 1]
            published = number(item['rate'])
            comparison = item.get('comparison_rate')
            priced_scope = [(i, entry) for i, entry in scope if number(entry.get('rate')) == published and
                            (comparison in (None, '') or number(entry.get('comparisonRate')) == number(comparison))]
            prices = [entry for _, entry in priced_scope]
            unit_proof = compare_tier(item, scope, disclosures) if disclosures and section == 'Savings' and product.get('name') == item.get('product_name') else None
            if scope and any((number(entry.get(field)) or 0) > 1 for _, entry in scope for field in ('rate', 'comparisonRate')):
                state = 'source_unit_unverified'
            elif published is None or not scope:
                state = 'unmatched_scope'
            elif (section == 'TD' and item.get('currency')
                  and any('currency' not in entry for _, entry in (priced_scope or scope))):
                state = 'unmatched_scope'
                receipt.setdefault('currencyUnverified', []).append({
                    'tier': tier, 'publishedCurrency': item['currency'],
                    'reason': 'bank_currency_omitted',
                    'comparableOrdinals': [i + 1 for i, entry in scope if 'currency' not in entry],
                    'matchingPriceOrdinals': [i + 1 for i, entry in priced_scope if 'currency' not in entry],
                })
            elif not prices:
                state = 'value_absent'
            elif section != 'TD':
                state = 'value_present'
            else:
                term = item.get('term') or (f'P{product_term}M' if product_term else None)
                states = {payment_state(entry, item.get('interest_payment'), term) for entry in prices}
                if len(states) > 1 or len({payment_identity(entry) for entry in prices}) > 1:
                    state = 'source_payment_unverified'
                    payment_reason = 'same_price_candidates_disagree'
                else:
                    state = states.pop()
                    if state == 'source_payment_conflict':
                        payment_reason = 'bank_maturity_type_conflicts_with_interval'
                    elif item.get('interest_payment') in (None, '', 'unknown'):
                        payment_reason = 'published_cadence_unknown'
                    else:
                        payment_reason = 'bank_cadence_unresolved'
            cdr_state = state
            cdr_counts[cdr_state] = cdr_counts.get(cdr_state, 0) + 1
            if unit_proof:
                receipt.setdefault('retailUnitEvidence', []).append(unit_proof)
                state = unit_proof['state']
            if state in ('value_absent', 'payment_frequency_differs', 'source_payment_conflict', 'source_payment_unverified'):
                differences.append({'state': state, 'tier': item.get('rate_index'), 'published': item['rate'],
                                    'comparison': comparison, 'term': item.get('term'), 'termMonths': item.get('term_months'),
                                    'payment': item.get('interest_payment'), 'coreUpdated': item.get('last_updated'),
                                    'balanceMin': item.get('balance_min'), 'balanceMax': item.get('balance_max'),
                                    'currency': item.get('currency'),
                                    **({'paymentReason': payment_reason} if state in
                                       ('source_payment_conflict', 'source_payment_unverified') else {}),
                                    'bankValues': [[i, x.get('rate'), x.get('comparisonRate'), structured_payment(x),
                                                    x.get('applicationType'), x.get('applicationFrequency')] for i, x in scope]})
            observations.append({
                'tier': tier, 'rateType': item.get('rate_type'), 'fraction': item['rate'], 'comparisonFraction': comparison,
                **({'rateSourcePointer': pointers[tier]} if pointers else {}),
                'term': item.get('term'), 'payment': item.get('interest_payment'), 'cdrState': cdr_state,
                'scope': source_tier_set((i + 1 for i, _ in scope), known_sets, tier_sets),
                'samePrice': source_tier_set((i + 1 for i, _ in priced_scope), known_sets, tier_sets),
            })
            counts[state] = counts.get(state, 0) + 1
        if section == 'TD':
            gaps = missing_whole_balance_bands(rows, entries)
            if gaps:
                receipt['missingBalanceBands'] = gaps
        if counts != cdr_counts:
            receipt['cdrCounts'] = cdr_counts
        product_state = 'source_revision_changed' if receipt.get('offerComparison') == 'unverified' else 'read'
        return {**receipt, 'state': product_state, 'counts': counts, 'differences': differences,
                'sourceTierRanges': tier_sets, 'tierObservations': observations}
    except (ValueError, ArithmeticError, KeyError, TypeError, OSError, subprocess.TimeoutExpired) as error:
        return {**receipt, 'state': 'bank_response_unavailable', 'error': str(error)[:220]}
