import React from 'react';
import mockReact from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import BankDetail from '../app/bank/[provider]';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { openProduct } from '../src/lib/nav';
import { EMPTY_PROFILE } from '../src/data/profile';
import { setSuitabilityAllowed } from '../src/data/suitabilityGate';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { selectMandatoryEligibility } from '../src/data/mandatoryEligibility';
import type { CorePayload, DetailsPayload, RateRow } from '../src/types';

type TestNode = { props: Record<string, any>; findByType: (type: any) => TestNode; findAllByType: (type: any) => TestNode[] };
type InspectableRenderer = ReactTestRenderer & { root: TestNode };

const mockRows: RateRow[] = Array.from({ length: 31 }, (_, index) => ({ provider: 'A',
  product_key: `loan-${index}`, product_name: `Loan ${index}`, rate: String(0.04 + index / 1000), rate_index: index }));
mockRows.push({ ...mockRows[0], rate: '0.0405', rate_index: 99, public_programme_id: 'programme-99' });
const mockCore = { run_date: '2026-10-13', sections: { Mortgage: { rates: mockRows },
  Savings: { rates: [] }, TD: { rates: [] } }, rba: [] } as unknown as CorePayload;
const mockState = { core: mockCore, coreIntegrity: null, manifest: null, details: null as DetailsPayload | null,
  detailsLoading: false, ensureDetails: jest.fn(),
  prefs: { includeNonStandard: true, depositRankMetric: 'base', mortgageRateMetric: 'headline' },
  bankInsights: null, ensureBankInsights: jest.fn(), productHistoryError: null,
  productHistory: null, ensureProductHistory: jest.fn() };
let mockStart = 0;
let mockProvider = 'A';
const mockMountedProducts = jest.fn();
jest.mock('../src/data/store', () => ({ useStore: (select: (state: typeof mockState) => unknown) => select(mockState) }));
jest.mock('expo-router', () => ({ Stack: { Screen: 'StackScreen' },
  useRouter: () => ({ setParams: jest.fn() }), useLocalSearchParams: () => ({ provider: mockProvider }) }));
jest.mock('@shopify/flash-list', () => ({ FlashList: ({ data, renderItem, ListEmptyComponent, ListHeaderComponent, ListFooterComponent, ...props }: any) =>
  mockReact.createElement('FlashList', { ...props, data }, ListHeaderComponent,
    data.length ? null : ListEmptyComponent,
    ...data.slice(mockStart, mockStart + 4).map((item: any, index: number) =>
      mockReact.createElement(mockReact.Fragment, { key: props.keyExtractor(item) }, renderItem({ item, index }))),
    ListFooterComponent) }));
jest.mock('../src/components/ProductCard', () => ({ ProductCard: (props: any) => {
  mockMountedProducts(props.row.product_key); return mockReact.createElement('ProductCard', props);
} }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/components/BankHistoryChart', () => ({ BankHistoryChart: 'BankHistoryChart' }));
jest.mock('../src/components/BankInsights', () => ({ BankMoveRow: 'BankMoveRow' }));
jest.mock('../src/components/ChartErrorBoundary', () => ({ ChartErrorBoundary: 'ChartErrorBoundary' }));
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState', ScreenSkeleton: 'ScreenSkeleton' }));
jest.mock('../src/components/Screen', () => ({ Screen: 'Screen', DataHealthBannerStrip: 'DataHealthBannerStrip', responsiveScreenContentStyle: () => ({}) }));
jest.mock('../src/components/controls', () => ({ SegmentedControl: 'SegmentedControl' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Card: 'Card', Chip: 'Chip', Divider: 'Divider', Row: 'Row', Button: 'Button' }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 1 }));
jest.mock('../src/hooks/useBankRateHistory', () => ({ useBankRateHistory: () => ({ snapshots: null,
  updating: false, failed: false, historyAvailable: false, revision: 'disabled', missingDates: [] }) }));
jest.mock('../src/lib/proAccess', () => ({ effectiveBankInsights: () => false }));
jest.mock('../src/lib/nav', () => ({ openProduct: jest.fn() }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: {} }) }));
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ bottom: 0 }) }));

