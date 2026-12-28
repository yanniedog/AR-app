"""Independently quoted TCU percentages, bound to the current official brochures."""
from decimal import Decimal
from hashlib import sha256
from html.parser import HTMLParser
import re
import subprocess

INDEX = 'https://tcu.com.au/interest-fees-and-charges/'
BASE = 'https://tcu.com.au/wp-content/uploads/'
DOCUMENTS = {
    'personal': (BASE + '2025/10/Savings-and-Investment-accounts-IFC-v26-011125.pdf',
                 '9b8019b09b8ef50ea46a4057b28b0430dfc73346b38053e4546eaff4197dd5e2'),
    'business': (BASE + '2026/05/Business-Account-IFC-11-1703.pdf',
                 'c81d1618752f1837b9a176152b74e56de77e61365ab6f949fdc0c8e27e944d8a'),
}
# Page 2 of each brochure. Business upper endpoints are printed in whole dollars.
BUSINESS = [('0', '19999', '0.01'), ('20000', '49999', '0.25'), ('50000', '99999', '0.50'),
            ('100000', '249999', '1.00'), ('250000', '499999', '2.00'), ('500000', None, '2.25')]
EVERYDAY = [('0', '999.99', '0.01'), ('1000', None, '2.00')]
ACCOUNTS = {
    'TCU001': ('S1 Everyday Account', 'personal', 'PER_TIER', EVERYDAY),
    'TCU002': ('S2 Budget Account', 'personal', 'PER_TIER', EVERYDAY),
    'TCU003': ('S3 Christmas Club Account', 'personal', 'WHOLE_BALANCE', [('0', '999.99', '1.00'), ('1000', None, '2.25')]),
    'TCU004': ('S4 Family/Clan/Group Account', 'personal', 'WHOLE_BALANCE', [('0', '9999.99', '0.01'), ('10000', None, '2.25')]),
    'TCU006': ('S6 Student Account', 'personal', 'PER_TIER', EVERYDAY),
    'TCU009': ('S9 Child account', 'personal', 'PER_TIER', EVERYDAY),
    'TCU0024': ('S24 Business Transaction Account', 'business', 'WHOLE_BALANCE', BUSINESS),
    'TCU0028': ('S28 Benevolent Account', 'business', 'WHOLE_BALANCE', BUSINESS),
}


class PdfLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = set()

    def handle_starttag(self, tag, attrs):
        href = dict(attrs).get('href') or ''
        if tag == 'a' and '.pdf' in href.casefold():
            self.urls.add(href)


def current_disclosures(fetch):
    parser = PdfLinks()
    try:
        parser.feed(fetch(INDEX).decode('utf-8'))
    except (ValueError, OSError, subprocess.TimeoutExpired):
        return {}
    # Additional or superseding linked rate documents require a fresh reading.
    expected = {url for url, _ in DOCUMENTS.values()} | {BASE + '2021/10/Loan-Interest-Fees-and-charges-Version-2-05102021.pdf'}
    if parser.urls != expected:
        return {}
    result = {}
    for kind, (url, digest) in DOCUMENTS.items():
        try:
            if sha256(fetch(url)).hexdigest() == digest:
                result[kind] = {'url': url, 'sha256': digest, 'page': 2}
        except (ValueError, OSError, subprocess.TimeoutExpired):
            continue
    return result


def amount(value):
    if not re.fullmatch(r'(?:\d+(?:\.\d+)?|\.\d+)', str(value)):
        return None
    return Decimal(str(value))


