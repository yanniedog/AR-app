import React from 'react';
import Renderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { MissedBonusChart } from '../src/components/viz/MissedBonusChart';
import { Fact, money } from '../src/components/viz/DecisionGraphics';
import { TouchTarget } from '../src/components/TouchTarget';
import { missedBonusRange, switchEstimate } from '../src/data/savingsDecisions';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));

const values = { balance: '10000', current: '4', target: '5', oldMonthly: '1', newMonthly: '2',
  open: '10', move: '5', forfeit: '0', switchFee: '7', close: '3', lostDays: '2' };

test('every bound matches the extremes of all 4096 monthly outcomes with delay and charges', () => {
  const { range, possible, certain } = missedBonusRange(values, '1')!;
  const cases = Array.from({ length: 13 }, () => [] as number[]);
  for (let m = 0; m < 4096; m++) {
    let missed = 0, hundredthDays = 0;
    for (let i = 0; i < 12; i++) {
      const firstDay = Math.max(2, Math.round(i * 365 / 12));
      const end = Math.round((i + 1) * 365 / 12);
      const lost = (m & (1 << i)) !== 0;
      if (lost) missed++;
      hundredthDays += (end - firstDay) * (lost ? 1 : 5);
    }
    cases[missed]!.push(Math.round(10000 * hundredthDays / 365) - 40000 - 2500 - 1200);
  }
  expect(range).toEqual(cases.map(results => ({ low: Math.min(...results), high: Math.max(...results) })));
  expect(range[0]?.low).toBe(switchEstimate(values)?.net);
  expect(range[12]?.high).toBe(switchEstimate({ ...values, target: '1' })?.net);
  expect(possible).toBe(2);
  expect(certain).toBe(2);
});

test('unavailable and invalid assumptions never imply zero, and partial years keep the full cost', () => {
  for (const bad of ['', 'x', '6', '-1']) expect(missedBonusRange(values, bad)).toBeNull();
  expect(missedBonusRange({ ...values, close: '' }, '1')).toBeNull();
  const flat = missedBonusRange(values, '5')!;
  expect(flat.possible).toBe(-1);
  expect(flat.certain).toBe(-1);
  const delay = missedBonusRange({ ...values, lostDays: '365' }, '0')!;
  expect(delay.range.every(row => row.low === -43700 && row.high === -43700)).toBe(true);
  expect(delay.possible).toBe(0);
  expect(missedBonusRange({ ...values, lostDays: '40', close: '0' }, '1')?.range[1]?.high)
    .toBe(switchEstimate({ ...values, lostDays: '40', close: '0' })?.net);
});

test('user can inspect the earlier missed month and return to the loss point', () => {
  const model = missedBonusRange(values, '1')!;
  type Node = { props: Record<string, any> };
  type Tree = ReactTestRenderer & { root: { findAllByType(type: unknown): Node[] } };
  let tree!: Tree;
  act(() => { tree = Renderer.create(<MissedBonusChart model={model} />) as Tree; });
  try {
    const result = () => tree.root.findAllByType(Fact)[0]!.props.result;
    const step = (id: string) => act(() => tree.root.findAllByType(TouchTarget)
      .find(t => t.props.testID === id)!.props.onPress());
    expect(result()).toContain(money(model.range[2]!.low));
    step('fewer-missed');
    expect(result()).toContain(money(model.range[1]!.high));
    step('more-missed');
    expect(result()).toContain(money(model.range[2]!.low));
  } finally { act(() => tree.unmount()); }
});
