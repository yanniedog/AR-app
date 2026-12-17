import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import { ProductCard } from '../src/components/ProductCard';
import { LoadingRows, ScreenSkeleton } from '../src/components/feedbackPlaceholders';
import { COMPACT_ROW, compactMetricHasPeers, compactFactWidth, compactProductFacet, compactProductRowLayout, compactTierIndex } from '../src/components/product/compactProductRow';
import { SAVE_TOUCH_ICON_DP, SAVE_TOUCH_TARGET_DP, saveTouchStyle } from '../src/components/product/saveTouchTarget';
import { scopedFinancialConditionFacts } from '../src/data/scopedFinancialConditionFacts';
import { scopedRateConditions } from '../src/data/rateConditions';
import { uiLabel, uiProductName, uiRate } from '../src/lib/uiCopy';
import { selectedConstraintFixture } from '../testUtils/selectedTargetConstraints';
import type { RateRow } from '../src/types';

let mockDimensions = { width: 360, height: 800, scale: 3, fontScale: 1 };
let mockState: Record<string, any>;
let mockReducedMotion: boolean | null = true;
const mockSave = jest.fn(), mockHistory = jest.fn(), mockShow = jest.fn(), mockDismiss = jest.fn();
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ default: () => mockDimensions }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => mockReducedMotion }));
jest.mock('../src/data/store', () => ({ useStore: (select: (state: typeof mockState) => unknown) => select(mockState) }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/PressFeedback', () => ({ PressFeedback: 'PressFeedback' }));
jest.mock('../src/components/IconAction', () => ({ IconAction: (props: any) => jest.requireActual('react').createElement('PressFeedback', {
  ...props, accessibilityRole: 'button', style: { ...props.style, minWidth: 48, minHeight: 48 },
}) }));
jest.mock('../src/components/WordBubble', () => ({ useWordBubble: (word: string) => ({ anchorRef: { current: null },
  show: (override?: string) => mockShow(override ?? word), dismiss: mockDismiss, overlay: null }) }));
jest.mock('../src/components/icons/AppIcon', () => ({ __esModule: true, default: 'Icon' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', androidRipple: () => undefined }));
const mockChange = jest.fn();
jest.mock('../src/components/product/ProductRateChangeLine', () => ({
  ...jest.requireActual('../src/components/product/ProductRateChangeLine'),
  useProductRateChangeSummary: () => mockChange() ?? null,
}));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: { primaryMuted: '#eee', primary: '#123', text: '#222', textMuted: '#555', warning: '#a60', success: '#087' }, radius: { sm: 4 }, ledger: { rule: '#ddd' } }) }));
jest.mock('../src/lib/nav', () => ({ openBank: (...args: unknown[]) => mockHistory(...args) }));

const row: RateRow = { provider: 'Maitland Mutual Limited', product_key: 'maitland-budget', product_name: 'Budget Home Loan',
  rate: '0.0579', comparison_rate: '0.0580', rate_index: 4, lvr_tier: 'lvr_=60%', account_class: 'standard' };
const fixture = () => selectedConstraintFixture('Mortgage', [row, { ...row, rate_index: 5 }], [
  { rateIndex: 4, text: 'LVR up to 59.99%.' }, { rateIndex: 5, text: 'For LVR 60% to 79.99%.' },
]);
type TestNode = { props: Record<string, any>; type: unknown; parent: TestNode; children: TestNode[];
  findAllByType(type: unknown): TestNode[]; findByProps(props: Record<string, unknown>): TestNode;
  findAllByProps(props: Record<string, unknown>): TestNode[] };
type Tree = ReactTestRenderer & { root: TestNode };
function render(exact: RateRow = row, props: Partial<React.ComponentProps<typeof ProductCard>> = {}, f = fixture()) {
  mockState = {
    ...f,
    isRateSaved: () => false,
    toggleSavedRate: mockSave,
    prefs: { mortgageRateMetric: 'comparison' },
    source: 'remote',
    offline: false,
    coreAssetState: { status: 'live', data: f.coreIntegrity },
    manifest: {
      ...f.manifest,
      schedule: { ...(f.manifest as { schedule?: object }).schedule, label: 'daily', next_due_utc: '2026-12-06T01:00:00Z' },
    },
  };
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<ProductCard row={exact} section="Mortgage" {...props} />) as Tree; });
  return tree;
}
function mainTarget(tree: Tree) {
  return tree.root.findAllByType('PressFeedback').find(node => (node.props.testID?.startsWith('rate-card-') || !node.props.testID) && !String(node.props.accessibilityLabel).startsWith('View '))!;
}

beforeEach(() => { mockDimensions = { width: 360, height: 800, scale: 3, fontScale: 1 }; jest.clearAllMocks(); });

