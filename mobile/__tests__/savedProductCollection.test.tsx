import { isProductSubscribed, makeProductSubscription, productSubscriptionId } from '../src/data/subscriptions';
import React from 'react';
import * as SecureStore from 'expo-secure-store';
import { catalogue, product, programme, reference } from '../testUtils/publicRateJourney';
import * as pricing from '../src/data/publicRateIntegration';
import type { PublicCatalogueView } from '../src/data/publicRateIntegration';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { Alert, Modal, StyleSheet, TextInput } from 'react-native';
import MyRates from '../app/(tabs)/watchlist';
import { ProductCard } from '../src/components/ProductCard';
import { IconAction } from '../src/components/IconAction';
import { SegmentedControl } from '../src/components/controls';
import { SavedRateActions } from '../src/components/product/SavedRateActions';
import { COMPACT_ROW } from '../src/components/product/compactProductRow';
import { WordBubbleProvider } from '../src/components/WordBubble';
import { makeSavedRateRef, type SavedRateRef } from '../src/data/savedRates';
import { formatRate } from '../src/data/format';
import { loadTrackedRatesSecure, makeTrackedRate, queueTrackedRatesSecureSave } from '../src/data/trackedRates';
import { normalizeUserRateScenario } from '../src/data/userRateScenario';
import { EMPTY_PROFILE } from '../src/data/profile';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { setSuitabilityAllowed } from '../src/data/suitabilityGate';
import { ensurePermissions } from '../src/data/notifications';
import { useLogoReadiness } from '../src/hooks/useLogoReadiness';
import { isVerifiedSavedComparisonSelection } from '../src/lib/savedAuditSelection';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { openProduct, openCompare } from '../src/lib/nav';
import { useMortgageComparison, clearMortgageComparison } from '../src/data/mortgageComparison';
import { rateConditionFixture } from '../testUtils/rateConditions';
import retainedBankRates from './fixtures/public_rates/history-rich-producer-6d33142.json';
import retainedCoverage from './fixtures/product-coverage-20260929.json';
import type { HistoricalBankRateCatalogue } from '../src/data/historicalBankRateCatalogueWire';
import type { RateRow } from '../src/types';

type Node = { type: unknown; props: Record<string, any>; parent: Node | null; children: unknown[];
  findAllByType(type: unknown): Node[]; findByType(type: unknown): Node; findAllByProps(props: Record<string, unknown>): Node[] };
type Tree = ReactTestRenderer & { root: Node };
let mockCatalogueOverride: PublicCatalogueView | undefined;
let mockState: Record<string, any>;
let mockScenario = normalizeUserRateScenario(undefined);
jest.mock('../src/data/store', () => ({ useStore: Object.assign((selector: (state: typeof mockState) => unknown) => selector(mockState),
  { getState: () => mockState, setState: (next: typeof mockState | ((state: typeof mockState) => typeof mockState)) => {
    mockState = { ...mockState, ...(typeof next === 'function' ? next(mockState) : next) };
  } }) }));
jest.mock('../src/data/publicRateCatalogue', () => {
  const unavailable = { status: 'unavailable', allLoaded: true, products: [], references: [], getProduct: () => undefined, getProgrammes: () => [], loadAll: async () => {} };
  return { usePublicRateCatalogue: () => mockCatalogueOverride ?? unavailable };
});
jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
jest.mock('@react-navigation/native', () => ({ useIsFocused: () => true, useScrollToTop: jest.fn() }));
jest.mock('../src/hooks/useNavigationContentReady', () => ({
  useNavigationContentReady: () => true,
}));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 0 }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: mockScenario, storageStatus: 'ready' }) }));
jest.mock('../src/hooks/useUndoSnackbar', () => ({ useUndoSnackbar: () => ({ snack: null, showUndo: jest.fn(), undo: jest.fn() }) }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useLogoReadiness', () => ({ useLogoReadiness: jest.fn((_revision: string, ids: string[]) => ({ ready: true,
  expectedCount: ids.length, terminalCount: ids.length, fallbackCount: 0, onLogoRenderStateChange: jest.fn() })) }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Card: 'Card', Row: 'Row',
  Disclosure: 'Disclosure', SectionHeading: 'SectionHeading', androidRipple: () => undefined }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen', ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState', ScreenSkeleton: 'ScreenSkeleton' }));
jest.mock('../src/components/Snackbar', () => ({ UndoSnackbar: 'UndoSnackbar' }));
jest.mock('../src/components/SwipeableRow', () => ({ SwipeableRow: 'SwipeableRow' }));
jest.mock('../src/components/icons/AppIcon', () => ({ __esModule: true, default: 'Icon' }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/product/ProductRateChangeLine', () => ({ useProductRateChangeSummary: () => null, productRateChangeText: () => null }));
jest.mock('../src/data/notifications', () => ({ ensurePermissions: jest.fn(async () => true) }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn(), openCompare: jest.fn(), openBank: jest.fn() }));

beforeEach(() => {
  jest.clearAllMocks();
  mockScenario = normalizeUserRateScenario(undefined);
  setSuitabilityAllowed(null);
  installMandatoryEligibility({ active: false, loading: false, rows: new WeakSet(), productKeys: new Set() });
  const fixture = rateConditionFixture();
  const refs = fixture.rows.slice(0, 3).map(row => makeSavedRateRef(row));
  mockState = { ...fixture, status: 'ready', savedRates: refs, trackedRates: refs.map(ref => makeTrackedRate(ref)), subscriptions: [],
    prefs: { profileFilters: EMPTY_PROFILE, includeNonStandard: true, mortgageRateMetric: 'comparison', depositRankMetric: 'base', notificationsEnabled: true },
    detailsLoading: false, ensureDetails: jest.fn(), removeSavedRate: jest.fn(), restoreSavedRate: jest.fn(),
    isRateSaved: () => true, toggleSavedRate: jest.fn(), setActiveSection: jest.fn(),
    isProductSubscribed: jest.fn(() => false), subscribeProduct: jest.fn(), unsubscribeProduct: jest.fn(),
    setPref: jest.fn(), setTrackedRateRelevantDate: jest.fn(async () => undefined) };
  jest.mocked(ensurePermissions).mockResolvedValue(true);
});
afterEach(() => { mockCatalogueOverride = undefined; jest.useRealTimers(); setSuitabilityAllowed(null); installMandatoryEligibility({ active: false, loading: false, rows: new WeakSet(), productKeys: new Set() }); });
function mount(child: React.ReactElement): Tree {
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<WordBubbleProvider>{child}</WordBubbleProvider>) as Tree; });
  return tree;
}
function cardsIn(node: Node): Node[] {
  return (node as unknown as { findAll(test: (item: Node) => boolean): Node[] }).findAll(item => typeof item.props.logoRenderStateId === 'string' && !!item.props.row && item.parent?.props.logoRenderStateId !== item.props.logoRenderStateId);
}
function buttons(tree: Tree) { return tree.root.findAllByType('Button'); }
function button(tree: Tree, title: string) { return buttons(tree).find(node => node.props.title === title)!; }
function copy(tree: Tree) { return tree.root.findAllByType('AppText').map(node => String(node.props.children)).join('\n'); }

