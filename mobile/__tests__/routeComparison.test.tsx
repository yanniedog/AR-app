import React from 'react';
import Renderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { RouteComparison } from '../src/components/viz/RouteComparison';
import { Fact } from '../src/components/viz/DecisionGraphics';
import { TouchTarget } from '../src/components/TouchTarget';
import { bestCycle, type BonusStop } from '../src/data/savingsDecisions';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));

const a: BonusStop = { key: 'a', bank: 'gsb', minimum: 200000, cap: 10000000,
  balance: 2000000, bonus: 5000, costs: 0, lag: 0, early: true, confirmed: true };
const b: BonusStop = { ...a, key: 'b', bank: 'boq', minimum: 100000, balance: 1000000, lag: 1, early: false };
const input = { reserve: 200000, limit: 200000, fee: 100, days: 2, reserveRate: 4000 };
const asOf = '2026-12-16';

test('only the best feasible route at each effort level appears, with no transfer as the floor', () => {
  const result = bestCycle([b, a], input, asOf)!;
  expect(result.alternatives.map(r => [r.legs, r.net])).toEqual([[2, 8205], [3, 11897]]);
  expect(result.best?.legs).toBe(3);
  expect(bestCycle([a,b], { ...input, days: 12 }, asOf)?.alternatives.map(r => r.legs)).toEqual([2]);
  expect(bestCycle([a,b], { ...input, days: 16 }, asOf)?.alternatives).toEqual([]);
  expect(bestCycle([a,b], { ...input, fee: 5000 }, asOf)?.keep).toBe(true);
  const tie = bestCycle([a, { ...b, costs: 3692 }], input, asOf)!;
  expect(tie.alternatives.map(r => r.net)).toEqual([8205, 8205]);
  expect(tie.best?.legs).toBe(2);
});

test('inspecting the cheaper route reveals opportunity cost without changing the recommendation', () => {
  const result = bestCycle([a,b], input, asOf)!;
  type Node = { props: Record<string, any> };
  type Tree = ReactTestRenderer & { root: { findAllByType(type: unknown): Node[] } };
  let tree!: Tree;
  act(() => { tree = Renderer.create(<RouteComparison result={result} />) as Tree; });
  try {
    const pick = (n: number) => act(() => tree.root.findAllByType(TouchTarget)
      .find(node => node.props.testID === 'route-count-' + n)!.props.onPress());
    const gap = () => tree.root.findAllByType(Fact).find(node => node.props.label === 'Difference from highest net')!.props.result;
    expect(gap()).toBe('$0.00');
    for (const target of tree.root.findAllByType(TouchTarget)) {
      expect(target.props.contentStyle.alignItems).toBe('stretch');
    }
    pick(2);
    expect(gap()).toContain('36.92');
    pick(0);
    expect(gap()).toContain('118.97');
    expect(result.best?.legs).toBe(3);
  } finally { act(() => tree.unmount()); }
});