test.each(['Savings', 'TD', 'Mortgage'] as const)('Rates positions the visible date once without splitting paired quotes in %s', section => {
  const tree = render({ ...row, rate: '0.059', balance_min: '0.01', balance_max: '49999.99',
    ribbon_deposit_kind: 'ONGOING' }, { section, sharedObservationHeader: true });
  try {
    const root = tree.root;
    const rateLine = root.findByProps({ testID: 'compact-product-metrics' });
    const detailLine = root.findByProps({ testID: 'compact-product-facts' });
    expect(root.findAllByProps({ testID: 'compact-observation-date' })).toHaveLength(1);
    expect(rateLine.findAllByProps({ testID: 'compact-secondary-rate' })).toHaveLength(section === 'Mortgage' ? 1 : 0);
    expect(rateLine.findAllByProps({ testID: 'compact-observation-date' })).toHaveLength(section === 'Mortgage' ? 0 : 1);
    expect(detailLine.findAllByProps({ testID: 'compact-observation-date' })).toHaveLength(section === 'Mortgage' ? 1 : 0);
    expect(detailLine.findByProps({ testID: 'compact-facet-value' })).toBeTruthy();
    expect(StyleSheet.flatten(root.findByProps({ testID: 'compact-product-row' }).props.style).height).toBe(COMPACT_ROW.minHeight);
  } finally { act(() => tree.unmount()); }
});

