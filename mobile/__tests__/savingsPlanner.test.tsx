import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { SavingsPlanner } from '../src/components/viz/SavingsPlanner';
import { DisclosureMap } from '../src/components/product/DisclosureMap';
import { Button } from '../src/components/ui';
import { CompactToggle } from '../src/components/controls';
import { LedgerField } from '../src/components/ledger/LedgerField';
import { TouchTarget } from '../src/components/TouchTarget';
import { makeSavedRateRef } from '../src/data/savedRates';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { currentTemplate } from '../src/data/bonusEvidence';
import { rateConditionFixture } from '../testUtils/rateConditions';
import type { ProductDetail, RateRow, SectionKey } from '../src/types';

type TestNode = { props: Record<string, any> };
type Tree = ReactTestRenderer & { root: {
  findAllByType(type: unknown): TestNode[];
  findAllByProps(props: Record<string, unknown>): TestNode[];
} };

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn() }));
jest.mock('../src/lib/nextIngest', () => ({ ...jest.requireActual('../src/lib/nextIngest'), hobartCalendarDate: () => '2026-12-16' }));

function fixture() {
  const base = rateConditionFixture();
  const day = '2026-12-16';
  const row: RateRow = {
    provider: 'Bank of Queensland Limited', product_name: 'Future Saver Account',
    product_id: '1c906e88-5c03-ee11-8f6e-00224814d330', rate_index: 3,
    product_key: 'Bank of Queensland Limited|1c906e88-5c03-ee11-8f6e-00224814d330|TRANS_AND_SAVINGS_ACCOUNTS|Future Saver Account',
    rate: '0.062', rate_type: 'BONUS', account_class: 'standard', ribbon_deposit_kind: 'bonus',
    balance_min: '0', balance_max: '50000',
    term: 'If Bonus Criteria ($1000 deposited per month + 5 eligible transactions) met. Otherwise only base rate (0.05%) will apply.',
  };
  const manifest = { ...base.manifest, run_date: day };
  const { core, integrity: coreIntegrity } = normalizeCoreWithIntegrity({
    ...base.core, run_date: day, coverage: { observed_on: day, provider_observations: [{ brand_name: row.provider, state: 'complete' }] },
    sections: { ...base.core.sections, Savings: { ...base.core.sections.Savings, rates: [row] } },
  }, { coreSha256: manifest.files.core.sha256 });
  const detail = { standardized: { productKey: row.product_key, identity: { productId: row.product_id } },
    links: { terms: 'https://www.boq.com.au/personal/bank-and-save/future-saver' },
    eligibility: [{ label: 'MIN_AGE', value: '14' }, { label: 'MAX_AGE', value: '35' }] } as ProductDetail;
  const details = bindVerifiedDetails({ schema_version: 1, run_date: day, products: { [row.product_key]: detail } },
    manifest.files.details.sha256);
  const exact = core.sections.Savings.rates[0]!;
  return { context: { core, coreIntegrity, manifest, details }, items: [
    { section: 'Savings' as SectionKey, ref: makeSavedRateRef(exact), row: exact },
  ] };
}

test('exact edition, provider observation and core row identity are all required', () => {
  const { context, items } = fixture();
  const row = items[0]!.row;
  expect(currentTemplate(context, row, context.core.run_date)?.minimum).toBe(100000);
  expect(currentTemplate(context, { ...row }, context.core.run_date)).toBeNull();
  expect(currentTemplate(context, row, '2026-12-17')).toBeNull();
  expect(currentTemplate({ ...context, details: { ...context.details } }, row, context.core.run_date)).toBeNull();
  const core = { ...context.core, coverage: { ...context.core.coverage, provider_observations: [{ brand_name: row.provider, state: 'partial' }] } };
  expect(currentTemplate({ ...context, core, coreIntegrity: { ...context.coreIntegrity, core } }, row, core.run_date)).toBeNull();
});

test('the monthly route needs explicit confirmation and five transactions, and the cost comparison needs explicit costs', () => {
  const props = fixture();
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<SavingsPlanner {...props} balance="10000" current={.04} load={jest.fn()} />) as Tree; });
  const press = (title: string) => act(() => tree.root.findAllByType(Button).find(b => b.props.title.startsWith(title))!.props.onPress());
  const edit = (label: string, value: string) => act(() =>
    tree.root.findAllByType(LedgerField).find(field => field.props.label === label)!.props.onChangeText(value));
  const route = () => tree.root.findAllByProps({ testID: 'bonus-route' });
  try {
    press('Monthly bonus');
    edit('Age at qualification', '17');
    expect(tree.root.findAllByType(CompactToggle)).toHaveLength(2);
    edit('Age at qualification', '27');
    for (const [label, value] of Object.entries({ 'External reserve': '1000', 'Lowest transfer limit': '1500',
      'Slowest transfer (days)': '2', 'Cost per transfer': '0', 'Reserve rate (%)': '4',
      'Bonus balance': '15000', 'Bonus only (%)': '5', 'Planned settled transactions': '4', 'Extra account costs': '0' })) edit(label, value);
    expect(route()).toHaveLength(0);
    const checks = tree.root.findAllByType(CompactToggle);
    expect(checks).toHaveLength(3);
    act(() => checks.forEach(control => control.props.onChange(true)));
    expect(route()).toHaveLength(0);
    edit('Planned settled transactions', '5');
    expect(route().length).toBeGreaterThan(0);
    edit('Extra account costs', '500');
    expect(route()).toHaveLength(0);
    press('Switch accounts');
    edit('Days without interest', '1');
    edit('New effective rate (%)', '5');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' })).toHaveLength(0);
    press('Confirm zero costs');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' }).length).toBeGreaterThan(0);
    edit('Opening costs', '');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' })).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('product evidence cells distinguish a missing fee list from eligibility evidence', () => {
  const { context, items } = fixture();
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<DisclosureMap context={context} row={items[0]!.row} section="Savings" />) as Tree; });
  try {
    const cells = tree.root.findAllByType(TouchTarget);
    expect(cells[0]!.props.accessibilityLabel).toBe('Eligibility · Observed');
    expect(cells[2]!.props.accessibilityLabel).toBe('Fees · Missing evidence');
    act(() => cells[2]!.props.onPress());
    expect(tree.root.findAllByType(TouchTarget)[2]!.props.accessibilityState.selected).toBe(true);
  } finally { act(() => tree.unmount()); }
});
