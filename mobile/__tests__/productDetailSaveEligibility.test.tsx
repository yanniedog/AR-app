import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { router } from 'expo-router';

import type { CorePayload, RateRow } from '../src/types';
import { rateConditionFixture } from '../testUtils/rateConditions';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';

// Deferred history paint work must drain before Jest removes the RN environment.
beforeEach(() => jest.useFakeTimers());
afterEach(async () => {
  try {
    await act(async () => { await jest.runAllTimersAsync(); });
    jest.runAllTicks();
    expect(jest.getTimerCount()).toBe(0);
  } finally { jest.useRealTimers(); }
});

type TestNode = {
  type: unknown;
  props: Record<string, any>;
  findAll: (match: (node: TestNode) => boolean) => TestNode[];
  findAllByProps: (props: Record<string, unknown>) => TestNode[];
  findAllByType: (type: string) => TestNode[];
  findByProps: (props: Record<string, unknown>) => TestNode;
};
type InspectableRenderer = ReactTestRenderer & { root: TestNode };

const row: RateRow = {
  provider: 'Example Bank',
  product_key: 'product:v1:ambiguous',
  product_id: 'product:v1:ambiguous',
  product_name: 'Ambiguous tier product',
  rate: '0.05',
  exact_alert_eligible: false,
};
const emptyRibbon = {
  counts: { rates: 1, products: 1, providers: 1 },
  range: { min: 0.05, max: 0.05, mean: 0.05, median: 0.05 },
  providers: [],
};
const core: CorePayload = {
  schema_version: 1,
  run_date: '2026-08-15',
  sections: {
    Mortgage: { rates: [row], ribbon: emptyRibbon },
    Savings: { rates: [], ribbon: { ...emptyRibbon, counts: { rates: 0, products: 0, providers: 0 } } },
    TD: { rates: [], ribbon: { ...emptyRibbon, counts: { rates: 0, products: 0, providers: 0 } } },
  },
  brands: {},
  rba: [],
};
const toggleSavedRate = jest.fn((_row: RateRow, scope?: 'rate' | 'product') => {
  if (scope !== 'product') throw new Error('ineligible exact save reached the store');
});
const mockState: Record<string, any> = {
  core,
  coreIntegrity: null,
  manifest: null,
  details: null,
  savedRates: [],
  toggleSavedRate,
  notificationsEnabled: false,
  prefs: {
    includeNonStandard: true,
    depositRankMetric: 'base',
    mortgageRateMetric: 'comparison',
  },
  isProductSubscribed: () => false,
  subscribeProduct: jest.fn(),
  unsubscribeProduct: jest.fn(),
  setPref: jest.fn(),
  historyBanks: null,
  bankInsights: null,
  bankInsightsError: null,
  productHistory: null,
  productHistoryError: null,
  ensureDetails: jest.fn(async () => undefined),
  ensureHistoryBanks: jest.fn(async () => undefined),
  ensureBankInsights: jest.fn(async () => undefined),
  ensureProductHistory: jest.fn(async () => undefined),
};
const mockRoute: { key: string; ri?: string } = { key: row.product_key };

jest.mock('../src/data/store', () => ({
  useStore: Object.assign(
    (selector: (state: typeof mockState) => unknown) => selector(mockState),
    { getState: () => mockState },
  ),
}));
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn() },
  Stack: { Screen: 'StackScreen' },
  useLocalSearchParams: () => mockRoute,
}));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/AppNavigationMenu', () => ({ NavigationMenuButton: 'NavigationMenuButton' }));
jest.mock('../src/components/BankHistoryChart', () => ({ BankHistoryChart: 'BankHistoryChart' }));
jest.mock('../src/components/ChartErrorBoundary', () => ({ ChartErrorBoundary: 'ChartErrorBoundary' }));
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState' }));
jest.mock('../src/components/product/ProductRateChangeLine', () => ({ ProductRateChangeLine: 'ProductRateChangeLine' }));
jest.mock('../src/components/product/ProductTermsDisclosure', () => ({ ProductTermsDisclosure: 'ProductTermsDisclosure' }));
jest.mock('../src/components/product/ProductPageLink', () => ({ ProductPageLinks: 'ProductPageLinks', ProductPageLink: 'ProductPageLink', ProductWebLink: 'ProductWebLink' }));
jest.mock('../src/components/product/ProductDetailParts', () => ({
  AccessNotice: 'AccessNotice',
  DetailGroup: 'DetailGroup',
  HistoryLegend: 'HistoryLegend',
  ProductFacts: 'ProductFacts',
  ProductSpecs: 'ProductSpecs',
  SectionTitle: 'SectionTitle',
  SelectedRateConditions: jest.requireActual('../src/components/product/RateConditionsDisclosure').SelectedRateConditions,
}));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/ui', () => ({
  AppText: 'AppText', Button: 'Button', Card: 'Card', IconButton: 'IconButton', Row: 'Row', Disclosure: 'Disclosure',
}));
jest.mock('../src/components/scenario/StaySwitchChart', () => ({ StaySwitchChart: 'StaySwitchChart' }));
jest.mock('../src/data/bankInsights', () => ({ filterBankInsightsForSuitability: () => null }));
jest.mock('../src/data/historySelectors', () => ({ selectBankHistoryChartModel: () => null }));
jest.mock('../src/hooks/useBankRateHistory', () => ({ useBankRateHistory: () => ({
  snapshots: null, updating: false, failed: false, historyAvailable: false,
  richHistory: false, missingDates: [], revision: 'history-disabled',
}) }));
jest.mock('../src/data/notifications', () => ({ ensurePermissions: jest.fn(async () => true) }));
jest.mock('../src/data/rateReceipt', () => ({ buildRateReceipt: () => null, buildNegotiationBrief: () => null }));
jest.mock('../src/data/staySwitchProjection', () => ({ buildStaySwitchProjection: () => null }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useLogoReadiness', () => ({
  useLogoReadiness: () => ({ ready: true, expectedCount: 1, terminalCount: 1, onLogoRenderStateChange: jest.fn() }),
}));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 1 }));
jest.mock('../src/hooks/useUserRateScenario', () => ({
  useUserRateScenario: () => ({
    scenario: jest.requireActual('../src/data/userRateScenario').EMPTY_USER_RATE_SCENARIO,
  }),
}));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn(), openRateReceipt: jest.fn() }));
jest.mock('../src/lib/proAccess', () => ({ effectiveBankInsights: () => false, effectiveHistoryRibbon: () => false }));
jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => ({
    colors: { success: '#0a0', primary: '#00a', warning: '#fa0', rateLoan: '#00a', rateDeposit: '#0a0' },
    ledger: { info: '#36c' },
    radius: { sm: 8 },
  }),
}));