function retainedDepositRow(section: 'Savings' | 'TD', productName: string) {
  const tiers = (retainedBankRates as unknown as HistoricalBankRateCatalogue).sections[section];
  const tier = tiers.find(item => item.row.product_name === productName)!;
  return { ...tier.row, rate: String(tier.spans[0][2][0] / 100) };
}

test.each([false, true])('Saved audit fixture restores date storage when an edit was queued (%s)', async (editWhileMounted) => {
  const [original, offer] = retainedCoverage.examples.filter(example => example.section === 'TD').map(example => example.row as RateRow);
  mockState.core.sections.TD.rates = [original, offer];
  const ref = makeSavedRateRef(original, 'product');
  const date = retainedBankRates.run_dates.at(-1)!;
  mockState.savedRates = [ref];
  mockState.favorites = [ref.productKey];
  mockState.trackedRates = [makeTrackedRate(ref, { relevantDate: date, relevantDateKind: 'term-maturity' })];
  await queueTrackedRatesSecureSave(mockState.trackedRates);
  const writes = jest.mocked(SecureStore.setItemAsync);
  const tree = mount(<MyRates />);
  const actions = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0].actions!;
  try {
    const beforeInstall = writes.mock.calls.length;
    let fixtureReceipt: unknown;
    act(() => { fixtureReceipt = actions['saved.fixture.ensure-exact-pair']({ selectionTokens: [original, offer].map(row => `${row.rate_index}#${row.product_key}`) }); });
    expect(fixtureReceipt).toMatchObject({ fixtureReady: true });
    expect(mockState.savedRates.map((saved: { productKey: string }) => saved.productKey)).toEqual([original.product_key, offer.product_key]);
    expect(writes.mock.calls).toHaveLength(beforeInstall);
    if (editWhileMounted) await queueTrackedRatesSecureSave([]);
    const beforeRestore = writes.mock.calls.length;
    await act(async () => { await actions['saved.fixture.restore'](); });
    expect(mockState.savedRates).toEqual([ref]);
    expect(mockState.trackedRates[0].relevantDate).toBe(date);
    if (editWhileMounted) expect(writes.mock.calls.length).toBeGreaterThan(beforeRestore);
    else expect(writes.mock.calls).toHaveLength(beforeRestore);
    expect((await loadTrackedRatesSecure([ref]))[0].relevantDate).toBe(date);
  } finally {
    act(() => tree.unmount());
    await queueTrackedRatesSecureSave([]);
  }
});

test.each([
  { section: 'Savings', scenarioKey: 'savings', product: 'AMP Bank GO Save', outside: '50000.01', boundary: '50000', rate: '5.25%' },
  { section: 'TD', scenarioKey: 'termDeposit', product: 'AMP Bank Term Deposit', outside: '24999.99', boundary: '25000', rate: '0.100%' },
] as const)('Saved $section match respects the entered balance at its published boundary', ({ section, scenarioKey, product, outside, boundary, rate }) => {
  mockState.core.sections[section].rates = [retainedDepositRow(section, product)];
  mockState.savedRates = [];
  mockState.trackedRates = [];
  mockScenario = normalizeUserRateScenario({ [scenarioKey]: { balance: outside, currentRate: '0.05' } });
  const tree = mount(<MyRates />);
  try {
    expect(copy(tree)).toContain('Matched rate unavailable');
    expect(copy(tree)).not.toContain(rate);
    mockScenario = normalizeUserRateScenario({ [scenarioKey]: { balance: boundary, currentRate: '0.05' } });
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    expect(copy(tree)).toContain('Matched observed rate');
    expect(copy(tree)).toContain(rate);
  } finally { act(() => tree.unmount()); }
});

test('the Saved category mix narrows the visible list and restores every saved quote on a second tap', () => {
  const savings = { ...retainedDepositRow('Savings', 'AMP Bank GO Save'), rate_index: 1 };
  mockState.core.sections.Savings.rates = [savings];
  mockState.savedRates.push(makeSavedRateRef(savings));
  const tree = mount(<MyRates />);
  try {
    const rows = () => tree.root.findAllByType('SwipeableRow').flatMap(cardsIn);
    const group = () => tree.root.findAllByProps({ accessibilityLabel: 'Savings · 1' })[0];
    expect(group().props.contentStyle.alignItems).toBe('stretch');
    expect(rows()).toHaveLength(4);
    expect(group().props.accessibilityState.selected).toBe(false);
    act(() => group().props.onPress());
    expect(group().props.accessibilityState.selected).toBe(true);
    expect(rows().map(card => card.props.row.product_key)).toEqual([savings.product_key]);
    act(() => group().props.onPress());
    expect(rows()).toHaveLength(4);
  } finally { act(() => tree.unmount()); }
});

