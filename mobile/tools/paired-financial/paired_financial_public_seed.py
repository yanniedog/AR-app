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


def android_uid():
    uid = adb('shell', 'stat', '-c', '%u', HOME)
    if not re.fullmatch(r'[1-9]\d{4,}', uid):
        raise ValueError('Cannot bind network isolation to installed Android application')
    return uid


def protect_app_network(uid, install=False):
    # Block this app's IPv4 and IPv6 sockets even if an emulator link reappears.
    # adb and UIAutomator run under separate identities.
    rule = ['OUTPUT', '-m', 'owner', '--uid-owner', uid, '-j', 'REJECT']
    for program in ('iptables', 'ip6tables'):
        if install:
            adb('shell', program, '-w', '5', '-I', *rule)
        first = adb('shell', program, '-w', '5', '-S', 'OUTPUT', '1').split()
        expected = ['-A', *rule]
        if first[:len(expected)] != expected or first[len(expected):] not in (
                [], ['--reject-with', 'icmp-port-unreachable'], ['--reject-with', 'icmp6-port-unreachable']):
            raise ValueError('App network guard is not the first ' + program + ' OUTPUT rule: ' + str(first))


def network_sample():
    return dict(state=network_state(), links=adb('shell', 'ip', '-o', 'link', 'show'),
                dummyLinks=adb('shell', 'ip', '-o', 'link', 'show', 'type', 'dummy'),
                routes=adb('shell', 'ip', 'route', 'show', 'table', 'all'),
                routes6=adb('shell', 'ip', '-6', 'route', 'show', 'table', 'all'))


def default_uplinks(sample):
    interfaces = set()
    for routes in (sample['routes'], sample['routes6']):
        interfaces.update(re.findall(r'^default\s+[^\n]*?\bdev\s+([a-zA-Z0-9_.-]+)\b', routes, re.M))
    # Android keeps a local-only dummy routing table even with all uplinks disabled.
    dummy = re.findall(r'^\d+: ([a-zA-Z0-9_.-]+)(?:@[^:]+)?:', sample['dummyLinks'], re.M)
    return interfaces.difference({'lo'}, dummy)


def disconnected(sample):
    return offline(sample['state']) and not default_uplinks(sample)


def isolate_before_launch(output, phase):
    samples = []
    consecutive = 0
    for _ in range(30):
        sample = network_sample()
        samples.append(sample)
        write(output / ('network-trace-' + phase + '.json'), samples)
        if disconnected(sample):
            consecutive += 1
            if consecutive >= 3:
                return
        else:
            consecutive = 0
            adb('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable')
            adb('shell', 'svc', 'wifi', 'disable')
            adb('shell', 'svc', 'data', 'disable')
            # AVD images can add a default uplink after the original Ethernet scan.
            # Restrict link changes to Ethernet and interfaces actually carrying
            # default routes inside this disposable guest.
            uplinks = set(re.findall(r'^\d+: (eth\d+)(?:@[^:]+)?:', sample['links'], re.M))
            for interface in sorted(uplinks | default_uplinks(sample)):
                adb('shell', 'ip', 'link', 'set', 'dev', interface, 'down')
        time.sleep(1)
    raise ValueError('Network isolation did not stabilize before launch: ' + str(samples[-1]['state']))


def run(action, sources, output):
    edition, files = cache_files(sources)
    serial = adb('get-serialno')
    if (not re.fullmatch(r'emulator-\d+', serial) or adb('shell', 'getprop', 'ro.kernel.qemu') != '1'
            or adb('shell', 'id', '-u') != '0'):
        raise ValueError('Expected a disposable rooted Android emulator')
    uid = android_uid()
    if action == 'seed':
        adb('shell', 'am', 'force-stop', PACKAGE)
        protect_app_network(uid, install=True)
        isolate_before_launch(output, 'before-cache')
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
        isolate_before_launch(output, 'after-cache')
    protect_app_network(uid)
    sample = network_sample()
    state = sample['state']
    write(output / ('network-links-' + action + '.json'), sample)
    write(output / ('public-network-' + action + '.json'), state)
    if not disconnected(sample):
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
