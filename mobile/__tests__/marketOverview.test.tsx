import { readFileSync } from 'node:fs';
import React from 'react';
import * as bankData from '../src/data/bankInsights';
import * as suitability from '../src/data/suitabilityGate';
import * as navigationReady from '../src/hooks/useNavigationContentReady';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import Market from '../src/components/market/MarketOverview';
import { DEFAULT_PREFS } from '../src/data/storeTypes';
import { View } from 'react-native';
import { PerformanceAuditReadinessRegistry } from '../src/lib/performanceAuditReadiness';
let mockState: any;
let mockFocused = true;
let mockEligibilityRevision = 0;
const mockSurfaces = new Map<string, any>();
const mockFeedRenders = jest.fn();
jest.mock('../src/data/store', () => ({ useStore: (selector: any) => selector(mockState) }));
jest.mock('expo-router', () => ({ router: { push: jest.fn(), navigate: jest.fn() }, useLocalSearchParams: () => ({}) }));
jest.mock('@react-navigation/native', () => ({ useIsFocused: () => mockFocused }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => mockEligibilityRevision }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: (surface: any) => mockSurfaces.set(surface.id, surface) }));
jest.mock('../src/components/BankInsights', () => ({ BankMovesFeed: jest.requireActual('react').memo((props: any) => {
  mockFeedRenders();
  return jest.requireActual('react').createElement('BankMovesFeed', props);
}), MoversLeaderboard: 'MoversLeaderboard' }));
jest.mock('../src/components/market/BankFavourabilityBoard', () => ({
  BankFavourabilityBoard: 'BankFavourabilityBoard',
}));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/controls', () => ({ SegmentedControl: 'SegmentedControl' }));
jest.mock('../src/components/feedback', () => ({ ScreenSkeleton: 'ScreenSkeleton' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Disclosure: 'Disclosure', SectionHeading: 'SectionHeading' }));
beforeEach(() => {
  mockFocused = true;
  mockEligibilityRevision = 0;
  mockSurfaces.clear(); mockState = { core: { run_date: '2026-10-14', rba: [{ date: '2026-09-01', rate: 4.1 }], sections: { Mortgage: { rates: [] }, Savings: { rates: [] }, TD: { rates: [] } } },
    prefs: { ...DEFAULT_PREFS, includeNonStandard: true }, source: 'cache', offline: true, bankInsights: null, bankInsightsError: 'Offline',
    rbaCalendar: null, rbaCalendarError: 'Offline', ensureBankInsights: jest.fn(async () => undefined), ensureRbaCalendar: jest.fn(async () => undefined) };
});
test('starts a search for the selected section before downloading data', async () => {
  mockState.core = null;
  let tree: any; await act(async () => { tree = TestRenderer.create(<Market />); });
  try {
    act(() => tree.root.findByType('SegmentedControl').props.onChange('Savings'));
    act(() => tree.root.findByType('Button').props.onPress());
    expect(jest.requireMock('expo-router').router.navigate).toHaveBeenCalledWith({
      pathname: '/(tabs)/browse', params: { section: 'Savings' },
    });
    expect(mockState.ensureBankInsights).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); }
});
test('a cached history fallback is dated and qualified, never an unqualified current rate', async () => {
  let tree: any; await act(async () => { tree = TestRenderer.create(<Market />); });
  try {
    const text = tree.root.findAllByType('AppText').map((node: any) => String(node.props.children)).join(' ');
    expect(text).toContain('Last confirmed cash rate'); expect(text).toContain('4.10%'); expect(text).toContain('2026'); expect(text).toContain('Cached');
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.calendar').status).toBe('error');
    const screen = tree.root.findByType('ScreenScrollView');
    act(() => screen.props.onLayout({ nativeEvent: { layout: { width: 0, height: 0 } } }));
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.layout').status).toBe('pending');
    act(() => screen.props.onLayout({ nativeEvent: { layout: { width: 360, height: 500 } } }));
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.layout').status).toBe('ready');
  } finally { act(() => tree.unmount()); }
});

function readyCalendarState(coreSha: string | null = 'a'.repeat(64)) {
  mockState.manifest = { files: { core: { sha256: coreSha }, rba_calendar: { sha256: 'b'.repeat(64) } } };
  mockState.rbaCalendar = { timezone: 'Australia/Sydney', decisions: [], schedule: [] };
  mockState.rbaCalendarError = null;
  mockState.bankInsights = { schema_version: 1, run_date: '2026-10-14', run_dates: ['2026-10-14'], banks: {}, events: [] };
  mockState.bankInsightsError = null;
}

