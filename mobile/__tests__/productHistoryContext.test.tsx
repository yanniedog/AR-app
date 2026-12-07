import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { openBank } from '../src/lib/nav';
import fixture from './fixtures/bankwest-easy-saver-eligibility-20260913.json';
import type { CorePayload, RateRow } from '../src/types';

type TestNode = {
  props: Record<string, any>;
  children: (TestNode | string)[];
  findAllByProps: (props: Record<string, unknown>) => TestNode[];
  findAllByType: (type: string) => TestNode[];
  findByProps: (props: Record<string, unknown>) => TestNode;
};
type InspectableRenderer = ReactTestRenderer & { root: TestNode };

const [row, prize] = fixture.rates as RateRow[];
const mockParams = { key: row.product_key, ri: '4' };
const mockHistoryModel = { section: 'Savings', dates: ['2026-09-12', '2026-09-13'], allDates: ['2026-09-12', '2026-09-13'], points: [] };
const mockSelectLegacyHistory = jest.fn<typeof mockHistoryModel, unknown[]>(() => mockHistoryModel);
const mockRateHistory: Record<string, any> = {
  snapshots: null, updating: false, failed: false, historyAvailable: false,
  richHistory: false, missingDates: [], revision: 'history-1',
};
const emptyRibbon = {
  counts: { rates: 1, products: 1, providers: 1 },
  range: { min: 0.05, max: 0.05, mean: 0.05, median: 0.05 },
  providers: [],
};
const core: CorePayload = {
  schema_version: 1,
  run_date: '2026-09-13',
  sections: {
    Mortgage: { rates: [], ribbon: emptyRibbon },
    Savings: { rates: [row, prize], ribbon: { ...emptyRibbon, counts: { rates: 2, products: 1, providers: 1 } } },
    TD: { rates: [], ribbon: { ...emptyRibbon, counts: { rates: 0, products: 0, providers: 0 } } },
  },
  brands: {},
  rba: [{ date: '2026-08-01', rate: 3.6 }],
};
const mockState: Record<string, any> = {
  core,
  coreIntegrity: null,
  manifest: null,
  details: { products: { [row.product_key]: fixture.detail } },
  savedRates: [],
  toggleSavedRate: jest.fn(),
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

jest.mock('../src/data/store', () => ({
  useStore: Object.assign(
    (selector: (state: typeof mockState) => unknown) => selector(mockState),
    { getState: () => mockState },
  ),
}));
jest.mock('expo-router', () => ({
  router: { back: jest.fn(), push: jest.fn() },
  Stack: { Screen: 'StackScreen' },
  useLocalSearchParams: () => mockParams,
}));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/AppNavigationMenu', () => ({ NavigationMenuButton: 'NavigationMenuButton' }));
jest.mock('../src/components/BankHistoryChart', () => ({ BankHistoryChart: 'BankHistoryChart' }));
jest.mock('../src/components/ChartErrorBoundary', () => ({ ChartErrorBoundary: 'ChartErrorBoundary' }));
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState' }));
jest.mock('../src/components/product/ProductRateChangeLine', () => ({ ProductRateChangeLine: 'ProductRateChangeLine' }));
jest.mock('../src/components/product/ProductTermsDisclosure', () => ({ ProductTermsDisclosure: 'ProductTermsDisclosure' }));
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/components/product/ProductDetailParts', () => ({
  AccessNotice: 'AccessNotice',
  DetailGroup: 'DetailGroup',
  SelectedRateConditions: jest.requireActual('../src/components/product/RateConditionsDisclosure').SelectedRateConditions,
  OfficialLinks: 'OfficialLinks',
  ProductFacts: 'ProductFacts',
  ProductSpecs: 'ProductSpecs',
  SectionTitle: 'SectionTitle',
}));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/ui', () => ({
  AppText: 'AppText', Button: 'Button', Card: 'Card', IconButton: 'IconButton', Row: 'Row', Disclosure: 'Disclosure',
}));
jest.mock('../src/components/scenario/StaySwitchChart', () => ({ StaySwitchChart: 'StaySwitchChart' }));
jest.mock('../src/data/bankInsights', () => ({ filterBankInsightsForSuitability: () => null }));
jest.mock('../src/data/historySelectors', () => ({ selectBankHistoryChartModel: (...args: unknown[]) => mockSelectLegacyHistory(...args) }));
jest.mock('../src/data/notifications', () => ({ ensurePermissions: jest.fn(async () => true) }));
jest.mock('../src/data/rateReceipt', () => ({ buildRateReceipt: () => null, buildNegotiationBrief: () => null }));
jest.mock('../src/data/staySwitchProjection', () => ({ buildStaySwitchProjection: () => null }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useLogoReadiness', () => ({
  useLogoReadiness: () => ({ ready: true, expectedCount: 1, terminalCount: 1, onLogoRenderStateChange: jest.fn() }),
}));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 1 }));
jest.mock('../src/hooks/useBankRateHistory', () => ({ useBankRateHistory: () => mockRateHistory }));
jest.mock('../src/hooks/useDeferredHistorySurface', () => ({
  useDeferredHistorySurface: () => true,
}));
jest.mock('../src/hooks/useUserRateScenario', () => ({
  useUserRateScenario: () => ({
    scenario: jest.requireActual('../src/data/userRateScenario').normalizeUserRateScenario(undefined),
    storageStatus: 'ready', saveStatus: 'idle', error: null,
  }),
}));
jest.mock('../src/components/PressFeedback', () => ({ PressFeedback: 'PressFeedback' }));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn(), openRateReceipt: jest.fn() }));
jest.mock('../src/lib/yieldToUi', () => ({
  yieldToUi: async () => undefined,
  yieldToPaintFrames: async () => undefined,
  scheduleAfterInteractions: (work: () => void) => {
    // Flush deferred work in async act without depending on runner timer timing.
    let cancelled = false;
    void Promise.resolve().then(() => { if (!cancelled) work(); });
    return () => { cancelled = true; };
  },
}));
jest.mock('../src/lib/proAccess', () => ({ effectiveBankInsights: () => false, effectiveHistoryRibbon: (prefs: { showHistoryRibbon?: boolean }) => Boolean(prefs.showHistoryRibbon) }));
jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => ({
    radius: { sm: 4 },
    colors: { success: '#0a0', primary: '#00a', warning: '#fa0', rateLoan: '#00a', rateDeposit: '#0a0' },
    ledger: { info: '#36c' },
  }),
}));

