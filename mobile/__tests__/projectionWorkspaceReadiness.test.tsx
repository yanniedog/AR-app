import { captureAuditDiagnostic, scoreAuditTargetProbeEvidence } from '../src/lib/performanceAuditDiagnostic';
import { PerformanceAuditReadinessRegistry } from '../src/lib/performanceAuditReadiness';
import { buildProjectionAuditJourneyScenario } from '../src/lib/performanceAuditScenario';
import { buildLifecycleProjection } from '../src/data/projections';
import React from 'react';
import { StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { normalizeUserRateScenario } from '../src/data/userRateScenario';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { publicComparisonCore } from '../src/data/publicRateIntegration';

const mockScenario = normalizeUserRateScenario({ mortgage: { mode: 'refi', loanBalance: '600000', currentRate: '6.4', years: '28' } });
mockScenario.projections.mortgage.holdVariableRate = true;
const mockDimensions = { width: 360, height: 800, scale: 2, fontScale: 1 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ default: () => mockDimensions }));
const mockCore = { run_date: '2026-10-21', sections: {} };
jest.mock('../src/data/store', () => ({ useStore: (select: (value: unknown) => unknown) => select({ core: mockCore, prefs: {}, activeSection: 'Mortgage' }) }));
jest.mock('expo-router', () => ({ router: { setParams: jest.fn() }, useLocalSearchParams: () => ({}) }));
jest.mock('../src/hooks/useScenarioSection', () => ({ useScenarioSection: () => ['Mortgage'] }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => 0 }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: mockScenario, storageStatus: 'ready', update: jest.fn() }) }));
jest.mock('../src/data/publicRateCatalogue', () => ({ usePublicRateCatalogue: () => ({ status: 'unavailable', references: [] }) }));
jest.mock('../src/data/publicRateIntegration', () => ({
  ...jest.requireActual('../src/data/publicRateIntegration'),
  resolveLocalCurrentRate: () => ({ status: 'exact', payableRate: '0.064' }),
  publicComparisonCore: jest.fn(() => mockCore),
}));
const mockUseResolvedPublicRankingRows = jest.fn((_options?: unknown) => ({
  ready: true,
  candidates: [],
  resolution: { rows: [], priced: 0, unresolved: 0, complete: true },
  mortgageScope: { rows: [], unverified: 0, unverifiedRows: new WeakSet(), invalid: false },
}));
jest.mock('../src/hooks/useResolvedPublicRankingRows', () => ({
  useResolvedPublicRankingRows: (options: unknown) => mockUseResolvedPublicRankingRows(options),
}));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: {}, radius: { md: 8 }, font: { body: 16 }, spacing: (value: number) => value }) }));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/controls', () => ({ CompactToggle: 'CompactToggle', SegmentedControl: 'SegmentedControl' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Badge: 'Badge', Button: 'Button', Card: 'Card', Chip: 'Chip', Row: 'Row' }));
jest.mock('../src/components/selectors', () => ({ OptionStrip: 'OptionStrip', OptionSelect: 'OptionSelect', ChipStrip: 'ChipStrip' }));
jest.mock('../src/components/icons/AppIcon', () => 'Icon');
jest.mock('../src/components/calculation/SelectedCalculationTarget', () => ({ SelectedCalculationTarget: () => null }));
jest.mock('../src/components/calculation/ProjectionFactRows', () => ({ ProjectionFactRows: () => null }));
jest.mock('../src/components/projections/LifecycleChart', () => ({ LifecycleChart: () => null }));
jest.mock('../src/components/scenario/ProjectionSummary', () => ({ ProjectionSummary: () => null }));
jest.mock('../src/components/scenario/StaySwitchChart', () => ({ StaySwitchChart: () => null }));
jest.mock('../src/components/scenario/LocalRateEditor', () => ({ LocalRateEditor: ({ children }: { children: React.ReactNode }) => children }));
jest.mock('../src/components/scenario/PublicRateEvidence', () => ({ PublicRateEvidence: () => null }));
jest.mock('../src/components/scenario/PublicCostComparison', () => ({ PublicCostComparison: () => null }));
jest.mock('../src/components/scenario/SavingsQualificationEditor', () => ({ SavingsQualificationEditor: () => null }));

// eslint-disable-next-line import/first -- native dependencies use the mocks above
import { ProjectionWorkspace } from '../src/components/calculation/ProjectionWorkspace';

test('a settled calculation copy does not block the next mounted projection action', async () => {
  let tree!: ReactTestRenderer;
  await act(async () => { tree = TestRenderer.create(<ProjectionWorkspace />); });
  try {
    expect(mockUseResolvedPublicRankingRows).toHaveBeenCalledWith(
      expect.objectContaining({ candidates: [] }),
    );
    const calls = jest.mocked(usePerformanceAuditSurface).mock.calls;
    const surface = calls.filter(([definition]) => definition.id === 'projections.lifecycle-chart').at(-1)![0];
    expect(surface.probes!.find(probe => probe.id === 'projections.model')).toMatchObject({ status: 'ready', error: null });
    let result: unknown;
    act(() => { result = surface.actions!['projections.metric.next'](); });
    expect(result).toBeUndefined();
    const changed = jest.mocked(usePerformanceAuditSurface).mock.calls.filter(([definition]) => definition.id === 'projections.lifecycle-chart').at(-1)![0];
    expect(changed.renderRevision).not.toBe(surface.renderRevision);
    expect(publicComparisonCore).not.toHaveBeenCalled();
  } finally { act(() => tree.unmount()); }
});


