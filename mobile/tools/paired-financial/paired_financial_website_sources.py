"""Independently derive eligible website destinations from edition-bound source assets."""
import gzip
import io
import json
import re
from pathlib import Path
from urllib.parse import parse_qsl, quote, unquote, urlsplit, urlunsplit

from paired_financial_measure import canonical, digest, rate_sources


def registry_hosts():
    source = Path(__file__).resolve().parents[2] / 'src/lib/registeredLenderHosts.ts'
    return set(re.findall(r"^  '([a-z0-9.-]+)',$", source.read_text(), re.M))


def lender_page(value, hosts):
    if not isinstance(value, str) or len(value) > 2048:
        return None
    try:
        url = urlsplit(value.strip())
        host = (url.hostname or '').lower().removesuffix('.')
        if host not in hosts or url.username is not None or url.password is not None or url.scheme not in ('http', 'https'):
            return None
        if url.port not in (None, 443 if url.scheme == 'https' else 80):
            return None
        path = unquote(url.path or '/', errors='strict')
    except (ValueError, UnicodeError):
        return None
    credentials = {'accesstoken', 'apikey', 'auth', 'authorization', 'key', 'password', 'passwd',
                   'secret', 'session', 'sessionid', 'signature', 'token'}
    if any(re.sub('[-_]', '', key.casefold()) in credentials for key, _ in parse_qsl(url.query, keep_blank_values=True)):
        return None
    if (re.search(r'\.(?:pdf|json|xml|ya?ml|csv|rss|atom|txt)/?$', path, re.I)
            or re.search(r'(?:^|/)(?:apis?|cdr|cds-au|open-?banking|feed|rss|atom)(?:/|$)', path, re.I)
            or re.match(r'(?:apis?|cdr|cds|open-?banking)[.-]', host, re.I)):
        return None
    landing = bool(re.fullmatch(r'/(?:index\.(?:html?|php)/?|home/?|(?:en|en-au)/?)?', path, re.I))
    normalized = urlunsplit(('https', host, quote(url.path or '/', safe="/%:;@!$&'()*+,=-._~"),
                             quote(url.query, safe="&=+:;@!$/?%(),-._~"), ''))
    return normalized, landing


def destinations(details, sources, keys):
    hosts = registry_hosts()
    if not hosts:
        raise ValueError('Missing registered lender host population')
    result = {}
    for key in sorted(set(keys)):
        links = details['products'].get(key, {}).get('links') or {}
        pages = [page for kind in ('overview', 'fees', 'eligibility', 'terms', 'bundle')
                 if (page := lender_page(links.get(kind), hosts))]
        if pages:
            result[key] = next((url for url, landing in pages if not landing), pages[0][0])
        elif (fallback := lender_page(sources.get(key), hosts)):
            result[key] = fallback[0]
    return result



