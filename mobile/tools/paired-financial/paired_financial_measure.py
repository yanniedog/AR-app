"""Record independent source bytes once, replay both native sessions without networking."""
import argparse
from datetime import datetime, timezone
import gzip
import hashlib
import json
import re
import ipaddress
import math
import socket
import struct
import subprocess
from urllib.parse import urlsplit
import threading
import time
from pathlib import Path
from unittest.mock import patch

import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from rate_movement_claims import CHANGE, verify_advertised_metric

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'app-explorer'))

import rate_evidence
import rate_sources
import retail_rates


def canonical(data):
    return json.dumps(data, ensure_ascii=False, sort_keys=True, separators=(',', ':'), allow_nan=False).encode()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(canonical(data) + b'\n')


def load(path):
    return json.loads(path.read_bytes())


def visible_native(node, size, keyboard):
    if node['pkg'] != 'com.eyex.australianrates' or not node['enabled']:
        return False
    left, top, right, bottom = node['bounds']
    if not (0 <= left < right <= size[0] and 0 <= top < bottom <= size[1]):
        return False
    return not keyboard or (right <= keyboard[0] or left >= keyboard[2] or bottom <= keyboard[1] or top >= keyboard[3])


def verify_captures(directory, report, result):
    steps = {step['slug']: step for step in report['steps']}
    for item in result['checkpoints'] + result['quotes']:
        slug = item.get('capture') or ''
        if not re.fullmatch(r'[0-9]+-[a-z0-9-]+', slug) or slug not in steps:
            raise ValueError('Missing named Android capture')
        if steps[slug].get('keyboardMeasurement') != 'measured':
            raise ValueError('No stable Android keyboard geometry for ' + slug)
        image = (directory / 'screens' / (slug + '.png')).read_bytes()
        size = load(directory / 'ui' / (slug + '.nodes.json'))['size']
        if image[:8] != bytes.fromhex('89504e470d0a1a0a') or len(image) < 24 or list(struct.unpack('>II', image[16:24])) != size:
            raise ValueError('Missing or mismatched native screenshot for ' + slug)


class EmptyBankTimeout(ValueError):
    """Curl timed out before receiving an HTTP status or any response bytes."""


class TemporaryBankDnsError(ValueError):
    """The resolver requested another attempt before a connection was opened."""


def capture_http(url, *headers, public_bank=False):
    """One bounded HTTPS request, retaining error-response bytes and verified status."""
    cmd = ['curl', '--silent', '--show-error', '--proto', '=https', '--connect-timeout', '12',
           '--max-time', '25', '--max-filesize', str(rate_sources.MAX_BYTES), '--write-out', '%{http_code}']
    if public_bank:
        host = urlsplit(url).hostname
        try:
            endpoints = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
        except socket.gaierror as error:
            if error.errno == socket.EAI_AGAIN:
                raise TemporaryBankDnsError(str(error)) from error
            raise
        addresses = [ipaddress.ip_address(item[4][0]) for item in endpoints]
        if not addresses or any(not ip.is_global or ip.is_multicast for ip in addresses):
            raise ValueError('Register endpoint is not exclusively public')
        address = next((ip for ip in addresses if ip.version == 4), addresses[0])
        pinned = str(address) if address.version == 4 else f'[{address}]'
        cmd.extend(['--noproxy', '*', '--resolve', f'{host}:443:{pinned}'])
    for header in headers:
        cmd.extend(['-H', header])
    response = subprocess.run([*cmd, '--', url], capture_output=True, timeout=30)
    if public_bank and response.returncode == 28 and response.stdout == b'000':
        raise EmptyBankTimeout(response.stderr.decode(errors='replace')[:220] or 'Bank request timed out')
    status = response.stdout[-3:]
    if response.returncode or not re.fullmatch(rb'[1-5][0-9]{2}', status):
        raise ValueError(response.stderr.decode(errors='replace')[:220] or 'No complete HTTP response')
    return int(status), response.stdout[:-3]


