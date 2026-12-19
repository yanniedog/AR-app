import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { SavingsPlanner } from '../src/components/viz/SavingsPlanner';
import { HeldAccounts } from '../src/components/viz/HeldAccounts';
import { DisclosureMap } from '../src/components/product/DisclosureMap';
import { ComparisonMap } from '../src/components/product/ComparisonMap';
import { FeeStages } from '../src/components/product/FeeStages';
import { PublishedFacts } from '../src/components/product/PublishedFacts';
import { AppText, Button } from '../src/components/ui';
import { CompactToggle } from '../src/components/controls';
import { LedgerField } from '../src/components/ledger/LedgerField';
import { TouchTarget } from '../src/components/TouchTarget';
import { makeSavedRateRef } from '../src/data/savedRates';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { scopedRateConditions } from '../src/data/rateConditions';
import { bonusTemplate, currentTemplate, type DecisionCoverage, type DecisionDetail } from '../src/data/bonusEvidence';
import { rowWithPublicResolution } from '../src/data/publicRateIntegration';
import { publishedAttributeGroups } from '../src/data/publishedAttributeGroups';
import { Fact, TierRoom } from '../src/components/viz/DecisionGraphics';
import { hobartCalendarDate } from '../src/lib/nextIngest';
import { rateConditionFixture } from '../testUtils/rateConditions';
import saverPaths from './fixtures/saver-paths-2026-12-16.json';
import type { ProductDetail, RateRow, SectionKey } from '../src/types';

type TestNode = { props: Record<string, any> };
type Tree = ReactTestRenderer & { root: {
  findAllByType(type: unknown): TestNode[];
  findAllByProps(props: Record<string, unknown>): TestNode[];
} };

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn() }));
jest.mock('../src/lib/nextIngest', () => ({ ...jest.requireActual('../src/lib/nextIngest'), hobartCalendarDate: jest.fn(() => '2026-12-16') }));

function fixture(myState = false) {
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
  if (myState) Object.assign(row, {
    provider: 'MyState Bank', product_name: 'Bonus Saver', product_id: 'f2c94853-abb7-4c8e-ae43-66427d186380',
    product_key: 'MyState Bank|f2c94853-abb7-4c8e-ae43-66427d186380|TRANS_AND_SAVINGS_ACCOUNTS|Bonus Saver',
    term: 'Growing balance',
  });
  const manifest = { ...base.manifest, run_date: day };
  const coverage: DecisionCoverage = { observed_on: day, provider_observations: [{ brand_name: row.provider, state: 'complete' }] };
  const { core, integrity: coreIntegrity } = normalizeCoreWithIntegrity({
    ...base.core, run_date: day, coverage,
    sections: { ...base.core.sections, Savings: { ...base.core.sections.Savings, rates: [row] } },
  }, { coreSha256: manifest.files.core.sha256 });
  const detail = { standardized: { schemaVersion: 2, productKey: row.product_key,
    identity: { productId: row.product_id, accountClass: 'standard' }, facts: [],
    links: { terms: 'https://www.boq.com.au/personal/bank-and-save/future-saver' } },
    links: { terms: 'https://www.boq.com.au/personal/bank-and-save/future-saver' },
    eligibility: [{ label: 'MIN_AGE', value: '14' }, { label: 'MAX_AGE', value: '35' }] } as unknown as ProductDetail;
  if (myState) {
    const links = { overview: 'https://mystate.com.au/bank-accounts/saving-accounts/bonus-saver-account/' };
    Object.assign(detail.standardized!, { links, identity: { name: row.product_name, productId: row.product_id,
      provider: row.provider, productCategory: 'TRANS_AND_SAVINGS_ACCOUNTS', isTailored: false, dataset: 'Savings' } });
    Object.assign(detail, { links, eligibility: [], decisionFacts: {
      version: 1, coverage: {}, feeRefs: {}, bonus: [{ rateIndex: row.rate_index, state: 'review',
        signals: ['growth'], sources: [], depositCents: [] }],
    } });
  }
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
  const derived = rowWithPublicResolution(row, { status: 'exact', verifiedCurrent: true, payableRate: '0.05',
    origin: 'published', appliedComponents: [], phases: [], conditions: { met: [], unmet: [], unknown: [] },
    reasonCodes: [], evidenceIds: [], freshness: { state: 'current', reasonCodes: [] } });
  expect(currentTemplate(context, derived, context.core.run_date)?.minimum).toBe(100000);
  expect(currentTemplate(context, { ...derived }, context.core.run_date)).toBeNull();
  expect(currentTemplate(context, { ...row }, context.core.run_date)).toBeNull();
  expect(currentTemplate(context, row, '2026-12-17')).toBeNull();
  expect(currentTemplate({ ...context, details: { ...context.details } }, row, context.core.run_date)).toBeNull();
  const core = { ...context.core, coverage: { ...context.core.coverage, provider_observations: [{ brand_name: row.provider, state: 'partial' }] } };
  expect(currentTemplate({ ...context, core, coreIntegrity: { ...context.coreIntegrity, core } }, row, core.run_date)).toBeNull();
});