test('Saved rejects malformed balances instead of presenting an unrestricted match', () => {
  mockState.core.sections.Savings.rates = [retainedDepositRow('Savings', 'AMP Bank GO Save')];
  mockState.savedRates = [];
  mockState.trackedRates = [];
  mockScenario = normalizeUserRateScenario({ savings: { balance: 'not-a-balance', currentRate: '0.05' } });
  const tree = mount(<MyRates />);
  try {
    expect(copy(tree)).toContain('Matched rate unavailable');
    expect(copy(tree)).not.toContain('Matched observed rate');
  } finally { act(() => tree.unmount()); }
});

test('Saved comparison selection excludes exact deposit rates outside the entered balance tier', () => {
  const original = mockState.core.sections.TD.rates;
  mockState.core.sections.TD.rates = original.map((row: RateRow, index: number) => ({ ...row,
    balance_min: index === 0 ? '0' : '1001', balance_max: index === 0 ? '1000' : '10000' }));
  mockScenario = normalizeUserRateScenario({ termDeposit: { balance: '5000', currentRate: '3' } });
  const tree = mount(<MyRates />);
  try {
    const heading = tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
    act(() => heading.props.action.props.onPress());
    const cards = tree.root.findAllByType('SwipeableRow').flatMap(cardsIn);
    expect(cards.map(card => card.props.row.rate_index)).toEqual([2, 3]);
    act(() => cards[0].props.onPress());
    act(() => cards[1].props.onPress());
    act(() => button(tree, 'Compare 2').props.onPress());
    expect(openCompare).toHaveBeenCalledWith(mockState.savedRates.slice(1).map((ref: any) => `${ref.rateIndex}#${ref.productKey}`));
  } finally { act(() => tree.unmount()); }
});

