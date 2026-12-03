"""Replay a tiny immutable edition through the same archived-request verifier as CI."""
import gzip
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from paired_financial_measure import SourceArchive, canonical, digest, rate_sources, write
from paired_financial_public_seed import cache_files


class FrozenPublicCacheTest(unittest.TestCase):
    def test_encoded_bytes_and_archive_binding(self):
        day = '2026-12-03'
        tag = 'app-payload-' + day + '-r000001'
        immutable = 'https://github.com/yanniedog/AR-local/releases/download/' + tag + '/'
        prefix = rate_sources.DELIVERY + tag + '/'
        manifest = dict(tag=tag, run_date=day, payload_revision=1, files={})
        bodies = {}
        core = b'{ "run_date": "2026-12-03", "items": [] }\n'
        details = b'{ "run_date": "2026-12-03", "products": [] }\n'
        for name, raw in [('core', core), ('details', details)]:
            compressed = gzip.compress(raw, mtime=0)
            filename = name + '.json.gz'
            manifest['files'][name] = dict(name=filename, bytes=len(compressed), sha256=digest(compressed),
                                           url=immutable + filename)
            bodies[prefix + filename] = compressed
        bodies[prefix + 'manifest.json'] = canonical(manifest)
        manifest_sha = digest(bodies[prefix + 'manifest.json'])
        head = dict(revision=1, manifest_url=immutable + 'manifest.json', manifest_sha256=manifest_sha)
        bodies[rate_sources.DELIVERY + 'app-payload-latest/dates-index.json'] = canonical(
            dict(dates=[day], revision_heads={day: head}))
        with TemporaryDirectory() as tmp:
            directory = Path(tmp)
            archive = SourceArchive(directory, True)
            archive.fetch_live = lambda url, *args, **kwargs: (200, bodies[url])
            for url in bodies:
                archive.fetch(url)
            write(directory / 'requests.json', archive.index)
            edition = dict(tag=tag, manifestSha256=manifest_sha,
                           coreSha256=manifest['files']['core']['sha256'], detailsSha256=manifest['files']['details']['sha256'])
            write(directory / 'edition.json', edition)
            actual, files = cache_files(directory)
            self.assertEqual(actual, edition)
            self.assertEqual(json.loads(files['core-meta.json'])['manifest'], manifest)
            index = json.loads(files['core-meta.json'])['historyDatesIndex']
            self.assertEqual(index['revision_heads'][day], head)
            self.assertEqual(json.loads(files['core-bundle.json'])['meta']['historyDatesIndex'], index)
            self.assertTrue(files['core-bundle.json'].endswith(b',"core":' + core + b'}'))
            name = 'details.json.' + edition['detailsSha256']
            self.assertEqual(files[name], details)
            self.assertEqual(json.loads(files[name + '.verified'])['contentSha256'], digest(details))
            (directory / 'bodies' / edition['detailsSha256']).write_bytes(b'damaged')
            with self.assertRaises(ValueError):
                cache_files(directory)
