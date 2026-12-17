import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import TestRenderer, { act } from 'react-test-renderer';
import { cashRateSteps, MovementMix, MoverChart } from '../src/components/market/MarketCharts';
import { RateDistribution, RatePreview, RatePreviewSlot, rateBands } from '../src/components/rates/RateDistribution';
import { MarketBankRow } from '../src/components/market/MarketBankRow';
import { MovementCalendar } from '../src/components/market/MovementCalendar';
import { TouchTarget } from '../src/components/TouchTarget';
import type { RateRow } from '../src/types';
import { openBank } from '../src/lib/nav';
import { uiRateRangeEndpoint } from '../src/lib/uiCopy';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => false }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn() }));

test('a week with no movement evidence keeps all seven dates visibly unavailable', () => {
  const payload = { schema_version: 1, run_date: '2026-12-16', run_dates: ['2026-12-16'], banks: {}, events: [] };
  let tree: any;
  act(() => { tree = TestRenderer.create(<MovementCalendar payload={payload} section="Savings" />); });
  try {
    const dates = tree.root.findAllByType(TouchTarget);
    expect(dates).toHaveLength(7);
    for (const date of dates) expect(date.props.accessibilityLabel).toContain('Unavailable');
    expect(dates[6].props.accessibilityState.selected).toBe(true);
  } finally { act(() => tree.unmount()); }
});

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
    const columns = tree.root.findAllByType(TouchTarget).filter((item: any) => item.props.accessibilityState?.selected != null);
    for (const index of [1, 0, 1]) {
      act(() => columns[index].props.onPress());
      expect(detail().provider).toBe(rows[index].provider);
      // A delayed or interrupted native transition must never dim the quote.
      const row = tree.root.findByType(MarketBankRow);
      const quote = new Set<typeof row>(row.findAll(() => true));
      for (let node = row; node; node = node.parent) quote.add(node);
      for (const node of quote) expect(StyleSheet.flatten(node.props.style)?.opacity ?? 1).toBe(1);
    }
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
  expect(model).toMatchObject({ label: 'Comparison rate', count: 2, missing: 1, unverifiedCount: 1, low: 0.065, high: 0.07 });
  expect(model.bands.map(band => band.count)).toEqual([1, 0, 0, 0, 1]);
  let tree: any;
  const open = jest.fn();
  act(() => { tree = TestRenderer.create(<RatePreview {...props} onPress={open} />); });
  try {
    expect(JSON.stringify(tree.toJSON())).toContain('Comparison rate · 2 / 4');
    expect(JSON.stringify(tree.toJSON())).toContain('Unverified · 1');
    const preview = tree.root.findByProps({ testID: 'rate-preview-bars' });
    expect(preview.props.children.map((node: any) => node.props.style.height)).toEqual([30, ...Array(10).fill(0), 30]);
    act(() => tree.root.findByType(TouchTarget).props.onPress());
    expect(open).toHaveBeenCalledTimes(1);
    act(() => tree.update(<RateDistribution {...props} />));
    expect(JSON.stringify(tree.toJSON())).toContain('Unavailable · 1');
    expect(JSON.stringify(tree.toJSON())).toContain('Unverified · 1');
    const targets = () => tree.root.findAllByType(TouchTarget);
    expect(targets()[1].props.disabled).toBe(true);
    act(() => targets()[4].props.onPress());
    expect(targets()[4].props.accessibilityState.selected).toBe(true);
    act(() => targets()[4].props.onPress());
    expect(targets().every((button: any) => !button.props.accessibilityState.selected)).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('a settled search replaces the preview immediately without replaying an entrance animation', () => {
  const rows = [{ rate: '0.01' }, { rate: '0.02' }, { rate: '0.04' }] as RateRow[];
  const props = { section: 'Savings', mortgage: 'comparison', deposit: 'base', unverified: new WeakSet<RateRow>(), onPress: jest.fn() } as const;
  const timing = jest.spyOn(Animated, 'timing');
  let tree: any;
  try {
    act(() => { tree = TestRenderer.create(<RatePreview {...props} rows={rows} />); });
    expect(tree.root.findByType(TouchTarget).props.accessibilityLabel).toContain('3 rates');
    // Pending queries withhold the prior population while the keyboard animates.
    act(() => tree.update(null));
    timing.mockClear();
    act(() => tree.update(<RatePreview {...props} rows={rows.slice(1)} />));
    expect(tree.root.findByType(TouchTarget).props.accessibilityLabel).toContain('2 rates');
    const bars = tree.root.findByProps({ testID: 'rate-preview-bars' });
    expect(bars.props.children.map((bar: any) => bar.props.style.height)).toEqual([30, ...Array(10).fill(0), 30]);
    expect(timing).not.toHaveBeenCalled();
  } finally {
    timing.mockRestore();
    act(() => tree?.unmount());
  }
});

test.each([
  ['Mortgage', 360, 1, 94], ['Mortgage', 360, 2, 214], ['Mortgage', 300, 2, 294],
  ['Savings', 360, 1, 53], ['Savings', 360, 2, 214], ['TD', 360, 1, 53], ['TD', 300, 1, 114],
] as const)(
  '%s quote targets stay below a stable preview at width %i and text scale %i',
  (section, width, fontScale, minHeight) => {
    const rows = Array.from({ length: 1198 }, (_, i) => ({ comparison_rate: i ? '0.1047' : '0.0599',
      rate: i ? '0.0580' : '0.0415', ribbon_deposit_kind: 'base' })) as RateRow[];
    const distribution = { rows, section, mortgage: 'comparison', deposit: 'base',
      unverified: new WeakSet(rows.slice(176)) } as const;
    const shared = { section, width, fontScale, onPress: jest.fn() };
    let tree: any;
    act(() => { tree = TestRenderer.create(<RatePreviewSlot {...shared} distribution={null} updating />); });
    try {
      const pending = tree.root.findByProps({ testID: 'rate-preview-placeholder' });
      expect(pending.props.style.minHeight).toBe(minHeight);
      expect(tree.root.findAllByType(TouchTarget)).toHaveLength(0);
      act(() => tree.update(<RatePreviewSlot {...shared} distribution={distribution} updating={false} />));
      const preview = tree.root.findByType(TouchTarget);
      expect(preview.props.style.minHeight).toBe(minHeight);
      expect(preview.props.style.height).toBeUndefined();
      expect(preview.props.contentStyle.flexDirection).toBe(width >= 320 * fontScale ? 'row' : 'column');
      expect(preview.props.accessibilityLabel).toContain(section === 'Mortgage' ? '176 rates' : '1,198 rates');
    } finally { act(() => tree.unmount()); }
  },
);

test('signed normalized endpoints keep the unit and published precision', () => {
  expect(uiRateRangeEndpoint(-1.234567)).toBe('-123.4567%');
  expect(uiRateRangeEndpoint(-0.003125)).toBe('-0.3125%');
  expect(uiRateRangeEndpoint(0.042075)).toBe('4.2075%');
  expect(uiRateRangeEndpoint(0)).toBe('0%');
});

test('quartiles use the same verified population and the compact range stays linear', () => {
  const rows = ['0.02', '0.03', '0.04', '0.05', '0.14'].map(comparison_rate => ({ comparison_rate })) as RateRow[];
  const props = { rows, section: 'Mortgage', mortgage: 'comparison', deposit: 'base', unverified: new WeakSet([rows[4]!]) } as const;
  const q = rateBands(props).quartiles!;
  expect(q.q1).toBeCloseTo(.0275);
  expect(q.median).toBeCloseTo(.035);
  expect(q.q3).toBeCloseTo(.0425);
  expect(rateBands(props, 12).quartiles).toBeNull();
});

test('missing ongoing Savings rates stay unavailable even with no chartable rates', () => {
  const rows = [{rate: '0.055', ribbon_deposit_kind: 'bonus'}] as RateRow[];
  const props = { rows, section: 'Savings', mortgage: 'headline', deposit: 'base', unverified: new WeakSet(rows) } as const;
  expect(rateBands(props)).toMatchObject({ count: 0, missing: 1, unverifiedCount: 0 });
  expect(rateBands({ ...props, deposit: 'max' })).toMatchObject({ count: 1, missing: 0, unverifiedCount: 0 });
  let tree: any;
  act(() => { tree = TestRenderer.create(<RateDistribution {...props} />); });
  try {
    expect(JSON.stringify(tree.toJSON())).toContain('Unavailable · 1');
    expect(JSON.stringify(tree.toJSON())).not.toMatch(/Unverified|Infinity|NaN/);
    expect(tree.root.findAllByType(TouchTarget)).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test('equal and missing observations do not manufacture a spread', () => {
  const props = { rows: [{rate: '0.042075'}, {rate: '0.042075'}] as RateRow[], section: 'TD', mortgage: 'headline', deposit: 'base', unverified: new WeakSet<RateRow>() } as const;
  expect(rateBands(props).bands).toEqual([{ low: 0.042075, high: 0.042075, count: 2 }]);
  expect(rateBands({ ...props, rows: [] }).bands).toHaveLength(0);
});