test.each([false, true])('Saved keeps long balances, dates and moves off the swipe-to-remove axis (selection %s)', selectMode => {
  const tier: RateRow = { ...row, product_name: 'Strong Start Saver', rate: '0.059', comparison_rate: undefined,
    balance_min: '0.01', balance_max: '49999.99', ribbon_deposit_kind: 'ONGOING' };
  mockChange.mockReturnValueOnce({ kind: 'changed', bps: 25, observedOn: '2026-11-25', fromRate: 0.0565, toRate: 0.059 });
  const tree = render(tier, { section: 'Savings', savedAlert: <View testID="saved-alert" />, selectMode });
  try {
    const root = tree.root;
    expect(root.findAllByProps({ testID: 'compact-product-scroll' })).toHaveLength(0);
    expect(StyleSheet.flatten(root.findByProps({ testID: 'compact-product-row' }).props.style).height).toBeUndefined();
    expect(StyleSheet.flatten(root.findByProps({ testID: 'compact-product-facts' }).props.style).flexWrap).toBe('wrap');
    expect(root.findByProps({ testID: 'compact-observation-cell' })).toBeTruthy();
    expect(root.findAllByProps({ testID: 'saved-alert' }).length > 0).toBe(!selectMode);
    expect(root.findAllByType('AppText').some(node => String(node.props.children).includes('↑ 25 bps'))).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test.each([[320, 1], [360, 1], [411, 1], [320, 2], [360, 3]])('keeps a fixed three-line baseline, with reflow at enlarged text sizes at %sdp/font%s', (width, fontScale) => {
  mockDimensions = { ...mockDimensions, width, fontScale };
  const exact = { ...row, product_name: 'An exceptionally long product name with every qualifier preserved' };
  const tree = render(exact);
  try {
    expect(tree.root.findByProps({ testID: 'compact-product-row' }).props.style.height)
      .toBe(fontScale > 1 ? undefined : COMPACT_ROW.minHeight);
    // Observation date chips participate in the overflow budget: narrow rows may
    // scrub facts horizontally so the Observed pill is never clipped.
    if (fontScale > 1) {
      expect(tree.root.findAllByType(ScrollView)).toHaveLength(0);
      expect(tree.root.findAllByProps({ testID: 'compact-product-scroll' })).toHaveLength(0);
    } else {
      expect(tree.root.findByProps({ testID: 'compact-observation-cell' })).toBeTruthy();
    }
    const name = tree.root.findByProps({ testID: 'compact-product-name' });
    const line2 = tree.root.findByProps({ testID: 'compact-product-line2' });
    const metrics = tree.root.findByProps({ testID: 'compact-product-metrics' });
    const facts = tree.root.findByProps({ testID: 'compact-product-facts' });
    expect(name.props).toMatchObject({ numberOfLines: fontScale > 1 ? 2 : 1, weight: '600' });
    expect(String(name.props.children).endsWith(` · ${exact.product_name}`)).toBe(true);
    expect(line2.props.style).toMatchObject({ flexDirection: 'column' });
    for (const line of [metrics, facts]) {
      expect(line.props.style).toMatchObject({
        flexDirection: 'row', flexWrap: fontScale > 1 ? 'wrap' : 'nowrap', minHeight: COMPACT_ROW.lineHeight,
      });
    }
    expect(tree.root.findByProps({ testID: 'compact-facet-cell' }).props.style.flexShrink).toBe(fontScale > 1 ? 1 : 0);
    expect(tree.root.findByProps({ testID: 'compact-facet-value' }).props.style.flexShrink).toBe(fontScale > 1 ? 1 : 0);
    expect(line2.findByProps({ testID: 'compact-product-metrics' })).toBe(metrics);
    expect(line2.findByProps({ testID: 'compact-product-facts' })).toBe(facts);
    const primary = tree.root.findByProps({ testID: 'compact-primary-rate' });
    expect(primary.props).toMatchObject({ weight: '700', children: '5.80%' });
    expect(primary.props.style).toMatchObject({ fontVariant: ['tabular-nums'] });
    expect(tree.root.findByProps({ testID: 'compact-secondary-rate' }).props.children).toBe('5.79%');
    expect(tree.root.findByProps({ testID: 'compact-facet-value' }).props.children).toBe('≤60.0%');
    expect(mainTarget(tree).props.style.width).toBe('100%');
    expect(mainTarget(tree).props.accessibilityLabel).toContain(exact.product_name);
    expect(mainTarget(tree).props.accessibilityLabel).toContain('Tier #4');
    expect(tree.root.findAllByProps({ testID: 'compact-tier-index' })).toHaveLength(0);
    expect(tree.root.findAllByType('BankAvatar')[0].props.size).toBe(56);
    expect(mainTarget(tree).props.accessibilityLabel).toContain('Advertised rate 5.79%');
    const icons = tree.root.findAllByType('Icon');
    expect(icons.every(node => node.props.size === COMPACT_ROW.icon)).toBe(true);
    expect(icons.find(node => node.props.name === 'calculator-outline')!.props.color).toBe('#123');
    expect(icons.find(node => node.props.name === 'cash-outline')!.props.color).toBe('#087');
    expect(icons.some(node => node.props.name === 'home')).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('row press opens product and fixed save action preserves exact identity', () => {
  const open = jest.fn(), tree = render(row, { onPress: open });
  try {
    const main = mainTarget(tree);
    act(() => { main.props.onPressIn(); main.props.onPress(); });
    expect(open).toHaveBeenCalledTimes(1);
    const save = tree.root.findByProps({ testID: 'rate-save:maitland-budget:4' });
    expect(save.props.style).toMatchObject(saveTouchStyle);
    expect(save.props.size).toBe(SAVE_TOUCH_ICON_DP);
    expect(SAVE_TOUCH_TARGET_DP).toBeGreaterThanOrEqual(48);
    act(() => save.props.onPress());
    expect(mockSave).toHaveBeenCalledWith(row, 'rate');
    expect(tree.root.findAllByType('PressFeedback').every(node => node.props.style.minHeight >= 48)).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('preserves unknowns, tier index and conditional warnings in two-line layout at large fontScale', () => {
  mockDimensions = { ...mockDimensions, fontScale: 2 };
  const tree = render({ ...row, ribbon_deposit_kind: 'BONUS', ongoing_rate: undefined }, { section: 'Savings', showTierIndex: true });
  try {
    expect(mainTarget(tree).props.accessibilityLabel).toContain('Ongoing rate: Unknown');
    expect(String(tree.root.findByProps({ testID: 'compact-product-name' }).props.children).endsWith(row.product_name)).toBe(true);
    expect(tree.root.findByProps({ testID: 'compact-primary-rate' }).props.children).toBe('5.79%');
    expect(tree.root.findByProps({ testID: 'compact-tier-index' }).props.children).toBe('#4');
    expect(tree.root.findByProps({ testID: 'compact-status-0' }).props.name).toBe('flash-outline');
    expect(tree.root.findByProps({ testID: 'compact-status-1' }).props.name).toBe('help-circle-outline');
  } finally { act(() => tree.unmount()); }
});

test('validates compact balance tokens before number conversion and marks the entire facet', () => {
  const facet = (min: string, max: string) => compactProductFacet({ ...row, balance_min: min, balance_max: max },
    'Savings', { state: 'unverified', eligibility: 'unassessed', facts: [], unresolved: [] });
  for (const [min, max] of [['1', '999999999999.99001'], ['', '0.0000001'], ['9007199254740993', ''],
    ['4999.99', '1e+12'], ['5000', '4999.99'], ['-1', '0']]) {
    expect(facet(min, max)).toEqual({ kind: 'Balance', known: false, value: 'Unverified' });
  }
  expect(facet('', '')).toMatchObject({ known: false, value: 'Unknown' });
  expect(facet('', '0')).toMatchObject({ known: true, value: '≤$0' });
  expect(facet('4999.99', '999999999.99')).toMatchObject({ known: true, value: '$4,999.99–$999,999,999.99' });
});

test('a rejected source endpoint cannot leave a known compact inequality or range', () => {
  const f = selectedConstraintFixture('Savings', [row], [{ rateIndex: 4, text: 'Deposit balance from $5,000 to $250,000.' }]);
  const conditions = scopedFinancialConditionFacts(scopedRateConditions(f.rows[0], 'Savings', f));
  const fact = conditions.facts[0];
  expect(fact).toMatchObject({ kind: 'published-balance-range', subject: 'deposit-balance' });
  expect(compactProductFacet(row, 'Savings', conditions)).toMatchObject({ known: true, value: '$5k–$250k' });
  const invalid = { state: 'known', value: 0.0000001, inclusive: true } as const;
  const absent = { state: 'unspecified' } as const;
  for (const [lower, upper] of [[invalid, absent], [absent, invalid], [fact.lower, invalid]]) {
    expect(compactProductFacet(row, 'Savings', { ...conditions, facts: [{ ...fact, lower, upper }] }))
      .toEqual({ kind: 'Balance', known: false, value: 'Unverified' });
  }
});

test('preserves exact source ranges with all statuses, tier and rates at large text size', () => {
  const f = fixture();
  const facets = f.rows.map(exact => compactProductFacet(exact, 'Mortgage', scopedFinancialConditionFacts(scopedRateConditions(exact, 'Mortgage', f))));
  expect(facets.map(facet => facet.value)).toEqual(['≤60.0%', '60.0%–80.0%']);
  for (const facet of facets) {
    const layout = compactProductRowLayout(280, 3, uiRate(0.058), uiRate(0.0579), facet, 3, 500, 400, compactTierIndex(row));
    expect(layout).toMatchObject({ showSecondary: true, showFacetValue: true, showStatuses: true, showTier: true, combinedStatus: false, warningOnly: false });
    expect(layout.primary).toBeGreaterThan(500); expect(layout.secondary).toBeGreaterThan(400);
    expect(layout.main).toBeGreaterThan(1000);
  }
});

test('holding does not open the row and checkbox preserves selection behavior', () => {
  const open = jest.fn(), tree = render(row, { onPress: open, selectMode: true });
  try {
    const main = mainTarget(tree);
    act(() => { main.props.onPressIn(); main.props.onLongPress(); main.props.onPress(); });
    expect(open).not.toHaveBeenCalled(); expect(mockShow).toHaveBeenCalledWith('Details');
    expect(main.props.accessibilityState).toEqual({ selected: false });
    act(() => tree.root.findAllByType('PressFeedback').find(node => String(node.props.accessibilityLabel).startsWith('View '))!.props.onPress());
    expect(open).toHaveBeenCalledTimes(1);
    expect(tree.root.findAllByProps({ testID: 'rate-save:maitland-budget:4' })).toHaveLength(0);
    expect(mockSave).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); }
});

test.each([false, true])('badge and action sizes never change as content grows (embedded=%s)', embedded => {
  const tree = render(row, { embedded });
  const outer = () => tree.root.findByProps({ testID: 'compact-product-row' });
  const avatar = () => tree.root.findAllByType('BankAvatar')[0].props;
  try {
    expect(outer().props.style.minHeight).toBe(COMPACT_ROW.minHeight);
    expect(avatar().size).toBe(COMPACT_ROW.bankLogo);
    act(() => mainTarget(tree).props.onLayout({ nativeEvent: { layout: { width: 328, height: 112 } } }));
    expect(avatar().size).toBe(COMPACT_ROW.bankLogo);
    expect(tree.root.findByProps({ testID: 'rate-save:maitland-budget:4' }).props.size).toBe(SAVE_TOUCH_ICON_DP);
  } finally { act(() => tree.unmount()); }
});

test('keeps the normal-size fact baseline when an exact balance cannot fit', () => {
  mockDimensions = { ...mockDimensions, width: 320 };
  const tree = render({ ...row, balance_min: '123456789012', balance_max: '987654321012' }, { section: 'Savings' });
  try {
    expect(tree.root.findByProps({ testID: 'compact-product-scroll' }).props.horizontal).toBe(true);
    expect(tree.root.findByProps({ testID: 'compact-product-row' }).props.style.minHeight).toBe(COMPACT_ROW.minHeight);
    expect(tree.root.findByProps({ testID: 'compact-facet-value' }).props.children).toBe('$123,456,789.012k–$987,654,321.012k');
  } finally { act(() => tree.unmount()); }
});

test('a viewport of cards needs no second commit for the expected first native width', () => {
  const f = fixture(), commits = jest.fn();
  mockState = { ...f, isRateSaved: () => false, toggleSavedRate: mockSave, prefs: { mortgageRateMetric: 'comparison' } };
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<React.Profiler id="lender-products" onRender={commits}>
    {Array.from({ length: 11 }, (_, index) => <ProductCard key={index} row={row} section="Mortgage" />)}
  </React.Profiler>) as Tree; });
  try {
    expect(commits).toHaveBeenCalledTimes(1);
    const rows = tree.root.findAllByProps({ testID: 'compact-product-row' });
    for (const item of rows) {
      act(() => item.props.onLayout({ nativeEvent: { layout: { width: 328, height: 56 } } }));
    }
    expect(commits).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); }
});

test('omits redundant BankAvatar when showLenderAction is false and keeps lender identity visible in selectMode', () => {
  const withoutLender = render(row, { showLenderAction: false });
  try {
    expect(withoutLender.root.findAllByType('BankAvatar')).toHaveLength(0);
    expect(withoutLender.root.findByProps({ testID: 'compact-product-name' }).props.children).toBe(row.product_name);
  } finally { act(() => withoutLender.unmount()); }

  const selectingWithLender = render(row, { selectMode: true, showLenderAction: true });
  try {
    expect(selectingWithLender.root.findAllByType('BankAvatar')).toHaveLength(1);
    expect(selectingWithLender.root.findAllByType('Icon').some(node => node.props.name === 'square-outline')).toBe(true);
    expect(String(selectingWithLender.root.findByProps({ testID: 'compact-product-name' }).props.children).endsWith(row.product_name)).toBe(true);
  } finally { act(() => selectingWithLender.unmount()); }
});

test('switching to Compare keeps the native rate and fact touch targets mounted', () => {
  const tree = render(row, { sharedObservationHeader: true });
  try {
    const metrics = tree.root.findByProps({ testID: 'compact-product-metrics' });
    const facts = tree.root.findByProps({ testID: 'compact-product-facts' });
    for (const selectMode of [true, false]) {
      act(() => tree.update(<ProductCard row={row} section="Mortgage" sharedObservationHeader selectMode={selectMode} />));
      expect(tree.root.findByProps({ testID: 'compact-product-metrics' }) === metrics).toBe(true);
      expect(tree.root.findByProps({ testID: 'compact-product-facts' }) === facts).toBe(true);
    }
  } finally { act(() => tree.unmount()); }
});

test('width corrections keep facts and product name mounted without remounting', () => {
  // Start wide enough that observation chips do not toggle scroll mode on layout.
  mockDimensions = { ...mockDimensions, width: 1400 };
  const tree = render();
  try {
    act(() => tree.root.findByProps({ testID: 'compact-product-row' }).props.onLayout({
      nativeEvent: { layout: { width: 1400, height: 56 } },
    }));
    const originalName = tree.root.findByProps({ testID: 'compact-product-name' });
    const originalMetric = tree.root.findByProps({ testID: 'compact-primary-rate' });
    act(() => tree.root.findByProps({ testID: 'compact-product-row' }).props.onLayout({
      nativeEvent: { layout: { width: 1200, height: 56 } },
    }));
    expect(tree.root.findByProps({ testID: 'compact-product-name' })).toBe(originalName);
    expect(tree.root.findByProps({ testID: 'compact-primary-rate' })).toBe(originalMetric);
    for (const invalid of [0, -1, NaN, Infinity]) {
      act(() => tree.root.findByProps({ testID: 'compact-product-row' }).props.onLayout({
        nativeEvent: { layout: { width: invalid, height: 56 } },
      }));
    }
    expect(tree.root.findByProps({ testID: 'compact-product-name' })).toBe(originalName);
  } finally { act(() => tree.unmount()); }
});



test.each([false, true])('loading rows keep the listing baseline and noninteractive action slots with screen wrapper=%s', wholeScreen => {
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(wholeScreen ? <ScreenSkeleton rows={3} /> : <LoadingRows count={3} />) as Tree; });
  try {
    const views = tree.root.findAllByType(View);
    const rows = views.filter(node => node.props.testID === 'loading-product-row');
    expect(rows).toHaveLength(3);
    for (const row of rows) {
      expect(row.props.style).toMatchObject({ flexDirection: 'row', alignItems: 'center', gap: COMPACT_ROW.gap,
        paddingVertical: COMPACT_ROW.rowInset, paddingHorizontal: 0, minHeight: COMPACT_ROW.minHeight });
      expect(row.props.style.minHeight).toBe(COMPACT_ROW.minHeight);
      expect(row.props.style.borderBottomWidth).toBe(StyleSheet.hairlineWidth);
      expect(row.props).toMatchObject({ accessible: false, accessibilityElementsHidden: true,
        importantForAccessibility: 'no-hide-descendants', pointerEvents: 'none' });
    }
    for (const id of ['loading-bank-slot', 'loading-save-slot']) {
      const slots = views.filter(node => node.props.testID === id);
      expect(slots).toHaveLength(3);
      expect(slots.every(node => node.props.style.width === (id === 'loading-bank-slot'
        ? COMPACT_ROW.lenderSlot : saveTouchStyle.width) && node.props.style.minHeight === saveTouchStyle.minHeight)).toBe(true);
    }
    expect(views.filter(node => {
      const style = StyleSheet.flatten(node.props.style);
      return style?.width === COMPACT_ROW.bankLogo && style?.height === COMPACT_ROW.bankLogo;
    })).toHaveLength(3);
    expect(views.filter(node => {
      const style = StyleSheet.flatten(node.props.style);
      return style?.width === SAVE_TOUCH_ICON_DP && style?.height === SAVE_TOUCH_ICON_DP;
    })).toHaveLength(3);
    expect(views.some(node => node.props.accessibilityRole === 'button' || node.props.onPress)).toBe(false);
    expect(views.some(node => node.props.accessibilityRole === 'progressbar' && node.props.accessibilityLabel === 'Loading content')).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test.each([true, null])('loading rows stay static while reduced motion is %s', preference => {
  mockReducedMotion = preference;
  const loop = jest.spyOn(Animated, 'loop');
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<LoadingRows count={1} />) as Tree; });
  try { expect(loop).not.toHaveBeenCalled(); }
  finally { act(() => tree.unmount()); }
});

test.each([1, 6])('a %i row placeholder runs one nonblocking native pulse and stops it on unmount', count => {
  mockReducedMotion = false;
  const start = jest.fn(), stop = jest.fn();
  const timing = jest.spyOn(Animated, 'timing').mockImplementation(() => ({ start: jest.fn(), stop: jest.fn(), reset: jest.fn() }));
  const loop = jest.spyOn(Animated, 'loop').mockImplementation(() => ({ start, stop, reset: jest.fn() }));
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<LoadingRows count={count} />) as Tree; });
  try {
    expect(loop).toHaveBeenCalledTimes(1);
    expect(start).toHaveBeenCalledTimes(1);
    expect(timing).toHaveBeenCalledTimes(1);
    expect(timing.mock.calls[0][1]).toMatchObject({ duration: 1500, useNativeDriver: true, isInteraction: false });
  } finally { act(() => tree.unmount()); }
  expect(stop).toHaveBeenCalledTimes(1);
});

