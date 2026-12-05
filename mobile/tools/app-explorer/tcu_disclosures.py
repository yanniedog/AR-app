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
