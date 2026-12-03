"""Bind a clean online walkthrough to the installed binary and the frozen financial edition."""
import gzip
import hashlib
import json
import os
import re

from paired_financial_android import Native, PACKAGE, adb, shell


def digest(data):
    return hashlib.sha256(data).hexdigest()


class OnlineCandidate:
    def __init__(self, sources, apk, output):
        self.sources = sources
        self.edition = json.loads((sources / 'edition.json').read_bytes())
        self.assets = json.loads((sources / 'assets.json').read_bytes())['files']
        if not re.fullmatch(r'emulator-\d+', adb('get-serialno').decode().strip()) or shell('id', '-u').strip() != b'0':
            raise ValueError('A disposable rooted emulator is required')
        installed = shell('pm', 'path', PACKAGE).decode().strip().removeprefix('package:')
        self.apk_sha = digest(apk.read_bytes())
        if not installed.endswith('/base.apk') or digest(adb('exec-out', 'cat', installed, timeout=120)) != self.apk_sha:
            raise ValueError('Installed candidate differs')
        if b'Success' not in shell('pm', 'clear', PACKAGE):
            raise ValueError('Cannot start a clean candidate')
        self.native = Native(output)

    def frozen(self, sha):
        blob = (self.sources / 'bodies' / sha).read_bytes()
        if digest(blob) != sha:
            raise ValueError('Frozen input digest differs')
        return json.loads(gzip.decompress(blob))

    def bind_cache(self, keys):
        meta = json.loads(adb('exec-out', 'cat', '/data/user/0/' + PACKAGE + '/files/payload/core-meta.json'))
        manifest = meta['manifest']
        if (meta['coreSha'] != self.edition['coreSha256'] or manifest['tag'] != self.edition['tag']
                or any(manifest['files'][k]['sha256'] != self.assets[k]['sha256'] for k in keys)):
            raise ValueError('The online app opened a different edition from the paired financial run')

    def receipt(self, checks):
        return dict(sourceSha=os.environ['SOURCE_SHA'], apkSha256=self.apk_sha, edition=self.edition, checks=checks)