test('an admitted new v2 condition vetoes the exact legacy template', () => {
  const { context, items } = fixture();
  const row = items[0]!.row;
  const detail = context.details.products[row.product_key]!;
  const wording = 'Grow the closing balance each month.';
  detail.standardized = {
    ...detail.standardized!,
    access: { status: 'open', categories: [], verify: false, structuredConfirmed: true, broadlyAvailable: true },
    documents: [], filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
    sourceProvenance: { sourceSha256: 'b'.repeat(64) },
    facts: [{
      kind: 'condition', id: '111122223333', canonicalKey: 'condition.growth', label: 'Balance growth',
      labelStatus: 'reviewed', valueType: 'text', value: wording, conditionStatus: 'unparsed', evidenceState: 'conditional',
      scope: { rateFamily: 'deposit', rateIndices: [row.rate_index!] },
      provenance: { sourcePathBasis: 'raw-cdr', rateSourcePointer: '/data/depositRates/2',
        sourcePointer: '/data/depositRates/2/additionalInfo' },
    }],
  };
  expect(scopedRateConditions(row, 'Savings', context).entries[0]?.text).toBe(wording);
  expect(currentTemplate(context, row, context.core.run_date)).toBeNull();
});

test('an existing holder can model an exact account without saving it or carrying over permissions', () => {
  const props = fixture();
  let tree!: Tree;
  const pick = (id: string) => act(() => tree.root.findAllByProps({ testID: id })[0]!.props.onPress());
  const checks = () => tree.root.findAllByType(CompactToggle);
  act(() => { tree = TestRenderer.create(<SavingsPlanner {...props} items={[]} balance="" load={jest.fn()} />) as Tree; });
  try {
    pick('saved-monthly-bonus');
    expect(tree.root.findAllByProps({ testID: 'choose-held' })[0]!.props).toMatchObject({
      title: 'Add existing accounts', variant: 'primary', accessibilityState: { expanded: false },
    });
    pick('choose-held');
    const id = 'held-tier-boq-3';
    expect(tree.root.findAllByProps({ testID: id })[0]!.props.accessibilityLabel).toContain('$1,000.00');
    expect(checks()).toHaveLength(0);
    pick(id);
    expect(checks()).toHaveLength(2);
    act(() => checks().forEach(c => c.props.onChange(true)));
    pick(id);
    expect(checks()).toHaveLength(0);
    pick(id);
    expect(checks().every(c => c.props.value === false)).toBe(true);
    pick('choose-held');
    expect(checks()).toHaveLength(2);
    expect(tree.root.findAllByProps({ testID: 'choose-held' })[0]!.props.title).toBe('Choose existing accounts · 1');
    expect(tree.root.findAllByType(Fact).find(node => node.props.label === 'Saved bonus rates')?.props.result).toBe('0');
  } finally { act(() => tree.unmount()); }
});

