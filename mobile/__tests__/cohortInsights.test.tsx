import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import Renderer, { act } from 'react-test-renderer';
import { rateCohorts, type DistributionInputs } from '../src/data/rateCohorts';
import { marketPulse } from '../src/data/bankInsightsQuery';
import { buildMarketChangesShareReceipt } from '../src/data/marketChangesShareReceipt';
import { MovementCalendar, movementWeeks } from '../src/components/market/MovementCalendar';
import { rateBands } from '../src/components/rates/RateDistribution';
import { CohortPlot } from '../src/components/rates/CohortPlot';
import { ProjectionSensitivity, interestSensitivity } from '../src/components/scenario/ProjectionSensitivity';
import { SegmentedControl } from '../src/components/controls';
import { TouchTarget } from '../src/components/TouchTarget';
import { ChartInk } from '../src/components/viz/ChartInk';
import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import type { LifecycleProjection } from '../src/data/projections';
import type { RateRow } from '../src/types';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));

const row = (provider: string, rate: string, term: string, extras: Partial<RateRow> = {}) =>
  ({ provider, rate, term, rate_type: 'FIXED', ...extras }) as RateRow;
const props: DistributionInputs = { rows: [
  row('A', '0.02', 'P1Y'), row('A', '0.02', 'P12M'), row('A', '0.02', 'P12M'), row('B', '0.06', 'P12M'),
  row('C', '0.05', 'P3M'), row('D', '0.09', 'P90D'), row('E', '0.07', 'P6M', { term_months: '7' }),
  row('F', '0.05', 'P9M', { currency: 'USD' }),
], unverified: new WeakSet(), section: 'TD', deposit: 'base', mortgage: 'headline' };

test('a provider with many price rows cannot dominate the bank-weighted median', () => {
  const result = rateCohorts(props);
  expect(result.excluded).toBe(2);
  expect(result.bands.map(b => b.key)).toEqual([3, 12, 'days:90']);
  expect(result.bands[1]).toMatchObject({ banks: 2, offers: 4, byOffer: { median: .02 } });
  expect(result.bands[1]?.byBank.median).toBeCloseTo(.04, 12);
  let tree: any;
  act(() => { tree = Renderer.create(<CohortPlot {...props} />); });
  try {
    act(() => tree.root.findAllByType(TouchTarget).find((n: any) => n.props.accessibilityRole === 'button' &&
      n.props.accessibilityLabel.includes('2 banks')).props.onPress());
    expect(JSON.stringify(tree.toJSON())).toContain('200.00');
    const switches = () => tree.root.findAllByType(SegmentedControl);
    act(() => switches()[1].props.onChange('byOffer'));
    expect(switches()[1].props.value).toBe('byOffer');
    act(() => switches()[0].props.onChange('days'));
    expect(JSON.stringify(tree.toJSON())).toContain('90 days');
  } finally { act(() => tree.unmount()); }
});

test('the press layer gives quartiles and distinct term medians a horizontal scale', () => {
  let tree: any;
  act(() => { tree = Renderer.create(<CohortPlot {...props} />); });
  try {
    const targets = tree.root.findAllByType(TouchTarget).filter((node: any) => node.findAllByType(ChartInk).length);
    expect(targets).toHaveLength(2);
    // Absolute children contribute no intrinsic width. A centred press
    // layer collapses their percentages to the centre on Android.
    const markers = targets.map((target: any) => {
      const press = target.findAllByType(Animated.View)[0];
      expect(StyleSheet.flatten(press.props.style)).toMatchObject({ alignItems: 'stretch', alignSelf: 'stretch' });
      const plot = target.findByType(ChartInk);
      expect(StyleSheet.flatten(plot.findByType(Animated.View).props.style).alignSelf).toBe('stretch');
      const styles = plot.findAllByType(View).map((n: any) => StyleSheet.flatten(n.props.style));
      return styles.find((style: any) => typeof style?.left === 'string' && typeof style.width === 'number').left;
    });
    expect(new Set(markers).size).toBe(2);
  } finally { act(() => tree.unmount()); }
});

test('day cohorts preserve fractional terms and reject conflicting maturities', () => {
  const rows = [row('A', '0.04', 'P7D', { term_months: 7 / 30 }),
    row('B', '0.04', 'P90D', { term_months: 12 }), row('C', '0.04', 'P45D', { term_months: 2 })];
  expect(rateCohorts({ ...props, rows }).bands.map(b => b.key)).toEqual(['days:7', 'days:45']);
  expect(rateBands(props).missing).toBe(0);
});

test('day offers stay separate from the approximate month count and from each other', () => {
  const rows = ['P1Y', 'P365D', 'P364D'].map(term => row('A', '0.04', term, { term_months: 12 }));
  expect(rateCohorts({ ...props, rows }).bands.map(b => b.key)).toEqual([12, 'days:364', 'days:365']);
});

test('comparison cohorts omit fallback, unverified numbers and mixed maturity evidence', () => {
  const first = row('A', '0.045', 'P2Y', { comparison_rate: '0.05' });
  const second = row('B', '0.05', 'P2Y', { comparison_rate: '0.084' });
  const result = rateCohorts({ ...props, mortgage: 'comparison', section: 'Mortgage',
    rows: [first, second, row('Z', '0.045', 'P2Y')], unverified: new WeakSet([second]) });
  expect(result).toMatchObject({ excluded: 2, bands: [{ key: 24, banks: 1, byOffer: { median: .05 } }] });
});

