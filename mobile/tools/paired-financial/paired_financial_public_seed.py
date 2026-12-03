"""Install and attest the frozen public edition on a disposable rooted Android emulator."""
import argparse
import gzip
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time

from paired_financial_measure import SourceArchive, canonical, digest, edition_inputs, load, write

PACKAGE = 'com.eyex.australianrates'
HOME = '/data/user/0/' + PACKAGE
CACHE = HOME + '/files/payload'


def cache_files(sources):
    edition = load(sources / 'edition.json')
    day = re.fullmatch(r'app-payload-(\d{4}-\d{2}-\d{2})-r\d+', edition['tag']).group(1)
    _, identity = edition_inputs(SourceArchive(sources, False), day)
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
    meta = canonical(dict(source='cache', savedAt=day + 'T00:00:00Z', manifest=manifest,
                          coreSha=identity['coreSha256'], detailsSha=sha))
    return edition, {'core-meta.json': meta, 'core-bundle.json': b'{"meta":' + meta + b',"core":' + core + b'}',
                     'details.json.' + sha: details, 'details.json.' + sha + '.verified': canonical(
                         dict(schemaVersion=1, assetSha256=sha, contentSha256=digest(details)))}


def adb(*args):
    return subprocess.check_output(['adb', *args], timeout=120).decode().strip()


def offline():
    mode = adb('shell', 'settings', 'get', 'global', 'airplane_mode_on')
    networks = re.findall(r'^\s*Active default network:\s*(\S+)\s*$', adb('shell', 'dumpsys', 'connectivity'), re.M)
    return mode == '1' and networks == ['none']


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
        for _ in range(30):
            if offline():
                break
            time.sleep(1)
        if not offline():
            raise ValueError('Emulator still connected')
        if adb('shell', 'pm', 'clear', PACKAGE) != 'Success':
            raise ValueError('Application data clear failed')
        owner = adb('shell', 'stat', '-c', '%u:%g', HOME)
        if not re.fullmatch(r'[1-9]\d*:[1-9]\d*', owner):
            raise ValueError('Invalid Android package ownership')
        adb('shell', 'mkdir', '-p', CACHE)
        with tempfile.TemporaryDirectory() as tmp:
            for name, data in files.items():
                path = Path(tmp) / name
                path.write_bytes(data)
                adb('push', str(path), CACHE + '/' + name)
        adb('shell', 'chown', '-R', owner, HOME + '/files')
        adb('shell', 'restorecon', '-RF', HOME + '/files')
    if not offline():
        raise ValueError('Network isolation failed')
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