test('starting a fresh plan loads missing details on demand and offers a retry without inferring a route', () => {
  const { context } = fixture();
  const load = jest.fn();
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<SavingsPlanner context={{ ...context, details: null }} items={[]} balance="" load={load} />) as Tree;
  });
  const press = (title: string) => act(() => tree.root.findAllByType(Button).find(b => b.props.title === title)!.props.onPress());
  try {
    press('Monthly bonus');
    expect(load).not.toHaveBeenCalled();
    press('Add existing accounts');
    expect(load).toHaveBeenCalledTimes(1);
    press('Retry matching');
    expect(load).toHaveBeenCalledTimes(2);
    expect(tree.root.findAllByProps({ testID: 'bonus-route' })).toHaveLength(0);
    expect(tree.root.findAllByType(CompactToggle)).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('unknown or mismatched measurement editions cannot be used for a transfer', () => {
  const { context, items } = fixture();
  const row = items[0]!.row;
  const selected = () => currentTemplate(context, row, context.core.run_date);
  expect(selected()).toBeTruthy();
  Object.assign(context.details, { decision_measurement_version: 1 });
  expect(selected()).toBeNull();
  Object.assign(context.details, { decision_measurement_version: 2 });
  expect(selected()).toBeNull();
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
    const calendar = () => tree.root.findAllByProps({ testID: 'settlement-month' })
      .find(node => node.props.accessibilityRole === 'adjustable')!.props;
    expect(calendar().accessibilityValue.text).toMatch(/5 Jan 2027.*Return transfer/);
    expect(calendar().accessibilityValue.text).toContain('Net without bonuses · -$0.44');
    act(() => calendar().onAccessibilityAction({ nativeEvent: { actionName: 'decrement' } }));
    expect(calendar().accessibilityValue.text).toMatch(/3 Jan 2027.*BOQ Everyday/);
    expect(calendar().accessibilityValue.text).toContain('Net without this bonus · -$0.44');
    const original = calendar().accessibilityValue.text;
    press('Use both rates');
    edit('With bonus (%)', '5.125');
    expect(route()).toHaveLength(0);
    edit('Without bonus (%)', '5.125');
    expect(route()).toHaveLength(0);
    edit('Without bonus (%)', '6');
    expect(route()).toHaveLength(0);
    edit('Without bonus (%)', '0.125');
    act(() => calendar().onAccessibilityAction({ nativeEvent: { actionName: 'decrement' } }));
    expect(calendar().accessibilityValue.text).toBe(original);
    press('Use bonus only');
    expect(calendar().accessibilityValue.text).toBe(original);
    edit('Slowest transfer (days)', '3');
    expect(calendar().accessibilityValue.text).toMatch(/7 Jan 2027.*Return transfer/);
    edit('Extra account costs', '500');
    expect(route()).toHaveLength(0);
    const facts = tree.root.findAllByType(Fact);
    expect(facts.find(f => f.props.label === 'No transfer')?.props.result).toBe('$0.00');
    expect(facts.find(f => f.props.label === 'Net if transferred')?.props.result).toContain('-');
    press('Switch accounts');
    edit('Days without interest', '1');
    edit('New effective rate (%)', '5');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' })).toHaveLength(0);
    press('Confirm zero costs');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' }).length).toBeGreaterThan(0);
    edit('Opening costs', '');
    expect(tree.root.findAllByProps({ testID: 'switch-trace' })).toHaveLength(0);
    edit('Moving costs', '20');
    edit('Switching costs', '45');
    edit('Closing costs', '15');
    edit('Current fees / month', '1');
    edit('New fees / month', '3');
    edit('Moving costs', '20.001');
    press('Set blank costs to $0');
    const find = (label: string) => tree.root.findAllByType(LedgerField).find(field => field.props.label === label)!;
    expect(find('Opening costs').props.value).toBe('0');
    expect(find('Moving costs').props.value).toBe('20.001');
    expect(tree.root.findAllByType(Button).find(b => b.props.title === 'Invalid input')?.props.disabled).toBe(true);
    expect(tree.root.findAllByProps({ testID: 'switch-trace' })).toHaveLength(0);
    edit('Savings balance', '50000');
    edit('Days without interest', '2');
    edit('Moving costs', '20');
    edit('Opening costs', '50');
    expect(tree.root.findAllByType(Fact).find(f => f.props.label === 'First year · Net after costs')?.props.result)
      .toBe('$332.30');
    const breakEven = tree.root.findAllByProps({ testID: 'switch-at-4' })[0]!;
    expect(breakEven.props.accessibilityLabel).toContain('$15.43');
    act(() => breakEven.props.onPress());
    expect(breakEven.props.accessibilityState.selected).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('late scenario values fill untouched switch fields and preserve intentional edits', () => {
  const props = { ...fixture(), load: jest.fn() };
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<SavingsPlanner {...props} balance="" />) as Tree; });
  const field = (label: string) => tree.root.findAllByType(LedgerField).find(f => f.props.label === label)!.props;
  try {
    act(() => tree.root.findAllByType(Button).find(b => b.props.title === 'Switch accounts')!.props.onPress());
    act(() => tree.update(<SavingsPlanner {...props} balance="500" current={.04} />));
    expect(field('Savings balance').value).toBe('500');
    expect(field('Current effective rate (%)').value).toBe('4');
    act(() => field('Savings balance').onChangeText('250'));
    act(() => tree.update(<SavingsPlanner {...props} balance="600" current={.045} />));
    expect(field('Savings balance').value).toBe('250');
    expect(field('Current effective rate (%)').value).toBe('4.5');
  } finally { act(() => tree.unmount()); }
});

