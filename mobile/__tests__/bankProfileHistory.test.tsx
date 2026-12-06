import React from 'react';
import mockReact from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import fixture from './fixtures/bankwest-easy-saver-eligibility-20260913.json';
import type { BankInsightsPayload } from '../src/data/bankInsights';
import type { BankRateSnapshot } from '../src/data/bankRateOverview';
import * as productHistory from '../src/data/productHistoryModel';
import type { ProductHistoryPayload } from '../src/data/productHistory';
import type { CorePayload, RateRow } from '../src/types';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { useBankRateHistory } from '../src/hooks/useBankRateHistory';
import { openProduct } from '../src/lib/nav';

type TestNode = {
  props: Record<string, any>;
  children: (TestNode | string)[];
  findAllByType: (type: string) => TestNode[];
  findByProps: (props: Record<string, unknown>) => TestNode;
};
type Renderer = ReactTestRenderer & { root: TestNode };

const [row] = fixture.rates as RateRow[];
const mockParams: { provider: string; date?: string; section?: string } = { provider: row.provider };
const emptyRibbon = {
  counts: { rates: 0, products: 0, providers: 0 },
  range: { min: null, max: null, mean: null, median: null },
  providers: [],
};
const core: CorePayload = {
  schema_version: 1,
  run_date: '2026-09-28',
  sections: {
    Mortgage: { rates: [], ribbon: emptyRibbon },
    Savings: { rates: [row], ribbon: emptyRibbon },
    TD: { rates: [], ribbon: emptyRibbon },
  },
  brands: {},
  rba: [],
};
const mockTodayInsights: BankInsightsPayload = {
  schema_version: 1,
  run_date: core.run_date,
  run_dates: [core.run_date],
  banks: { [row.provider]: { Savings: { best: [0.05], median: [0.05], count: [1] } } },
  events: [],
};
const snapshots: Record<string, BankRateSnapshot> = {
  '2026-09-26': { Savings: { [row.provider]: { min: 3, max: 5, mean: 4, median: 4.25, count: 4 } } },
  '2026-09-27': { Savings: {} },
  '2026-09-28': { Savings: { [row.provider]: { min: 3.5, max: 5.5, mean: 4.5, median: 4.75, count: 4 } } },
};
const mockRateHistory = {
  snapshots: snapshots as Record<string, BankRateSnapshot> | null,
  historyAvailable: true,
  updating: false,
  failed: false,
  missingDates: [] as string[],
  revision: 'profile-1',
};
const mockState = {
  core,
  coreIntegrity: null,
  manifest: null,
  details: { products: { [row.product_key]: fixture.detail } },
  prefs: { includeNonStandard: true, depositRankMetric: 'base', mortgageRateMetric: 'comparison' },
  bankInsights: mockTodayInsights,
  productHistory: null as ProductHistoryPayload | null,
  productHistoryError: null,
  ensureBankInsights: jest.fn(async () => undefined),
  ensureProductHistory: jest.fn(async () => undefined),
};

jest.mock('../src/data/store', () => ({ useStore: (select: (state: typeof mockState) => unknown) => select(mockState) }));
jest.mock('expo-router', () => ({
  Stack: { Screen: 'StackScreen' },
  useLocalSearchParams: () => mockParams,
  useRouter: () => ({ setParams: jest.fn() }),
}));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/BankHistoryChart', () => ({ BankHistoryChart: 'BankHistoryChart' }));
jest.mock('../src/components/BankInsights', () => ({ BankMoveRow: 'BankMoveRow' }));
jest.mock('../src/components/ChartErrorBoundary', () => ({ ChartErrorBoundary: 'ChartErrorBoundary' }));
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState', ScreenSkeleton: 'ScreenSkeleton' }));
jest.mock('../src/components/ProductCard', () => ({ ProductCard: 'ProductCard' }));
jest.mock('../src/components/rates/RateObservationChips', () => ({
  RatesObservationHeaderChips: 'RatesObservationHeaderChips',
  RateRowObservationChips: 'RateRowObservationChips',
}));
jest.mock('@shopify/flash-list', () => ({ FlashList: ({ data, renderItem, ListHeaderComponent, ListFooterComponent, ...props }: any) =>
  mockReact.createElement('FlashList', { ...props, data }, ListHeaderComponent,
    ...data.map((item: any, index: number) => mockReact.createElement(mockReact.Fragment,
      { key: item.id }, renderItem({ item, index }))), ListFooterComponent) }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen', DataHealthBannerStrip: 'DataHealthBannerStrip',
  responsiveScreenContentStyle: () => ({}) }));
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ bottom: 0 }) }));
jest.mock('../src/components/controls', () => ({ SegmentedControl: 'SegmentedControl' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Card: 'Card', Chip: 'Chip', Divider: 'Divider', Row: 'Row', Button: 'Button' }));
jest.mock('../src/data/bankInsights', () => ({
  ...jest.requireActual('../src/data/bankInsights'),
  filterBankInsightsForSuitability: () => mockTodayInsights,
}));
jest.mock('../src/hooks/useBankRateHistory', () => ({ useBankRateHistory: jest.fn(() => mockRateHistory) }));
jest.mock('../src/hooks/useDeferredHistorySurface', () => ({ useDeferredHistorySurface: () => true }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useLogoReadiness', () => ({
  useLogoReadiness: () => ({ ready: true, expectedCount: 1, terminalCount: 1, onLogoRenderStateChange: jest.fn() }),
}));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 1 }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn() }));
jest.mock('../src/lib/performanceAudit', () => ({ isPerformanceAuditActive: () => true }));
jest.mock('../src/lib/proAccess', () => ({ effectiveBankInsights: () => true }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: {} }) }));

