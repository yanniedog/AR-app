"""Read immutable AR-local editions and independently query registered bank CDR endpoints."""
import gzip
import hashlib
import io
import ipaddress
import socket
import json
import re
import subprocess
from decimal import Decimal
from urllib.parse import quote, urlsplit

DELIVERY = 'https://ar-app-data.jkokavec.workers.dev/v1/release/'
REGISTER = 'https://api.cdr.gov.au/cdr-register/v1/banking/data-holders/brands/summary'
MAX_BYTES = 8 * 1024 * 1024


def fetch(url, *headers, public_bank=False):
    cmd = ['curl', '--silent', '--show-error', '--fail', '--proto', '=https',
           '--connect-timeout', '12', '--max-time', '25', '--max-filesize', str(MAX_BYTES)]
    if public_bank:
        host = urlsplit(url).hostname
        addresses = [ipaddress.ip_address(entry[4][0]) for entry in socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)]
        if not addresses or any(not ip.is_global or ip.is_multicast for ip in addresses):
            raise ValueError('Register endpoint does not resolve exclusively to public addresses')
        # Direct HTTPS with the validated IP pinned while TLS checks the registered name.
        ip = next((ip for ip in addresses if ip.version == 4), addresses[0])
        address = str(ip) if ip.version == 4 else f'[{ip}]'
        cmd.extend(['--noproxy', '*', '--resolve', f'{host}:443:{address}'])
    for header in headers:
        cmd.extend(['-H', header])
    result = subprocess.run([*cmd, '--', url], capture_output=True, timeout=30)
    if result.returncode:
        raise ValueError(result.stderr.decode(errors='replace').strip()[:220] or f'curl {result.returncode}')
    return result.stdout


def verified(data, digest):
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError('Published SHA-256 differs from downloaded bytes')
    return data


def edition(index, day):
    head = index['revision_heads'][day]
    tag = f'app-payload-{day}-r{head["revision"]:06d}'
    canonical = f'https://github.com/yanniedog/AR-local/releases/download/{tag}/'
    if head['manifest_url'] != canonical + 'manifest.json':
        raise ValueError('Unbound archive revision')
    manifest = json.loads(verified(fetch(DELIVERY + tag + '/manifest.json'), head['manifest_sha256']))
    asset = manifest['files']['core']
    if (manifest['run_date'] != day or manifest['tag'] != tag or
            not re.fullmatch(r'[\w.-]+\.json\.gz', asset['name']) or asset['url'] != canonical + asset['name']):
        raise ValueError('Unbound core asset')
    compressed = verified(fetch(DELIVERY + tag + '/' + asset['name']), asset['sha256'])
    with gzip.GzipFile(fileobj=io.BytesIO(compressed)) as stream:
        data = stream.read(64 * 1024 * 1024 + 1)
    if len(data) > 64 * 1024 * 1024 or len(compressed) != asset['bytes']:
        raise ValueError('Invalid core size')
    core = json.loads(data)
    if core['run_date'] != day:
        raise ValueError('Wrong core observation date')
    observation = manifest.get('source_observation')
    if not isinstance(observation, dict) or observation.get('observation_date') != day:
        observation = {}
    state = observation.get('observation_state')
    producer_commit = manifest.get('producer_commit')
    capture_commit = observation.get('producer_commit')
    return core, {'tag': tag, 'sha256': asset['sha256'], 'url': asset['url'],
                  'manifestSha256': head['manifest_sha256'], 'observationGeneration': observation.get('generation_id'),
                  'publisherCommit': producer_commit if isinstance(producer_commit, str) and re.fullmatch(r'[0-9a-f]{40}', producer_commit) else None,
                  'captureCommit': capture_commit if isinstance(capture_commit, str) and re.fullmatch(r'[0-9a-f]{40}', capture_commit) else None,
                  'observationState': state if state in ('complete', 'partial') else 'unverified'}


def normal(value):
    return ' '.join(value.casefold().split())


def number(value):
    if value is None or not re.fullmatch(r'\d+(?:\.\d+)?', str(value)):
        return None
    return Decimal(str(value))


def published_term(value):
    return (' '.join(value.split()) or None) if isinstance(value, str) else None


def deposit_disclosure_findings(section, rows, product, entries):
    if section != 'TD':
        return []
    notices = {published_term(entry.get('additionalInfo')) for entry in entries}
    if ('notice saver' in normal(product.get('name') or '') and len(notices) == 1 and
            re.fullmatch(r'[1-9][0-9]* days notice period', next(iter(notices)) or '', re.I) and
            all(entry.get('depositRateType') == 'VARIABLE' and entry.get('applicationType') == 'PERIODIC'
                and not entry.get('additionalValue') for entry in entries)):
        return [dict(state='withdrawal_notice_listed_as_term', bankEvidence=next(iter(notices)),
                     publishedTiers=[row.get('rate_index') for row in rows])]
    findings = []
    for index, entry in enumerate(entries):
        disclosure = entry.get('additionalInfo') or ''
        if (product.get('brand') != 'TCU' or product.get('productId') != 'TCU0030' or
                entry.get('depositRateType') != 'FIXED' or number(entry.get('rate')) != 0 or
                disclosure != 'Early withdrawal of a Term Deposit may incur an interest rate penalty. Daily market interest rate.' or
                entry.get('tiers') or entry.keys() - {'depositRateType', 'rate', 'additionalInfo', 'tiers'}):
            continue
        # A separate genuine zero-rate tier may share that numeric value. The
        # published source index is one-based and must bind this disclosure.
        affected = [row['rate_index'] for row in rows if row.get('rate_index') == index + 1
                    and row.get('rate_type') == 'FIXED' and number(row.get('rate')) == 0]
        if affected:
            findings.append(dict(state='withdrawal_penalty_listed_as_rate', bankEvidence=disclosure, publishedTiers=affected))
    return findings