type MarketTestNode = { props: {
  children?: unknown;
  title?: string;
  onPress?: () => void;
  onLayout?: (event: { nativeEvent: { layout: { width: number; height: number } } }) => void;
  value?: unknown;
  onRenderEvidence?: (evidence: { expectedCount: number; actualCount: number; emptyStateRendered: boolean }) => void;
} };
// The local renderer declaration omits root; describe only this fixture's API.
type MarketTestRenderer = ReactTestRenderer & { root: {
  findByType(type: unknown): MarketTestNode;
  findAllByType(type: unknown): MarketTestNode[];
} };

function measureMarket(tree: MarketTestRenderer) {
  const event = { nativeEvent: { layout: { width: 360, height: 500 } } };
  act(() => {
    tree.root.findByType('ScreenScrollView').props.onLayout?.(event);
    tree.root.findAllByType(View).filter(node => typeof node.props.onLayout === 'function')
      .forEach(node => node.props.onLayout?.(event));
  });
}

test('a sparse quiet week shows partial coverage without asserting no banks moved', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const projection = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree: any;
  await act(async () => { tree = TestRenderer.create(<Market />); });
  try {
    const summary = tree.root.findByProps({ testID: 'market-pulse' }).props.children;
    expect(summary).toContain('Last 7 days');
    expect(summary).toContain('Partial');
    expect(summary).toContain('Unavailable');
    expect(summary).not.toContain('0 banks');
  } finally { act(() => tree.unmount()); ready.mockRestore(); projection.mockRestore(); }
});

test('layout and focus-style renders preserve the movement feed, while changing section updates it', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const projection = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree!: MarketTestRenderer;
  mockFeedRenders.mockClear();
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    const initial = mockFeedRenders.mock.calls.length;
    measureMarket(tree);
    await act(async () => { tree.update(<Market />); });
    expect(mockFeedRenders).toHaveBeenCalledTimes(initial);
    act(() => mockSurfaces.get('market.overview').actions['changes.section.next']());
    expect(mockFeedRenders).toHaveBeenCalledTimes(initial + 1);
  } finally { act(() => tree.unmount()); ready.mockRestore(); projection.mockRestore(); }
});

test('Market keeps an unchanged feed mounted but skips intermediate eligibility work behind Profile', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const project = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  const update = async (focused: boolean, revision: number) => {
    mockFocused = focused;
    mockEligibilityRevision = revision;
    await act(async () => { tree.update(<Market />); });
  };
  try {
    const original = tree.root.findByType('BankMovesFeed');
    await update(false, 0);
    expect(tree.root.findByType('BankMovesFeed')).toBe(original);
    await update(true, 0);
    expect(project).toHaveBeenCalledTimes(1);
    await update(false, 1);
    await update(false, 2);
    expect(project).toHaveBeenCalledTimes(1);
    expect(tree.root.findAllByType('BankMovesFeed')).toHaveLength(0);
    await update(true, 2);
    expect(project).toHaveBeenCalledTimes(2);
    expect(project.mock.calls[1]![4]).toBe(2);
    expect(tree.root.findAllByType('BankMovesFeed')).toHaveLength(1);
  } finally { act(() => tree.unmount()); ready.mockRestore(); project.mockRestore(); }
});

test.each(['a'.repeat(64), null])('calendar data uses publication identity for the real pre-action wait (%s)', async coreSha => {
  readyCalendarState(coreSha);
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const projection = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  const registry = new PerformanceAuditReadinessRegistry();
  const capture = registry.beginCapture('market-calendar-pre-action');
  try {
    measureMarket(tree!);
    const definition = mockSurfaces.get('market.overview');
    registry.registerSurface(definition);
    const snapshot = await registry.waitForReady({ surfaceIds: ['market.overview'], onlyKinds: ['data', 'layout'], quietWindowMs: 0, timeoutMs: 25 });
    const calendar = snapshot.surfaces[0].probes.find(probe => probe.id === 'market.calendar');
    expect(calendar).toMatchObject({ required: true, status: 'ready', datasetRevision: coreSha ?? '2026-10-14' });
    expect(snapshot.ready).toBe(true);
    expect(snapshot.blockers).toEqual([]);
    const before = tree!.root.findByType('SegmentedControl').props.value;
    await act(async () => { await registry.invokeAction('market.overview', 'changes.section.next'); });
    expect(tree!.root.findByType('SegmentedControl').props.value).not.toBe(before);
    expect(registry.snapshot().surfaces[0]).toMatchObject({ lastCompletedAction: 'changes.section.next', actionRevision: 1 });
  } finally {
    registry.endCapture(capture);
    act(() => tree!.unmount());
    ready.mockRestore();
    projection.mockRestore();
  }
});

