"""Independently derive eligible website destinations from edition-bound source assets."""
import gzip
import hashlib
import json
import re
from pathlib import Path
from urllib.parse import parse_qsl, quote, unquote, urlsplit, urlunsplit

from rate_sources import DELIVERY, fetch, verified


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


def asset_data(asset, source):
    name = asset['name']
    if not re.fullmatch(r'[\w.-]+\.json(?:\.gz)?', name) or asset['url'] != source['url'].rsplit('/', 1)[0] + '/' + name:
        raise ValueError('Unbound website evidence asset')
    raw = verified(fetch(DELIVERY + source['tag'] + '/' + name), asset['sha256'])
    if len(raw) != asset['bytes']:
        raise ValueError('Website evidence size mismatch')
    data = gzip.decompress(raw) if name.endswith('.gz') else raw
    if len(data) != asset.get('decodedBytes', len(data)):
        raise ValueError('Decoded website evidence size mismatch')
    return json.loads(data)


def website_population(index, day, source, keys, out, details=None):
    manifest_sha = index['revision_heads'][day]['manifest_sha256']
    manifest = json.loads(verified(fetch(DELIVERY + source['tag'] + '/manifest.json'), manifest_sha))
    asset = manifest['files']['details']
    if details is None:
        details = asset_data(asset, source)
    if details['run_date'] != day or manifest['files']['core']['sha256'] != source['sha256']:
        raise ValueError('Website sources do not match the core')
    sources, hashes = {}, {}
    capability = manifest.get('public_rate_catalogue')
    if capability is not None:
        expected = dict(runDate=day, coreSha256=source['sha256'], detailsSha256=asset['sha256'],
                        generationId=manifest['source_observation']['generation_id'], schemaVersion=1)
        if any(capability.get(k) != v for k, v in expected.items()):
            raise ValueError('Unbound public pricing capability')
        assets = [capability['index'], *capability['shards']]
        for descriptor in assets:
            raw = asset_data(descriptor, source)
            if any(raw.get(k) != v for k, v in expected.items()):
                raise ValueError('Mismatched public product source edition')
            hashes[descriptor['name']] = descriptor['sha256']
            for product in raw.get('products', []):
                url = (product.get('sourceEvidence') or {}).get('url')
                if url and sources.setdefault(product['productKey'], url) != url:
                    raise ValueError('Public product source URLs disagree')
    keys = set(keys)
    targets = destinations(details, sources, keys)
    receipt = dict(manifestSha256=manifest_sha, detailsSha256=asset['sha256'], coreSha256=source['sha256'],
                   catalogueAssets=hashes, registeredHostsSha256=hashlib.sha256('\n'.join(sorted(registry_hosts())).encode()).hexdigest(),
                   included=targets, excluded=sorted(keys - targets.keys()))
    (out / 'website-source-population.json').write_text(json.dumps(receipt, indent=2), encoding='utf-8')
    return targets