def public_assets(manifest, archive, core_sha, details_sha):
    """Return edition-bound public discovery/rate bytes and keys in the app cache format."""
    capability = manifest.get('public_rate_catalogue')
    if capability is None:
        return {}, {}
    identity = dict(schemaVersion=1, runDate=manifest['run_date'], coreSha256=core_sha,
                    detailsSha256=details_sha, generationId=manifest['source_observation']['generation_id'])
    if any(capability.get(k) != v for k, v in identity.items()):
        raise ValueError('Unbound lender website catalogue capability')
    content_key = digest(canonical(capability))
    products, files = {}, {}
    tag = manifest['tag']
    expected_root = 'https://github.com/yanniedog/AR-local/releases/download/' + tag + '/'
    assets = [capability['index'], *capability['shards']]
    if len(assets) > 129 or sum(a['decodedBytes'] for a in assets) > 64 * 1024 * 1024:
        raise ValueError('Public catalogue asset bounds exceeded')
    for ordinal, descriptor in enumerate(assets):
        name, sha = descriptor['name'], descriptor['sha256']
        kind = r'shard-\d{4}' if ordinal else 'index'
        pattern = 'public-rate-' + kind + '-' + manifest['run_date'] + '-' + sha[:12] + r'\.json\.gz'
        if (not re.fullmatch(r'[a-f0-9]{64}', sha) or not re.fullmatch(pattern, name)
                or descriptor['url'] != expected_root + name or descriptor['encoding'] != 'gzip'):
            raise ValueError('Unbound lender website asset identity')
        data = rate_sources.verified(archive.fetch(rate_sources.DELIVERY + tag + '/' + name), sha)
        if len(data) != descriptor['bytes']:
            raise ValueError('Lender website asset size mismatch')
        with gzip.GzipFile(fileobj=io.BytesIO(data)) as stream:
            decoded = stream.read(descriptor['decodedBytes'] + 1)
        if len(decoded) != descriptor['decodedBytes']:
            raise ValueError('Lender website decoded asset size mismatch')
        parsed = json.loads(decoded)
        if any(parsed.get(k) != v for k, v in identity.items()):
            raise ValueError('Lender website discovery changed edition')
        for product in parsed.get('products', []):
            url = (product.get('sourceEvidence') or {}).get('url')
            if url and products.setdefault(product['productKey'], url) != url:
                raise ValueError('Conflicting lender website source')
        key = content_key + '-' + sha + '.hex'
        if key in files:
            raise ValueError('Duplicate public catalogue asset')
        files[key] = data.hex().encode('ascii')
    return products, files


def from_frozen(archive, edition):
    manifest = json.loads(rate_sources.verified(archive.fetch(rate_sources.DELIVERY + edition['tag'] +
        '/manifest.json'), edition['manifestSha256']))
    details = json.loads(gzip.decompress(rate_sources.verified((archive.directory / 'bodies' / edition['detailsSha256']).read_bytes(),
                                                              edition['detailsSha256'])))
    products, files = public_assets(manifest, archive, edition['coreSha256'], edition['detailsSha256'])
    return details, products, files


def target_population(core, details, products, unpriced):
    all_priced = {row['product_key'] for group in core['sections'].values() for row in group['rates']}
    if unpriced:
        keys = {key for key, item in details['products'].items() if key not in all_priced and
                item.get('displayIdentity', {}).get('productCategory') == 'TRANS_AND_SAVINGS_ACCOUNTS'}
    else:
        keys = {r['product_key'] for r in core['sections']['Savings']['rates']}
    targets = destinations(details, products, keys)
    return dict(included=targets, excluded=sorted(keys - targets.keys()))


def apply_population(core, details, targets, unpriced):
    # Compute the unpriced population against all original priced sections.
    # A price hidden by the website preference cannot become an unpriced product.
    if unpriced:
        return core, {**details, 'products': {key: item for key, item in details['products'].items() if key in targets}}
    group = core['sections']['Savings']
    rates = [row for row in group['rates'] if row['product_key'] in targets]
    return {**core, 'sections': {**core['sections'], 'Savings': {**group, 'rates': rates}}}, details

def qualified_destinations(sources):
    """Map every known frozen product key to its qualifying lender URL, across all sections."""
    from paired_financial_measure import SourceArchive, edition_inputs, load
    edition = load(sources / 'edition.json')
    match = re.fullmatch(r'app-payload-(\d{4}-\d{2}-\d{2})-r\d{6}', edition['tag'])
    if not match:
        raise ValueError('Invalid frozen edition')
    archive = SourceArchive(sources, False)
    core, confirmed = edition_inputs(archive, match[1])
    if edition != confirmed:
        raise ValueError('Incorrect frozen product website edition')
    details, public, _ = from_frozen(archive, edition)
    keys = set(details['products']) | set(public)
    keys.update(row['product_key'] for group in core['sections'].values() for row in group['rates'])
    return destinations(details, public, keys)