// eslint-disable-next-line import/first -- route import must follow its store/UI mocks
import ProductDetail from '../app/product/[key]';

describe('Product detail save eligibility', () => {
  beforeEach(() => toggleSavedRate.mockClear());

  it('keeps the visible Save and all-rates action safe for a product without an exact tier', async () => {
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer;
      await Promise.resolve();
    });

    const stack = tree.root.findAllByType('StackScreen').at(-1)!;
    let header!: InspectableRenderer;
    act(() => {
      header = TestRenderer.create(stack.props.options.headerRight()) as InspectableRenderer;
    });
    expect(header.root.findAllByProps({ accessibilityLabel: 'Save all product variants to Saved' })).toHaveLength(0);
    const bodySave = tree.root.findByProps({ title: 'Save' });
    // The provider link appears after details load. Inserting it above
    // the primary buttons would move their touch targets during a tap.
    const actions = tree.root.findAll(node => node.type === 'ProductWebLink' ||
      (node.type === 'Button' && ['Save', 'Calculate'].includes(node.props.title)));
    expect(actions.slice(0, 3).map(n => n.props.title ?? n.type)).toEqual(['Save', 'Calculate', 'ProductWebLink']);
    expect(tree.root.findAllByProps({ title: 'Save all rates' })).toHaveLength(0);

    expect(() => {
      act(() => bodySave.props.onPress());
    }).not.toThrow();
    expect(toggleSavedRate).toHaveBeenNthCalledWith(1, row, 'product');

    act(() => header.unmount());
    act(() => tree.unmount());
  });
  it('renders the exact requested real rate wording through the actual product route', async () => {
    const f = rateConditionFixture();
    Object.assign(mockState, { core: f.core, coreIntegrity: f.coreIntegrity, manifest: f.manifest, details: f.details });
    mockRoute.key = f.productKey; mockRoute.ri = '5';
    let tree!: InspectableRenderer;
    await act(async () => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
    const visible = tree.root.findAllByType('AppText').map(node => String(node.props.children ?? '')).join('\n');
    expect(visible).not.toContain('Source review required');
    expect(visible).toContain('Unverified');
    expect(visible).not.toContain('/data/depositRates/4/tiers/0/applicabilityConditions/additionalInfo');
    expect(visible).not.toContain('/data/depositRates/0/tiers/0/applicabilityConditions/additionalInfo');
    expect(visible).not.toContain('For balances of 1 million dollars and under');
    act(() => tree.unmount());
  });
  it.each(['Mortgage', 'Savings', 'TD'] as const)('calculates the selected %s tier without replacing it with another sibling', async (section) => {
    const selected = { ...row, product_key: `${row.product_key}#${section}`, rate_index: 7, exact_alert_eligible: true,
      category: section === 'Mortgage' ? 'RESIDENTIAL_MORTGAGES' : section === 'Savings' ? 'SAVINGS_ACCOUNTS' : 'TERM_DEPOSITS' };
    Object.assign(mockState, { core: { ...core, sections: { ...core.sections,
      [section]: { ...core.sections[section], rates: [{ ...selected, rate_index: 2 }, selected] },
    } }, coreIntegrity: null, manifest: null, details: null });
    mockRoute.key = selected.product_key; mockRoute.ri = '7';
    let tree!: InspectableRenderer;
    await act(async () => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
    act(() => tree.root.findByProps({ title: 'Calculate' }).props.onPress());
    expect(router.push).toHaveBeenLastCalledWith({ pathname: '/calculator', params: {
      mode: 'check', section, target: selected.product_key, ri: '7',
    } });
    act(() => tree.unmount());
  });
});

