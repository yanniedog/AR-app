"""Install and attest the frozen public edition on a disposable rooted Android emulator."""
import argparse
import base64
import gzip
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time

from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load, rate_sources, write

PACKAGE = 'com.eyex.australianrates'
HOME = '/data/user/0/' + PACKAGE
CACHE = HOME + '/files/payload'


def optional_files(archive, manifest, day, core_sha):
    """Populate the normal disk caches used by search, bank history and spread listings."""
    files = {}
    optional_meta = {'coreSha': core_sha}
    paths = {'search_index': ('search-index.json', 'searchIndexSha'),
             'history_banks': ('history-banks.json', 'historyBanksSha'),
             'bank_history': ('bank-history.json', 'bankInsightsSha')}
    prefix = rate_sources.DELIVERY + manifest['tag'] + '/'
    for key in (*paths, 'bank_spread_history'):
        asset = manifest['files'].get(key)
        if asset is None:
            continue
        name, sha = asset['name'], asset['sha256']
        if (not re.fullmatch(r'[\w.-]+\.json\.gz', name) or not re.fullmatch(r'[a-f0-9]{64}', sha)
                or asset['url'] != 'https://github.com/yanniedog/AR-local/releases/download/' + manifest['tag'] + '/' + name):
            raise ValueError('Unbound optional asset ' + key)
        raw = archive.fetch(prefix + name)
        if len(raw) != asset['bytes'] or digest(raw) != sha:
            raise ValueError('Incorrect frozen asset ' + key)
        if key in paths:
            filename, meta_key = paths[key]
            files[filename + '.' + sha] = gzip.decompress(raw)
            optional_meta[meta_key] = sha
        else:
            encoded = base64.b64encode(raw).decode('ascii')
            entry = dict(core_sha256=core_sha, bank_spread_history_sha256=sha, run_date=day,
                         compressed_bytes=len(raw), encoded_bytes=len(encoded))
            root = 'bank-spread-history-v2/'
            files[root + 'index.json'] = canonical(dict(schema_version=3, transaction_sequence=1,
                                                        entries=[dict(entry, slot=0)]))
            files[root + 'records/slot-0.json'] = canonical(dict(entry, schema_version=2, raw_base64=encoded))
    if len(optional_meta) > 1:
        files['optional-meta.json'] = canonical(optional_meta)
    return files


def cache_files(sources):
    edition = load(sources / 'edition.json')
    day = re.fullmatch(r'app-payload-(\d{4}-\d{2}-\d{2})-r\d+', edition['tag']).group(1)
    archive = SourceArchive(sources, False)
    _, identity = edition_inputs(archive, day)
    dates_index = json.loads(archive.fetch(rate_sources.DELIVERY + 'app-payload-latest/dates-index.json'))
    if identity != edition:
        raise ValueError('Frozen edition identity mismatch')

    def blob(key):
        sha = identity[key + 'Sha256']
        body = (sources / 'bodies' / sha).read_bytes()
        if digest(body) != sha:
            raise ValueError('Corrupted ' + key)
        return body

    manifest = json.loads(blob('manifest'))
    details = gzip.decompress(blob('details'))
    core = gzip.decompress(blob('core'))
    if not manifest.get('payload_revision'):
        raise ValueError('Expected an immutable revision')
    sha = identity['detailsSha256']
    meta = canonical(dict(source='cache', savedAt=day + 'T00:00:00Z', manifest=manifest, historyDatesIndex=dates_index,
                          coreSha=identity['coreSha256'], detailsSha=sha))
    optional = optional_files(archive, manifest, day, identity['coreSha256'])
    return edition, {**optional, 'core-meta.json': meta, 'core-bundle.json': b'{"meta":' + meta + b',"core":' + core + b'}',
                     'details.json.' + sha: details, 'details.json.' + sha + '.verified': canonical(
                         dict(schemaVersion=1, assetSha256=sha, contentSha256=digest(details)))}


def adb(*args):
    return subprocess.check_output(['adb', *args], timeout=120).decode().strip()


def network_state():
    mode = adb('shell', 'settings', 'get', 'global', 'airplane_mode_on')
    networks = re.findall(r'^\s*Active default network:\s*(\S+)\s*$', adb('shell', 'dumpsys', 'connectivity'), re.M)
    return dict(airplaneMode=mode, activeDefaultNetworks=networks)


def offline(state):
    return state == dict(airplaneMode='1', activeDefaultNetworks=['none'])


def run(action, sources, output):
    edition, files = cache_files(sources)
    serial = adb('get-serialno')
    if (not re.fullmatch(r'emulator-\d+', serial) or adb('shell', 'getprop', 'ro.kernel.qemu') != '1'
            or adb('shell', 'id', '-u') != '0'):
        raise ValueError('Expected a disposable rooted Android emulator')
    if action == 'seed':
        adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable')
        adb('shell', 'svc', 'wifi', 'disable')
        adb('shell', 'svc', 'data', 'disable')
        # Google APIs emulators can keep a virtual Ethernet route after radios turn off.
        links = adb('shell', 'ip', '-o', 'link', 'show')
        for interface in re.findall(r'^\d+: (eth\d+)(?:@[^:]+)?:', links, re.M):
            adb('shell', 'ip', 'link', 'set', 'dev', interface, 'down')
        for _ in range(30):
            if offline(network_state()):
                break
            time.sleep(1)
        state = network_state()
        write(output / 'public-network-seed.json', state)
        if not offline(state):
            raise ValueError('Emulator still connected or network state unavailable: ' + str(state))
        if adb('shell', 'pm', 'clear', PACKAGE) != 'Success':
            raise ValueError('Application data clear failed')
        owner = adb('shell', 'stat', '-c', '%u:%g', HOME)
        if not re.fullmatch(r'[1-9]\d*:[1-9]\d*', owner):
            raise ValueError('Invalid Android package ownership')
        adb('shell', 'mkdir', '-p', CACHE)
        with tempfile.TemporaryDirectory() as tmp:
            for name, data in files.items():
                path = Path(tmp) / name
                path.parent.mkdir(parents=True, exist_ok=True)
                if '/' in name:
                    adb('shell', 'mkdir', '-p', CACHE + '/' + name.rsplit('/', 1)[0])
                path.write_bytes(data)
                adb('push', str(path), CACHE + '/' + name)
        adb('shell', 'chown', '-R', owner, HOME + '/files')
        adb('shell', 'restorecon', '-RF', HOME + '/files')
    state = network_state()
    write(output / ('public-network-' + action + '.json'), state)
    if not offline(state):
        raise ValueError('Network isolation failed: ' + str(state))
    hashes = {}
    for name, data in files.items():
        hashes[name] = adb('shell', 'sha256sum', CACHE + '/' + name).split()[0]
        if hashes[name] != digest(data):
            raise ValueError('Android cache differs for ' + name)
    write(output / ('public-cache-' + action + '.json'),
          dict(serial=serial, edition=edition, files=hashes, activeDefaultNetwork='none', airplaneMode=True))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['seed', 'verify'])
    parser.add_argument('sources', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    run(args.action, args.sources, args.output)