test('a temporarily absent saved rate does not silently return to the active selection', () => {
  const originalRefs = [...mockState.savedRates];
  const tree = mount(<MyRates />);
  const surface = () => jest.mocked(usePerformanceAuditSurface).mock.calls.map(call => call[0]).filter(value => value.id === 'saved.list').at(-1)!;
  const tokens = originalRefs.slice(0, 2).map((ref: any) => `${ref.rateIndex}#${ref.productKey}`);
  try {
    act(() => { surface().actions!['saved.compare.mode'](); });
    act(() => { surface().actions!['saved.compare.select.0']({ selectionToken: tokens[0] }); });
    act(() => { surface().actions!['saved.compare.select.1']({ selectionToken: tokens[1] }); });
    mockState.savedRates = originalRefs.filter((ref: any) => ref.id !== originalRefs[1].id);
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    mockState.savedRates = originalRefs;
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    act(() => { surface().actions!['saved.compare.open'](); });
    expect(openCompare).not.toHaveBeenCalled();
    expect(tree.root.findAllByType('Button').some(node => node.props.title === 'Compare 2')).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('balance-resolved catalogue-only saved offers remain available for comparison', () => {
  const products = [0, 1].map(index => ({ ...product,
    productId: `saved-product-${index}`, productKey: `SAVED|${index}`, name: `Saved product ${index}`,
    section: 'Savings' as const, programmeIds: [`saved-programme-${index}`],
  }));
  const now = new Date().toISOString();
  const programmes = products.map((value, index) => {
    const offerId = `saved-offer-${index}`;
    return programme({
      productId: value.productId, programmeId: `saved-programme-${index}`, offerId, section: 'Savings', sourceBindings: [],
      freshness: { state: 'current', checkedAt: now, lastSuccessAt: now, reasonCodes: [] },
      conditions: [{ conditionId: `balance-${index}`, field: 'balance', operator: 'bounds', minimum: '1000', maximum: '10000', evidenceIds: [] }],
      components: programme().components.map(component => ({ ...component, scopeId: offerId })),
    });
  });
  mockCatalogueOverride = catalogue(programmes, products, []);
  const resolved = pricing.publicCatalogueOfferRows(mockCatalogueOverride, 'Savings', { balance: '5000' }, () => now);
  const refs = resolved.map(row => makeSavedRateRef(row));
  mockState.savedRates = refs;
  mockState.trackedRates = refs.map(ref => makeTrackedRate(ref));
  mockScenario = normalizeUserRateScenario({ savings: { balance: '5000', currentRate: '3' } });
  const tree = mount(<MyRates />);
  try {
    const heading = tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
    expect(heading.props.action.props.title).toBe('Compare');
    act(() => heading.props.action.props.onPress());
    const cards = tree.root.findAllByType('SwipeableRow').flatMap(cardsIn);
    expect(cards.map(card => card.props.row.public_offer_id)).toEqual(['saved-offer-0', 'saved-offer-1']);
    act(() => cards[0].props.onPress());
    act(() => cards[1].props.onPress());
    act(() => button(tree, 'Compare 2').props.onPress());
    expect(openCompare).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); }
});

test('balance-resolved source-bound saved offers remain available for comparison', () => {
  const products = [0, 1].map(index => ({ ...product,
    productId: `bound-product-${index}`, productKey: `BOUND|${index}`, name: `Bound product ${index}`,
    section: 'Savings' as const, programmeIds: [`bound-programme-${index}`],
  }));
  const rows = products.map((value, index) => ({
    provider: value.providerName, product_key: value.productKey, product_name: value.name,
    category: 'TRANS_AND_SAVINGS_ACCOUNTS', taxonomy_path: 'SAVINGS', rate: '0.04', rate_index: 0,
  }));
  const now = new Date().toISOString();
  const programmes = products.map((value, index) => {
    const offerId = `bound-offer-${index}`;
    return programme({
      productId: value.productId, programmeId: `bound-programme-${index}`, offerId, section: 'Savings',
      sourceBindings: [{ rateIndex: 0, pointer: `/depositRates/${index}` }],
      freshness: { state: 'current', checkedAt: now, lastSuccessAt: now, reasonCodes: [] },
      conditions: [{ conditionId: `bound-balance-${index}`, field: 'balance', operator: 'bounds', minimum: '1000', maximum: '10000', evidenceIds: [] }],
      components: programme().components.map(component => ({ ...component, scopeId: offerId })),
    });
  });
  mockCatalogueOverride = catalogue(programmes, products, []);
  mockState.core.sections.Savings.rates = rows;
  const refs = rows.map(row => makeSavedRateRef(pricing.bindCurrentPublicRow(row, mockCatalogueOverride!)));
  mockState.savedRates = refs;
  mockState.trackedRates = refs.map(ref => makeTrackedRate(ref));
  mockScenario = normalizeUserRateScenario({ savings: { balance: '5000', currentRate: '3' } });
  const tree = mount(<MyRates />);
  try {
    const heading = tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
    expect(heading.props.action.props.title).toBe('Compare');
    act(() => heading.props.action.props.onPress());
    const cards = tree.root.findAllByType('SwipeableRow').flatMap(cardsIn);
    expect(cards.map(card => card.props.row.public_offer_id)).toEqual(['bound-offer-0', 'bound-offer-1']);
    act(() => cards[0].props.onPress());
    act(() => cards[1].props.onPress());
    act(() => button(tree, 'Compare 2').props.onPress());
    expect(openCompare).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); }
});

test('a product-wide saved deposit opens its product and contributes no representative comparison tier', () => {
  const productRow = retainedDepositRow('TD', 'AMP Bank Term Deposit');
  const productRef = makeSavedRateRef(productRow, 'product');
  const exactRefs = mockState.savedRates.slice(0, 2);
  mockState.core.sections.TD.rates = [...mockState.core.sections.TD.rates, productRow];
  mockState.savedRates = [productRef, exactRefs[0]];
  const tree = mount(<MyRates />);
  const heading = () => tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
  const cards = () => tree.root.findAllByType('SwipeableRow').flatMap(cardsIn);
  try {
    expect(heading().props.action).toBeUndefined();
    act(() => cards().find(card => card.props.row.product_key === productRow.product_key)!.props.onPress());
    expect(openProduct).toHaveBeenCalledWith(productRow.product_key);
    mockState.savedRates = [productRef, ...exactRefs];
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    act(() => heading().props.action.props.onPress());
    expect(cards().map(card => card.props.row.rate_index)).toEqual(exactRefs.map((ref: { rateIndex: number }) => ref.rateIndex));
    const [first, second] = cards();
    act(() => first.props.onPress());
    act(() => second.props.onPress());
    act(() => button(tree, 'Compare 2').props.onPress());
    expect(openCompare).toHaveBeenCalledWith(exactRefs.map((ref: { rateIndex: number; productKey: string }) => `${ref.rateIndex}#${ref.productKey}`));
  } finally { act(() => tree.unmount()); }
});

test('fresh Saved supports both planner actions and keeps switch edits when a saved rate arrives', () => {
  const refs = mockState.savedRates;
  mockState.savedRates = [];
  const tree = mount(<MyRates />);
  try {
    expect(tree.root.findByType('EmptyState').props.title).toBe('No saved rates');
    expect(button(tree, 'Browse rates')).toBeDefined();
    const tap = (id: string) => act(() => tree.root.findAllByProps({ testID: id })[0]!.props.onPress());
    expect(tree.root.findAllByProps({ testID: 'impact-25' })[0]!.props.accessibilityState.selected).toBe(true);
    tap('impact-50');
    expect(tree.root.findAllByProps({ testID: 'impact-50' })[0]!.props.accessibilityState.selected).toBe(true);
    expect(tree.root.findAllByProps({ testID: 'impact-25' })[0]!.props.accessibilityState.selected).toBe(false);
    tap('saved-monthly-bonus');
    expect(tree.root.findAllByProps({ accessibilityLabel: 'Saved bonus rates · 0' }).length).toBeGreaterThan(0);
    expect(button(tree, 'Browse rates')).toBeDefined();
    tap('saved-switch-costs');
    // The default native ScrollView captures a chart press to blur the active input.
    expect(tree.root.findByType('ScreenScrollView').props).toMatchObject({
      keyboardShouldPersistTaps: 'handled', keyboardDismissMode: 'on-drag',
    });
    const delay = () => tree.root.findAllByType(TextInput).find(n => n.props.accessibilityLabel === 'Days without interest')!;
    act(() => delay().props.onChangeText('3'));
    mockState.savedRates = refs;
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    expect(tree.root.findAllByType('EmptyState')).toHaveLength(0);
    expect(tree.root.findAllByProps({ testID: 'rate-impact' })).toHaveLength(0);
    expect(delay().props.value).toBe('3');
  } finally { act(() => tree.unmount()); }
});

test('opening and retrying monthly bonus explicitly request missing product details', () => {
  const savings = { ...retainedDepositRow('Savings', 'AMP Bank GO Save'), rate_index: 1, rate_type: 'BONUS' };
  mockState.core.sections.Savings.rates = [savings];
  mockState.savedRates.push(makeSavedRateRef(savings));
  mockState.details = null;
  const tree = mount(<MyRates />);
  try {
    mockState.ensureDetails.mockClear();
    act(() => tree.root.findAllByProps({ testID: 'saved-monthly-bonus' })[0]!.props.onPress());
    expect(mockState.ensureDetails).toHaveBeenCalledWith({ force: true });
    mockState.ensureDetails.mockClear();
    act(() => button(tree, 'Retry matching').props.onPress());
    expect(mockState.ensureDetails).toHaveBeenCalledWith({ force: true });
  } finally { act(() => tree.unmount()); }
});

test('Saved Compare and Done preserve in-progress savings costs', () => {
  const tree = mount(<MyRates />);
  try {
    const heading = () => tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
    act(() => button(tree, 'Switch accounts').props.onPress());
    const cost = () => tree.root.findAllByType(TextInput).find(n => n.props.accessibilityLabel === 'Opening costs')!;
    act(() => cost().props.onChangeText('42.50'));
    act(() => heading().props.action.props.onPress());
    expect(heading().props.action.props.title).toBe('Done');
    act(() => heading().props.action.props.onPress());
    expect(cost().props.value).toBe('42.50');
  } finally { act(() => tree.unmount()); }
});

test('Saved collection contains only adjacent real shared56dp rows with exact Open/selection and financial facts', () => {
  const tree = mount(<MyRates />);
  try {
    const group = tree.root.findAllByProps({ testID: 'saved-product-rows' })[0];
    expect(group.props.style).toBeUndefined();
    const swipeRows = group.findAllByType('SwipeableRow');
    expect(swipeRows).toHaveLength(3);
    expect(group.findAllByType(SegmentedControl)).toHaveLength(0);
    swipeRows.forEach(node => {
      expect(cardsIn(node)).toHaveLength(1);
      expect(node.findAllByProps({ testID: 'compact-product-scroll' })).toHaveLength(0);
      expect(node.findAllByProps({ testID: 'compact-observation-cell' }).length).toBeGreaterThan(0);
      expect(node.findAllByProps({ word: 'Alerts' }).filter(item => item.type === IconAction)).toHaveLength(1);
    });
    expect(swipeRows[0].props.deleteLabel).toBe('Remove');
    const rows = group.findAllByProps({ testID: 'compact-product-row' }).filter(node => node.parent?.props.testID !== 'compact-product-row');
    expect(rows).toHaveLength(3);
    rows.forEach(row => expect(StyleSheet.flatten(row.props.style)).toMatchObject({ minHeight: COMPACT_ROW.minHeight, paddingVertical: 4, paddingHorizontal: 0 }));
    expect(group.findAllByType('Button')).toHaveLength(0);
    expect(group.findAllByType(IconAction)).toHaveLength(6); // Shared Save plus one inline alert bell per row.
    expect(copy(tree)).not.toContain('Last updated');
    expect(copy(tree)).not.toContain('Alert me');
    const cards = swipeRows.map(node => cardsIn(node)[0]);
    cards.forEach((card, index) => {
      expect(card.props.row.rate_index).toBe(mockState.savedRates[index].rateIndex);
      act(() => card.props.onPress());
      expect(openProduct).toHaveBeenNthCalledWith(index + 1, card.props.row.product_key, card.props.row.rate_index);
    });
    const labels = rows[0].findAllByProps({ accessibilityRole: 'button' }).map(node => node.props.accessibilityLabel);
    expect(labels.some(label => String(label).includes(cards[0].props.row.product_name)
      && String(label).includes(cards[0].props.row.provider)
      && String(label).includes(formatRate(cards[0].props.row.rate)))).toBe(true);
    const audit = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
    expect(audit.actions).not.toHaveProperty('saved.calculate.open');
    act(() => { audit.actions!['saved.product.open']({ savedId: mockState.savedRates[1].id }); });
    expect(openProduct).toHaveBeenLastCalledWith(cards[1].props.row.product_key, cards[1].props.row.rate_index);
    act(() => tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!.props.action.props.onPress());
    act(() => cardsIn(tree.root.findAllByType('SwipeableRow')[1])[0].props.onPress());
    expect(cardsIn(tree.root.findAllByType('SwipeableRow')[1])[0].props.selected).toBe(true);
    expect(tree.root.findAllByType('SwipeableRow')[1].findAllByProps({ word: 'Alerts' })).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('Product context retains exact-tier alert management without subscribing its saved sibling', async () => {
  const row = mockState.core.sections.TD.rates[1];
  const tree = mount(<SavedRateActions row={row} section="TD" />);
  try {
    expect(copy(tree)).toContain('Last updated');
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(ensurePermissions).toHaveBeenCalledTimes(1);
    expect(mockState.subscribeProduct).toHaveBeenCalledWith(row.product_key, row.rate_index, row);
    expect(mockState.subscribeProduct).toHaveBeenCalledTimes(1);
    mockState.isProductSubscribed.mockReturnValue(true);
    act(() => tree.update(<WordBubbleProvider><SavedRateActions row={row} section="TD" /></WordBubbleProvider>));
    expect(tree.root.findByType(IconAction).props).toMatchObject({ active: true, accessibilityLabel: 'Disable alerts' });
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.unsubscribeProduct).toHaveBeenCalledWith(row.product_key, row.rate_index, undefined);
    expect(ensurePermissions).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); }
});

test('saved maturity date edits/clears exact ref, Cancel and native Back preserve stored dates', async () => {
  const row = mockState.core.sections.TD.rates[1], ref = mockState.savedRates[1];
  const tree = mount(<SavedRateActions row={row} section="TD" />);
  try {
    act(() => button(tree, 'Add maturity date').props.onPress());
    act(() => tree.root.findByType(TextInput).props.onChangeText('2027-03-04'));
    await act(async () => { button(tree, 'Save date').props.onPress(); });
    expect(mockState.setTrackedRateRelevantDate).toHaveBeenCalledWith(ref.id, '2027-03-04', 'term-maturity');
    act(() => button(tree, 'Add maturity date').props.onPress());
    act(() => tree.root.findByType(TextInput).props.onChangeText('2027-05-06'));
    act(() => button(tree, 'Remove date').props.onPress());
    await act(async () => { button(tree, 'Save date').props.onPress(); });
    expect(mockState.setTrackedRateRelevantDate).toHaveBeenLastCalledWith(ref.id, null, null);
    act(() => button(tree, 'Add maturity date').props.onPress());
    act(() => button(tree, 'Cancel').props.onPress());
    act(() => button(tree, 'Add maturity date').props.onPress());
    act(() => tree.root.findByType(Modal).props.onRequestClose());
    expect(mockState.setTrackedRateRelevantDate).toHaveBeenCalledTimes(2);
  } finally { act(() => tree.unmount()); }
});

test('unsaved sibling has no saved controls; permission denial creates no subscription', async () => {
  const row = mockState.core.sections.TD.rates[4];
  const tree = mount(<SavedRateActions row={row} section="TD" />);
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  try {
    expect(tree.root.findAllByType(IconAction)).toHaveLength(0);
    jest.mocked(ensurePermissions).mockResolvedValue(false);
    const exact = mockState.core.sections.TD.rates[0];
    act(() => tree.update(<WordBubbleProvider><SavedRateActions row={exact} section="TD" /></WordBubbleProvider>));
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.subscribeProduct).not.toHaveBeenCalled();
    expect(mockState.setPref).not.toHaveBeenCalled();
    expect(alert).toHaveBeenCalledWith('Notifications disabled');
  } finally { act(() => tree.unmount()); alert.mockRestore(); }
});


test('Saved UI/audit comparison opens without a Rates pricing origin while exploratory inputs linger', () => {
  useMortgageComparison.setState({ loanAmount: '600000', lvr: '90' });
  const tree = mount(<MyRates />);
  const surface = () => jest.mocked(usePerformanceAuditSurface).mock.calls.map(call => call[0]).filter(value => value.id === 'saved.list').at(-1)!;
  const tokens = mockState.savedRates.slice(0, 2).map((ref: any) => `${ref.rateIndex}#${ref.productKey}`);
  try {
    act(() => { surface().actions!['saved.compare.mode'](); });
    act(() => { surface().actions!['saved.compare.select.0']({ selectionToken: tokens[0] }); });
    act(() => { surface().actions!['saved.compare.select.1']({ selectionToken: tokens[1] }); });
    act(() => { surface().actions!['saved.compare.open'](); });
    expect(openCompare).toHaveBeenCalledWith(tokens);
    expect(useMortgageComparison.getState()).toMatchObject({ loanAmount: '600000', lvr: '90' });
  } finally { act(() => tree.unmount()); clearMortgageComparison(); }
});

test('catalogue-only saved offers retain their own alert state and can unsubscribe without touching siblings', async () => {
  const base = mockState.core.sections.TD.rates[1];
  const sibling = { ...base, rate_index: undefined, exact_alert_eligible: true, public_offer_id: 'offer-a', public_programme_id: 'programme-a' };
  const row = { ...base, rate_index: undefined, exact_alert_eligible: true, public_offer_id: 'offer-b', public_programme_id: 'programme-b' };
  const refs = [makeSavedRateRef(sibling), makeSavedRateRef(row)];
  mockState.savedRates = refs; mockState.trackedRates = refs.map(ref => makeTrackedRate(ref));
  mockState.subscriptions = [makeProductSubscription(sibling, null)];
  mockState.isProductSubscribed.mockImplementation((key: string, index: number | null, offer?: string) =>
    isProductSubscribed(mockState.subscriptions, key, index, offer));
  mockState.subscribeProduct.mockImplementation((_key: string, index: number | null, selected: typeof row) => {
    mockState.subscriptions = [...mockState.subscriptions, makeProductSubscription(selected, index)];
  });
  mockState.unsubscribeProduct.mockImplementation((key: string, index: number | null, offer?: string) => {
    mockState.subscriptions = mockState.subscriptions.filter((sub: { id: string }) => sub.id !== productSubscriptionId(key, index, offer));
  });
  const tree = mount(<SavedRateActions row={row} section="TD" />);
  try {
    expect(tree.root.findByType(IconAction).props.active).toBe(false);
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.subscribeProduct).toHaveBeenCalledWith(row.product_key, null, row);
    act(() => tree.update(<WordBubbleProvider><SavedRateActions row={row} section="TD" /></WordBubbleProvider>));
    expect(tree.root.findByType(IconAction).props.active).toBe(true);
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.unsubscribeProduct).toHaveBeenCalledWith(row.product_key, null, 'offer-b');
    expect(mockState.subscriptions.map((sub: { offerId: string }) => sub.offerId)).toEqual(['offer-a']);
    act(() => button(tree, 'Add maturity date').props.onPress());
    act(() => tree.root.findByType(TextInput).props.onChangeText('2027-03-04'));
    await act(async () => { button(tree, 'Save date').props.onPress(); });
    expect(mockState.setTrackedRateRelevantDate).toHaveBeenCalledWith(refs[1].id, '2027-03-04', 'term-maturity');
  } finally { act(() => tree.unmount()); }
});