// eslint-disable-next-line import/first -- route import must follow its store/UI mocks
import ProductDetail from '../app/product/[key]';

// Market-axis scaffolding and ledger entries below are controlled unit context;
// the selected ordinary/prize rows and shared product detail are retained real data.
async function renderProduct() {
  let tree!: InspectableRenderer;
  await act(async () => {
    tree = TestRenderer.create(<ProductDetail />) as InspectableRenderer;
    await Promise.resolve();
  });
  return tree;
}

function copy(tree: InspectableRenderer): string {
  return tree.root.findAllByType('AppText').map((node) => node.children.join('')).join('\n');
}
function historyCopy(tree: InspectableRenderer): string[] {
  const card = tree.root.findAllByType('Card').find(node => node.findAllByType('AppText')
    .some(text => text.children.join('') === 'Leading advertised · All tiers · Conditional rate / Restricted'));
  expect(card).toBeDefined();
  return card!.findAllByType('AppText').map(node => node.children.join(''));
}

describe('product-wide history context on an exact-tier page', () => {
  beforeEach(() => {
    mockState.core = core;
    mockParams.ri = '4';
    mockState.prefs.showHistoryRibbon = false;
    mockState.productHistory = null;
    mockHistoryModel.dates = ['2026-09-12', '2026-09-13'];
    mockHistoryModel.allDates = mockHistoryModel.dates;
    mockRateHistory.snapshots = null;
    mockRateHistory.richHistory = false;
    mockRateHistory.historyAvailable = false;
    mockRateHistory.updating = false;
    mockRateHistory.failed = false;
    mockSelectLegacyHistory.mockClear();
  });

  it.each([['0.02225', '2.225%'], ['0.03225', '3.225%'], ['0.04225', '4.225%'], ['0.05', '5.00%']])(
    'shows the exact selected deposit tier %s on the product screen', async (rate, shown) => {
      const original = row.rate;
      row.rate = rate;
      let tree: InspectableRenderer | undefined;
      try {
        tree = await renderProduct();
        expect(tree.root.findByProps({ testID: 'selected-offer-rate' }).props.children).toBe(shown);
      } finally {
        if (tree) act(() => tree!.unmount());
        row.rate = original;
      }
    },
  );

  it('opens the provider from its name while showing only the selected product', async () => {
    const tree = await renderProduct();
    try {
      const link = tree.root.findAllByType('PressFeedback').find(node => node.props.accessibilityRole === 'link');
      expect(link?.props.accessibilityLabel).toBe(row.provider);
      act(() => link!.props.onPress());
      expect(openBank).toHaveBeenCalledWith(row.provider);
      expect(copy(tree)).not.toMatch(/Rates \(|View.*Products/);
    } finally { act(() => tree.unmount()); }
  });

  it('retains chart inputs across product layout readiness commits', async () => {
    mockState.prefs.showHistoryRibbon = true;
    const tree = await renderProduct();
    try {
      const chart = tree.root.findAllByType('BankHistoryChart')[0];
      const values = chart.props.highlightSeries;
      act(() => tree.root.findAllByType('ScreenScrollView')[0].props.onLayout({ nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 720 } } }));
      expect(tree.root.findAllByType('BankHistoryChart')[0].props.highlightSeries).toBe(values);
      expect(tree.root.findAllByType('BankHistoryChart')[0].props.points).toBe(chart.props.points);
    } finally { act(() => tree.unmount()); }
  });

  it.each([false, true])('does not call an older cached capture current with history enabled=%s', async (enabled) => {
    // Controlled date context only: the rate rows remain the retained real fixture.
    mockState.core = { ...core, run_date: '2026-09-12' };
    mockHistoryModel.dates = ['2026-09-11', '2026-09-12'];
    mockHistoryModel.allDates = mockHistoryModel.dates;
    mockState.prefs.showHistoryRibbon = enabled;
    const tree = await renderProduct();
    const renderedCopy = copy(tree);
    expect(renderedCopy).toContain('Selected rate 5.00% · Leading advertised 11.5% · All tiers');
    expect(renderedCopy).not.toMatch(/Leading advertised 11\.50% today/);
    if (enabled) {
      expect(renderedCopy).toContain('Leading advertised 11.5% · All tiers');
      expect(tree.root.findAllByType('BankHistoryChart')[0].props.highlightSeries.values['2026-09-12']).toBe(0.115);
    }
    act(() => tree.unmount());
  });

  it('retains all-tier conditions and a differing selected rate before history is enabled', async () => {
    const tree = await renderProduct();
    expect(tree.root.findByProps({ text: 'Published product history' })).toBeTruthy();
    expect(copy(tree)).toContain('All tiers · Conditional rate / Restricted');
    expect(copy(tree)).toContain('Selected rate 5.00% · Leading advertised 11.5% · All tiers');
    expect(tree.root.findByProps({ title: 'Show market history' })).toBeTruthy();
    act(() => tree.unmount());
  });

  it('passes the seeded maximum and its all-tier scope to the chart', async () => {
    mockState.prefs.showHistoryRibbon = true;
    const tree = await renderProduct();
    const chart = tree.root.findAllByType('BankHistoryChart')[0];
    expect(chart.props.highlightSeries.label).toBe('Bankwest Easy Saver');
    expect(chart.props.highlightSeries.valueScope).toBe('Leading advertised · All tiers');
    expect(chart.props.highlightSeries.values['2026-09-13']).toBe(0.115);
    expect(copy(tree)).toContain('Leading advertised · All tiers');
    expect(copy(tree)).toContain('Leading advertised 11.5% · All tiers');
    expect(tree.root.findAllByType('ProductSpecs')[0].props.row.rate).toBe('0.05');
    act(() => tree.unmount());
  });

  it('keeps persisted history values and scope while avoiding duplicate selected-tier comparison when equal', async () => {
    mockParams.ri = '5';
    mockState.prefs.showHistoryRibbon = true;
    mockState.productHistory = { run_date: core.run_date, run_dates: mockHistoryModel.dates, products: { [row.product_key]: [0.115, 0.115] } };
    const before = JSON.stringify(mockState.productHistory);
    const tree = await renderProduct();
    const chart = tree.root.findAllByType('BankHistoryChart')[0];
    expect(chart.props.highlightSeries.values).toEqual({ '2026-09-12': 0.115, '2026-09-13': 0.115 });
    expect(chart.props.highlightSeries.valueScope).toBe('Leading advertised · All tiers');
    expect(copy(tree)).toContain('All tiers · Conditional rate / Restricted');
    expect(copy(tree)).not.toContain('Selected rate 11.5%');
    expect(JSON.stringify(mockState.productHistory)).toBe(before);
    act(() => tree.unmount());
  });

  it('uses filtered historical rate tiers instead of the legacy market timeline', async () => {
    mockState.prefs.showHistoryRibbon = true;
    const stats = { min: 4, max: 6, mean: 5, median: 5.5, count: 4 };
    mockRateHistory.richHistory = true;
    mockRateHistory.historyAvailable = true;
    mockRateHistory.snapshots = {
      '2026-08-01': { sectionTotals: { Savings: stats } },
      '2026-09-13': { sectionTotals: { Savings: stats } },
    };
    const tree = await renderProduct();
    const chart = tree.root.findAllByType('BankHistoryChart')[0];
    expect(chart.props.dates).toEqual(['2026-08-01', '2026-09-13']);
    expect(chart.props.points[0]).toMatchObject({ mean: 0.05, median: 0.055, count: 4 });
    expect(chart.props.productHistory).toBe(true);
    expect(chart.props.rba).toBe(core.rba);
    act(() => tree.unmount());
  });

  it('does not replace empty compact filtered history with an unfiltered legacy ribbon', async () => {
    mockState.prefs.showHistoryRibbon = true;
    mockRateHistory.historyAvailable = true;
    mockRateHistory.richHistory = false;
    // The user selected Mortgage only; this savings product has no matching
    // market history, even though the legacy selector has savings observations.
    mockRateHistory.snapshots = { '2026-09-12': { sectionTotals: { Mortgage: {
      min: 4, max: 6, mean: 5, median: 5, count: 1,
    } } } };
    const tree = await renderProduct();
    const charts = tree.root.findAllByType('BankHistoryChart');
    expect(mockSelectLegacyHistory).not.toHaveBeenCalled();
    expect(charts).toHaveLength(0);
    expect(charts.every(chart => chart.props.points.every((point: { mean: number | null }) => point.mean === null))).toBe(true);
    act(() => tree.unmount());
  });

  it('retains earlier product observations and explicit gaps independently of market history', async () => {
    mockState.prefs.showHistoryRibbon = true;
    mockState.productHistory = {
      run_date: core.run_date,
      run_dates: ['2026-08-01', '2026-08-02', '2026-09-13'],
      products: { [row.product_key]: [0.11, null, 0.115] },
    };
    const tree = await renderProduct();
    const chart = tree.root.findAllByType('BankHistoryChart')[0];
    expect(chart.props.dates).toEqual(['2026-08-01', '2026-08-02', '2026-09-12', '2026-09-13']);
    expect(chart.props.highlightSeries.values['2026-08-01']).toBe(0.11);
    expect(chart.props.highlightSeries.values['2026-08-02']).toBeNull();
    expect(chart.props.highlightSeries.values['2026-09-12']).toBeNull();
    expect(chart.props.points[0]).toMatchObject({ min: null, max: null, mean: null, median: null, count: 0 });
    act(() => tree.unmount());
  });

  it('keeps legacy market history when only a current snapshot is available', async () => {
    mockState.prefs.showHistoryRibbon = true;
    mockRateHistory.snapshots = {
      '2026-09-13': { sectionTotals: { Savings: { min: 5, max: 5, mean: 5, median: 5, count: 1 } } },
    };
    const tree = await renderProduct();
    expect(tree.root.findAllByType('BankHistoryChart')[0].props.dates).toEqual(['2026-09-12', '2026-09-13']);
    act(() => tree.unmount());
  });

  it.each([false, true])('shows a preparation failure instead of endless loading with product ledger=%s', async (hasLedger) => {
    mockState.prefs.showHistoryRibbon = true;
    mockRateHistory.updating = true;
    mockRateHistory.failed = true;
    if (hasLedger) mockState.productHistory = {
      run_date: core.run_date, run_dates: ['2026-09-12', '2026-09-13'],
      products: { [row.product_key]: [0.11, 0.115] },
    };
    const tree = await renderProduct();
    expect(copy(tree)).toContain(hasLedger ? 'Unavailable' : 'History unavailable');
    expect(historyCopy(tree)).not.toContain('Loading');
    act(() => tree.unmount());
  });

  it('keeps the product line available while revised market filters are preparing', async () => {
    mockState.prefs.showHistoryRibbon = true;
    mockRateHistory.updating = true;
    mockState.productHistory = {
      run_date: core.run_date, run_dates: ['2026-09-12', '2026-09-13'],
      products: { [row.product_key]: [0.11, 0.115] },
    };
    const tree = await renderProduct();
    const chart = tree.root.findAllByType('BankHistoryChart')[0];
    expect(chart.props.highlightSeries.values['2026-09-12']).toBe(0.11);
    expect(chart.props.points.every((point: { mean: number | null }) => point.mean === null)).toBe(true);
    expect(copy(tree).split('\n')).toContain('Loading');
    act(() => tree.unmount());
  });
});