class SourceArchive:
    """Key input bytes by complete request, including headers and DNS validation mode."""

    def __init__(self, directory, recording):
        self.directory = directory
        self.recording = recording
        self.index = {} if recording else load(directory / 'requests.json')
        self.lock = threading.Lock()
        self.locks = {}
        self.sample_counts = {}
        self.fetch_live = capture_http
        self.missing = set()
        self.used = set()

    def store_body(self, body):
        sha = digest(body)
        path = self.directory / 'bodies' / sha
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
        return sha

    def fetch(self, url, *headers, public_bank=False, product_probe=False):
        request = dict(url=url, headers=list(headers), publicBank=public_bank)
        if product_probe:
            request['productProbe'] = True
        request_key = digest(canonical(request))
        with self.lock:
            # Two independent observations of one registered CDR endpoint may
            # conflict. Retain both ordinal samples so neither replay hides drift.
            if public_bank:
                ordinal = self.sample_counts.get(request_key, 0) + 1
                self.sample_counts[request_key] = ordinal
                request['sample'] = ordinal
            key = digest(canonical(request))
            lock = self.locks.setdefault(key, threading.Lock())
            self.used.add(key)
        with lock:
            if key not in self.index:
                if not self.recording:
                    self.missing.add(key)
                    raise ValueError('Missing frozen request: ' + url)
                attempts = []
                try:
                    for attempt in range(1, 4):
                        try:
                            status, body = self.fetch_live(url, *headers, public_bank=public_bank)
                            if (attempt < 3 and not public_bank and url.startswith(rate_sources.DELIVERY)
                                    and status in (502, 503, 504)):
                                attempts.append(dict(attempt=attempt, phase='http', httpStatus=status,
                                                     capturedAt=datetime.now(timezone.utc).isoformat(),
                                                     receivedBytes=len(body), sha256=self.store_body(body)))
                                time.sleep(attempt)
                                continue
                            break
                        except (EmptyBankTimeout, TemporaryBankDnsError) as error:
                            failure = dict(attempt=attempt, capturedAt=datetime.now(timezone.utc).isoformat(),
                                           receivedBytes=0, error=str(error))
                            if isinstance(error, TemporaryBankDnsError):
                                failure.update(phase='dns', dnsError='EAI_AGAIN')
                            else:
                                failure.update(phase='transfer', curlExitCode=28)
                            attempts.append(failure)
                            if attempt == 3:
                                raise
                            if isinstance(error, TemporaryBankDnsError):
                                time.sleep(attempt)
                    sha = self.store_body(body)
                    self.index[key] = dict(request=request, httpStatus=status, sha256=sha, bytes=len(body))
                except (OSError, ValueError, TimeoutError, rate_sources.subprocess.TimeoutExpired) as error:
                    self.index[key] = dict(request=request, error=str(error))
                if attempts:
                    self.index[key]['transportFailures'] = attempts
                self.index[key]['capturedAt'] = datetime.now(timezone.utc).isoformat()
            record = self.index[key]
            if record['request'] != request:
                raise ValueError('Frozen request identity mismatch')
            if 'error' in record:
                raise ValueError(record['error'])
            body = (self.directory / 'bodies' / record['sha256']).read_bytes()
            rate_sources.verified(body, record['sha256'])
            if product_probe:
                if record['httpStatus'] == 404:
                    return None
                if record['httpStatus'] != 200:
                    raise ValueError(f"HTTP {record['httpStatus']} body {record['sha256']}")
            if not 200 <= record['httpStatus'] < 300:
                raise ValueError(f"HTTP {record['httpStatus']} body {record['sha256']}")
            return body

    def measure(self, directory):
        with (patch.object(rate_sources, 'fetch', self.fetch), patch.object(rate_evidence, 'fetch', self.fetch),
              patch.object(retail_rates, 'fetch', self.fetch), patch.object(rate_evidence, 'visible', visible_native),
              patch.object(rate_evidence, 'CHANGE', CHANGE)):
            result = {}
            rate_evidence.run(directory, result)
            if self.missing:
                raise ValueError('Unfrozen requests in offline replay')
            return result