test('has independent exact Save/History actions and holding the row only names Details', () => {
  const open = jest.fn(), history = jest.fn(), tree = render(row, { onPress: open, onLongPress: history });
  try {
    const targets = tree.root.findAllByType('PressFeedback');
    expect(targets).toHaveLength(3);
    const full = targets.find(node => String(node.props.accessibilityLabel).startsWith('Budget Home Loan,'))!;
    const lender = targets.find(node => node.props.accessibilityLabel === 'View Maitland Mutual Limited · History · Freshness · Unknown')!;
    const save = targets.find(node => node.props.testID === 'rate-save:maitland-budget:4')!;
    expect(targets.every(node => node.props.style.minHeight >= 48)).toBe(true);
    act(() => { full.props.onPressIn(); full.props.onLongPress(); full.props.onPress(); });
    expect(mockShow).toHaveBeenCalledWith('Details'); expect(open).not.toHaveBeenCalled(); expect(history).not.toHaveBeenCalled();
    act(() => { full.props.onPressIn(); full.props.onPress(); }); expect(open).toHaveBeenCalledTimes(1);
    act(() => { lender.props.onPressIn(); lender.props.onLongPress(); lender.props.onPress(); });
    expect(mockShow).toHaveBeenCalledWith('History'); expect(history).not.toHaveBeenCalled();
    act(() => { lender.props.onPressIn(); lender.props.onPress(); }); expect(history).toHaveBeenCalledTimes(1);
    act(() => save.props.onPress()); expect(mockSave).toHaveBeenCalledWith(row, 'rate'); expect(open).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); }
});

