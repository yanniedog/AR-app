import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { cashRateSteps, MovementMix, MoverChart } from '../src/components/market/MarketCharts';
import { RateDistribution, RatePreview, rateBands } from '../src/components/rates/RateDistribution';
import { MarketBankRow } from '../src/components/market/MarketBankRow';
import { TouchTarget } from '../src/components/TouchTarget';
import type { RateRow } from '../src/types';
import { openBank } from '../src/lib/nav';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn() }));

test('cash target steps follow effective dates, retained holds and elapsed time', () => {
  const path = cashRateSteps([{ date: '2026-01-01', rate: 3.5 }, { date: '2026-01-03', rate: 4 }], {
    timezone: 'Australia/Sydney', schedule: [], decisions: [
      { date: '2026-01-02', effective: '2026-01-03', rate: 3.75, delta_bps: 25, outcome: 'hike' },
      { date: '2026-01-09', effective: null, rate: 3.75, delta_bps: 0, outcome: 'hold' },
      { date: '2026-02-01', effective: '2026-02-02', rate: 4, delta_bps: 25, outcome: 'hike' },
    ],
  }, '2026-01-09');
  expect(path?.points.map(p => [p.x, p.rate])).toEqual([[0, 3.5], [80, 3.75], [320, 3.75]]);
  expect(path?.path).toBe('M0,44H80V4H320V4');
  expect(cashRateSteps([], null, '2026-01-09')).toBeNull();
  expect(cashRateSteps([{ date: '2026-01-01', rate: 3 }, { date: '2026-01-03', rate: 3 }], null, '2026-01-03')?.path)
    .toBe('M0,24H320V24');
});

test('tapping a signed mover switches the one bank detail and opens its dated history', () => {
  let tree: any;
  const rows = [
    { provider: 'Macquarie', current: 0.063, netBps: -20, movedOn: '2026-12-04' },
    { provider: 'MoveBank', current: 0.07, netBps: 10, movedOn: '2026-12-02' },
  ];
  act(() => { tree = TestRenderer.create(<MoverChart section="Mortgage" rows={rows} days={30} />); });
  try {
    const detail = () => tree.root.findByType(MarketBankRow).props;
    expect(detail().provider).toBe('Macquarie');
    const target = tree.root.findAllByType(TouchTarget).find((item: any) => item.props.accessibilityLabel.startsWith('MoveBank'));
    act(() => target.props.onPress());
    expect(detail()).toMatchObject({ provider: 'MoveBank', tone: 'danger', value: '+10.0 bps' });
    act(() => detail().onPress());
    expect(openBank).toHaveBeenCalledWith('MoveBank', { section: 'Mortgage', date: '2026-12-02' });
  } finally { act(() => tree.unmount()); }
});

test('the mix uses unique banks, follows the numeric legend and changes tone for deposits', () => {
  const pulse = { sinceDate: '2026-12-09', banksMoved: 6, banksUp: 3, banksDown: 2, banksMixed: 1, hikes: 11, cuts: 7, mixed: 4 };
  let tree: any;
  act(() => { tree = TestRenderer.create(<MovementMix section="Mortgage" pulse={pulse} />); });
  try {
    const segments = () => tree.toJSON().children.map((child: any) => child.props.style);
    const loan = segments();
    expect(loan.map((segment: any) => segment.flex)).toEqual([3, 2, 1]);
    act(() => tree.update(<MovementMix section="Savings" pulse={pulse} />));
    expect(segments()[0].backgroundColor).toBe(loan[1].backgroundColor);
    expect(segments()[1].backgroundColor).toBe(loan[0].backgroundColor);
    expect(segments()[2]).toEqual(loan[2]);
  } finally { act(() => tree.unmount()); }
});

test('a mortgage comparison distribution excludes fallbacks and unverified quotes', () => {
  const rows = [{rate: '0.01'}, {comparison_rate: '0.065'}, {comparison_rate: '0.07'}, {comparison_rate: '0.09'}] as RateRow[];
  const props = { rows, section: 'Mortgage', mortgage: 'comparison', deposit: 'base', unverified: new WeakSet([rows[3]!]) } as const;
  const model = rateBands(props);
  expect(model).toMatchObject({ label: 'Comparison rate', count: 2, missing: 2, low: 0.065, high: 0.07 });
  expect(model.bands.map(band => band.count)).toEqual([1, 0, 0, 0, 1]);
  let tree: any;
  act(() => { tree = TestRenderer.create(<RatePreview {...props} />); });
  try {
    expect(tree.toJSON().children.map((node: any) => node.props.style.height)).toEqual([18, 0, 0, 0, 18]);
    act(() => tree.update(<RateDistribution {...props} />));
    const targets = () => tree.root.findAllByType(TouchTarget);
    expect(targets()[1].props.disabled).toBe(true);
    act(() => targets()[4].props.onPress());
    expect(targets()[4].props.accessibilityState.selected).toBe(true);
    act(() => targets()[4].props.onPress());
    expect(targets().every((button: any) => !button.props.accessibilityState.selected)).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('equal and missing observations do not manufacture a spread', () => {
  const props = { rows: [{rate: '0.042075'}, {rate: '0.042075'}] as RateRow[], section: 'TD', mortgage: 'headline', deposit: 'base', unverified: new WeakSet<RateRow>() } as const;
  expect(rateBands(props).bands).toEqual([{ low: 0.042075, high: 0.042075, count: 2 }]);
  expect(rateBands({ ...props, rows: [] }).bands).toHaveLength(0);
});
