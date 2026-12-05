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
  findByProps(props: Record<string, unknown>): Node;
  findAllByProps(props: Record<string, unknown>): Node[];
};
type Tree = ReactTestRenderer & { root: Node };

beforeEach(() => {
  mockState = {
    core: { run_date: '2026-12-05' },
    source: 'remote',
    offline: false,
    manifest: { schedule: { label: 'daily', next_due_utc: '2026-12-06T01:00:00Z' } },
  };
});

function hostByTestId(tree: Tree, testID: string): Node {
  const match = tree.root.findAllByProps({ testID }).find(node => typeof node.props.accessibilityLabel === 'string');
  if (!match) throw new Error(`missing host ${testID}`);
  return match;
}

test('header chips show Observed date for the payload run_date', () => {
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<RatesObservationHeaderChips now={new Date('2026-12-05T10:00:00+11:00')} />) as Tree;
  });
  expect(hostByTestId(tree, 'rates-observation-header').props.accessibilityLabel)
    .toBe('Observed: 5 Dec 2026');
  expect(tree.root.findByProps({ testID: 'rates-observation-header-date' })).toBeTruthy();
});

test('row chips prefer last_updated and append Stale when overdue', () => {
  mockState = {
    core: { run_date: '2026-12-05' },
    source: 'remote',
    offline: false,
    manifest: { schedule: { label: 'daily', next_due_utc: '2026-12-03T01:00:00Z' } },
  };
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(
      <RateRowObservationChips
        row={{ last_updated: '2026-12-01T09:00:00Z' }}
        now={new Date('2026-12-05T12:00:00Z')}
      />,
    ) as Tree;
  });
  expect(hostByTestId(tree, 'rate-row-observation').props.accessibilityLabel)
    .toBe('Observed: 1 Dec 2026 · Stale');
  expect(tree.root.findByProps({ testID: 'rate-row-observation-status' })).toBeTruthy();
});

test('strip renders date and optional status pills from a closed model', () => {
  const model = rateObservationChips({
    runDate: '2026-12-05',
    source: 'sample',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(<RateObservationChipStrip model={model} />) as Tree;
  });
  expect(tree.root.findByProps({ testID: 'rate-observation-chips-status' })).toBeTruthy();
  expect(hostByTestId(tree, 'rate-observation-chips').props.accessibilityLabel)
    .toBe('Observed: 5 Dec 2026 · Sample');
});
