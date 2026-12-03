"""Replay a tiny immutable edition through the same archived-request verifier as CI."""
import gzip
import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch, call

from paired_financial_measure import SourceArchive, canonical, digest, rate_sources, write
from paired_financial_public_seed import cache_files, isolate_before_launch, protect_app_network


class NetworkIsolationTest(unittest.TestCase):
    def test_secondary_default_route_after_initial_disconnect(self):
        none = dict(state=dict(airplaneMode='1', activeDefaultNetworks=['none']), links='1: lo: UP', dummyLinks='3: dummy0: UP', routes='default dev dummy0 table dummy0', routes6='')
        route = dict(state=dict(airplaneMode='1', activeDefaultNetworks=['101']), links='2: eth0: UP', dummyLinks='', routes='default via 10.0.2.2 dev wlan1 table 101', routes6='')
        with TemporaryDirectory() as tmp, patch('paired_financial_public_seed.network_sample',
                side_effect=[none, dict(route, state=none['state']), none, none, none]), patch('paired_financial_public_seed.adb') as run, patch('time.sleep'):
            isolate_before_launch(Path(tmp), 'after-cache')
            self.assertEqual(json.loads((Path(tmp) / 'network-trace-after-cache.json').read_text()),
                             [none, dict(route, state=none['state']), none, none, none])
            run.assert_any_call('shell', 'ip', 'link', 'set', 'dev', 'eth0', 'down')
            run.assert_any_call('shell', 'ip', 'link', 'set', 'dev', 'wlan1', 'down')

    def test_verify_requires_rules_for_both_ip_families(self):
        rule = '-A OUTPUT -m owner --uid-owner 10123 -j REJECT'
        with patch('paired_financial_public_seed.adb', return_value=rule) as run:
            protect_app_network('10123')
            self.assertEqual(run.call_args_list, [call('shell', cmd, '-w', '5', '-S', 'OUTPUT', '1')
                             for cmd in ('iptables', 'ip6tables')])
        with patch('paired_financial_public_seed.adb', return_value='-A OUTPUT -j ACCEPT'), self.assertRaises(ValueError):
            protect_app_network('10123')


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
