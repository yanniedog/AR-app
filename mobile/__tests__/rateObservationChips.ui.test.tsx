import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import {
  RateObservationChipStrip,
  RateRowObservationChips,
  RatesObservationHeaderChips,
} from '../src/components/rates/RateObservationChips';
import { rateObservationChips } from '../src/data/rateObservationChips';

let mockState: Record<string, unknown>;
jest.mock('../src/data/store', () => ({
  useStore: (select: (state: typeof mockState) => unknown) => select(mockState),
}));
jest.mock('../src/components/icons/AppIcon', () => ({ __esModule: true, default: 'Icon' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText' }));
jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => ({
    colors: {
      surfaceAlt: '#f2f2f2',
      textMuted: '#666',
      warning: '#a60',
      danger: '#c00',
      primary: '#123',
    },
  }),
}));

type Node = {
  props: Record<string, unknown>;
  children: Node[] | string | null;
  findByProps(props: Record<string, unknown>): Node;
  findAllByProps(props: Record<string, unknown>): Node[];
  findAllByType(type: unknown): Node[];
};
type Tree = ReactTestRenderer & { root: Node };

function hostByTestId(tree: Tree, testID: string): Node {
  const match = tree.root.findAllByProps({ testID }).find(node => typeof node.props.accessibilityLabel === 'string');
  if (!match) throw new Error(`missing host ${testID}`);
  return match;
}

function pillText(tree: Tree, testID: string): string {
  const pill = tree.root.findByProps({ testID });
  const text = pill.findAllByType('AppText')[0]?.props.children;
  return String(text);
}

beforeEach(() => {
  mockState = {
    core: { run_date: '2026-12-05', coverage: null },
    source: 'remote',
    offline: false,
    coreAssetState: { status: 'live', data: {} },
    manifest: { schedule: { label: 'daily', next_due_utc: '2026-12-06T01:00:00Z' } },
  };
});

test('header chips show Observed date for the payload run_date', () => {
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<RatesObservationHeaderChips now={new Date('2026-12-05T10:00:00+11:00')} />) as Tree;
  });
  expect(hostByTestId(tree, 'rates-observation-header').props.accessibilityLabel)
    .toBe('Observed: 5 Dec 2026');
  expect(pillText(tree, 'rates-observation-header-date')).toBe('Observed · 5 Dec 2026');
});

test('row chips keep Observed date and omit Partial status plastered on every product', () => {
  mockState = {
    core: {
      run_date: '2026-12-01',
      coverage: {
        providers_attempted: 4,
        providers_succeeded: 2,
        counts: { providers_partial: 1, providers_failed: 1 },
      },
    },
    source: 'remote',
    offline: false,
    coreAssetState: { status: 'partial', data: {}, reason: 'partial providers' },
    manifest: { schedule: { label: 'daily', next_due_utc: '2026-12-03T01:00:00Z' } },
  };
  let rowTree!: Tree;
  let headerTree!: Tree;
  act(() => {
    rowTree = TestRenderer.create(
      <RateRowObservationChips now={new Date('2026-12-05T12:00:00Z')} />,
    ) as Tree;
    headerTree = TestRenderer.create(
      <RatesObservationHeaderChips now={new Date('2026-12-05T12:00:00Z')} />,
    ) as Tree;
  });
  // Dense rows: Observed date only — no Partial chip repeated per product.
  expect(hostByTestId(rowTree, 'rate-row-observation').props.accessibilityLabel)
    .toBe('Observed: 1 Dec 2026');
  expect(pillText(rowTree, 'rate-row-observation-date')).toBe('Observed · 1 Dec 2026');
  expect(rowTree.root.findAllByProps({ testID: 'rate-row-observation-status' })).toHaveLength(0);
  // Header retains Partial so completeness is still disclosed once.
  expect(hostByTestId(headerTree, 'rates-observation-header').props.accessibilityLabel)
    .toBe('Observed: 1 Dec 2026 · Partial');
  expect(pillText(headerTree, 'rates-observation-header-status')).toBe('Partial');
});

test('strip renders visible date and status pill text from a closed model', () => {
  const model = rateObservationChips({
    runDate: '2026-12-05',
    source: 'sample',
    offline: false,
    assetStatus: 'sample',
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<RateObservationChipStrip model={model} />) as Tree;
  });
  expect(pillText(tree, 'rate-observation-chips-date')).toBe('Observed · 5 Dec 2026');
  expect(pillText(tree, 'rate-observation-chips-status')).toBe('Sample');
  expect(hostByTestId(tree, 'rate-observation-chips').props.accessibilityLabel)
    .toBe('Observed: 5 Dec 2026 · Sample');
});