def edition_inputs(archive, day):
    index = json.loads(archive.fetch(rate_sources.DELIVERY + 'app-payload-latest/dates-index.json'))
    if day != max(index['dates']):
        raise ValueError('APK is not showing the latest published edition')
    with patch.object(rate_sources, 'fetch', archive.fetch):
        core, source = rate_sources.edition(index, day)
    tag = source['tag']
    manifest_sha = index['revision_heads'][day]['manifest_sha256']
    prefix = rate_sources.DELIVERY + tag + '/'
    manifest = json.loads(rate_sources.verified(archive.fetch(prefix + 'manifest.json'), manifest_sha))
    asset = manifest['files']['details']
    if not re.fullmatch(r'[\w.-]+\.json\.gz', asset['name']) or asset['url'] != source['url'].rsplit('/', 1)[0] + '/' + asset['name']:
        raise ValueError('Unbound details URL')
    compressed = rate_sources.verified(archive.fetch(prefix + asset['name']), asset['sha256'])
    if len(compressed) != asset['bytes'] or json.loads(gzip.decompress(compressed))['run_date'] != day:
        raise ValueError('Wrong details edition or byte count')
    return core, dict(tag=tag, coreSha256=source['sha256'], detailsSha256=asset['sha256'], manifestSha256=manifest_sha)


CHECKPOINTS = {
    **{name: section for name, (section, _) in rate_evidence.CHECKPOINTS.items() if name != 'switch to savings'},
    'switch to savings and see a priced account': 'Savings', 'switch to term deposits and see a priced offer': 'TD',
    **{name: 'Mortgage' for name in ('open app', 'scroll rates 1', 'scroll rates 2', 'scroll rates back', 'switch to home loans')},
}
QUOTES = {'Mortgage': 'open-product', 'Savings': 'inspect-savings-quote', 'TD': 'inspect-term-deposit-quote'}


def movement_inputs(core, core_sha):
    if isinstance(core.get('exact_rate_moves'), dict):
        index = core['exact_rate_moves']
        return index, 'published-core', digest(canonical(index))
    day = core['run_date']
    legacy = {'2026-11-28': 'legacyExactMoves.snapshot.json', '2026-11-29': 'legacyExactMoves-2026-11-29.snapshot.json'}
    if day not in legacy:
        return {}, 'no-published-cold-start-move-index', None
    source = load(Path(__file__).resolve().parents[2] / 'src' / 'data' / legacy[day])
    if source['core_sha256'] != core_sha:
        return {}, 'no-bound-legacy-move-index', None
    data = gzip.decompress(bytes.fromhex(source['gzip_hex']))
    rate_sources.verified(data, source['sha256'])
    return json.loads(data), 'verified-bundled-legacy-index', source['sha256']


def movement_denominator(result, core, core_sha):
    # A fresh installation has no retained predecessor. In this state the app's
    # only selected movement source is the edition-bound exact-rate move index.
    index, source_state, sha = movement_inputs(core, core_sha)
    source_rows = {(section, row['product_key'], row.get('rate_index')): row for section in rate_evidence.SECTIONS
                   for row in core['sections'][section]['rates']}
    observed = []
    for check in result['checkpoints']:
        section = check['section']
        for card in check['rows']:
            if card.get('state') != 'matched':
                raise ValueError('Cannot reconcile movement for an unidentified native rate')
            key, tier = card['product'], card['tier']
            row = source_rows[section, key, tier]
            expected = None
            move = index.get(section, {}).get(key, {}).get(str(tier))
            if card['field'] == 'rate' and row.get('exact_alert_eligible') is not False and isinstance(move, list) and len(move) == 4:
                prior, first, day, last = move
                try:
                    interval = datetime.fromisoformat(day).date() - datetime.fromisoformat(prior).date()
                    fraction = float(row['rate'])
                    if fraction > 1:
                        fraction /= 100
                    valid = interval.days == 1 and day <= core['run_date'] and first >= 0 and last >= 0 and abs(last - fraction) <= 1e-9
                except (TypeError, ValueError):
                    valid = False
                if valid:
                    bps = math.floor((last-first)*100000 + .5)/10
                    if bps:
                        expected = dict(bps=bps, day=day)
            verify_advertised_metric(card)
            claim = card.get('movement')
            if bool(claim) != bool(expected) or (expected and (
                    claim['bps'] != expected['bps'] or claim['basis'] != 'selected_tier')):
                raise ValueError('Missing, extra, or changed native movement at ' + str((check['step'],section,key,tier)))
            if expected and not any(m['section'] == section and m['product'] == key and m.get('tier') == tier and
                    m['basis'] == 'selected_tier' and m.get('metric') == card['field'] and
                    m.get('day') == expected['day'] and m['bps'] == expected['bps'] for m in result['movements']):
                raise ValueError('Missing or misdated selected movement receipt')
            observed.append([check['step'],section,key,tier,card['field'],expected])
    return dict(sourceState=source_state, sourceSha256=sha, rows=sorted(observed,key=canonical))