def compare_tier(row, entries, documents):
    """Independently bind the quoted percent; report mismatches and open/rounded boundaries."""
    account = ACCOUNTS.get(row.get('product_id'))
    if (not account or row.get('provider') != 'Traditional Credit Union' or row.get('category') != 'TRANS_AND_SAVINGS_ACCOUNTS'
            or row.get('product_name') != account[0] or account[1] not in documents or row.get('rate_type') != 'VARIABLE'):
        return None
    rate = amount(row.get('rate'))
    floor, ceiling = amount(row.get('balance_min')), amount(row.get('balance_max'))
    if rate is None or floor is None or ceiling is None:
        return None
    # Tie the CDR number to exactly one balance tier and application method.
    matching = []
    for _, entry in entries:
        tiers = entry.get('tiers') or []
        if len(tiers) != 1 or entry.get('depositRateType') != 'VARIABLE' or entry.get('applicabilityConditions'):
            continue
        tier = tiers[0]
        if (not tier.get('applicabilityConditions') and tier.get('unitOfMeasure') == 'DOLLAR' and tier.get('rateApplicationMethod') == account[2] and
                amount(tier.get('minimumValue')) == floor and amount(tier.get('maximumValue')) == ceiling):
            matching.append(entry)
    quoted = [band for band in account[3] if amount(band[2]) == rate * 100]
    if len(matching) != 1 or len(quoted) != 1 or amount(matching[0].get('rate')) != rate * 100:
        return None
    lo, hi, percent = quoted[0]
    state = 'value_present'
    if floor != amount(lo):
        state = 'retail_scope_differs'
    elif hi is None:
        # The disclosure says "and over". An explicit numeric CDR maximum of
        # zero does not independently establish an open end.
        state = 'retail_scope_unverified' if ceiling == 0 else 'retail_scope_differs'
    elif ceiling != amount(hi):
        state = ('retail_scope_unverified' if account[1] == 'business' and
                 ceiling == amount(hi) + Decimal('0.99') else 'retail_scope_differs')
    return {**documents[account[1]], 'tier': row.get('rate_index'), 'quotedPercent': percent,
            'retailMinimum': lo, 'retailMaximum': hi, 'cdrMinimum': str(floor), 'cdrMaximum': str(ceiling),
            'publishedFraction': str(rate), 'state': state}


