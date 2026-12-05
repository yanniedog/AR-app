import json
from pathlib import Path
import unittest
from copy import deepcopy

from rate_evidence import checkpoint, normal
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

    def test_explicit_advertised_movement_is_bound_to_its_named_field(self):
        capture=deepcopy(DATA)
        card=next(n for n in capture['nodes'] if n['clickable'] and n['desc'].startswith('Income Plus, Australian Military Bank, Rate '))
        card['desc']=card['desc'].replace('Best advertised ↑ 25 bps · 4 days ago',
                                         'Advertised rate ↓ 12.5 bps · 25 Nov 2026')
        by_label = {('TD', normal(f"{ROW['product_name']}, {ROW['provider']}"), ROW['rate_index']): [ROW]}
        step={'name':'verify term deposit rates','slug':capture['capture']}
        parsed=checkpoint(capture,step,'TD','Term deposits',by_label)
        self.assertEqual(parsed['errors'],[])
        self.assertEqual(parsed['rows'][0]['movement'],{'basis':'selected_tier','bps':-12.5,'dateLabel':'25 Nov 2026'})
        card['desc']=card['desc'].replace(', Rate ', ', Comparison rate ', 1)
        wrong=checkpoint(capture,step,'TD','Term deposits',by_label)
        self.assertIn('Explicit advertised movement lacks its selected advertised rate',wrong['errors'])

    def test_bank_frequency_despite_identical_percentage(self):
        page = compare_page(AMB, DATA['tableExcerpt'].encode(), {('TD', AMB_INCOME): [ROW]}, [AMB_INCOME])
        self.assertEqual(page['counts'], {'payment_frequency_differs': 1})
        self.assertEqual(page['rows'][0]['retailPercentByFrequency'], {'monthly': '5.60'})


if __name__ == '__main__':
    unittest.main()