test('empty Saved with no entered rate does not expand unused position catalogue books', async () => {
  jest.useFakeTimers(); mockState.savedRates = []; mockState.trackedRates = [];
  const products = Array.from({ length: 1000 }, (_, index) => ({ ...product, productId: `p-${index}`, productKey: `k-${index}` }));
  const books = jest.fn(() => []);
  const synchronousExpansion = jest.spyOn(pricing, 'publicRecommendationRows');
  const cooperativeExpansion = jest.spyOn(pricing, 'publicRecommendationRowsCooperatively');
  mockCatalogueOverride = { ...catalogue([], products), getProgrammes: books };
  const tree = mount(<MyRates />);
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(500); });
    await act(async () => { await jest.advanceTimersByTimeAsync(500); });
    expect(tree.root.findAllByType(ProductCard)).toHaveLength(0);
    // Pricing identity may read programme cardinality; no offer expansion or
    // resolution job is needed when there is no entered rate to compare.
    expect(synchronousExpansion).not.toHaveBeenCalled();
    expect(cooperativeExpansion).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); synchronousExpansion.mockRestore(); cooperativeExpansion.mockRestore(); }
});

test('a same-day reference freshness expiry removes the unverified current-rate position', () => {
  jest.useFakeTimers(); jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  mockState.savedRates = []; mockState.trackedRates = [];
  mockCatalogueOverride = catalogue([], [product], [reference({ freshness: { state: 'current', checkedAt: '2026-10-24T12:00:00Z', lastSuccessAt: '2026-10-24T12:00:00Z', reasonCodes: [] } })]);
  mockScenario = { ...mockScenario, localRates: { ...mockScenario.localRates, mortgage: { ...mockScenario.localRates.mortgage, mode: 'reference', referenceId: 'unit-reference', totalAdjustment: '0' } },
    currentProducts: { ...mockScenario.currentProducts, mortgage: { ...mockScenario.currentProducts.mortgage, productKey: product.productKey } } };
  const tree = mount(<MyRates />);
  try {
    expect(copy(tree)).toContain('Current entered rate');
    jest.setSystemTime(new Date('2026-10-26T12:00:00.001Z'));
    act(() => tree.update(<WordBubbleProvider><MyRates /></WordBubbleProvider>));
    expect(copy(tree)).not.toContain('Current entered rate');
  } finally { act(() => tree.unmount()); }
});

