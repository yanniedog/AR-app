import json
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest import TestCase
from unittest.mock import Mock, patch

import savings_display as census


def node(identifier='', text='', **attributes):
    return {'resource-id': identifier, 'text': text, 'content-desc': '', 'enabled': 'true', 'clickable': 'false',
            'class': 'android.widget.TextView', 'bounds': '[1,10][99,20]', **attributes}


def viewport(page, total_pages, indexes, count, first, last):
    bounds = node(f'published-deposit-tiers-Savings-core-{page}-{total_pages}', bounds='[0,0][100,100]')
    rows = [node(json.dumps(['published-deposit-tier', 'product', i], separators=(',', ':')),
                 'Account · Bank · Advertised rate · 2.225%') for i in indexes]
    return b'<hierarchy/>', [bounds, *rows, node(text=f'{first}–{last} / {count} rates'),
        node(**{'content-desc': 'Next page', 'enabled': 'true' if page < total_pages else 'false'})]


class SavingsPageCensus(TestCase):
    def verify(self, count, screens, directory):
        rows = [dict(product_key='product', rate_index=i, product_name='Account', provider='Bank', rate='0.02225')
                for i in range(1, count + 1)]
        apk = directory / 'app.apk'
        apk.write_bytes(b'apk')
        args = SimpleNamespace(section='Savings', query='', day='edition', source_sha='head', out=directory, apk=apk)
        with patch.object(census, 'fetch', return_value=b'{}'), \
             patch.object(census, 'edition', return_value=({'sections': {'Savings': {'rates': rows}}}, {'sha256': 'core'})), \
             patch.object(census, 'adb', return_value=b'apk'), patch.object(census, 'diagnostic', return_value=b''), \
             patch.object(census, 'open_tiers'), patch.object(census, 'keyboard_hidden', return_value=b'visible=false'), \
             patch.object(census, 'hierarchy', side_effect=screens):
            census.verify(args)
        return json.loads((directory / 'summary.json').read_text(encoding='utf-8'))

    def test_terminal_page_with_a_single_tier(self):
        with TemporaryDirectory() as tmp:
            proof = self.verify(1, [viewport(1, 1, [1], 1, 1, 1)], Path(tmp))
            self.assertEqual((proof['status'], proof['observedTiers']), ('matched', 1))

    def test_next_page_may_take_one_frame(self):
        first = viewport(1, 2, range(1, 21), 21, 1, 20)
        with TemporaryDirectory() as tmp:
            proof = self.verify(21, [first, first, (b'', [node('published-deposit-count')]),
                                     viewport(2, 2, [21], 21, 21, 21)], Path(tmp))
            self.assertEqual(proof['pageTransitions'], [3])
            self.assertEqual([p['observed'] for p in proof['pages']], [20, 1])
            self.assertEqual(proof['observedTiers'], 21)

    def test_rejects_a_footer_with_an_unseen_tier(self):
        with TemporaryDirectory() as tmp, self.assertRaisesRegex(ValueError, '1 distinct tiers'):
            self.verify(2, [viewport(1, 1, [1], 2, 1, 2)], Path(tmp))


class CatalogueNavigation(TestCase):
    def test_an_ignored_all_rates_tap_keeps_the_search_on_the_proper_screen(self):
        products = node('open-published-deposit-tiers', clickable='true')
        tier_list = node('published-deposit-tiers-Savings-core-1-1')
        field = node(text='Search', **{'class': 'android.widget.EditText'})
        count = node('published-deposit-count', text='12 / 595 products · 60 rates')
        archives = Mock()
        with patch.object(census, 'adb'), patch.object(census, 'tap') as tap, patch.object(census.time, 'sleep'), \
             patch.object(census, 'hierarchy', side_effect=[(b'', [products, field]), (b'', [products, field]),
                 (b'', [tier_list]), (b'', [tier_list,field]), (b'', [tier_list, dict(field, text='Notice Saver')]), (b'', [tier_list, count, dict(field, text='Notice Saver')])]):
            census.open_tiers('Savings', 'published-deposit-tiers-Savings-core-', archives)
            census.enter_search('Notice Saver', 'published-deposit-tiers-Savings-core-', 12, 60, archives)
        self.assertEqual([call.args[0] for call in tap.call_args_list], [products, products, field])


class UnpricedSavingsIdentity(TestCase):
    def test_expected_keys_exclude_other_categories_and_any_already_priced_product(self):
        from deposit_unpriced_display import published_keys
        category = 'TRANS_AND_SAVINGS_ACCOUNTS'
        core = {'run_date': '2026-12-03', 'sections': {'TD': {'rates': [{'product_key': 'elsewhere-priced'}]}}}
        details = {'run_date': core['run_date'], 'products': {
            key: {'displayIdentity': {'productCategory': group, 'name': key, 'provider': 'Bank'}}
            for key, group in [('unpriced', category), ('elsewhere-priced', category), ('mortgage', 'RESIDENTIAL_MORTGAGES')]}}
        self.assertEqual(set(published_keys(core, details)), {'unpriced'})

    def test_key_label_and_uniqueness_are_verified_together(self):
        from deposit_unpriced_display import check_rows
        wanted = {'K|A': {'name': 'Account', 'provider': 'Bank'}}
        card = node('product-unlisted:K%7CA', **{'content-desc': 'Account, Bank, No listed rate', 'clickable': 'true'})
        self.assertEqual(set(check_rows([card], wanted)), {'K|A'})
        with self.assertRaisesRegex(ValueError, 'duplicate'):
            check_rows([card, card], wanted)
        with self.assertRaisesRegex(ValueError, 'wrong lender'):
            check_rows([{**card, 'content-desc': 'Account, Another, No listed rate'}], wanted)