test('fontScale updates preserve primary rate and product name cleanly', () => {
  const tree = render();
  try {
    mockDimensions = { ...mockDimensions, fontScale: 2 };
    act(() => tree.update(<ProductCard row={{ ...row }} section="Mortgage" />));
    expect(tree.root.findByProps({ testID: 'compact-primary-rate' }).props.children).toBe('5.80%');
    expect(String(tree.root.findByProps({ testID: 'compact-product-name' }).props.children).endsWith(row.product_name)).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test.each([true, false])('tapping the visible selection checkbox toggles its exact row once with lender action=%s', showLenderAction => {
  const select = jest.fn(), f = fixture();
  mockState = { ...f, isRateSaved: () => false, toggleSavedRate: mockSave, prefs: { mortgageRateMetric: 'comparison' } };
  function Selection() {
    const [selected, setSelected] = React.useState(false);
    return <ProductCard row={f.rows[0]} section="Mortgage" selectMode selected={selected} showLenderAction={showLenderAction}
      onPress={() => { select(f.rows[0]); setSelected(value => !value); }} />;
  }
  let tree!: Tree; act(() => { tree = TestRenderer.create(<Selection />) as Tree; });
  try {
    const checkbox = () => showLenderAction
      ? tree.root.findByProps({ testID: 'compact-select-cell' })
      : tree.root.findAllByType('PressFeedback').find(node => String(node.props.accessibilityLabel).startsWith('View '))!;
    const main = () => tree.root.findAllByType('PressFeedback').find(node => String(node.props.accessibilityLabel).startsWith('Budget Home Loan,'))!;
    expect(checkbox().props.disabled).not.toBe(true);
    expect(checkbox().props.style).toMatchObject({ width: COMPACT_ROW.action, minHeight: COMPACT_ROW.action });
    expect(checkbox().props.accessibilityElementsHidden).toBe(true);
    expect(checkbox().props.importantForAccessibility).toBe('no-hide-descendants');
    expect(checkbox().props.onLongPress).toBeUndefined();
    expect(main().props.accessibilityState).toEqual({ selected: false });
    act(() => checkbox().props.onPress());
    expect(select).toHaveBeenCalledTimes(1); expect(select).toHaveBeenCalledWith(f.rows[0]);
    expect(main().props.accessibilityState).toEqual({ selected: true });
    expect(tree.root.findAllByType('Icon').some(node => node.props.name === 'checkbox')).toBe(true);
    expect(tree.root.findAllByType('PressFeedback').some(node => String(node.props.testID).startsWith('rate-save:'))).toBe(false);
    expect(mockHistory).not.toHaveBeenCalled(); expect(mockShow).not.toHaveBeenCalled(); expect(mockSave).not.toHaveBeenCalled();
    act(() => checkbox().props.onPress());
    expect(select).toHaveBeenCalledTimes(2); expect(main().props.accessibilityState).toEqual({ selected: false });
  } finally { act(() => tree.unmount()); }
});

test('distinguishes unknown comparison, conditional ongoing unknown and published zero', () => {
  const tree = render({ ...row, comparison_rate: undefined });
  try {
    const full = tree.root.findAllByType('PressFeedback').find(node => String(node.props.accessibilityLabel).startsWith('Budget Home Loan,'))!;
    expect(full.props.accessibilityLabel).toContain('Comparison rate Unknown');
  } finally { act(() => tree.unmount()); }
  const savings: RateRow = { ...row, comparison_rate: undefined, ribbon_deposit_kind: 'BONUS', ongoing_rate: undefined, balance_min: '99.50' };
  const conditional = render(savings, { section: 'Savings' });
  try {
    const icons = conditional.root.findAllByType('Icon').map(node => node.props.name);
    expect(icons).toContain('flash-outline'); expect(icons).toContain('help-circle-outline');
    const full = conditional.root.findAllByType('PressFeedback').find(node => String(node.props.accessibilityLabel).startsWith('Budget Home Loan,'))!;
    expect(full.props.accessibilityLabel).toContain('Ongoing rate: Unknown');
  } finally { act(() => conditional.unmount()); }
  const zero = render({ ...savings, ongoing_rate: '0' }, { section: 'Savings', displayedRate: 0, displayedRateLabel: 'Ongoing rate' });
  try { expect(zero.root.findByProps({ testID: 'compact-primary-rate' }).props.children).toBe('0%'); }
  finally { act(() => zero.unmount()); }
  expect(compactProductFacet(savings, 'Savings', { state: 'unverified', eligibility: 'unassessed', facts: [], unresolved: [] }).value).toBe('≥$99.50');
  expect(compactProductFacet({ ...savings, balance_min: 'bad' }, 'Savings', { state: 'unverified', eligibility: 'unassessed', facts: [], unresolved: [] }).value).toBe('Unverified');
  expect(compactProductRowLayout(328, 2, uiLabel('—'), null, { kind: 'LVR', known: false, value: uiLabel('Unverified') }, 1).identity).toBeGreaterThan(0);
});

test('equal-metric actual tiers remain visibly distinct even when their long LVR bounds cannot fit', () => {
  const f = fixture();
  mockState = { ...f, isRateSaved: () => false, toggleSavedRate: mockSave, prefs: { mortgageRateMetric: 'comparison' } };
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<>{f.rows.map(exact => <ProductCard key={exact.rate_index} row={exact} section="Mortgage" showTierIndex />)}</>) as Tree; });
  try {
    expect(tree.root.findAllByType('AppText').filter(node => node.props.testID === 'compact-tier-index').map(node => node.props.children)).toEqual(['#4', '#5']);
    const labels = tree.root.findAllByType('PressFeedback').map(node => String(node.props.accessibilityLabel));
    expect(labels.some(value => value.includes('LVR ≤60.0%'))).toBe(true);
    expect(labels.some(value => value.includes('LVR 60.0%–80.0%'))).toBe(true);
    expect(compactTierIndex({ ...row, rate_index: undefined })).toBeNull();
    expect(compactTierIndex({ ...row, rate_index: 0 })).toBe('#0');
    expect(compactTierIndex({ ...row, rate_index: -1 })).toBeNull();
  } finally { act(() => tree.unmount()); }
  const rates = f.rows;
  let traversals = 0;
  const indexed = new Proxy(rates, { get(target, key, receiver) {
    if (key === Symbol.iterator) traversals++;
    return Reflect.get(target, key, receiver);
  } });
  expect(compactMetricHasPeers(rates[0], indexed, 'Comparison rate')).toBe(true);
  expect(compactMetricHasPeers(rates[1], indexed, 'Comparison rate')).toBe(true);
  expect(compactMetricHasPeers(rates[0], indexed, 'Comparison rate')).toBe(true);
  expect(traversals).toBe(1);
  const changed = [{ ...rates[0], comparison_rate: '0.06' }, rates[1]];
  expect(compactMetricHasPeers(changed[0], changed, 'Comparison rate')).toBe(false);
});