def published_balance_scope(row, product, raw_sha, raw_url, edition, unique_tiers):
    """Separate published balance-scope provenance; never a generic source digest.

    Bind only a known TCU savings tier to exact current raw bytes and its own
    pointer. This is not a retail authority or an eligibility/price decision.
    """
    account = ACCOUNTS.get(row.get('product_id'))
    if (not account or row.get('provider') != 'Traditional Credit Union'
            or row.get('category') != 'TRANS_AND_SAVINGS_ACCOUNTS'
            or row.get('product_name') != account[0] or row.get('rate_type') != 'VARIABLE'):
        return None
    tier = row.get('rate_index')
    key = row.get('product_key')
    result = {'product': key, 'tier': tier, 'sourceComparison': 'published_scope_unavailable'}
    if (not isinstance(edition, dict) or not all(isinstance(edition.get(k), str) for k in ('sha256', 'day', 'tag'))
            or type(tier) is not int or tier < 1 or tier not in unique_tiers):
        return result
    result.update(coreSha256=edition['sha256'], editionTag=edition['tag'], observedOn=edition['day'])
    expected_key = f"Traditional Credit Union|{row['product_id']}|TRANS_AND_SAVINGS_ACCOUNTS|{account[0]}"
    if (key != expected_key or product.get('productId') != row['product_id']
            or product.get('productCategory') != row['category'] or product.get('name') != account[0]
            or not row.get('last_updated') or product.get('lastUpdated') != row['last_updated']
            or raw_url != f"https://prd.tcu.com.au/cds-au/v1/banking/products/{row['product_id']}"):
        return result
    evidence = row.get('balance_scope_evidence')
    if not isinstance(evidence, dict) or type(evidence.get('schemaVersion')) is not int or evidence['schemaVersion'] != 1:
        return result
    cdr, retail = evidence.get('cdr'), evidence.get('retail')
    if not isinstance(cdr, dict) or not isinstance(retail, dict):
        return result
    digest, pointer = cdr.get('sourceSha256'), cdr.get('sourcePointer')
    if (not isinstance(digest, str) or not re.fullmatch(r'[0-9a-f]{64}', digest)
            or cdr.get('observedOn') != edition['day'] or cdr.get('url') != raw_url
            or pointer != f'/data/depositRates/{tier - 1}/tiers/0'):
        return result
    result.update(publishedScopeSourceSha256=digest, sourcePointer=pointer)
    if digest != raw_sha:
        return {**result, 'sourceComparison': 'published_scope_different_bytes'}
    entries = product.get('depositRates')
    if not isinstance(entries, list) or tier > len(entries):
        return result
    # Restrict qualification to the exact supported simple account shape; don't
    # guess tier coordinates or endpoints for a complex/future CDR structure.
    bounds = []
    for entry in entries:
        if not isinstance(entry, dict) or entry.get('depositRateType') != 'VARIABLE' or entry.get('applicabilityConditions'):
            return result
        ts = entry.get('tiers')
        if not isinstance(ts, list) or len(ts) != 1 or not isinstance(ts[0], dict):
            return result
        t = ts[0]
        if (t.get('unitOfMeasure') != 'DOLLAR' or t.get('rateApplicationMethod') != account[2]
                or t.get('applicabilityConditions') or 'maximumValue' not in t):
            return result
        lo, hi = amount(t.get('minimumValue')), amount(t.get('maximumValue'))
        if lo is None or hi is None:
            return result
        bounds.append((lo, hi))
    lo, hi = bounds[tier - 1]
    rate = amount(row.get('rate'))
    raw_rate = amount(entries[tier - 1].get('rate'))
    if (rate is None or raw_rate != rate * 100 or amount(row.get('balance_min')) != lo
            or amount(row.get('balance_max')) != hi or amount(cdr.get('minimum')) != lo
            or amount(cdr.get('maximum')) != hi or cdr.get('minimumKind') != 'inclusive'):
        return result
    # Current simple tiers: zero/below-floor or overlapping endpoint is unknown;
    # adjacent exclusive endpoints are not qualified by this narrow comparator.
    floors = [x[0] for x in bounds]
    if hi == 0 or hi < lo or any(lo < f < hi for f in floors):
        max_kind = 'unknown'
    elif hi > lo and hi in floors:
        return result
    else:
        max_kind = 'inclusive'
    if cdr.get('maximumKind') != max_kind:
        return result
    quoted = [band for band in account[3] if amount(band[2]) == rate * 100]
    if len(quoted) != 1 or sum(amount(x.get('rate')) == raw_rate for x in entries) != 1:
        return result
    printed_lo, printed_hi, percent = quoted[0]
    url, pdf_sha = DOCUMENTS[account[1]]
    precision = 'whole_dollar' if account[1] == 'business' else 'cent'
    index_sha = retail.get('indexSha256')
    if (retail.get('url') != url or retail.get('sha256') != pdf_sha or type(retail.get('page')) is not int
            or retail['page'] != 2 or retail.get('indexUrl') != INDEX or not isinstance(index_sha, str)
            or not re.fullmatch(r'[0-9a-f]{64}', index_sha) or retail.get('observedOn') != edition['day']
            or retail.get('effectiveFrom') != ('2026-03-17' if account[1] == 'business' else '2025-11-01')
            or retail.get('minimum') != printed_lo or retail.get('maximum') != printed_hi
            or retail.get('minimumKind') != 'inclusive' or retail.get('maximumKind') != ('open' if printed_hi is None else 'inclusive')
            or retail.get('precision') != precision or amount(retail.get('quotedPercent')) != amount(percent)):
        return result
    min_status = 'verified' if lo == amount(printed_lo) else 'conflict'
    if max_kind == 'unknown':
        max_status = 'unverified'
    elif printed_hi is None:
        max_status = 'conflict'
    else:
        cap = amount(printed_hi)
        max_status = ('verified' if hi == cap else 'unverified' if precision == 'whole_dollar' and cap < hi < cap + 1 else 'conflict')
    status = 'conflict' if 'conflict' in (min_status, max_status) else 'unverified' if 'unverified' in (min_status, max_status) else 'verified'
    if (evidence.get('minimumStatus'), evidence.get('maximumStatus'), evidence.get('status')) != (min_status, max_status, status):
        return result
    return {**result, 'sourceComparison': 'published_scope_same_raw_bytes', 'publishedScopeStatus': status,
            'publishedMinimumStatus': min_status, 'publishedMaximumStatus': max_status,
            'rawMinimum': cdr['minimum'], 'rawMaximum': cdr['maximum'], 'rawMaximumKind': max_kind,
            'publishedRetailSha256': pdf_sha, 'publishedRetailIndexSha256': index_sha,
            'retailEvidenceAuthority': 'published_receipt_not_independent_retail_bytes'}