// eslint-disable-next-line import/first -- route import must follow its store/UI mocks
import BankDetail from '../app/bank/[provider]';

function mount(): Renderer {
  let tree!: Renderer;
  act(() => { tree = TestRenderer.create(<BankDetail />) as Renderer; });
  return tree;
}
function copy(tree: Renderer): string {
  return tree.root.findAllByType('AppText').map(node => node.children.join('')).join('\n');
}

describe('bank detail profile-filtered history', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    installMandatoryEligibility({ active: false, loading: false, rows: new WeakSet(), productKeys: new Set() });
    mockState.core = core;
    mockState.productHistory = null;
    mockParams.provider = row.provider;
    Object.assign(mockRateHistory, {
      snapshots, historyAvailable: true, updating: false, failed: false, missingDates: [], revision: 'profile-1',
    });
  });

  afterEach(() => installMandatoryEligibility({ active: false, loading: false, rows: new WeakSet(), productKeys: new Set() }));

  it('opens only the exact rendered lender tier and section, with the observed identity retained', () => {
    const alternate = { ...row, rate_index: 999, rate: '0.01', comparison_rate: '0.01', public_programme_id: 'basic' };
    const visible = { ...row, rate_index: 999, rate: '0.06', comparison_rate: '0.06', public_programme_id: 'premium' };
    mockState.core = { ...core, sections: { ...core.sections,
      Savings: { ...core.sections.Savings, rates: [alternate, visible] } } };
    const tree = mount();
    try {
      expect(tree.root.findAllByType('FlashList')[0].props.data.map((item: { row: RateRow }) => item.row)).toEqual([visible, alternate]);
      const surface = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
      const open = surface.actions!['lender.product.first'];
      expect(open({ productKey: row.product_key, rateIndex: 997, section: 'Savings' }))
        .toEqual({ unavailableReason: 'The exact planned lender product is not rendered' });
      expect(open({ productKey: row.product_key, rateIndex: visible.rate_index, section: 'Mortgage', programmeId: 'premium' }))
        .toEqual({ unavailableReason: 'The exact planned lender product is not rendered' });
      expect(openProduct).not.toHaveBeenCalled();
      expect(open({ productKey: row.product_key, rateIndex: visible.rate_index, section: 'Savings', programmeId: 'premium' }))
        .toEqual({ expectedPath: `/product/${encodeURIComponent(row.product_key)}`,
          productKey: row.product_key, rateIndex: visible.rate_index, section: 'Savings' });
      expect(openProduct).toHaveBeenNthCalledWith(1, row.product_key, visible.rate_index, 'premium');
      expect(open({ productKey: row.product_key, rateIndex: alternate.rate_index, section: 'Savings', programmeId: 'basic' }))
        .toEqual({ expectedPath: `/product/${encodeURIComponent(row.product_key)}`,
          productKey: row.product_key, rateIndex: alternate.rate_index, section: 'Savings' });
      expect(openProduct).toHaveBeenNthCalledWith(2, row.product_key, alternate.rate_index, 'basic');
    } finally { act(() => tree.unmount()); }
  });

  it('refuses a lender product excluded by the current eligibility revision', () => {
    installMandatoryEligibility({ active: true, loading: false, rows: new WeakSet(), productKeys: new Set() });
    const tree = mount();
    try {
      expect(tree.root.findAllByType('FlashList')[0].props.data).toEqual([]);
      const surface = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
      expect(surface.actions!['lender.product.first']({ productKey: row.product_key, rateIndex: row.rate_index, section: 'Savings' }))
        .toEqual({ unavailableReason: 'The exact planned lender product is not rendered' });
      expect(openProduct).not.toHaveBeenCalled();
    } finally { act(() => tree.unmount()); }
  });

  it('keeps lender rows stable through layout and replaces them when the lender changes', () => {
    const another = { ...row, provider: 'Another bank', product_key: 'another-product' };
    mockState.core = { ...core, sections: { ...core.sections,
      Savings: { ...core.sections.Savings, rates: [row, another] } } };
    const tree = mount();
    try {
      const data = tree.root.findAllByType('FlashList')[0].props.data;
      expect(data.map((item: { row: RateRow }) => item.row)).toEqual([row]);
      act(() => tree.root.findAllByType('FlashList')[0].props.onLayout());
      expect(tree.root.findAllByType('FlashList')[0].props.data).toBe(data);
      mockParams.provider = another.provider;
      act(() => tree.update(<BankDetail />));
      expect(tree.root.findAllByType('FlashList')[0].props.data.map((item: { row: RateRow }) => item.row)).toEqual([another]);
    } finally { act(() => tree.unmount()); }
  });

  it('withholds product move attribution until a dated move drill-down warms the ledger', () => {
    const represents = jest.spyOn(productHistory, 'productHistoryRepresentsRateRow');
    // Store may already hold productHistory from a prior visit; ordinary lender
    // open still gates catalogs behind productHistoryReady (move drill-down).
    mockState.productHistory = { schema_version: 1, run_date: core.run_date,
      run_dates: [core.run_date], products: { [row.product_key]: [0.05] } };
    const tree = mount();
    try {
      expect(represents).not.toHaveBeenCalled();
    } finally { act(() => tree.unmount()); represents.mockRestore(); }
  });

  it('retains earlier dates, full ranges and real statistics when the legacy aggregate only contains today', () => {
    const tree = mount();
    try {
      const chart = tree.root.findAllByType('BankHistoryChart')[0];
      expect(chart.props.section).toBe('Savings');
      expect(chart.props.dates).toEqual(['2026-09-26', '2026-09-27', '2026-09-28']);
      expect(chart.props.allDates).toEqual(chart.props.dates);
      expect(chart.props.points).toEqual([
        { date: '2026-09-26', min: 0.03, max: 0.05, mean: 0.04, median: 0.0425, count: 4 },
        { date: '2026-09-27', min: null, max: null, mean: null, median: null, count: 0 },
        { date: '2026-09-28', min: 0.035, max: 0.055, mean: 0.045, median: 0.0475, count: 4 },
      ]);
      expect(copy(tree)).not.toContain('Advertised range / mean / median');
      expect(chart.props.compactStatistics).toBe(true);
      expect(copy(tree)).not.toContain('sharpest offer to its typical rate');
    } finally { act(() => tree.unmount()); }
  });

  it.each(['updating', 'failed'] as const)('hides obsolete rates while the next profile history is %s', (state) => {
    const tree = mount();
    try {
      expect(tree.root.findAllByType('BankHistoryChart')).toHaveLength(1);
      mockRateHistory[state] = true;
      mockRateHistory.revision = 'profile-2';
      act(() => tree.update(<BankDetail />));
      expect(tree.root.findAllByType('BankHistoryChart')).toHaveLength(0);
      expect(copy(tree)).toContain(state === 'updating'
        ? 'Loading'
        : 'History unavailable');
    } finally { act(() => tree.unmount()); }
  });

  it('does not revive legacy rates when the current profile has no historical matches', () => {
    mockRateHistory.snapshots = { '2026-09-28': { Savings: {} } };
    const tree = mount();
    try {
      expect(tree.root.findAllByType('BankHistoryChart')).toHaveLength(0);
    } finally { act(() => tree.unmount()); }
  });
  it('shows the move detail for a dated deep link in both List and Carousel', () => {
    mockTodayInsights.events = [{ date: '2026-09-27', provider: row.provider, section: 'Savings', dir: 'cut', moved: 1, total: 1, avg_bps: -10 }];
    mockParams.date = '2026-09-27'; mockParams.section = 'Savings';
    const tree = mount();
    try {
      expect(tree.root.findAllByType('FlashList')[0].props.horizontal).toBe(false);
      expect(copy(tree)).toContain('Move detail');
      act(() => tree.root.findAllByType('Chip').find(node => node.props.label === 'Carousel')!.props.onPress());
      expect(tree.root.findAllByType('FlashList')[0].props.horizontal).toBe(true);
      expect(copy(tree)).toContain('Move detail');
      act(() => tree.root.findAllByType('Chip').find(node => node.props.label === 'List')!.props.onPress());
    } finally { act(() => tree.unmount()); mockTodayInsights.events = []; delete mockParams.date; delete mockParams.section; }
  });

  it('keeps one chart and retains the selected tier across view switches', () => {
    const sibling = { ...row, rate_index: 42, rate: '0.035', product_name: 'Second tier' };
    mockState.core = { ...core, sections: { ...core.sections, Savings: { ...core.sections.Savings, rates: [row, sibling] } } };
    const tree = mount();
    try {
      const defaultList = tree.root.findAllByType('FlashList')[0];
      expect(defaultList.props.horizontal).toBe(false);
      expect(defaultList.findAllByType('BankHistoryChart')).toHaveLength(1);
      act(() => tree.root.findAllByType('Chip').find(node => node.props.label === 'Carousel')!.props.onPress());
      const list = tree.root.findAllByType('FlashList')[0];
      expect(list.props.horizontal).toBe(true);
      expect(list.props.viewabilityConfig.itemVisiblePercentThreshold).toBe(51);
      expect(list.findAllByType('BankHistoryChart')).toHaveLength(0);
      expect(tree.root.findAllByType('BankHistoryChart')).toHaveLength(1);
      const cards = tree.root.findAllByType('ProductCard');
      expect(cards).toHaveLength(2);
      act(() => cards[1].props.onPress());
      expect(tree.root.findAllByType('BankHistoryChart')[0].props.highlightSeries.label).toBe('Second tier');
      const switchView = tree.root.findAllByType('Chip').find(node => node.props.label === 'List')!;
      act(() => switchView.props.onPress());
      expect(tree.root.findAllByType('FlashList')).toHaveLength(1);
      expect(tree.root.findAllByType('FlashList')[0].props.horizontal).toBe(false);
      expect(tree.root.findAllByType('ProductCard')).toHaveLength(2);
      expect(tree.root.findAllByType('BankHistoryChart')[0].props.highlightSeries.label).toBe('Second tier');
      expect(openProduct).not.toHaveBeenCalled();
      act(() => tree.root.findAllByType('Button').find(node => node.props.title === 'Product details')!.props.onPress());
      expect(openProduct).toHaveBeenCalledWith(sibling.product_key, sibling.rate_index);
    } finally { act(() => tree.unmount()); }
  });

  it('offers no LVR band control and keeps the product list and chart request unbanded', () => {
    const low = { ...row, product_key: 'low-band', rate_index: 0, rate: '0.04', lvr_tier: 'lvr_0-60%', account_class: 'standard' };
    const high = { ...low, product_key: 'high-band', rate_index: 1, rate: '0.05', lvr_tier: 'lvr_60-80%' };
    mockState.core = { ...core, sections: { ...core.sections, Mortgage: { ...core.sections.Mortgage, rates: [low, high] } } };
    const tree = mount();
    try {
      expect(tree.root.findAllByType('Chip').some(node => String(node.props.label).startsWith('LVR'))).toBe(false);
      expect(tree.root.findAllByType('FlashList')[0].props.data.map((item: { row: RateRow }) => item.row.product_key)).toEqual(['low-band', 'high-band']);
      expect(jest.mocked(useBankRateHistory).mock.calls.at(-1)?.[2]?.lvrTiers ?? []).toEqual([]);
    } finally { act(() => tree.unmount()); }
  });

  it('keeps List and parameter controls outside the capped chart scroll area', () => {
    const tree = mount();
    try {
      act(() => tree.root.findAllByType('Chip').find(node => node.props.label === 'Carousel')!.props.onPress());
      const viewport = tree.root.findByProps({ testID: 'provider-chart-viewport' });
      const controls = tree.root.findByProps({ testID: 'provider-browse-controls' });
      expect(viewport.findAllByType('Chip').some(node => ['List', 'Carousel'].includes(node.props.label))).toBe(false);
      expect(controls.findAllByType('Chip').some(node => ['List', 'Carousel'].includes(node.props.label))).toBe(true);
      expect(viewport.findAllByType('FlashList')).toHaveLength(0);
      expect(viewport.findAllByType('AppText').some(node => node.props.children === 'Min')).toBe(false);
      expect(tree.root.findByProps({ testID: 'provider-statistics' })).toBeTruthy();
      act(() => tree.root.findAllByType('Chip').find(node => node.props.label === 'List')!.props.onPress());
    } finally { act(() => tree.unmount()); }
  });

  it('keeps all four external statistics matched to the chart selected date', () => {
    const tree = mount();
    try {
      const chart = tree.root.findAllByType('BankHistoryChart')[0];
      expect(chart.props.statisticsInline).toBe(false);
      act(() => chart.props.onStatisticsChange(chart.props.points[0]));
      const facts = tree.root.findByProps({ testID: 'provider-statistics' }).findAllByType('AppText').map(node => node.children.join(''));
      expect(facts).toEqual(expect.arrayContaining(['Min', 'Max', 'Mean', 'Median', '3.00%', '5.00%', '4.00%', '4.25%']));
      act(() => chart.props.onStatisticsChange(chart.props.points[1]));
      const missing = tree.root.findByProps({ testID: 'provider-statistics' }).findAllByType('AppText').map(node => node.children.join(''));
      expect(missing.filter(value => value === 'Unknown')).toHaveLength(4);
    } finally { act(() => tree.unmount()); }
  });

});