test('a changed calendar asset invalidates facts layout even with unchanged publication and values', async () => {
  readyCalendarState();
  let tree: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    measureMarket(tree!);
    const original = mockSurfaces.get('market.overview');
    expect(original.probes.find((probe: any) => probe.id === 'market.facts.layout').status).toBe('ready');
    mockState.manifest = { files: { ...mockState.manifest.files, rba_calendar: { sha256: 'c'.repeat(64) } } };
    await act(async () => { tree!.update(<Market />); });
    const changed = mockSurfaces.get('market.overview');
    expect(changed.datasetRevision).toBe(original.datasetRevision);
    expect(changed.renderRevision).not.toBe(original.renderRevision);
    expect(changed.probes.find((probe: any) => probe.id === 'market.facts.layout').status).toBe('pending');
    measureMarket(tree!);
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.facts.layout').status).toBe('ready');
  } finally { act(() => tree!.unmount()); }
});

test('late old facts layout cannot erase the current calendar layout', async () => {
  readyCalendarState(); let tree: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    const old = tree!.root.findAllByType(View).find(node => typeof node.props.onLayout === 'function')!.props.onLayout!;
    measureMarket(tree!);
    mockState.manifest = { files: { ...mockState.manifest.files, rba_calendar: { sha256: 'e'.repeat(64) } } };
    await act(async () => tree!.update(<Market />)); measureMarket(tree!);
    act(() => old({ nativeEvent: { layout: { width: 360, height: 500 } } }));
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.facts.layout').status).toBe('ready');
  } finally { act(() => tree!.unmount()); }
});

test('late old feed callbacks cannot erase current section render evidence', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const projection = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  const evidence = { expectedCount: 0, actualCount: 0, emptyStateRendered: true };
  const probe = () => mockSurfaces.get('market.overview').probes.find((item: any) => item.id === 'market.movements.list');
  try {
    const old = tree.root.findByType('BankMovesFeed').props.onRenderEvidence!;
    act(() => old(evidence)); expect(probe().status).toBe('ready');
    act(() => mockSurfaces.get('market.overview').actions['changes.section.next']());
    expect(probe().status).toBe('pending');
    act(() => tree.root.findByType('BankMovesFeed').props.onRenderEvidence!(evidence));
    expect(probe().status).toBe('ready');
    act(() => old(evidence)); expect(probe().status).toBe('ready');
  } finally { act(() => tree.unmount()); ready.mockRestore(); projection.mockRestore(); }
});

test('movements data probe stays pending until cooperative suitability filtering resolves', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  let resolveFilter!: (value: bankData.BankInsightsPayload | null) => void;
  const cooperative = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(
    () => new Promise((resolve) => { resolveFilter = resolve; }),
  );
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    const pendingProbe = mockSurfaces.get('market.overview').probes.find((item: any) => item.id === 'market.movements.data');
    expect(pendingProbe.status).toBe('pending');
    const pendingCopy = tree.root.findAllByType('AppText').map((n: any) => String(n.props.children)).join(' ');
    expect(pendingCopy).not.toContain('No observations');
    expect(pendingCopy).not.toContain('No movements');
    await act(async () => { resolveFilter(mockState.bankInsights); });
    const readyProbe = mockSurfaces.get('market.overview').probes.find((item: any) => item.id === 'market.movements.data');
    expect(readyProbe.status).toBe('ready');
  } finally { act(() => tree.unmount()); ready.mockRestore(); cooperative.mockRestore(); }
});


test('a failed eligibility download stops loading and Retry restores only a verified feed', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const gate = jest.spyOn(suitability, 'isSuitabilityFilterReady').mockReturnValue(false);
  const project = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockResolvedValue(null);
  mockState.prefs.includeNonStandard = false;
  mockState.ensureDetails = jest.fn(async () => undefined);
  mockState.detailsLoading = true;
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    const copy = () => tree.root.findAllByType('AppText').map(node => String(node.props.children));
    const movementStatus = () => mockSurfaces.get('market.overview').probes
      .filter((probe: { id: string }) => probe.id.startsWith('market.movements.'))
      .map((probe: { status: string }) => probe.status);
    const update = async (loading: boolean) => {
      mockState.detailsLoading = loading;
      await act(async () => { tree.update(<Market />); });
    };
    expect(copy()).toContain('Loading');
    await update(false);
    expect(copy()).toContain('Movements unavailable');
    expect(copy()).not.toContain('Loading');
    expect(movementStatus()).toEqual(['error', 'error']);
    expect(tree.root.findAllByType('BankMovesFeed')).toHaveLength(0);
    const retry = tree.root.findAllByType('Button').find(node => node.props.title === 'Retry');
    act(() => retry!.props.onPress!());
    expect(mockState.ensureDetails).toHaveBeenLastCalledWith({ force: true, abandonInFlight: true });
    await update(true);
    expect(copy()).toContain('Loading');
    expect(movementStatus()).toEqual(['pending', 'pending']);
    expect(copy()).not.toContain('Movements unavailable');
    gate.mockReturnValue(true);
    project.mockResolvedValue(mockState.bankInsights);
    mockEligibilityRevision++;
    await update(false);
    expect(tree.root.findAllByType('BankMovesFeed')).toHaveLength(1);
    expect(copy()).not.toContain('Loading');
  } finally { act(() => tree.unmount()); ready.mockRestore(); gate.mockRestore(); project.mockRestore(); }
});