afterEach(() => { jest.restoreAllMocks(); mockReducedMotion = true; });

test('holds measured icons in the fixed-row coordinate space and ignores stale geometry', () => {
  const tree = render();
  try {
    const main = mainTarget(tree);
    const name = tree.root.findByProps({ testID: 'compact-product-name' });
    const line2 = tree.root.findByProps({ testID: 'compact-product-line2' });
    const metrics = tree.root.findByProps({ testID: 'compact-product-metrics' });
    const primary = tree.root.findByProps({ testID: 'compact-primary-cell' });
    const secondary = tree.root.findByProps({ testID: 'compact-secondary-cell' });
    const facts = tree.root.findByProps({ testID: 'compact-product-facts' });
    const facet = tree.root.findByProps({ testID: 'compact-facet-cell' });
    const layout = (node: { props: Record<string, any> }, x: number, y: number, width: number, height: number) =>
      node.props.onLayout({ nativeEvent: { layout: { x, y, width, height } } });
    act(() => {
      layout(main, 0, 0, 260, 72);
      layout(name, 4, 6, 250, 20);
      layout(line2, 4, 30, 250, 40);
      layout(metrics, 0, 0, 120, 20);
      layout(primary, 0, 0, 56, 20);
      layout(secondary, 62, 0, 56, 20);
      layout(facts, 0, 20, 110, 20);
      layout(facet, 0, 0, 60, 20);
    });
    for (const [x, y, word] of [[20, 12, 'Details'], [14, 38, 'Comparison'], [76, 38, 'Advertised'], [14, 58, 'LVR']] as const) {
      act(() => { main.props.onPressIn(); main.props.onLongPress({ nativeEvent: { locationX: x, locationY: y } }); });
      expect(mockShow).toHaveBeenLastCalledWith(word);
    }
    const oldLayout = facet.props.onLayout;
    mockDimensions = { ...mockDimensions, fontScale: 2 };
    act(() => tree.update(<ProductCard row={{ ...row }} section="Mortgage" />));
    act(() => oldLayout({ nativeEvent: { layout: { x: 0, y: 0, width: 60, height: 20 } } }));
    act(() => mainTarget(tree).props.onLongPress({ nativeEvent: { locationX: 140, locationY: 38 } }));
    expect(mockShow).toHaveBeenLastCalledWith('Details');
  } finally { act(() => tree.unmount()); }
});