it('opens verified details-only product through the actual route without fabricating a rate, while explicit ri refuses', async () => {
  const f = rateConditionFixture(), key = 'details-only-technical';
  f.details.products[key] = { description: 'Published descriptive text', links: { overview: 'https://example.org/product' } } as any;
  Object.assign(mockState, { core: f.core, coreIntegrity: f.coreIntegrity, manifest: f.manifest, details: f.details, detailsLoading: false });
  mockRoute.key = key; delete mockRoute.ri;
  let tree!: InspectableRenderer; await act(async () => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
  expect(tree.root.findAllByType('AppText').map(node => String(node.props.children ?? '')).join(' ')).not.toContain('Published descriptive text');
  expect(tree.root.findAllByType('ProductPageLinks')[0].props.overview).toBe('https://example.org/product');
  expect(tree.root.findAllByType('ProductTermsDisclosure')[0].props.productKey).toBe(key);
  act(() => tree.unmount()); mockRoute.ri = 'bad';
  await act(async () => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
  expect(tree.root.findAllByProps({ title: 'Exact rate no longer available' })).toHaveLength(1);
  const surface = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
  expect(surface.probes?.find(probe => probe.id === 'product.data')).toMatchObject({
    status: 'error', error: 'The selected exact rate is absent from the eligible current catalogue',
  });
  expect(tree.root.findAllByType('ProductPageLinks')).toHaveLength(0);
  act(() => tree.unmount());
});

describe('Product details audit availability', () => {
  const probe = () => jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0]
    .probes?.find(value => value.id === 'product.details-data');
  const setup = () => {
    const f = rateConditionFixture();
    Object.assign(mockState, { core: f.core, coreIntegrity: f.coreIntegrity, manifest: f.manifest,
      details: null, detailsLoading: false, ensureDetails: jest.fn(async () => undefined) });
    mockRoute.key = f.productKey; delete mockRoute.ri;
    jest.mocked(usePerformanceAuditSurface).mockClear();
    return f;
  };

  it('waits for the request, then reports an offline cache miss without an endless pending probe', async () => {
    setup();
    let finish!: () => void;
    mockState.ensureDetails = jest.fn(() => new Promise<void>(resolve => { finish = resolve; }));
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
    expect(probe()).toMatchObject({ status: 'pending', error: null });
    await act(async () => { finish(); });
    expect(probe()).toMatchObject({ status: 'error',
      error: 'Product details are unavailable for the active rates publication after loading finished' });
    act(() => tree.unmount());
  });

  it.each(['stale date', 'wrong digest', 'unverified details', 'missing manifest', 'missing digest', 'missing product', 'valid'])(
    'reports %s details against the exact current publication', async variant => {
      const f = setup();
      mockState.details = f.details;
      if (variant === 'stale date') mockState.details = bindVerifiedDetails({ ...f.details, run_date: '2026-09-14' }, f.manifest.files.details.sha256);
      if (variant === 'wrong digest') mockState.details = bindVerifiedDetails({ ...f.details }, 'e'.repeat(64));
      if (variant === 'unverified details') mockState.details = { ...f.details };
      if (variant === 'missing manifest') mockState.manifest = null;
      if (variant === 'missing digest') mockState.manifest = { ...f.manifest, files: { ...f.manifest.files,
        details: { ...f.manifest.files.details, sha256: '' } } };
      if (variant === 'missing product') mockState.details = bindVerifiedDetails({ ...f.details, products: {} }, f.manifest.files.details.sha256);
      let tree!: InspectableRenderer;
      await act(async () => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
      expect(probe()?.status).toBe(variant === 'valid' ? 'ready' : 'error');
      act(() => tree.unmount());
    },
  );

  it('does not let an older request settle a new same-date publication', async () => {
    const f = setup();
    const finish: (() => void)[] = [];
    mockState.ensureDetails = jest.fn(() => new Promise<void>(resolve => { finish.push(resolve); }));
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer; });
    const nextSha = 'e'.repeat(64);
    mockState.manifest = { ...f.manifest, files: { ...f.manifest.files,
      details: { ...f.manifest.files.details, sha256: nextSha } } };
    act(() => { tree.update(<ProductDetail />); });
    await act(async () => { finish[0](); });
    expect(probe()?.status).toBe('pending');
    mockState.details = bindVerifiedDetails({ ...f.details }, nextSha);
    await act(async () => { tree.update(<ProductDetail />); finish[1](); });
    expect(probe()?.status).toBe('ready');
    act(() => tree.unmount());
  });
});