test('a rendered projection input screen with an incomplete model cannot score a passing model journey', async () => {
  const balance = mockScenario.mortgage.loanBalance;
  mockScenario.mortgage.loanBalance = '';
  let tree!: ReactTestRenderer;
  try {
    await act(async () => { tree = TestRenderer.create(<ProjectionWorkspace />); });
    act(() => (tree as ReactTestRenderer & { root: { findByType(type: string): { props: { onContentSizeChange(): void } } } }).root.findByType('ScreenScrollView').props.onContentSizeChange());
    const surface = jest.mocked(usePerformanceAuditSurface).mock.calls
      .filter(([definition]) => definition.id === 'projections.lifecycle-chart').at(-1)![0];
    expect(surface.probes!.find(probe => probe.id === 'projections.model')).toMatchObject({ status: 'error', required: false });
    const registry = new PerformanceAuditReadinessRegistry();
    registry.beginCapture('projection-rendered-test');
    registry.registerSurface(surface);
    expect(scoreAuditTargetProbeEvidence(captureAuditDiagnostic(registry.snapshot(), 'complete'), surface.id)).toBe('warn');
  } finally { mockScenario.mortgage.loanBalance = balance; if (tree) act(() => tree.unmount()); }
});

test('buildProjectionAuditJourneyScenario produces a ready Mortgage projection from an empty scenario', () => {
  const empty = normalizeUserRateScenario(undefined);
  expect(buildLifecycleProjection('Mortgage', empty).ready).toBe(false);
  const seeded = buildProjectionAuditJourneyScenario(empty);
  expect(buildLifecycleProjection('Mortgage', seeded).ready).toBe(true);
});


type LayoutNode = {
  type: unknown;
  props: { label?: string; style?: StyleProp<ViewStyle>; accessibilityLabel?: string; accessibilityValue?: { text?: string }; onPress?: () => void; value?: string };
  findAll(predicate: (node: LayoutNode) => boolean): LayoutNode[];
  findAllByType(type: unknown): LayoutNode[];
};
type LayoutTree = ReactTestRenderer & { root: LayoutNode };

// The 360 dp device in App Explorer 48810099330 showed the rate field and
// repayment amount collapsing into the next control. Ensure their vertical
// layout cannot use the horizontal 160 dp width allocation.
test.each([360, 1024])('projection fields keep intrinsic height at %s dp', async width => {
  const oldWidth = mockDimensions.width;
  mockDimensions.width = width;
  let tree!: LayoutTree;
  try {
    await act(async () => { tree = TestRenderer.create(<ProjectionWorkspace />) as LayoutTree; });
    const fields = tree.root.findAll(node => typeof node.type === 'function' && node.type.name === 'NumericField');
    expect(fields.map(field => field.props.label)).toEqual(expect.arrayContaining([
      'Current interest rate', 'Current loan balance', 'Years remaining', 'Regular repayment', 'Current offset balance',
    ]));
    for (const field of fields) {
      const container = field.findAllByType(View)[0];
      expect(StyleSheet.flatten(container.props.style)).toMatchObject({ flexBasis: 'auto', flexGrow: 0, flexShrink: 0 });
    }
    const groups = tree.root.findAll(node => typeof node.type === 'function' && node.type.name === 'ProjectionFieldGroup');
    expect(groups).toHaveLength(2);
    for (const group of groups) {
      const views = group.findAllByType(View);
      const layout = StyleSheet.flatten(views[0].props.style) ?? {};
      if (width === 360) {
        expect(layout.flexDirection).not.toBe('row');
        expect(layout.flexWrap).toBeUndefined();
        expect(StyleSheet.flatten(views[1].props.style)).toMatchObject({ flexBasis: 'auto', flexGrow: 0, flexShrink: 0 });
      } else {
        expect(layout).toMatchObject({ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start' });
        expect(StyleSheet.flatten(views[1].props.style)).toMatchObject({ flexBasis: 160, flexGrow: 1 });
      }
    }
  } finally {
    mockDimensions.width = oldWidth;
    if (tree) act(() => tree.unmount());
  }
});


// Regression for both the group wrapper and the workspace's responsive
// columns: their style may change, but the mounted CurrencyInput must not.
test('currency unit and displayed balance survive crossing the wide breakpoint in both directions', async () => {
  const oldWidth = mockDimensions.width;
  mockDimensions.width = 360;
  let tree!: LayoutTree;
  try {
    await act(async () => { tree = TestRenderer.create(<ProjectionWorkspace />) as LayoutTree; });
    const balanceField = () => tree.root.findAll(node => typeof node.type === 'function' && node.type.name === 'NumericField')
      .find(node => node.props.label === 'Current loan balance')!;
    const unit = () => balanceField().findAll(node => node.props.accessibilityLabel === 'Amount unit' && typeof node.props.onPress === 'function')[0]!;
    const input = () => balanceField().findAllByType(TextInput)[0];
    expect(unit().props.accessibilityValue?.text).toBe('K');
    expect(input().props.value).toBe('600');
    await act(async () => { unit().props.onPress!(); });
    expect(unit().props.accessibilityValue?.text).toBe('M');
    const amountInMillions = input().props.value;
    expect(amountInMillions).toBe('0.6');
    for (const width of [1024, 360]) {
      mockDimensions.width = width;
      await act(async () => { tree.update(<ProjectionWorkspace />); });
      expect(unit().props.accessibilityValue?.text).toBe('M');
      expect(input().props.value).toBe(amountInMillions);
    }
  } finally {
    mockDimensions.width = oldWidth;
    if (tree) act(() => tree.unmount());
  }
});