test('the repeating bank count is per calendar day with missing observations preserved', () => {
  const days = ['2026-12-13', '2026-12-15', '2026-12-16'];
  const event = (date: string, provider = 'A') => ({ section: 'Savings', date, provider, dir: 'cut' });
  const payload = { run_dates: days, eventLedgerComplete: true,
    events: [event(days[1]), event(days[1]), event(days[2]), event(days[2], 'B')] } as unknown as BankInsightsPayload;
  const weeks = movementWeeks(payload, 'Savings');
  expect(weeks).toHaveLength(4);
  expect(weeks[3]).toMatchObject({ banks: 2, repeat: 1, complete: 1 });
  expect(weeks[3]!.days.at(-2)).toMatchObject({ down: 1, complete: false });
  expect(weeks[0]!.observed).toBe(false);
  const quiet = movementWeeks({ ...payload, events: [] }, 'Savings').at(-1)!;
  expect(quiet).toMatchObject({ observed: false, complete: 1 });
  expect(quiet.days.at(-1)).toMatchObject({ known: true, up: 0, down: 0 });
  expect(quiet.days.at(-2)).toMatchObject({ known: false });
  let tree: any;
  act(() => { tree = Renderer.create(<MovementCalendar payload={payload} section="Savings" />); });
  try {
    expect(JSON.stringify(tree.toJSON())).toContain('Distinct banks');
    const targets = tree.root.findAllByType(TouchTarget);
    const weekTargets = targets.filter((node: any) => node.props.testID?.startsWith('movement-week-'));
    expect(weekTargets).toHaveLength(4);
    for (const target of weekTargets) expect(target.props.contentStyle.alignItems).toBe('stretch');
    expect(targets.at(-1).props.contentStyle.alignItems).toBe('center');
  } finally { act(() => tree.unmount()); }
});

test('an older excluded gap leaves subsequent complete weeks measurable', () => {
  const dates = ['2026-11-26', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01',
    '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05'];
  const payload: BankInsightsPayload = { schema_version: 1, banks: {}, run_date: dates[8]!, run_dates: dates,
    events: [], eventLedgerComplete: false, excludedGapEventDates: ['2026-11-28'] };
  expect(movementWeeks(payload, 'Savings').at(-1)).toMatchObject({ complete: 7, banks: 0 });
  expect(marketPulse(payload, 7, ['Savings'])).toMatchObject({ windowComplete: true, banksMoved: 0 });
  expect(marketPulse(payload, 8, ['Savings'])).toMatchObject({ windowComplete: false });
  expect(movementWeeks({ ...payload, excludedGapEventDates: [] }, 'Savings').at(-1)).toMatchObject({ complete: 0 });
});

test('the pulse, calendar and share use the same seven dates and distinct providers across a month boundary', () => {
  const dates = ['2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02',
    '2026-12-03', '2026-12-04', '2026-12-05'];
  const payload: BankInsightsPayload = { schema_version: 1, banks: {}, run_date: dates[7]!, run_dates: dates,
    eventLedgerComplete: true,
    events: [dates[0]!, dates[1]!, dates[5]!, dates[7]!, '2026-12-06'].map((date, i) => ({
      date, provider: ['Before', 'A', 'A', 'B', 'After'][i]!, section: 'Savings', dir: i === 2 ? 'hike' : 'cut',
      moved: 1, total: 2, avg_bps: i === 2 ? 5 : -5,
    })) };
  const weekly = movementWeeks(payload, 'Savings').at(-1)!;
  expect(weekly).toMatchObject({ start: dates[1], end: dates[7], complete: 7, banks: 2, repeat: 1 });
  const pulse = marketPulse(payload, 7, ['Savings']);
  expect(pulse).toMatchObject({ banksMoved: weekly.banks, banksMixed: 1, banksDown: 1, banksUp: 0, windowComplete: true });
  expect(buildMarketChangesShareReceipt(payload, 'Savings')).toMatchObject({
    pulse, windowStart: weekly.start, windowEnd: weekly.end, eventTotal: 3,
  });
});

test('sensitivity excludes historical interest and hides incomplete or zero differences', () => {
  const points = [40, 55, 65].map((projectedInterest, i) => ({
    label: 'Projected interest', annualRate: .04 + i / 100, projectedInterest, totalInterest: 100 + 2 * projectedInterest,
  }));
  const result = { ready: true, section: 'Mortgage', rateSeries: points } as unknown as LifecycleProjection;
  expect(interestSensitivity(result)?.scenarios.map(s => s.delta)).toEqual([-15, 0, 10]);
  expect(interestSensitivity({ ...result, ready: false })).toBeNull();
  expect(interestSensitivity({ ...result, rateSeries: Array(3).fill(points[0]) })).toBeNull();
  let tree: any;
  act(() => { tree = Renderer.create(<ProjectionSensitivity result={result} />); });
  try {
    const targets = tree.root.findAllByType(TouchTarget);
    for (const target of targets) expect(target.props.contentStyle.alignItems).toBe('stretch');
    act(() => targets[2].props.onPress());
    expect(JSON.stringify(tree.toJSON())).toContain('$65.00');
  } finally { act(() => tree.unmount()); }
});