test('entered rate position pricing is deferred until after initial mount interactions', async () => {
  jest.useFakeTimers(); jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  mockState.savedRates = []; mockState.trackedRates = [];
  const products = Array.from({ length: 100 }, (_, index) => ({ ...product, productId: `p-${index}`, productKey: `k-${index}` }));
  const synchronousExpansion = jest.spyOn(pricing, 'publicRecommendationRows');
  const cooperativeExpansion = jest.spyOn(pricing, 'publicRecommendationRowsCooperatively');
  mockCatalogueOverride = catalogue([], products, [reference({ freshness: { state: 'current', checkedAt: '2026-10-24T12:00:00Z', lastSuccessAt: '2026-10-24T12:00:00Z', reasonCodes: [] } })]);
  mockScenario = { ...mockScenario, localRates: { ...mockScenario.localRates, mortgage: { ...mockScenario.localRates.mortgage, mode: 'reference', referenceId: 'unit-reference', totalAdjustment: '0' } },
    currentProducts: { ...mockScenario.currentProducts, mortgage: { ...mockScenario.currentProducts.mortgage, productKey: product.productKey } } };
  const tree = mount(<MyRates />);
  try {
    expect(copy(tree)).toContain('Current entered rate');
    expect(synchronousExpansion).not.toHaveBeenCalled();
    expect(cooperativeExpansion).not.toHaveBeenCalled();
    await act(async () => { await jest.advanceTimersByTimeAsync(500); });
    await act(async () => { await jest.advanceTimersByTimeAsync(500); });
    expect(synchronousExpansion).not.toHaveBeenCalled();
    expect(cooperativeExpansion).toHaveBeenCalledTimes(1);
  } finally { act(() => tree.unmount()); synchronousExpansion.mockRestore(); cooperativeExpansion.mockRestore(); }
});