test('a mounted disclosure expires the previous edition at Hobart midnight', () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date('2026-12-16T12:59:59Z'));
  const day = jest.mocked(hobartCalendarDate);
  day.mockImplementation(jest.requireActual('../src/lib/nextIngest').hobartCalendarDate);
  const { context, items } = fixture();
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<DisclosureMap context={context} row={items[0]!.row} section="Savings" />) as Tree; });
  const linked = () => tree.root.findAllByType(Fact).some(f => f.props.label === 'BOQ Everyday');
  try {
    expect(linked()).toBe(true);
    act(() => { jest.advanceTimersByTime(1000); });
    expect(linked()).toBe(false);
  } finally {
    act(() => tree.unmount());
    day.mockReturnValue('2026-12-16');
    jest.useRealTimers();
  }
});

test('coverage follows the product page when fees and features come from admitted facts', () => {
  const { context, items } = fixture();
  const row = items[0]!.row;
  const detail = context.details.products[row.product_key]!;
  const attributes = publishedAttributeGroups(detail, { facts: [
    { id: 'fee-1', kind: 'fee', canonicalKey: 'UPFRONT', value: 250, unit: 'AUD' },
    { id: 'feature-1', kind: 'feature', canonicalKey: 'CARD', value: true },
  ] });
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<DisclosureMap context={context} row={row} section="Savings" attributes={attributes} />) as Tree; });
  try {
    const cells = tree.root.findAllByType(TouchTarget);
    expect(cells[2]!.props.accessibilityLabel).toBe('Fees · Observed');
    for (const cell of cells) expect(cell.props.contentStyle.alignItems).toBe('stretch');
    expect(cells[5]!.props.accessibilityLabel).toBe('Features · Observed');
    expect(cells[1]!.props.accessibilityLabel).toBe('Constraints · Missing evidence');
  } finally { act(() => tree.unmount()); }
});

test('fee stage selection follows original indexes, never totals duplicate references and rejects a broken group', () => {
  let tree!: Tree;
  const fees = [{ name: 'Annual Fee', amount: '120.00' }, { name: 'Establishment Fee', amount: '300.00' }];
  act(() => { tree = TestRenderer.create(<FeeStages fees={fees}
    refs={{ open: [1, 1, 0], keep: [0], move: [1, 20] }} />) as Tree; });
  try {
    const cells = tree.root.findAllByType(TouchTarget);
    expect(cells[0]!.props.accessibilityLabel).toBe('Opening costs · 2');
    for (const cell of cells) expect(cell.props.contentStyle.alignItems).toBe('stretch');
    expect(cells[1]!.props.accessibilityLabel).toBe('Moving costs · Unknown');
    expect(cells[1]!.props.disabled).toBe(true);
    act(() => cells[0]!.props.onPress());
    const fee = () => tree.root.findAllByType(PublishedFacts)[0]!.props.fees[0];
    expect(fee()).toBe(fees[1]);
    act(() => tree.root.findAllByType(Button).find(b => b.props.title === 'Next')!.props.onPress());
    expect(fee()).toBe(fees[0]);
  } finally { act(() => tree.unmount()); }
});

