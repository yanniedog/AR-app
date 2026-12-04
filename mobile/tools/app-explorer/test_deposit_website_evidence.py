import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from deposit_website_compare import reconcile
from unittest.mock import patch

from deposit_website_evidence import destinations, lender_page
from savings_display import establish_website_mode, open_tiers, website_control
from unittest.mock import Mock


class LenderWebsiteEvidence(unittest.TestCase):
    def test_website_action_waits_at_the_header_for_the_exact_selected_tier(self):
        from savings_display import verify_website_action
        quote = ['rate-evidence', 'day', 'sha', 'Savings', 'key', 4]
        action = ['product-website', 'key', 'https://bank.example/']
        node = {'resource-id': json.dumps(action, separators=(',', ':')), 'enabled':'true',
                'clickable':'true', 'bounds':'[32,707][398,806]'}
        marker = {'resource-id': json.dumps(quote, separators=(',', ':'))}
        frames = [(b'<previous/>', [node]), (b'<mounting/>', [marker]), (b'<ready/>', [node, marker])]
        with TemporaryDirectory() as tmp, patch('savings_display.hierarchy', side_effect=frames), \
                patch('savings_display.select_precise_tier'), patch('savings_display.keyboard_hidden'), \
                patch('savings_display.time.sleep'), patch('savings_display.adb', return_value=b'png') as adb:
            out = Path(tmp)
            verify_website_action([{'product_key':'key','rate_index':4}], {'tag':'day','sha256':'sha'},
                                  {'key':action[-1]}, out)
            self.assertEqual((out/'website-action.xml').read_bytes(), b'<ready/>')
            self.assertFalse(any('swipe' in call.args for call in adb.call_args_list))

    def test_hydration_requires_a_visible_priced_action_for_the_same_saved_tier(self):
        from savings_display import has_priced_account
        base = {'clickable': 'true', 'bounds': '[15,80][210,172]', 'package': 'com.eyex.australianrates'}
        save = dict(base, **{'resource-id': 'rate-save:Bank%7Cid%7Ccategory%7CAccount:0'})
        price = dict(base, **{'resource-id': '', 'content-desc': 'Account, Bank, Advertised rate 3.225%'})
        self.assertTrue(has_priced_account([save, price]))
        for changed in ({'bounds': '[18,190][218,272]'}, {'visible-to-user': 'false'},
                        {'content-desc': 'Other account, Bank, Advertised rate 3.225%'},
                        {'content-desc': 'Account, Bank, Unknown'}):
            self.assertFalse(has_priced_account([save, dict(price, **changed)]))

    def test_source_precedence_and_membership(self):
        host = 'bank.example'
        root = 'https://' + host + '/'
        details = {'products': {
            'terms': {'links': {'overview': root, 'eligibility': root + 'eligibility'}},
            'home': {'links': {'terms': 'http://bank.example./#section'}},
            'fallback': {'links': {'overview': root + 'fees.pdf'}},
            'unknown': {'links': {'overview': 'https://supplementary.example/'}},
        }}
        with patch('deposit_website_evidence.registry_hosts', return_value={host}):
            self.assertEqual(destinations(details, {'fallback': root + 'offers', 'home': root + 'other'},
                                         ['terms', 'home', 'fallback', 'unknown', 'missing']),
                             {'terms': root + 'eligibility', 'home': root, 'fallback': root + 'offers'})

    def test_technical_document_and_credential_urls_do_not_qualify(self):
        for url in ['https://bank.example/a%2epdf', 'https://bank.example/api/one',
                    'https://bank.example/rates?api_key=private', 'https://bank.example:444/',
                    'https://bank.example/feed/', 'https://other.bank.example/']:
            self.assertIsNone(lender_page(url, {'bank.example'}), url)

    def test_switch_requires_exact_native_state(self):
        attrs = {'resource-id': 'lender-website-available', 'enabled': 'true', 'clickable': 'true',
                 'checkable': 'true', 'checked': 'true'}
        self.assertEqual(website_control([attrs], True), attrs)
        self.assertIsNone(website_control([attrs], False))
        self.assertIsNone(website_control([dict(attrs, checkable='false')], True))
        self.assertIsNone(website_control([attrs, attrs], True))

    def test_four_distinct_native_populations_share_one_edition_and_exact_label(self):
        with TemporaryDirectory() as temporary:
            root = Path(temporary)
            for unpriced in [False, True]:
                for mode in ['on', 'off']:
                    destination = root / (str(unpriced) + mode)
                    destination.mkdir()
                    account = 'unpriced' if unpriced else 'priced'
                    targets = {account: 'https://bank.example/'}
                    source = dict(included=targets, excluded=['other'], manifestSha256='m', coreSha256='c',
                                  detailsSha256='d', registeredHostsSha256='r', catalogueAssets={})
                    (destination / 'website-source-population.json').write_text(json.dumps(source))
                    summary = dict(websiteMode=mode, sourceSha='commit', apkSha256='apk', status='matched')
                    keys = [account, 'other'] if mode == 'off' else [account]
                    if unpriced:
                        summary['observed'] = {key: key for key in keys}
                    else:
                        summary['observedTiers'] = len(keys)
                        (destination / 'observed.json').write_text(json.dumps(
                            [dict(productKey=key, rateIndex=0, text=key + ' 2.225%') for key in keys]))
                        if mode == 'on':
                            (destination / 'website-action.json').write_text(json.dumps(['product-website', account, targets[account]]))
                    (destination / 'summary.json').write_text(json.dumps(summary))
            output = root / 'result.json'
            reconcile(root, output)
            self.assertEqual(json.loads(output.read_text())['populations']['priced']['filteredOut'], 1)
            ledger = root / 'Falseon/observed.json'
            original = ledger.read_text()
            ledger.write_text(original.replace('2.225%', '2.23%'))
            with self.assertRaisesRegex(ValueError, 'displayed text'):
                reconcile(root, output)
            ledger.write_text(original)
            receipt = root / 'Trueoff/summary.json'
            receipt.write_text(receipt.read_text().replace('"apk"', '"different"'))
            with self.assertRaisesRegex(ValueError, 'inputs differ'):
                reconcile(root, output)

    def test_pending_native_membership_never_becomes_a_zero_census(self):
        identifier = {'resource-id': 'published-deposit-tiers-Savings-hash-1-1', 'text': ''}
        loading = (b'<loading/>', [identifier, {'resource-id': '', 'text': 'Loading'}])
        ready = (b'<ready/>', [identifier])
        evidence = Mock()
        with patch.dict('os.environ', {'DISPLAY_WEBSITE': 'on'}), patch('savings_display.adb'), \
                patch('savings_display.time.sleep'), patch('savings_display.hierarchy', side_effect=[loading, ready]):
            open_tiers('Savings', 'published-deposit-tiers-Savings-hash', evidence)
        self.assertEqual([c.args for c in evidence.writestr.call_args_list],
                         [('website-loading-001.xml', b'<loading/>'), ('tiers-ready.xml', b'<ready/>')])

    def test_held_navigation_button_is_pressed_once_after_position_settles(self):
        def frame(at):
            return (b'<native/>', [{'resource-id': 'open-published-deposit-tiers', 'clickable': 'true',
                'enabled': 'true', 'content-desc': 'All published rates', 'text': '', 'bounds': at}])
        frames = [frame('[0,20][30,40]'), *[frame('[0,60][30,90]') for _ in range(5)],
                  (b'<done/>', [{'resource-id':'published-deposit-tiers-Savings-ready'}])]
        with patch('savings_display.adb'), patch('savings_display.time.sleep'), \
                patch('savings_display.hierarchy', side_effect=frames), patch('savings_display.tap') as tap:
            open_tiers('Savings', 'published-deposit-tiers-Savings', Mock())
        self.assertEqual(tap.call_count, 1)
        self.assertEqual(tap.call_args.args[0]['bounds'], '[0,60][30,90]')

    def test_unpriced_filter_waits_for_open_sheet_and_stable_bounds(self):
        from deposit_unpriced_display import control
        moving = {'content-desc':'No listed rate','clickable':'true','enabled':'true','bounds':'[372,1193][688,1289]'}
        settled = dict(moving, bounds='[372,377][688,473]')
        frames = [(b'<moving/>', [moving, {'text':'Filter \u00b7 Loading'}]), (b'<first/>', [moving]),
                  (b'<ready/>', [settled]), (b'<stable/>', [settled])]
        with TemporaryDirectory() as tmp, patch('deposit_unpriced_display.time.sleep'), \
                patch('deposit_unpriced_display.hierarchy', side_effect=frames):
            out = Path(tmp)
            self.assertEqual(control(out,'unpriced','No listed rate'), settled)
            self.assertEqual((out/'unpriced-initial.xml').read_bytes(), b'<moving/>')
            self.assertEqual((out/'unpriced.xml').read_bytes(), b'<stable/>')

    def test_explicit_off_survives_a_real_process_restart_after_priced_content(self):
        def frame(checked, ready=True):
            nodes = [{'resource-id':'lender-website-available','enabled':'true','clickable':'true',
                      'checkable':'true','checked':str(checked).lower(),'bounds':'[1,30][40,62]'}]
            if ready:
                nodes.extend([{'resource-id':'rate-save:Bank%7CId%7CCategory%7COffer:1',
                              'clickable':'true','bounds':'[20,100][60,180]'},
                             {'resource-id':'','content-desc':'Offer, Bank, Advertised rate 6.00%',
                              'clickable':'true','bounds':'[70,100][300,180]'}])
            return b'<native/>', nodes
        frames = [frame(True, False), frame(True), frame(True), frame(False), frame(False),
                  frame(True, False), frame(False), frame(False)]
        pids = iter([b'1755', b'1994'])
        def device(*args):
            return next(pids) if args[:2] == ('shell', 'pidof') else b'png'
        with TemporaryDirectory() as tmp, patch('savings_display.time.sleep'), patch('savings_display.tap') as tap, \
                patch('savings_display.adb', side_effect=device) as adb, patch('savings_display.hierarchy', side_effect=frames):
            establish_website_mode('off', Path(tmp))
            self.assertEqual(tap.call_count, 1)
            self.assertTrue(any(c.args[:3] == ('shell','am','force-stop') for c in adb.call_args_list))
            self.assertTrue((Path(tmp)/'website-off-after-relaunch.xml').is_file())