def validate_coverage(result, products, archive):
    checks = [(c['step'], c['section']) for c in result['checkpoints']]
    if sorted(checks) != sorted(CHECKPOINTS.items()):
        raise ValueError('Required financial checkpoint missing or repeated')
    quotes = [(q['section'], re.sub(r'^\d+-', '', q.get('capture') or '')) for q in result['quotes']]
    if sorted(quotes) != sorted(QUOTES.items()):
        raise ValueError('Required selected quote capture missing or repeated')
    observed = {(c['section'], row['product']) for c in result['checkpoints'] for row in c['rows'] if 'product' in row}
    expected_banks = set(observed)
    groups = {}
    for (section, key), rows in products.items():
        groups.setdefault((section, rows[0]['provider']), []).append(key)
    ordinal = datetime.fromisoformat(result['shownDate']).date().toordinal()
    expected_banks.update((section, sorted(keys)[ordinal % len(keys)]) for (section, _), keys in groups.items())
    disclosure_products = {'TCU001', 'TCU002', 'TCU003', 'TCU004', 'TCU006', 'TCU009', 'TCU0024', 'TCU0028'}
    expected_banks.update(key for key, rows in products.items() if key[0] == 'Savings'
                          and rows[0]['provider'] == 'Traditional Credit Union'
                          and rows[0].get('product_id') in disclosure_products)
    if sorted(expected_banks) != sorted((b['section'], b['product']) for b in result['banks']):
        raise ValueError('Incomplete independent registered-bank product denominator')
    for section in rate_evidence.SECTIONS:
        published = {k for s, k in products if s == section}
        seen = {k for s, k in observed if s == section}
        cov = result['sectionCoverage'][section]
        if not seen or cov['publishedProducts'] != len(published) or cov['capturedProducts'] != len(seen):
            raise ValueError('Published/displayed section denominator missing')
    required_pages = {retail_rates.JUDO: [retail_rates.JUDO_PERSONAL],
                      retail_rates.AMB: [retail_rates.AMB_INCOME, retail_rates.AMB_INVEST]}
    if {p['url']: p['productKeys'] for p in result['retail']} != required_pages or len(result['retail']) != len(required_pages):
        raise ValueError('Missing independent retail endpoint or products')
    for bank in result['banks']:
        if bank['state'] == 'bank_response_unavailable':
            records = [v for v in archive.index.values() if v['request']['url'] == bank.get('url')]
            if not records or any('httpStatus' not in r or 'sha256' not in r for r in records):
                raise ValueError('No retained bank HTTP observation for ' + bank['product'])
    for page in result['retail']:
        expected_rows = [(key, row) for key in page['productKeys'] for row in products.get(('TD', key), [])]
        if not expected_rows or {key for key, _ in expected_rows} != set(page['productKeys']):
            raise ValueError('Missing published retail comparison rows')
        if page.get('error'):
            records = [r for r in archive.index.values() if r['request']['url'] == page['url']]
            if len(records) != 1 or records[0].get('httpStatus', 0) < 400 or 'sha256' not in records[0]:
                raise ValueError('No retained HTTP error response for unavailable retail source')
            receipt = records[0]
            page['rows'] = [dict(product=key, tier=row.get('rate_index'), state='inherited_http_unverified',
                                 termMonths=row.get('term_months'), coreFrequency=row.get('interest_payment'),
                                 coreFraction=row.get('rate'), httpStatus=receipt['httpStatus'], bodySha256=receipt['sha256'])
                            for key, row in expected_rows]
        keys = [(r['product'], r['tier']) for r in page.get('rows', [])]
        if sorted(keys) != sorted((k, row['rate_index']) for k, row in expected_rows):
            raise ValueError('Retail comparison lost a product or tier')
    if not any(row.get('state') in ('retail_rate_differs','payment_frequency_differs','rate_and_frequency_match')
               for p in result['retail'] for row in p.get('rows', [])):
        raise ValueError('No retail bank supplied an observable financial comparison')


