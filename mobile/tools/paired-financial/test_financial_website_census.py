import gzip
import hashlib
import json
import unittest
from unittest.mock import Mock

from paired_financial_website_replay import native_switch, reconcile
from paired_financial_website_sources import apply_population, public_assets, target_population


class WebsiteFilterProof(unittest.TestCase):
    def test_hydration_requires_a_visible_priced_action_for_the_same_saved_tier(self):
        from paired_financial_catalogue_replay import ranked_rate_visible
        base = {'clickable': 'true', 'bounds': '[15,80][210,172]', 'package': 'com.eyex.australianrates'}
        save = dict(base, **{'resource-id': 'rate-save:Bank%7Cid%7Ccategory%7CAccount:0'})
        price = dict(base, **{'resource-id': '', 'content-desc': 'Account, Bank, Advertised rate 3.225%'})
        self.assertTrue(ranked_rate_visible([save, price]))
        for changed in ({'bounds': '[18,190][218,272]'}, {'visible-to-user': 'false'},
                        {'content-desc': 'Other account, Bank, Advertised rate 3.225%'},
                        {'content-desc': 'Account, Bank, Unknown'}):
            self.assertFalse(ranked_rate_visible([save, dict(price, **changed)]))

    def test_actual_membership_and_no_promotion_of_priced_products(self):
        core = {'sections': {'Savings': {'rates': [{'product_key':'priced-no-link'}, {'product_key':'priced-source'}]},
                             'TD': {'rates': [{'product_key':'td'}]}}}
        identity = {'productCategory': 'TRANS_AND_SAVINGS_ACCOUNTS'}
        details = {'products': {key: {'displayIdentity': identity, 'links': links} for key, links in [
            ('priced-no-link',{}), ('priced-source',{}), ('unpriced',{'overview':'https://www.qbank.com.au/'}),
            ('td',{'terms':'https://www.qbank.com.au/rates'})]}}
        sources = {'priced-source': 'https://www.qbank.com.au/savings'}
        priced = target_population(core, details, sources, False)
        unpriced = target_population(core, details, sources, True)
        self.assertEqual(set(priced['included']), {'priced-source'})
        self.assertEqual(set(unpriced['included']), {'unpriced'})
        unchanged, filtered = apply_population(core, details, unpriced['included'], True)
        self.assertIs(unchanged, core)
        self.assertEqual(set(filtered['products']), {'unpriced'})

    def test_discovery_source_requires_exact_asset_binding_and_app_cache_identity(self):
        tag = 'app-payload-2026-12-03-r000002'
        identity = dict(runDate='2026-12-03', coreSha256='a'*64, detailsSha256='b'*64,
                        generationId='gen', schemaVersion=1)
        raw = json.dumps(dict(**identity, products=[dict(productKey='k', sourceEvidence={'url':'https://www.qbank.com.au/'})])).encode()
        data = gzip.compress(raw)
        sha = hashlib.sha256(data).hexdigest()
        name = 'public-rate-index-2026-12-03-' + sha[:12] + '.json.gz'
        asset = dict(name=name, sha256=sha, bytes=len(data), decodedBytes=len(raw), encoding='gzip',
                     url='https://github.com/yanniedog/AR-local/releases/download/' + tag + '/' + name)
        capability = dict(**identity, index=asset, shards=[])
        manifest = dict(tag=tag, run_date=identity['runDate'], public_rate_catalogue=capability, source_observation={'generation_id':'gen'})
        archive = Mock()
        archive.fetch.return_value = data
        sources, files = public_assets(manifest, archive, 'a'*64, 'b'*64)
        self.assertEqual(sources['k'],'https://www.qbank.com.au/')
        key = hashlib.sha256(json.dumps(capability, separators=(',', ':'), sort_keys=True).encode()).hexdigest() + '-' + sha + '.hex'
        self.assertEqual(files, {key: data.hex().encode()})
        archive.fetch.return_value = data + b'!'
        with self.assertRaises(ValueError):
            public_assets(manifest, archive,'a'*64,'b'*64)

    def test_missing_mode_and_android_state_are_rejected(self):
        with self.assertRaises(ValueError):
            reconcile(None, {}, 'apk', 'source')
        raw = b'<hierarchy><node package="com.eyex.australianrates" resource-id="lender-website-available" enabled="true" checkable="true" clickable="true" checked="true" bounds="[2,10][20,100]" /></hierarchy>'
        native_switch(raw, True)
        with self.assertRaises(ValueError):
            native_switch(raw, False)
        with self.assertRaises(ValueError):
            native_switch(raw.replace(b'[2,10][20,100]', b'[20,100][2,10]'), True)
