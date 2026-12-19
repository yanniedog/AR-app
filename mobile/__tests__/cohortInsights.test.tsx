import React from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import Renderer, { act } from 'react-test-renderer';
import { matchedTerms, mostCoveredTerms, rateCohorts, type DistributionInputs } from '../src/data/rateCohorts';
import { behaviourPlot, PassThroughTrack, TimingSummary } from '../src/components/passthrough/BehaviourPlot';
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

test('same-bank differences keep the selected term first when unmatched banks reverse the market gap', () => {
  const rows = [
    row('A', '0.04', 'P12M'), row('A', '0.06', 'P1Y'), row('A', '0.05', 'P24M'),
    row('B', '0.051', 'P12M'), row('B', '0.045', 'P2Y'),
    row('C', '0.047', 'P12M'), row('C', '0.044', 'P24M'),
    row('D', '0.043', 'P12M'), row('D', '0.047', 'P24M'),
    row('E', '0.01', 'P12M'), row('F', '0.02', 'P12M'),
    row('G', '0.09', 'P24M'), row('H', '0.08', 'P24M'),
    row('E', '0.09', 'P24M', { product_name: 'Term Deposit USD' }),
    row('F', '0.09', 'P24M', { term_months: '23' }),
    row('A', '0.07', 'P365D'), row('B', '0.08', 'P365D'),
    row('A', '0.04', 'P364D'), row('A', '0.04', 'P364D - P365D'),
    row('A', '0.04', 'P366D - P370D'), row('I', '0.09', 'P36M'),
  ];
  const { bands } = rateCohorts({ ...props, rows });
  expect(bands[0]!.byBank.median).toBeLessThan(bands[1]!.byBank.median);
  expect(matchedTerms(bands[0]!, bands)).toEqual([{ key: 24, banks: 4, higher: 2, equal: 1, lower: 1, medianBps: 15 }]);
  expect(matchedTerms(bands[1]!, bands)).toEqual([{ key: 12, banks: 4, higher: 1, equal: 1, lower: 2, medianBps: -15 }]);
  expect(matchedTerms(bands[2]!, bands)).toEqual([]);
  expect(matchedTerms(bands[3]!, bands)).toEqual([{ key: 'days:365', banks: 1, higher: 0, equal: 0, lower: 1, medianBps: -300 }]);
  expect(matchedTerms(bands[5]!, bands)).toEqual([]);
  let tree: any;
  act(() => { tree = Renderer.create(<CohortPlot {...props} rows={rows} />); });
  try {
    const controls = () => tree.root.findAllByType(SegmentedControl);
    const paired = () => tree.root.findAllByProps({ testID: 'same-bank-terms' });
    const label = () => paired()[0].findAll((node: any) => node.props.accessibilityLabel?.includes('vs '))[0].props.accessibilityLabel;
    expect(label()).toContain('12 months vs 24 months · 4 banks · Median difference +15.00 bps · Higher 2 · Equal 1 · Lower 1');
    act(() => tree.root.findAllByType(TouchTarget).find((node: any) =>
      node.props.accessibilityLabel?.startsWith('24 months')).props.onPress());
    expect(label()).toContain('24 months vs 12 months · 4 banks · Median difference −15.00 bps');
    act(() => controls()[1].props.onChange('byOffer'));
    expect(paired()).toHaveLength(0);
    act(() => controls()[1].props.onChange('byBank'));
    act(() => controls()[0].props.onChange('days'));
    expect(label()).toContain('364 days vs 365 days · 1 bank');
    act(() => controls()[0].props.onChange('ranges'));
    expect(paired()).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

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
    expect(result.foreign).toBe(1);
    const rendered = JSON.stringify(tree.toJSON());
    expect(rendered).toContain('200.00');
    expect(rendered).toContain('Not grouped · 1');
    expect(rendered).toContain('Excluded · Currency · 1');
    const markers = () => ['byBank', 'byOffer'].map(basis =>
      StyleSheet.flatten(tree.root.findByProps({ testID: 'cohort-marker-' + basis }).props.style).left);
    const positions = markers();
    // Fixture shared axis across all bands: low = 0.02 (P1Y/P12M A), high = 0.09 (P90D D).
    const expectedAt = (value: number) => ((value - 0.02) * 100) / (0.09 - 0.02);
    expect(positions[0]).toMatch(/%$/);
    expect(positions[1]).toMatch(/%$/);
    expect(parseFloat(positions[0])).toBeCloseTo(expectedAt(0.04), 6);
    expect(parseFloat(positions[1])).toBeCloseTo(expectedAt(0.02), 6);
    const switches = () => tree.root.findAllByType(SegmentedControl);
    act(() => switches()[1].props.onChange('byOffer'));
    expect(switches()[1].props.value).toBe('byOffer');
    expect(markers()).toEqual(positions);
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

test('padded term digits are quantities only when the original evidence agrees', () => {
  const rows = [row('A', '0.05', 'P07M', { term_months: '7' }), row('B', '0.04', 'P7M'),
    row('C', '0.05', 'P08M', { term_months: '08' }), row('D', '0.04', 'P01Y', { term_months: 12 }),
    row('E', '0.04', 'P090D', { term_months: 3 }), row('X', '0.04', 'P08M', { term_months: 7 }),
    ...['P00M', 'P000D', 'P0Y', 'P07M0D', '07M', 'P7M extra', 'P-7M', 'P7.0M'].map(term => row('X', '0.04', term)),
    row('X', '0.04', '', { term_months: '00' })];
  const result = rateCohorts({ ...props, rows });
  expect(result.assigned).toBe(5);
  expect(result.bands.map(b => [b.key, b.banks])).toEqual([[7, 2], [8, 1], [12, 1], ['days:90', 1]]);
  expect(rows[0].term).toBe('P07M');
});

test('both charts keep foreign deposits out even when the currency column is empty or contradictory', () => {
  const rows = [
    row('Bank of China', '0.04', 'P1Y', { product_name: 'Term Deposit AUD 12M' }),
    row('A', '0.06', 'P12M', { product_name: 'USD Term Deposit (Monthly)' }),
    row('B', '0.05', 'P12M', { product_name: 'GBP Term Deposit', currency: 'AUD' }),
    row('C', '0.03', 'Term Deposit CNY 12M'), row('D', '0.01', 'P1Y', { currency: 'JPY' }),
    row('E', '0.01', 'P1Y', { product_name: 'Foreign Currency Account (Retail)' }),
    row('F', '0.02', 'P1Y', { product_name: 'Housing Deposit' }),
  ];
  for (const bins of [5, 12] as const)
    expect(rateBands({ ...props, rows }, bins)).toMatchObject({ count: 2, foreign: 5, missing: 0, low: 0.02, high: 0.04 });
  expect(rateCohorts({ ...props, rows })).toMatchObject({ assigned: 2, foreign: 5, excluded: 5, bands: [{ key: 12, banks: 2 }] });
});

test('a named AUD term must match a direct term field and agree with any month count', () => {
  const name = 'Term Deposit AUD 3M';
  const direct = row('A', '0.04', name, { product_name: name });
  const rows = [direct, { ...direct, term: name + ', rate apply for balance 5000 AUD and 4,999,999.99' },
    { ...direct, product_name: 'Term Deposit AUD 6M' }, { ...direct, term_months: 4 },
    { ...direct, term: undefined }, { ...direct, term: name + ', rollover to 6M' },
    { ...direct, term: 'P45D - P21D' }, { ...direct, product_name: '', term_months: 3 }];
  expect(rateCohorts({ ...props, rows })).toMatchObject({ assigned: 2, excluded: 6, bands: [{ key: 3, banks: 1 }] });
  expect(rateCohorts({ ...props, section: 'Mortgage', rows: [direct] }).bands).toEqual([]);
});

test('term ranges are independent intervals with no synthetic day quotes or month conversions', () => {
  const rows = [
    row('A', '0.01', 'P21D - P45D'), row('A', '0.02', 'P021D–P045D'), row('B', '0.04', 'P21D - P44D'),
    row('A', '0.04', 'P30D'), row('B', '0.04', 'P1M'),
    row('C', '0.05', 'P0D - P31D'), row('C', '0.05', 'P3D - P3D'),
    row('C', '0.05', 'P21D - P45D', { term_months: 1 }), row('C', '0.05', 'P1M - P45D'),
  ];
  const result = rateCohorts({ ...props, rows });
  expect(result.bands.map(b => [b.key, b.offers])).toEqual([[1, 1], ['days:30', 1], ['range:21:44', 1], ['range:21:45', 2]]);
  expect(result.assigned).toBe(5);
  let tree: any;
  act(() => { tree = Renderer.create(<CohortPlot {...props} rows={rows} />); });
  try {
    const units = tree.root.findAllByType(SegmentedControl)[0];
    expect(units.props.options.map((o: any) => o.label)).toEqual(['Months', 'Days', 'Day ranges']);
    act(() => units.props.onChange('ranges'));
    const labels = tree.root.findAllByType(TouchTarget).map((n: any) => n.props.accessibilityLabel);
    expect(labels.some((label: string) => label?.includes('21 – 45 days') && label.includes('1 bank · 2 rates'))).toBe(true);
    expect(labels.some((label: string) => label?.includes('30 days'))).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('the overview counts distinct banks and keeps a selected term on its original page', () => {
  const rows = [1, 2, 3, 6, 9, 12, 24, 36].flatMap(term => [row('A', '0.02', 'P' + term + 'M'),
    row(term <= 2 ? 'A' : 'B', '0.06', 'P' + term + 'M')]);
  for (let i = 0; i < 15; i++) rows.push(row('A', '0.08', 'P1M'));
  const { bands } = rateCohorts({ ...props, rows });
  expect(mostCoveredTerms(bands, 6).map(t => t.key)).toEqual([3, 6, 9, 12, 24, 36]);
  expect(mostCoveredTerms(bands, 2).map(t => t.key)).toEqual([3, 6]);
  expect(bands[0].key).toBe(1);
  let tree: any;
  act(() => { tree = Renderer.create(<CohortPlot {...props} rows={rows} />); });
  try {
    const controls = () => tree.root.findAllByType(SegmentedControl);
    const buttons = () => tree.root.findAllByType(TouchTarget).filter((node: any) =>
      node.props.accessibilityLabel?.includes('Middle 50%'));
    expect(buttons()).toHaveLength(6);
    expect(controls()[1].props.value).toBe('most');
    act(() => buttons()[4].props.onPress());
    const comparison = () => tree.root.findByProps({ testID: 'same-bank-terms' })
      .findAll((node: any) => node.props.accessibilityLabel?.includes('vs '))
      .map((node: any) => node.props.accessibilityLabel).join(' ');
    expect(comparison()).toContain('24 months vs 36 months');
    expect(comparison()).not.toContain('24 months vs 2 months');
    act(() => controls()[1].props.onChange('all'));
    expect(buttons()).toHaveLength(2);
    expect(buttons()[0].props.accessibilityLabel).toContain('24 months');
    expect(buttons()[0].props.accessibilityState.selected).toBe(true);
    act(() => controls()[1].props.onChange('most'));
    expect(buttons()[4].props.accessibilityState.selected).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('time shares keep unranked banks and the shared scale preserves reversals and overshoots', () => {
  const plot = behaviourPlot([{ days: 0, percent: 150 }, { days: 0.5, percent: 100 },
    { days: null, percent: -50 }, { days: null, percent: 0 }]);
  expect(plot).toMatchObject({ total: 4, same: 1, later: 1, unranked: 2, zero: 25, full: 75 });
  let tree: any;
  act(() => { tree = Renderer.create(<><TimingSummary plot={plot} /><PassThroughTrack plot={plot} percent={-50} /></>); });
  try {
    expect(tree.root.findByProps({ accessibilityLabel: 'Unranked · 2 of 4 banks' })).toBeDefined();
    const track = (id: string) => StyleSheet.flatten(tree.root.findByProps({ testID: id }).props.style);
    expect(track('full-pass-through').left).toBe('75%');
    expect(track('pass-through-bar')).toMatchObject({ left: '0%', width: '25%' });
    act(() => tree.update(<PassThroughTrack plot={plot} percent={150} />));
    expect(track('full-pass-through').left).toBe('75%');
    expect(track('pass-through-bar')).toMatchObject({ left: '25%', width: '75%' });
    act(() => tree.update(<TimingSummary plot={behaviourPlot([])} />));
    expect(tree.toJSON()).toBeNull();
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
    const card = StyleSheet.flatten(tree.root.findByProps({ testID: 'market-calendar' }).props.style);
    const strip = StyleSheet.flatten(tree.root.findByType(ScrollView).props.style);
    const width = 360 - 2 * (16 + card.marginHorizontal + card.paddingHorizontal + strip.marginHorizontal);
    const dayButtons = () => tree.root.findAllByType(TouchTarget).filter((target: any) => !target.props.testID);
    const days = dayButtons();
    expect(days).toHaveLength(7);
    expect(days.every((target: any) => target.props.style.minWidth >= 48)).toBe(true);
    expect(days.reduce((total: number, target: any) => total + target.props.style.minWidth, 0)).toBeLessThanOrEqual(width);
    expect(days[0].props.accessibilityState.selected).toBe(false);
    expect(days[6].props.accessibilityState.selected).toBe(true);
    act(() => dayButtons()[0].props.onPress());
    expect(dayButtons()[0].props.accessibilityState.selected).toBe(true);
    expect(dayButtons()[6].props.accessibilityState.selected).toBe(false);
    expect(dayButtons()[0].props.accessibilityLabel).toContain('10 Dec 2026');
    expect(tree.root.findByProps({ accessibilityLiveRegion: 'polite' }).props.children)
      .toBe(dayButtons()[0].props.accessibilityLabel);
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