def summarize(result):
    if result['captureBinding'] != 'core_sha256':
        raise ValueError('APK never confirmed the frozen edition')
    display = []
    coverage = []
    for checkpoint in result['checkpoints']:
        if checkpoint['errors'] or not checkpoint['rows']:
            raise ValueError('Missing or incorrect native screen: ' + checkpoint['step'])
        for row in checkpoint['rows']:
            if row['state'] != 'matched' or row.get('tier') is None:
                raise ValueError('Displayed product, tier or price unverified')
            identity = [checkpoint['step'], checkpoint['section'], row['product'], row['tier'], row['field']]
            display.append([*identity, row['displayedPercent'], row['coreFraction']])
            coverage.append(['card', *identity])
    for quote in result['quotes']:
        if quote['state'] != 'matched' or quote.get('tier') is None:
            raise ValueError('Selected native quote unverified')
        identity = ['quote', quote['section'], quote['product'], quote['tier'], quote['publishedField']]
        # quote_check already checked that the exact tapped percent, basis, name
        # and provider occur as visible labels on the opened Android quote.
        quoted = re.search(r', (Comparison rate|Advertised rate|Rate) (\d+(?:\.\d+)?)%(?:,|$)', quote.get('tapped', ''))
        if not quoted or not quote.get('publishedFraction'):
            raise ValueError('Selected quote is missing its measured percentage or basis')
        field = 'comparison_rate' if quoted[1] == 'Comparison rate' else 'rate'
        if field != quote['publishedField']:
            raise ValueError('Selected quote field differs from the displayed basis')
        coverage.append(identity)
        display.append([*identity, quoted[1], quoted[2], '%', quote['publishedFraction']])
    if {q['section'] for q in result['quotes']} != set(rate_evidence.SECTIONS) or len(result['quotes']) != len(rate_evidence.SECTIONS):
        raise ValueError('Missing selected quote section or duplicate quote')
    if {item[1] for item in display} != set(rate_evidence.SECTIONS):
        raise ValueError('Missing displayed section')
    if not result['banks'] or 'bankError' in result or not result['retail']:
        raise ValueError('Independent bank evidence missing')
    if not any(b.get('counts', {}).get('value_present', 0) for b in result['banks']):
        raise ValueError('No independent bank tier could be checked')
    findings = []
    move_source = result.get('movementDenominator', {})
    if move_source.get('sourceState', '').startswith('no-'):
        findings.append(['cold-start-movement-source-unavailable',move_source['sourceState'],len(move_source['rows'])])
    for bank in result['banks']:
        coverage.append(['bank', bank['section'], bank['product']])
        if bank['state'] != 'read' or set(bank.get('counts', {})) - {'value_present'}:
            findings.append(['bank', bank])
    for page in result['retail']:
        if page.get('missingProducts') or not page.get('rows'):
            raise ValueError('Retail evidence missing for ' + page['url'])
        for row in page['rows']:
            coverage.append(['retail', page['url'], row['product'], row['tier']])
            if row['state'] != 'rate_and_frequency_match':
                findings.append(['retail', page['url'], row])
    for movement in result['movements']:
        coverage.append(['movement', movement['section'], movement['product'], movement.get('tier'), movement['day'], movement['basis']])
        if movement['state'] not in ('selected_tier_core_delta_matches', 'product_best_delta_matches'):
            findings.append(['movement', movement])
        else:
            if not isinstance(movement.get('bps'), (int, float)) or not isinstance(movement.get('observedBps'), (int, float)):
                raise ValueError('Matched movement lacks its displayed or source delta')
            if not movement.get('dateLabel') or not movement.get('observations'):
                raise ValueError('Matched movement lacks dated source attribution')
            display.append(['movement', movement['section'], movement['product'], movement.get('tier'),
                            movement['basis'], movement.get('metric'), movement['dateLabel'], movement['bps'],
                            'bps', movement['observedBps'], movement['observations']])
    return {key: sorted(entries, key=canonical) for key, entries in
            [('display', display), ('coverage', coverage), ('findings', findings)]}