test.each([
  ['NAB Base Variable Rate Home Loan', 'PRINCIPAL_AND_INTEREST', '0.0694', '$4,298/month · P&I · 30 yr'],
  ['NAB Tailored Home Loan', 'INTEREST_ONLY', '0.0774', '$3,759/month · Interest only'],
])('shows the monthly amount and basis together for %s', (product_name, repayment_type, comparison_rate, expected) => {
  const tree = render({ product_name, product_key: product_name, provider: 'NATIONAL AUSTRALIA BANK',
    rate: '0.0694', comparison_rate, repayment_type }, { repaymentAmount: 650000 });
  try {
    const line = tree.root.findByProps({ testID: 'compact-repayment' });
    const basis = line.findByProps({ testID: 'compact-repayment-basis' });
    const interestOnly = repayment_type === 'INTEREST_ONLY';
    const visibleText = (node: any): string => typeof node === 'string' ? node : (node.children ?? []).map(visibleText).join('');
    expect(visibleText(line)).toBe(expected);
    expect(basis.props.children).toBe(interestOnly ? 'Interest only' : 'P&I');
    expect(basis.props.color).toBe(interestOnly ? 'repaymentIO' : 'repaymentPI');
    expect(line.props.color).toBeUndefined();
    expect(JSON.stringify(line.props.style)).not.toMatch(/"color"/);
    expect(mainTarget(tree).props.accessibilityLabel).toContain(expected);
  } finally { act(() => tree.unmount()); }
});