def bank_receipt(job, brands):
    section, rows = job
    row = rows[0]
    receipt = dict(section=section, provider=row['provider'], product=row['product_key'])
    matches = brands.get(normal(row['provider']), [])
    if len(matches) != 1:
        return {**receipt, 'state': 'register_brand_unresolved'}
    base = urlsplit(matches[0]['publicBaseUri'])
    if (base.scheme != 'https' or not base.hostname or not re.fullmatch(r'[a-z0-9.-]+', base.hostname) or
            base.netloc.lower() not in (base.hostname, base.hostname + ':443') or base.query or base.fragment):
        return {**receipt, 'state': 'invalid_register_endpoint'}
    root = base.geturl().rstrip('/')
    if not root.endswith('/cds-au/v1'):
        root += '/cds-au/v1'
    url = root + '/banking/products/' + quote(row['product_id'], safe='')
    receipt['url'] = url
    first = read_bank_product(section, rows, receipt.copy())
    if first['state'] != 'read' or (section == 'Mortgage' and not first['differences']):
        return first
    # Some registered endpoints serve different rate books even for the same
    # lastUpdated value. Preserve both observations, including failed rereads.
    second = read_bank_product(section, rows, receipt.copy(), 'Cache-Control: no-cache')
    first['recheck'] = {k: v for k, v in second.items() if k not in receipt}
    if second['state'] != 'read':
        first['state'] = 'bank_recheck_unavailable'
    elif (first['counts'] != second['counts'] or absent_values(first) != absent_values(second)
          or first['disclosureFindings'] != second['disclosureFindings']):
        if first.get('bankUpdated') and second.get('bankUpdated') and first['bankUpdated'] != second['bankUpdated']:
            first['state'] = 'bank_updated_during_check'
        else:
            first['state'] = 'bank_responses_disagree'
    return first


def absent_values(receipt):
    # Preserve tier identity and numeric evidence when a lender reorders rows.
    return {r['tier']: {(number(rate), number(comparison)) for _, rate, comparison in r['bankValues']}
            for r in receipt['differences']}


def read_bank_product(section, rows, receipt, *headers):
    row = rows[0]
    try:
        body = fetch(receipt['url'], 'x-v: 7', 'x-min-v: 3', 'Accept: application/json', *headers, public_bank=True)
        receipt['responseSha256'] = hashlib.sha256(body).hexdigest()
        product = json.loads(body)['data']
        if product['productId'] != row['product_id'] or product.get('productCategory') != row['category']:
            return {**receipt, 'state': 'product_identity_unresolved'}
        field = 'lendingRates' if section == 'Mortgage' else 'depositRates'
        entries = product.get(field)
        if not entries:
            return {**receipt, 'state': 'no_bank_rates'}
        updated = product.get('lastUpdated')
        receipt.update(bankUpdated=updated, sourceField=field, bankRateEntries=len(entries))
        counts = {}
        differences = []
        for item in rows:
            # Compare values in the same rate family and CDR fixed term. Position alone
            # cannot identify a tier across editions. A match proves value presence only.
            candidates = [(i, x) for i, x in enumerate(entries) if
                          x.get('lendingRateType', x.get('depositRateType')) == item.get('rate_type') and
                          all(not item.get(key) or item[key] == x.get(source_key)
                              for key, source_key in [('loan_purpose', 'loanPurpose'), ('repayment_type', 'repaymentType')]) and
                          (not item.get('term') or published_term(x.get('additionalValue')) == published_term(item['term']))]
            published = number(item['rate'])
            if candidates and any(number(x.get('rate')) is not None and number(x['rate']) > 1 for _, x in candidates):
                state = 'source_unit_unverified'
            elif published is None or not candidates:
                state = 'unmatched_scope'
            elif any(number(x.get('rate')) == published and (not item.get('comparison_rate') or
                     number(x.get('comparisonRate')) == number(item['comparison_rate'])) for _, x in candidates):
                state = 'value_present'
            else:
                state = 'value_absent'
                differences.append({'tier': item.get('rate_index'), 'published': item['rate'],
                                    'comparison': item.get('comparison_rate'), 'term': item.get('term'),
                                    'coreUpdated': item.get('last_updated'), 'payment': item.get('interest_payment'),
                                    'publishedBalance': [item.get('balance_min'), item.get('balance_max')],
                                    'bankValues': [[i, x.get('rate'), x.get('comparisonRate')] for i, x in candidates]})
            counts[state] = counts.get(state, 0) + 1
        return {**receipt, 'state': 'read', 'counts': counts, 'differences': differences,
                'disclosureFindings': deposit_disclosure_findings(section, rows, product, entries)}
    except (ValueError, KeyError, TypeError, OSError, subprocess.TimeoutExpired) as error:
        return {**receipt, 'state': 'bank_response_unavailable', 'error': str(error)[:220]}
