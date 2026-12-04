"""Seed and verify the normal public product cache on the already-isolated paired Android device."""
import argparse
import re
import tempfile
from pathlib import Path

from paired_financial_measure import SourceArchive, digest, load, write
from paired_financial_public_seed import HOME, adb, android_uid, protect_app_network
from paired_financial_website_sources import from_frozen


def cache(action, sources, out):
    archive = SourceArchive(sources, False)
    _, _, files = from_frozen(archive, load(sources / 'edition.json'))
    if not re.fullmatch(r'emulator-\d+', adb('get-serialno')) or adb('shell', 'getprop', 'ro.kernel.qemu') != '1':
        raise ValueError('Expected the paired Android emulator')
    protect_app_network(android_uid())
    folder = HOME + '/cache/public-rates-v1'
    if action == 'seed' and files:
        owner = adb('shell', 'stat', '-c', '%u:%g', HOME)
        if not re.fullmatch(r'[1-9]\d*:[1-9]\d*', owner):
            raise ValueError('Unexpected app cache ownership')
        adb('shell', 'mkdir', '-p', folder)
        with tempfile.TemporaryDirectory() as tmp:
            for name, data in files.items():
                path = Path(tmp) / name
                path.write_bytes(data)
                adb('push', str(path), folder + '/' + name)
        adb('shell', 'chown', '-R', owner, folder)
        adb('shell', 'restorecon', '-RF', folder)
    hashes = {}
    for name, data in files.items():
        sha = adb('shell', 'sha256sum', folder + '/' + name).split()[0]
        if sha != digest(data):
            raise ValueError('Installed public discovery cache differs from the frozen body')
        hashes[name] = sha
    write(out / ('public-website-cache-' + action + '.json'), hashes)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['seed', 'verify'])
    parser.add_argument('sources', type=Path)
    parser.add_argument('out', type=Path)
    args = parser.parse_args()
    cache(args.action, args.sources, args.out)