test('retains every lender tier while mounting viewport cards and measuring the committed list', () => {
  installMandatoryEligibility(selectMandatoryEligibility(mockCore, EMPTY_PROFILE, null));
  mockStart = 0;
  mockMountedProducts.mockClear();
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<BankDetail />) as InspectableRenderer; });
  const list = tree.root.findByType('FlashList' as any);
  expect(list.props.data).toHaveLength(32);
  expect(tree.root.findAllByType('ProductCard' as any)).toHaveLength(4);
  expect(new Set(list.props.data.map(list.props.keyExtractor)).size).toBe(32);
  expect(mockMountedProducts.mock.calls.map(([key]) => key)).toEqual(['loan-0', 'loan-0', 'loan-1', 'loan-2']);
  act(() => tree.root.findAllByType('ProductCard' as any)[1].props.onPress());
  expect(openProduct).not.toHaveBeenCalled();
  act(() => tree.root.findAllByType('Button' as any).find(node => node.props.title === 'Product details')!.props.onPress());
  expect(openProduct).toHaveBeenLastCalledWith('loan-0', 99, 'programme-99');
  const initialCardRenders = mockMountedProducts.mock.calls.length;
  let audit = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
  expect(audit.probes!.find(probe => probe.id === 'lender.products')!.status).toBe('pending');
  act(() => {
    list.props.onLoad();
    list.props.onViewableItemsChanged({ viewableItems: Array.from({ length: 4 }, () => ({ isViewable: true })) });
  });
  audit = jest.mocked(usePerformanceAuditSurface).mock.calls.at(-1)![0];
  expect(audit.probes!.find(probe => probe.id === 'lender.products')).toMatchObject({
    status: 'ready', expectedCount: 32, actualCount: 32, visibleCount: 4,
  });
  // Readiness/layout commits retain the same row objects and callbacks, so they
  // must not render all viewport cards again while recording genuine evidence.
  expect(mockMountedProducts).toHaveBeenCalledTimes(initialCardRenders);
  mockStart = 28;
  act(() => tree.update(<BankDetail />));
  const last = tree.root.findAllByType('ProductCard' as any).at(-1)!;
  expect(last.props.row).toBe(mockRows[30]);
  act(() => last.props.onPress());
  act(() => tree.root.findAllByType('Button' as any).find(node => node.props.title === 'Product details')!.props.onPress());
  expect(openProduct).toHaveBeenLastCalledWith('loan-30', 30);
  act(() => tree.unmount());
  installMandatoryEligibility(selectMandatoryEligibility(null, EMPTY_PROFILE, null));
});


