import json
from pathlib import Path
import unittest

from tempfile import TemporaryDirectory
from rate_evidence import checkpoint, deposit_membership, deposit_population, normal
from retail_rates import AMB, AMB_INCOME, compare_page

# Exact native nodes, publication row and retail table cells from 28 November.
DATA = json.loads((Path(__file__).parent / 'testdata' / 'amb-income-plus-20261128.json').read_text())
ROW = DATA['sourceRow']


class ReleasedTermDeposit(unittest.TestCase):
    def test_native_row_and_offscreen_node(self):
        by_label = {('TD', normal(f"{ROW['product_name']}, {ROW['provider']}"), ROW['rate_index']): [ROW]}
        step = {'name': 'verify term deposit rates', 'slug': DATA['capture']}
        check = checkpoint(DATA, step, 'TD', 'Term deposits', by_label)
        self.assertEqual(check['errors'], [])
        legacy = checkpoint(DATA, step, 'TD', 'Term deposits', by_label, bound=False)
        self.assertEqual([r['state'] for r in legacy['rows']], ['date_only_match'])
        self.assertEqual([(r['product'], r['tier'], r['state']) for r in check['rows']], [(AMB_INCOME, 9, 'matched')])

    def test_deposit_catalogue_requires_edition_counts_and_a_visible_product(self):
        with TemporaryDirectory() as tmp:
            directory = Path(tmp)
            (directory / 'ui').mkdir()
            node = dict(pkg='com.eyex.australianrates', enabled=True, bounds=[0, 0, 5, 5], desc='', clickable=False)
            groups = {'a': [{'rate_index': 0}, {'rate_index': 1}], 'b': [{'rate_index': 0}]}
            nodes = [dict(node, id='published-deposit-count', text='2 / 2 products · 3 rates'),
                     dict(node, id='published-deposit-data-' + deposit_membership(groups), text=''),
                     dict(node, id='published-deposit-product', text='Account', clickable=True)]
            (directory / 'ui' / 'check.nodes.json').write_text(json.dumps(dict(size=[100, 100], nodes=nodes)))
            step = dict(slug='check')
            self.assertEqual(deposit_population(directory, step, groups, True)['state'], 'matched')
            self.assertEqual(deposit_population(directory, step, groups, False)['state'], 'unverified')
            self.assertEqual(deposit_population(directory, step, {'missing': groups['a'], 'b': groups['b']}, True)['state'], 'differs')

    def test_bank_frequency_despite_identical_percentage(self):
        page = compare_page(AMB, DATA['tableExcerpt'].encode(), {('TD', AMB_INCOME): [ROW]}, [AMB_INCOME])
        self.assertEqual(page['counts'], {'payment_frequency_differs': 1})
        self.assertEqual(page['rows'][0]['retailPercentByFrequency'], {'monthly': '5.60'})


class BankTermScopeTest(unittest.TestCase):
    def test_newcastle_term_whitespace_preserves_the_distinct_longer_term(self):
        from unittest.mock import patch
        from rate_sources import bank_receipt
        product = {'data': {'productId': 'TD_termdeposit', 'productCategory': 'TERM_DEPOSITS',
                            'depositRates': [
                                {'depositRateType': 'FIXED', 'additionalValue': 'P136D - P165D ', 'rate': '0.0365'},
                                {'depositRateType': 'FIXED', 'additionalValue': 'P136D - P165D', 'rate': '0.0375'},
                                {'depositRateType': 'FIXED', 'additionalValue': 'P166D - P195D', 'rate': '0.0380'}]}}
        first = {'provider': 'Newcastle Permanent', 'product_key': 'key', 'product_id': 'TD_termdeposit',
                 'category': 'TERM_DEPOSITS', 'rate_type': 'FIXED', 'term': 'P136D - P165D',
                 'rate_index': 4, 'rate': '0.0365'}
        brands = {normal(first['provider']): [{'publicBaseUri': 'https://bank.example'}]}
        with patch('rate_sources.fetch', return_value=json.dumps(product).encode()):
            receipt = bank_receipt(('TD', [first, {**first, 'rate': '0.0380'}]), brands)
        self.assertEqual(receipt['counts'], {'value_present': 1, 'value_absent': 1})
        self.assertEqual(len(receipt['responseSha256']), 64)


if __name__ == '__main__':
    unittest.main()