def optional_inputs(archive, index_bytes, edition):
    tag = edition['tag']
    prefix = rate_sources.DELIVERY + tag + '/'
    canonical_prefix = 'https://github.com/yanniedog/AR-local/releases/download/' + tag + '/'
    manifest = json.loads(rate_sources.verified(archive.fetch(prefix + 'manifest.json'), edition['manifestSha256']))
    assets = {key: descriptor for key,descriptor in manifest['files'].items() if key not in ('core','details')}
    for key in ('bank_rate_history_catalogue','bank_rate_history_ready'):
        if key in manifest:
            assets[key] = manifest[key]['file']
    entries = {}
    for key, asset in sorted(assets.items()):
        name = asset['name']
        if not re.fullmatch(r'[\w.-]+\.json\.gz', name) or not re.fullmatch('[0-9a-f]{64}', asset['sha256']):
            raise ValueError('Invalid optional asset identity for ' + key)
        if asset.get('url', canonical_prefix + name) != canonical_prefix + name:
            raise ValueError('Unbound optional asset URL for ' + key)
        data = rate_sources.verified(archive.fetch(prefix + name),asset['sha256'])
        if len(data) != asset['bytes']:
            raise ValueError('Optional asset size differs for ' + key)
        entries[key] = dict(name=name, sha256=asset['sha256'], bytes=len(data))
    return dict(tag=tag, manifestSha256=edition['manifestSha256'],
                datesIndex=dict(sha256=digest(index_bytes), bytes=len(index_bytes)), files=entries)


def prepare(directory):
    archive = SourceArchive(directory, True)
    index_bytes = archive.fetch(rate_sources.DELIVERY + 'app-payload-latest/dates-index.json')
    index = json.loads(index_bytes)
    _, edition = edition_inputs(archive, max(index['dates']))
    write(directory / 'assets.json',optional_inputs(archive,index_bytes,edition))
    write(directory / 'edition.json', edition)
    write(directory / 'requests.json', archive.index)


def native_behavior(module, behavior, path, core, sources):
    # A behavior can save suitabilities, watchlist entries or search state. A
    # subsequent independent proof must start from a new user on this edition.
    from paired_financial_public_seed import run as seed
    seed('seed', sources, path)
    observed = module.run(behavior, path, core)
    seed('verify', sources, path)
    return observed