test('Bank response navigation is available while overview filtering is still pending', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const cooperative = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(
    () => new Promise(() => undefined),
  );
  const { router } = jest.requireMock('expo-router');
  router.push.mockClear();
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    const surface = mockSurfaces.get('market.overview');
    expect(surface.probes.find((probe: any) => probe.id === 'market.movements.data').status).toBe('pending');
    const response = tree.root.findAllByType('Button').find((node: any) => node.props.title === 'Bank response')!;
    expect((response.props as any).disabled).not.toBe(true);
    expect((response.props as any).variant).toBe('primary');
    expect(typeof (response.props as any).onPress).toBe('function');
    act(() => (response.props as any).onPress());
    expect(router.push).toHaveBeenCalledWith({ pathname: '/rba-response', params: { section: expect.any(String) } });
    expect(mockSurfaces.get('market.overview').probes.find((probe: any) => probe.id === 'market.movements.data').status).toBe('pending');
    expect(surface.actions['market.response.open']).toBeDefined();
  } finally { act(() => tree.unmount()); ready.mockRestore(); cooperative.mockRestore(); }
});

test('Market leads with open movers ahead of the recent-movements feed', async () => {
  readyCalendarState();
  const ready = jest.spyOn(navigationReady, 'useNavigationContentReady').mockReturnValue(true);
  const projection = jest.spyOn(bankData, 'filterBankInsightsForSuitabilityCooperatively').mockImplementation(async payload => payload ?? null);
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    await act(async () => { await Promise.resolve(); });
    const response = tree.root.findAllByType('Button').find((node: any) => node.props.title === 'Bank response')!;
    expect((response.props as any).variant).toBe('primary');
    const movers = tree.root.findAllByType('Disclosure').find((node: any) => node.props.title === '30-day movers')!;
    expect((movers.props as any).open).toBe(true);
    expect(tree.root.findAllByType('MoversLeaderboard')).toHaveLength(1);
    const headings = tree.root.findAllByType('SectionHeading').map((node: any) => node.props.title);
    expect(headings).toEqual(['Recent movements']);
    // Source order: open movers disclosure is declared before the movements feed section.
    const source = readFileSync(require.resolve('../src/components/market/MarketOverview'), 'utf8');
    expect(source.indexOf('title="30-day movers"')).toBeLessThan(source.indexOf('title="Recent movements"'));
    expect(source).toMatch(/useState\(true\)/);
  } finally { act(() => tree.unmount()); ready.mockRestore(); projection.mockRestore(); }
});

test('all five Market actions stay direct and carry the selected section where applicable', async () => {
  const { router } = jest.requireMock('expo-router');
  router.push.mockClear();
  let tree!: MarketTestRenderer;
  await act(async () => { tree = TestRenderer.create(<Market />) as MarketTestRenderer; });
  try {
    act(() => mockSurfaces.get('market.overview').actions['changes.section.next']());
    const actions = tree.root.findAllByType('Button').slice(0, 5);
    expect(actions.map(node => node.props.title)).toEqual([
      'Bank response', 'Bank behaviour', 'Bank rates', 'RBA', 'Trends',
    ]);
    for (const action of actions) act(() => action.props.onPress?.());
    expect(router.push.mock.calls).toEqual([
      [{ pathname: '/rba-response', params: { section: 'Savings' } }],
      [{ pathname: '/bank-behaviour', params: { section: 'Savings' } }],
      [{ pathname: '/bank-rates', params: { section: 'Savings' } }],
      ['/rba'],
      [{ pathname: '/research', params: { section: 'Savings' } }],
    ]);
  } finally { act(() => tree.unmount()); }
});
