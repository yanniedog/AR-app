import React from 'react';
import TestRenderer, { act } from 'react-test-renderer';
import { comparisonExtent, LvrBand, RateAxis, RatePair, RatePoint, rateScale, ValueBar } from '../src/components/viz/RateGraphics';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').darkTheme }));

test('the quote axis never compares different metrics, incomplete sets or ties', () => {
  const labels = ['Comparison rate', 'Comparison rate'];
  expect(comparisonExtent([0.06, 0.07], ['Comparison rate', 'Advertised rate'])).toBeNull();
  expect(comparisonExtent([0.06, null], labels)).toBeNull();
  expect(comparisonExtent([0.06, NaN], labels)).toBeNull();
  expect(comparisonExtent([0.06, 0.06], labels)).toBeNull();
  expect(comparisonExtent([0.06], labels)).toBeNull();
  expect(comparisonExtent([0, 0.01], labels)).toEqual({ low: 0, high: 0.01 });
  expect(comparisonExtent([0.064, 0.062], labels)).toEqual({ low: 0.062, high: 0.064 });
});

test('the labelled comparison plot shows the observed endpoints and gap in basis points', () => {
  let tree: any;
  const range = { low: 0.06, high: 0.06155 };
  act(() => { tree = TestRenderer.create(<><RateAxis range={range} /><RatePoint range={range} value={range.high} ink="navy" /></>); });
  try {
    expect(JSON.stringify(tree.toJSON())).toContain('15.5 bps');
    expect(JSON.stringify(tree.toJSON())).toContain('6.155%');
    const track = tree.root.findByProps({ testID: 'comparison-track' });
    expect(track.props.style.alignSelf).toBe('stretch');
    expect(tree.root.findByProps({ testID: 'comparison-point' }).props.style.left).toBe('100%');
    act(() => tree.update(<RatePoint range={range} value={range.low} ink="navy" />));
    expect(tree.root.findByProps({ testID: 'comparison-point' }).props.style.left).toBe('0%');
  } finally { act(() => tree.unmount()); }
});

test('signed length charts start at zero, including a mixed-sign series', () => {
  const scale = rateScale([-40, 0, 60])!;
  expect(scale).toEqual({ low: -40, high: 60 });
  expect(rateScale([4, 6])).toEqual({ low: 0, high: 6 });
  expect(rateScale([0, 0])).toBeNull();
  let tree: any;
  act(() => { tree = TestRenderer.create(<ValueBar scale={scale} value={-30} color="red" />); });
  try {
    expect(tree.root.findByProps({ testID: 'value-bar' }).props.style).toMatchObject({ left: '10%', width: '30%' });
    act(() => tree.update(<ValueBar scale={scale} value={60} color="green" />));
    expect(tree.root.findByProps({ testID: 'value-bar' }).props.style).toMatchObject({ left: '40%', width: '60%' });
  } finally { act(() => tree.unmount()); }
});

test('entered and matched rates keep their labels and show zero without a false gap', () => {
  let tree: any;
  act(() => { tree = TestRenderer.create(<RatePair current={0} other={0.05025} otherLabel="Matched observed rate" />); });
  try {
    const output = JSON.stringify(tree.toJSON());
    expect(output).toContain('Current entered rate · 0%');
    expect(output).toContain('Matched observed rate · 5.025%');
    expect(tree.root.findAllByProps({ testID: 'value-bar' })[0].props.style.width).toBe('0%');
  } finally { act(() => tree.unmount()); }
});

test('LVR shows only valid finite intervals on the complete percentage scale', () => {
  let tree: any;
  const band = (hi: number) => <LvrBand range={{ lo: 60, hi, inclusive: false }} label="Listed LVR" />;
  act(() => { tree = TestRenderer.create(band(80)); });
  try {
    expect(JSON.stringify(tree.toJSON())).toContain('"left":"60%","width":"20%"');
    for (const invalid of [Infinity, NaN, 101, 60, 0]) {
      act(() => tree.update(band(invalid)));
      expect(tree.toJSON()).toBeNull();
    }
  } finally { act(() => tree.unmount()); }
});