test('comparison keeps missing fees distinct from a document and rejects an unbound rate copy', () => {
  const { context, items } = fixture();
  const row = items[0]!.row;
  const detail: DecisionDetail = context.details.products[row.product_key]!;
  detail.decisionFacts = {
    version: 1, coverage: { fees: 'missing', terms: 'document', pricing: 'linked', constraints: 'missing' }, feeRefs: {}, bonus: [],
  };
  let tree!: Tree;
  const render = (other: RateRow) => <ComparisonMap rows={[row, other]} context={context} section="Savings" />;
  act(() => { tree = TestRenderer.create(render(row)) as Tree; });
  try {
    const cells = tree.root.findAllByType(TouchTarget);
    expect(cells).toHaveLength(10);
    expect(cells[0]!.props.accessibilityLabel).toBe('1 · Fees · Missing evidence');
    expect(cells[7]!.props.accessibilityLabel).toBe('2 · Terms link · Observed');
    act(() => cells[7]!.props.onPress());
    expect(tree.root.findAllByType(TouchTarget)[2]!.props.accessibilityState.selected).toBe(true);
    act(() => tree.update(render({ ...row })));
    expect(tree.root.findAllByType(TouchTarget)).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('product evidence cells distinguish a missing fee list from eligibility evidence', () => {
  const { context, items } = fixture();
  const detail: DecisionDetail = context.details.products[items[0]!.row.product_key]!;
  detail.decisionFacts = {
    version: 1, coverage: { eligibility: 'row', fees: 'missing' }, feeRefs: {}, bonus: [],
  };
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

test('a direct deposit shows unknown space, the exact cap and a one-cent excess without changing the balance field', () => {
  let tree!: Tree;
  const space = (balance: number | null) => <TierRoom balance={balance} cap={50_000_000} target={2_000} />;
  const values = () => tree.root.findAllByType(Fact).map(({ props }) => [props.label, props.result]);
  act(() => { tree = TestRenderer.create(space(null)) as Tree; });
  try {
    expect(values()).toEqual([['Tier space / target', 'Unknown / $20.00'], ['Space after deposit target', 'Unknown']]);
    act(() => tree.update(space(49_998_000)));
    expect(values()).toEqual([['Tier space / target', '$20.00 / $20.00'], ['Space after deposit target', '$0.00']]);
    act(() => tree.update(space(49_998_001)));
    expect(values()).toEqual([['Tier space / target', '$19.99 / $20.00'], ['Over cap after deposit target', '$0.01']]);
    act(() => tree.update(space(50_000_001)));
    expect(values()).toEqual([['Tier space / target', '$0.00 / $20.00'], ['Over cap after deposit target', '$20.01']]);
  } finally { act(() => tree.unmount()); }
});

test('the MyState picker displays and announces the qualifying deposit separately from its linked account', () => {
  const source = saverPaths.find(item => item.row.provider === 'MyState Bank')!;
  const row = source.row as RateRow;
  const rule = bonusTemplate(row, source.detail as unknown as DecisionDetail)!;
  expect(rule).toMatchObject({ bank: 'mystate', minimum: 2000 });
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<HeldAccounts options={[{ row, rule }]} selected={[]} toggle={jest.fn()} />) as Tree;
  });
  try {
    const copy = tree.root.findAllByType(AppText).map(node => node.props.children);
    expect(copy).toEqual(expect.arrayContaining(['NPP credit · MyState Bonus Saver', '$20.00', 'Linked account · MyState Glide']));
    const picker = tree.root.findAllByType(TouchTarget)[0]!;
    expect(picker.props.accessibilityLabel).toContain(
      'NPP credit · MyState Bonus Saver · Deposit target · $20.00 · Linked account · MyState Glide');
  } finally { act(() => tree.unmount()); }
});

test('a reviewed MyState rule keeps the unmeasured rate-specific growth condition visible', () => {
  const { context, items } = fixture(true);
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<DisclosureMap context={context} row={items[0]!.row} section="Savings" />) as Tree; });
  try {
    expect(tree.root.findAllByProps({ testID: 'bank-rule' }).length).toBeGreaterThan(0);
    expect(tree.root.findAllByType(Fact).map(f => f.props)).toContainEqual(
      expect.objectContaining({ label: 'Growth condition', result: 'Review required' }));
  } finally { act(() => tree.unmount()); }
});