test('a filtered lender can show its non-standard tiers locally, and a different lender stays filtered', () => {
  const first = { ...mockRows[0], provider: 'Scoped', account_class: 'non_standard' };
  const second = { ...first, provider: 'Other', product_key: 'other' };
  mockCore.sections.Mortgage.rates = [first, second];
  mockCore.sections.Savings.rates = [{ ...first, product_key: 'savings', rate: '0.04' }];
  mockState.prefs.includeNonStandard = false;
  mockStart = 0;
  mockProvider = 'Scoped';
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<BankDetail />) as InspectableRenderer; });
  const list = () => tree.root.findByType('FlashList' as any);
  const title = () => tree.root.findByType('EmptyState' as any).props.title;
  const toggle = () => tree.root.findAllByType('Button' as any).find(node => node.props.title === 'Include non-standard');
  try {
    expect(title()).toBe('No matching products');
    expect(tree.root.findAllByType('AppText' as any).some(node => node.props.children === 'All published products \u00b7 1')).toBe(true);
    setSuitabilityAllowed(new Set(), { rebuildClosed: true });
    mockState.detailsLoading = true;
    act(() => tree.update(<BankDetail />));
    expect(title()).toBe('Loading');
    expect(toggle()).toBeUndefined();
    mockState.detailsLoading = false;
    act(() => tree.update(<BankDetail />));
    expect(title()).toBe('Unverified');
    expect(toggle()).toBeUndefined();
    setSuitabilityAllowed(null);
    act(() => tree.update(<BankDetail />));
    act(() => toggle()!.props.onPress());
    expect(list().props.data.map((item: { row: RateRow }) => item.row)).toEqual([first]);
    expect(mockState.prefs.includeNonStandard).toBe(false);
    act(() => tree.root.findAllByType('Button' as any).find(node => node.props.title === 'Product details')!.props.onPress());
    expect(openProduct).toHaveBeenLastCalledWith(first.product_key, first.rate_index);
    const sections = () => tree.root.findByType('SegmentedControl' as any);
    act(() => sections().props.onChange('Savings'));
    expect(title()).toBe('No matching products');
    act(() => sections().props.onChange('Mortgage'));
    act(() => tree.root.findAllByType('Chip' as any).find(node => node.props.label === 'Widely available products')!.props.onPress());
    expect(title()).toBe('No matching products');
    act(() => toggle()!.props.onPress());
    mockProvider = 'Other';
    act(() => tree.update(<BankDetail />));
    expect(title()).toBe('No matching products');
    expect(toggle()).toBeDefined();
    mockProvider = 'No published rows';
    act(() => tree.update(<BankDetail />));
    expect(title()).toBe('No current products');
    expect(toggle()).toBeUndefined();
    mockProvider = 'Scoped';
    installMandatoryEligibility(selectMandatoryEligibility(mockCore, { ...EMPTY_PROFILE, rateTypes: ['FIXED'] }, null));
    act(() => tree.update(<BankDetail />));
    expect(title()).toBe('No matching products');
    expect(toggle()).toBeUndefined();
  } finally {
    act(() => tree.unmount());
    installMandatoryEligibility(selectMandatoryEligibility(null, EMPTY_PROFILE, null));
    setSuitabilityAllowed(null);
    mockProvider = 'A';
    mockState.detailsLoading = false;
    mockState.prefs.includeNonStandard = true;
    mockCore.sections.Mortgage.rates = mockRows;
    mockCore.sections.Savings.rates = [];
  }
});


test('a local feature waits for lender details before reporting no matching products', () => {
  let tree!: InspectableRenderer;
  mockStart = 0;
  act(() => { tree = TestRenderer.create(<BankDetail />) as InspectableRenderer; });
  const status = () => tree.root.findByType('EmptyState' as any).props.title;
  try {
    expect(mockState.ensureDetails).not.toHaveBeenCalled();
    mockState.detailsLoading = true;
    act(() => tree.root.findAllByType('Chip' as any).find(node => node.props.label === 'Offset')!.props.onPress());
    expect(status()).toBe('Loading');
    expect(mockState.ensureDetails).toHaveBeenCalledWith({ forProductView: true });
    mockState.detailsLoading = false;
    act(() => tree.update(<BankDetail />));
    expect(status()).toBe('Unverified');
    mockState.details = { schema_version: 1, products: {} } as DetailsPayload;
    mockState.detailsLoading = true;
    act(() => tree.update(<BankDetail />));
    expect(status()).toBe('Loading');
    mockState.detailsLoading = false;
    act(() => tree.update(<BankDetail />));
    expect(status()).toBe('Unverified');
    mockState.details = {
      schema_version: 1,
      run_date: mockCore.run_date,
      products: Object.fromEntries(mockRows.map(row => [row.product_key, { facts: [] }])),
    };
    act(() => tree.update(<BankDetail />));
    expect(status()).toBe('No matching products');
  } finally {
    act(() => tree.unmount());
    mockState.details = null;
    mockState.detailsLoading = false;
    mockState.ensureDetails.mockClear();
  }
});