def native_data(directory, sources, scope, candidate):
    import subprocess
    import importlib
    archive = SourceArchive(sources, False)
    day = load(directory / 'report.json')['freshness']['shown']
    core, edition = edition_inputs(archive, day)
    if edition != load(sources / 'edition.json'):
        raise ValueError('Installed edition changed')

    def android_file(name):
        return subprocess.check_output(['adb', 'exec-out', 'cat',
            '/data/user/0/com.eyex.australianrates/files/payload/' + name])

    def bind_cache():
        meta = json.loads(android_file('core-meta.json'))
        if (meta['coreSha'], meta['detailsSha']) != (edition['coreSha256'], edition['detailsSha256']):
            raise ValueError('Android core/details cache differs')
        details_sha = edition['detailsSha256']
        cache_details = json.loads(android_file('details.json.' + details_sha))
        frozen_details = json.loads(gzip.decompress((sources / 'bodies' / details_sha).read_bytes()))
        if cache_details != frozen_details:
            raise ValueError('Actual Android cached product details differ')
        write(directory / 'bound-cache.json', {k: meta[k] for k in ('coreSha', 'detailsSha')})

    bind_cache()
    if not candidate:
        return
    modules = {'rate-card-legend': 'paired_financial_rate_legend', 'rates-filter-paging': 'paired_financial_paging', 'savings-ime-reset': 'paired_financial_ime',
               'restricted-savings-profile': 'paired_financial_behavior', 'tcu-balance-scope': 'paired_financial_behavior'}
    proofs = []
    for behavior in load(scope)['behaviors']:
        if behavior == 'savings-publication-catalogue':
            # The protected comparison joins three separately captured Android
            # inventories after checking this candidate's installed APK identity.
            continue
        online = {'bank-behaviour-ranking': ('online-rankings', 'rankings.json'),
                  'saved-product-navigation': ('online-navigation', 'saved-navigation.json')}
        if behavior not in modules and behavior not in online and behavior not in ('bank-rate-comparator','released-movement-reader'):
            raise ValueError('No protected native proof for ' + behavior)
        path = directory / 'behaviors' / behavior
        path.mkdir(parents=True)
        if behavior == 'released-movement-reader':
            sys.path.insert(0, str(Path(__file__).resolve().parents[3] / 'scripts'))
            from rate_movement_observations import native_witnesses
            observed = native_witnesses(directory, path, CHECKPOINTS)
        elif behavior in online:
            folder, receipt = online[behavior]
            captures = directory / folder
            observed = load(captures / receipt)
            build = load(directory / 'installed.json')
            if observed.get('edition') != edition or any(observed.get(k) != build[k] for k in ('sourceSha', 'apkSha256')):
                raise ValueError('Online walkthrough differs from the offline paired edition or candidate build')
            if not all(list(captures.glob('*.' + ext)) for ext in ('xml', 'png')):
                raise ValueError('Missing Android screenshots or visible views for ' + behavior)
            write(path / 'native-files.json', {p.name: digest(p.read_bytes()) for p in sorted(captures.iterdir())})
        elif behavior == 'bank-rate-comparator':
            # This change affects the independent verifier. Check its raw actual
            # values; the paired session independently verifies installed APK UI.
            observed = load(directory.parent / 'probes' / 'bank-actual.json')
            expected = load(Path(__file__).with_name('paired_financial_bank_expected.json'))
            if not expected or canonical(expected) != canonical(observed):
                raise ValueError('Candidate bank comparator misclassified the protected observations')
        else:
            observed = native_behavior(importlib.import_module(modules[behavior]), behavior, path, core, sources)
            if not observed or not any(path.rglob('*.xml')) or not any(path.rglob('*.png')):
                raise ValueError('Missing native behavior captures')
        if behavior == 'tcu-balance-scope':
            actual = load(directory.parent / 'probes' / 'tcu-actual.json')
            expected = load(Path(__file__).with_name('paired_financial_tcu_expected.json'))
            if not expected or canonical(actual) != canonical(expected):
                raise ValueError('Candidate TCU code differs from the protected behavior cases')
            write(path / 'compiled-tcu-observations.json', actual)
            supplemental = directory.parent / 'tcu-fixtures'
            fixture = load(supplemental / 'fixture-proof.json')
            build = load(directory / 'installed.json')
            if fixture.get('sourceSha') != build['sourceSha'] or fixture.get('apkSha256') != build['apkSha256']:
                raise ValueError('TCU fixtures ran on a different candidate')
            cases = fixture.get('cases', [])
            if sorted(c.get('case') for c in cases) != ['corrected', 'legacy'] or not all(
                    c.get('observations') and all(re.fullmatch(r'[0-9a-f]{64}', c.get(field, ''))
                    for field in ('coreSha256', 'detailsSha256')) for c in cases):
                raise ValueError('Missing native TCU legacy/corrected case')
            if not any(supplemental.rglob('*.png')) or not any(supplemental.rglob('*.xml')):
                raise ValueError('Missing supplemental native TCU captures')
            files = {p.relative_to(supplemental).as_posix(): digest(p.read_bytes())
                     for p in sorted(supplemental.rglob('*')) if p.is_file()}
            write(path / 'supplemental-native-files.json', files)
            write(path / 'fixture-proof.json', fixture)
        write(path / 'observations.json', observed)
        files = {p.relative_to(path).as_posix(): digest(p.read_bytes()) for p in sorted(path.rglob('*')) if p.is_file()}
        proofs.append(dict(id=behavior, status='passed', evidenceSha256=digest(canonical(files))))
        write(path / 'proof-files.json', files)
    bind_cache()
    write(directory / 'behaviors.json', proofs)


