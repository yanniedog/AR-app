import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { ProductPersistence } from '../src/components/product/ProductSignals';
import { CashRateTrace } from '../src/components/market/MarketCharts';
import { productPersistence, productSpread } from '../src/data/productSignals';
import { grossDifference, switchEstimate } from '../src/data/savingsDecisions';
import type { RateRow } from '../src/types';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/components/BankAvatar', () => ({ BankAvatar: 'BankAvatar' }));
jest.mock('../src/lib/nav', () => ({ openBank: jest.fn() }));

test('only authentic peer quotes from the same rate family set the marker scale', () => {
  const row = { product_key: 'k', provider: 'A', rate_type: 'VARIABLE', rate: '0.04' } as RateRow;
  const rows = [row, { ...row, rate: '0.02' }, { ...row, rate: '0.05' },
    { ...row, currency: 'NZD', rate: '0.17' }, { ...row, rate_type: 'BONUS', rate: '0.31' },
    { ...row, rate: '0.19', balance_scope_evidence: {} }] as RateRow[];
  const scale = productSpread(rows, row, row.rate)!;
  expect(scale).toMatchObject({ low: .02, high: .05, count: 3, marks: [0, 53, 80] });
  expect(scale.position).toBeCloseTo(2 / 3);
  expect(productSpread(rows, { ...row }, row.rate)).toBeNull();
  expect(productSpread(rows, row, .05)).toBeNull();
  expect(productSpread([row, { ...row }], row, row.rate)).toBeNull();
});

const through = '2028-03-02';
const values = {
  '2028-01-01': .2, '2028-02-27': .04, '2028-02-28': null, '2028-02-29': .05,
  '2028-03-01': .04, '2028-03-02': .04, '2028-03-03': .01,
};
test('a gap breaks stability and no change is assigned across unobserved dates', () => {
  expect(productPersistence(values, through, .04)).toMatchObject({ same: 3, run: 2, changes: 1, count: 4, low: .04, high: .05 });
  expect(productPersistence({ ...values, '2028-03-01': null }, through, .04)).toMatchObject({ changes: 0, run: 1 });
  expect(productPersistence(values, through, .06)).toBeNull();
  expect(productPersistence(values, '2027-02-29', .05)).toBeNull();
  expect(productPersistence({ [through]: .04 }, through, .04)).toBeNull();
});

test('scrub a real gap and select an effective cash-rate date using touch and accessibility', () => {
  let tree: any;
  act(() => { tree = TestRenderer.create(<ProductPersistence values={values} current={.04} through={through} />); });
  const target = () => tree.root.findAllByProps({ accessibilityRole: 'adjustable' })[0].props;
  const tap = (x: number) => {
    act(() => target().onLayout({ nativeEvent: { layout: { width: 280 } } }));
    act(() => target().onTouchEnd({ nativeEvent: { changedTouches: [{ locationX: x }] } }));
  };
  try {
    tap(245);
    expect(target().accessibilityValue.text).toContain('Unavailable');
    act(() => target().onAccessibilityAction({ nativeEvent: { actionName: 'increment' } }));
    expect(target().accessibilityValue.text).toContain('5.00%');
    const history = [{ date: '2028-02-29', rate: 4 }, { date: '2028-03-01', rate: 4.25 }, { date: through, rate: 4.5 }];
    act(() => tree.update(<CashRateTrace history={history} calendar={null} through={through} />));
    expect(target().accessibilityValue.text).toContain('+50.0 bps');
    tap(140);
    expect(target().accessibilityValue.text).toContain('+25.0 bps');
    const finger = (x: number, y: number) => ({ nativeEvent: { touches: [{ locationX: x, locationY: y }] } });
    act(() => {
      target().onTouchStart(finger(140, 25));
      target().onTouchMove(finger(270, 27));
      target().onTouchEnd({ nativeEvent: { changedTouches: [{ locationX: 270 }] } });
    });
    expect(target().accessibilityValue.text).toContain('0.0 bps');
    act(() => {
      target().onTouchStart(finger(265, 4));
      target().onTouchMove(finger(260, 90));
      target().onTouchEnd({ nativeEvent: { changedTouches: [{ locationX: 2 }] } });
    });
    expect(target().accessibilityValue.text).toContain('0.0 bps');
    tap(140);
    act(() => target().onAccessibilityAction({ nativeEvent: { actionName: 'decrement' } }));
    expect(target().accessibilityValue.text).toContain('+50.0 bps');
  } finally { act(() => tree.unmount()); }
});

test('the gross chart never implies zero expenses and the one-off budget includes delay and fee changes', () => {
  const inputs = { balance: '10000', current: '4', target: '5', open: '', move: '', forfeit: '0', switchFee: '', close: '',
    oldMonthly: '', newMonthly: '', lostDays: '' };
  expect(grossDifference(inputs)).toMatchObject({ keep: 40000, move: 50000 });
  expect(switchEstimate(inputs)).toBeNull();
  expect(grossDifference({ ...inputs, target: '' })).toBeNull();
  const result = switchEstimate({ ...inputs, open: '5', move: '2', switchFee: '12', close: '4',
    oldMonthly: '2', newMonthly: '3', lostDays: '1' })!;
  expect(result.headroom).toBe(8663);
  expect(result.net).toBe(result.headroom - 2300);
});