test('Saved row alert bell subscribes the exact row and reports a refused subscription', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  mockState.subscribeProduct.mockReturnValue(false);
  const tree = mount(<MyRates />);
  try {
    const swipe = tree.root.findAllByType('SwipeableRow')[0];
    const row = cardsIn(swipe)[0].props.row;
    const bell = swipe.findAllByProps({ word: 'Alerts' }).find(node => node.type === IconAction)!;
    expect(bell.props.active).toBe(false);
    await act(async () => { bell.props.onPress(); });
    expect(mockState.subscribeProduct).toHaveBeenCalledWith(row.product_key, row.rate_index, row);
    expect(alert).toHaveBeenCalledWith('Alert unavailable');
  } finally { act(() => tree.unmount()); alert.mockRestore(); }
});

test('empty Saved offers Add my rate by section and Browse rates', () => {
  mockState.savedRates = []; mockState.trackedRates = []; mockState.activeSection = 'Mortgage';
  const tree = mount(<MyRates />);
  try {
    const titles = buttons(tree).map(node => node.props.title);
    expect(titles).toEqual(expect.arrayContaining(['Add my rate', 'Browse rates']));
    expect(titles).not.toContain('Rate check');
    act(() => tree.root.findByType(SegmentedControl).props.onChange('TD'));
    act(() => button(tree, 'Add my rate').props.onPress());
    expect(mockState.setActiveSection).toHaveBeenCalledWith('TD');
  } finally { act(() => tree.unmount()); }
});


test('product-scoped save on an indexed offer row toggles the product-wide alert', async () => {
  const base = mockState.core.sections.TD.rates[1];
  const row = { ...base, public_offer_id: 'offer-x', public_programme_id: 'programme-x' };
  const ref = makeSavedRateRef(row, 'product');
  mockState.savedRates = [ref]; mockState.trackedRates = [makeTrackedRate(ref)];
  mockState.subscriptions = [makeProductSubscription(row, null)];
  expect(mockState.subscriptions[0].offerId).toBeUndefined();
  mockState.isProductSubscribed.mockImplementation((key: string, index: number | null, offer?: string) =>
    isProductSubscribed(mockState.subscriptions, key, index, offer));
  mockState.unsubscribeProduct.mockImplementation((key: string, index: number | null, offer?: string | null) => {
    mockState.subscriptions = mockState.subscriptions.filter((sub: { id: string }) => sub.id !== productSubscriptionId(key, index, offer ?? undefined));
  });
  mockState.subscribeProduct.mockImplementation((_key: string, index: number | null, selected: typeof row, scope: 'product' | 'rate') => {
    const label = scope === 'product' ? { ...selected, public_offer_id: undefined, public_programme_id: undefined } : selected;
    mockState.subscriptions = [...mockState.subscriptions, makeProductSubscription(label, index)];
    return true;
  });
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  const tree = mount(<SavedRateActions row={row} section="TD" />);
  try {
    expect(tree.root.findByType(IconAction).props.active).toBe(true);
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.unsubscribeProduct).toHaveBeenCalledWith(row.product_key, null, null);
    expect(mockState.subscriptions).toHaveLength(0);
    act(() => tree.update(<WordBubbleProvider><SavedRateActions row={row} section="TD" /></WordBubbleProvider>));
    await act(async () => { tree.root.findByType(IconAction).props.onPress(); });
    expect(mockState.subscribeProduct).toHaveBeenCalledWith(row.product_key, null, row, 'product');
    act(() => tree.update(<WordBubbleProvider><SavedRateActions row={row} section="TD" /></WordBubbleProvider>));
    expect(tree.root.findByType(IconAction).props.active).toBe(true);
    expect(alert).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); alert.mockRestore(); }
});