def comparison(root, context):
    sources = root / 'sources'
    frozen = SourceArchive(sources, True)
    frozen.index = load(sources / 'requests.json')
    # Only the protected-base session chooses network requests. A new candidate-only
    # request has no frozen evidence and must block. Both measurements below are offline.
    from paired_financial_viewport import compare_viewports
    compare_viewports(root)
    subprocess.run(['node', str(Path(__file__).with_name('paired_financial_session_verdict.mjs')), str(root)], check=True)
    frozen.measure(root / 'base')
    write(sources / 'requests.json', frozen.index)
    edition = load(sources / 'edition.json')
    scope = load(root / 'scope.json')
    result = dict(**context, edition=edition, snapshotSha256=digest(canonical(frozen.index)),
                  scopeSha256=scope['scopeSha256'], schemaVersion=1, candidateBuild=load(root / 'candidate-build.json'))
    for role, sha in [('base', context['baseSha']), ('candidate', context['headSha'])]:
        directory = root / role
        session = load(directory / 'report.json')
        archive = SourceArchive(sources, False)
        raw = archive.measure(directory)
        verify_captures(directory, session, raw)
        core, identity = edition_inputs(archive, raw['shownDate'])
        if raw['source']['sha256'] != edition['coreSha256'] or identity != edition:
            raise ValueError(role + ' measured different assets')
        raw['movementDenominator'] = movement_denominator(raw,core,edition['coreSha256'])
        write(directory / 'frozen-rate-evidence.json', raw)
        _, products = rate_evidence.catalog(core)
        validate_coverage(raw, products, archive)
        summary = summarize(raw)
        # Include every rate row in every product sampled at the bank, even when
        # the legacy bank receipt reports an aggregate for unverified rows.
        sampled = sorted((bank['section'], bank['product']) for bank in raw['banks'])
        denominator = sorted(([section, key, row.get('rate_index'), row] for section, key in sampled
                              for row in products[section, key]), key=canonical)
        denominator.extend([['request', key] for key in sorted(archive.used)])
        denominator.append(['movement-input-and-observed-cards',raw['movementDenominator']])
        summary['denominators'] = denominator
        for field, ledger in summary.items():
            write(directory / (field + '.json'), ledger)
        build = load(directory / 'installed.json')
        if build['sourceSha'] != sha or not re.fullmatch('[0-9a-f]{64}', build['apkSha256']):
            raise ValueError('Wrong installed APK provenance')
        result[role] = {**build, **{field + 'Sha256': digest(canonical(data)) for field, data in summary.items()},
                        'denominatorCount': len(denominator), 'findingCount': len(summary['findings']),
                        'observationCount': len(summary['display'])}
    for field in ('displaySha256', 'coverageSha256', 'findingsSha256', 'denominatorsSha256'):
        if result['base'][field] != result['candidate'][field]:
            raise ValueError('Base/candidate differ in ' + field)
    proofs = load(root / 'candidate' / 'behaviors.json')
    if 'savings-publication-catalogue' in scope['behaviors']:
        from paired_savings_census import protected_census
        proofs = protected_census(root, edition, result['candidate'], scope, proofs)
    if not scope['behaviors'] or [proof['id'] for proof in proofs] != scope['behaviors'] or any(
            proof['status'] != 'passed' or not re.fullmatch('[0-9a-f]{64}', proof['evidenceSha256']) for proof in proofs):
        raise ValueError('Required changed behavior proof missing')
    for proof in proofs:
        path = root / 'candidate' / 'behaviors' / proof['id']
        recorded = load(path / 'proof-files.json')
        if not recorded or digest(canonical(recorded)) != proof['evidenceSha256'] or any(
                digest((path / name).read_bytes()) != expected for name, expected in recorded.items()):
            raise ValueError('Native behavior artifact content differs')
    write(root / 'comparison.json', dict(**result, changedBehavior=proofs, result='matched'))


if __name__ == '__main__':
    import os
    parser = argparse.ArgumentParser()
    parser.add_argument('operation', choices=('prepare', 'native', 'compare'))
    parser.add_argument('root', type=Path)
    parser.add_argument('--role', choices=('base', 'candidate'))
    args = parser.parse_args()
    if args.operation == 'prepare':
        prepare(args.root)
    elif args.operation == 'native':
        native_data(args.root / args.role, args.root / 'sources', args.root / 'scope.json', args.role == 'candidate')
    else:
        comparison(args.root, dict(repository=os.environ['GITHUB_REPOSITORY'], prNumber=int(os.environ['PR_NUMBER']),
                   baseSha=os.environ['BASE_SHA'], headSha=os.environ['HEAD_SHA'], workflowSha=os.environ['GITHUB_SHA'],
                   runId=int(os.environ['GITHUB_RUN_ID']), runAttempt=int(os.environ['GITHUB_RUN_ATTEMPT'])))