test.each([
  ['FIXED', 'Fixed', 'mortgageFixed'], ['VARIABLE', 'Variable', 'mortgageVariable'],
  ['Fixed - owner occupied', 'Fixed', 'mortgageFixed'], ['Variable - investment', 'Variable', 'mortgageVariable'],
])(
  'shows the published %s structure as readable mortgage text', (rate_type, label, color) => {
    const tree = render({ ...row, rate_type, ribbon_rate_structure: undefined });
    try {
      const text = tree.root.findByProps({ testID: 'compact-mortgage-structure' });
      expect(text.props.children).toBe(label);
      expect(text.props.color).toBe(color);
      expect(mainTarget(tree).props.accessibilityLabel).toContain(label);
    } finally { act(() => tree.unmount()); }
  });

test.each(['Mortgage', 'Savings', 'TD'] as const)('retains the unverified condition without a triangle in %s', section => {
  const f = selectedConstraintFixture(section, [row], [{ rateIndex: 4, text: 'Additional bank requirements apply.' }]);
  const tree = render(f.core.sections[section].rates[0], { section }, f);
  try {
    expect(mainTarget(tree).props.accessibilityLabel).toContain('Conditions: Unverified');
    expect(tree.root.findAllByType('Icon').some(node => node.props.name === 'warning-outline')).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('provisional mortgage rows retain their repayment line without showing a stale amount', () => {
  const tree = render({ ...row, repayment_type: 'INTEREST_ONLY' }, { repaymentAmount: 'pending' });
  try {
    expect(tree.root.findByProps({ testID: 'compact-repayment' }).props.children).toBe('Updating');
    expect(tree.root.findAllByProps({ testID: 'compact-repayment-basis' })).toHaveLength(0);
    expect(tree.root.findByProps({ testID: 'compact-product-row' }).props.style.height).toBeUndefined();
  } finally { act(() => tree.unmount()); }
});