test('Saved compare readiness follows the rendered exact cards and selection changes on retained published rates', () => {
  const retained = retainedCoverage.examples.filter(example => example.section === 'TD').slice(0, 3).map(example => example.row as RateRow);
  const [first, second, productOnly] = retained;
  mockState.core.sections.TD.rates = retained;
  mockState.savedRates = [makeSavedRateRef(first), makeSavedRateRef(second), makeSavedRateRef(productOnly, 'product')];
  mockState.trackedRates = mockState.savedRates.map((ref: SavedRateRef) => makeTrackedRate(ref));
  const tree = mount(<MyRates />);
  const surface = () => jest.mocked(usePerformanceAuditSurface).mock.calls.map(call => call[0]).filter(value => value.id === 'saved.list').at(-1)!;
  const logoScope = () => jest.mocked(useLogoReadiness).mock.calls.at(-1)![0];
  const probe = (id: string) => surface().probes!.find(p => p.id === id);
  const [firstToken, secondToken] = [first, second].map(row => `${row.rate_index}#${row.product_key}`);
  try {
    expect(probe('saved.logos')).toMatchObject({ expectedCount: 3, actualCount: 3, status: 'ready' });
    const normalRevision = surface().renderRevision;
    let receipt: unknown;
    act(() => { receipt = surface().actions!['saved.compare.mode'](); });
    expect(isVerifiedSavedComparisonSelection('saved.compare.mode', undefined, receipt)).toBe(false);
    expect(surface().renderRevision).not.toBe(normalRevision);
    expect(tree.root.findAllByType('SwipeableRow').flatMap(cardsIn)).toHaveLength(2);
    expect(probe('saved.items')).toMatchObject({ expectedCount: 2, actualCount: 2 });
    expect(probe('saved.logos')).toMatchObject({ expectedCount: 2, actualCount: 2, status: 'ready' });
    const selectionRevision = surface().renderRevision;
    const selectionLogoScope = logoScope();
    const refused = surface().actions!['saved.compare.select.0']({ selectionToken: `${productOnly.rate_index}#${productOnly.product_key}` });
    expect(refused).toHaveProperty('unavailableReason');
    expect(surface().renderRevision).toBe(selectionRevision);
    act(() => { receipt = surface().actions!['saved.compare.select.0']({ selectionToken: firstToken }); });
    expect(isVerifiedSavedComparisonSelection('saved.compare.select.0', firstToken, receipt)).toBe(false);
    expect(surface().renderRevision).not.toBe(selectionRevision);
    expect(logoScope()).toBe(selectionLogoScope);
    const firstSelected = surface().renderRevision;
    act(() => { surface().actions!['saved.compare.select.1']({ selectionToken: secondToken }); });
    expect(surface().renderRevision).not.toBe(firstSelected);
    const bothSelected = surface().renderRevision;
    expect(logoScope()).toBe(selectionLogoScope);
    act(() => { receipt = surface().actions!['saved.compare.mode'](); });
    expect(isVerifiedSavedComparisonSelection('saved.compare.mode', undefined, receipt)).toBe(true);
    for (const [index, token] of [firstToken, secondToken].entries()) {
      const action = 'saved.compare.select.' + index;
      act(() => { receipt = surface().actions![action]({ selectionToken: token }); });
      expect(isVerifiedSavedComparisonSelection(action, token, receipt)).toBe(true);
      expect(surface().renderRevision).toBe(bothSelected);
      expect(logoScope()).toBe(selectionLogoScope);
    }
    act(() => { surface().actions!['saved.compare.open'](); });
    expect(openCompare).toHaveBeenCalledWith([firstToken, secondToken]);
    act(() => tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!.props.action.props.onPress());
    expect(probe('saved.logos')).toMatchObject({ expectedCount: 3, actualCount: 3, status: 'ready' });
  } finally { act(() => tree.unmount()); }
});

test('Saved audit cannot invoke a comparison control hidden by an insufficient exact pair', () => {
  const [first, second] = retainedCoverage.examples.filter(example => example.section === 'TD').map(example => example.row as RateRow);
  mockState.core.sections.TD.rates = [first, second];
  mockState.savedRates = [makeSavedRateRef(first), makeSavedRateRef(second, 'product')];
  mockState.trackedRates = mockState.savedRates.map((ref: SavedRateRef) => makeTrackedRate(ref));
  const tree = mount(<MyRates />);
  const surface = () => jest.mocked(usePerformanceAuditSurface).mock.calls.map(call => call[0]).filter(value => value.id === 'saved.list').at(-1)!;
  try {
    const heading = tree.root.findAllByType('SectionHeading').find(node => node.props.title === 'Saved rates')!;
    expect(heading.props.action).toBeUndefined();
    const revision = surface().renderRevision;
    const before = mockState.savedRates;
    expect(surface().actions!['saved.fixture.ensure-exact-pair']({
      selectionTokens: [`${first.rate_index}#${first.product_key}`, second.product_key],
    })).toHaveProperty('unavailableReason');
    expect(mockState.savedRates).toBe(before);
    expect(surface().actions!['saved.compare.mode']()).toHaveProperty('unavailableReason');
    expect(surface().renderRevision).toBe(revision);
    expect(surface().actions!['saved.compare.open']()).toHaveProperty('unavailableReason');
    expect(openCompare).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); }
});


test('Saved audit explicitly rejects mixed categories without showing a blocking alert', () => {
  const first = retainedCoverage.examples.find(example => example.section === 'TD')!.row as RateRow;
  const second = retainedCoverage.examples.find(example => example.section === 'Mortgage')!.row as RateRow;
  mockState.core.sections.TD.rates = [first];
  mockState.core.sections.Mortgage.rates = [second];
  mockState.savedRates = [makeSavedRateRef(first), makeSavedRateRef(second)];
  mockState.trackedRates = mockState.savedRates.map((ref: SavedRateRef) => makeTrackedRate(ref));
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  const tree = mount(<MyRates />);
  const surface = () => jest.mocked(usePerformanceAuditSurface).mock.calls.map(call => call[0]).filter(value => value.id === 'saved.list').at(-1)!;
  const [firstToken, secondToken] = [first, second].map(row => `${row.rate_index}#${row.product_key}`);
  try {
    act(() => { surface().actions!['saved.compare.mode'](); });
    act(() => { surface().actions!['saved.compare.select.0']({ selectionToken: firstToken }); });
    const revision = surface().renderRevision;
    expect(surface().actions!['saved.compare.select.1']({ selectionToken: secondToken }))
      .toMatchObject({ unavailableReason: 'Saved comparison selection rejected: category_mismatch' });
    expect(surface().renderRevision).toBe(revision);
    expect(alert).not.toHaveBeenCalled();
    expect(surface().actions!['saved.compare.open']()).toHaveProperty('unavailableReason');
  } finally { act(() => tree.unmount()); alert.mockRestore(); }
});
