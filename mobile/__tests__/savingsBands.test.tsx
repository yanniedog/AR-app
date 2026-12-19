import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { ProductSpread } from '../src/components/product/ProductSignals';
import { BonusMeasures } from '../src/components/product/BonusMeasures';
import { savingsBands } from '../src/data/savingsBands';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { revisionManifest } from '../testUtils/payloadRevision';
import type { CorePayload, DetailsPayload, ProductDetail, RateRow } from '../src/types';

jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));

// Bank First GET /cds-au/v1/banking/products/{id}, x-v 7, observed 18 Dec 2026.
// Original 7,877 bytes projected with AR-local b3790d16. Test transport only.
const id = 'f1d7c8a4-9e63-4b2f-8a71-c5e904d2b6ef';
const key = 'Bank First|' + id + '|TRANS_AND_SAVINGS_ACCOUNTS|Strong Start Saver';
const sourceSha256 = '0952d749e7a3eb45c88f3b1729de0583fff2b8b15074b4b7b6df3086c33992df';
const empty = { applicabilityConditions: [] };
function bank() {
  return {
    offerEvidence: { schemaVersion: 2, sourceSha256, path: '/data/depositRates', count: 2, entries: [
      [0, [249, '0.059', 'PERIODIC', 'P1M', 'P1D', null, 'VARIABLE'], 3, [
        [0, 27, '0.01', '49999.99', 'DOLLAR', 'PER_TIER'],
        [1, 27, '50000.00', '149999.99', 'DOLLAR', 'PER_TIER'],
        [2, 27, '150000.00', '249999.99', 'DOLLAR', 'PER_TIER'],
      ]],
      [1, [249, '0.0475', 'PERIODIC', 'P1M', 'P1D', null, 'VARIABLE'], 2, [
        [0, 27, '250000.00', '999999.99', 'DOLLAR', 'PER_TIER'],
        [1, 25, '1000000.00', 'DOLLAR', 'PER_TIER'],
      ]],
    ] },
    offerTerms: { schemaVersion: 1, sourceSha256, values: [[empty, [empty, empty, empty]], [empty, [empty, empty]]], slots: [0, 1] },
  };
}

function fixture(detail: object = bank(), edit?: (rows: RateRow[]) => void) {
  const manifest = { ...revisionManifest(1), run_date: '2026-12-18' };
  const base = { provider: 'Bank First', product_id: id, product_key: key, product_name: 'Strong Start Saver',
    account_class: 'standard', rate_type: 'VARIABLE', ribbon_deposit_kind: 'base' };
  const rows: RateRow[] = [
    { ...base, rate_index: 1, rate: '0.059', balance_min: '0.01', balance_max: '49999.99' },
    { ...base, rate_index: 2, rate: '0.0475', balance_min: '250000', balance_max: '999999.99' },
  ];
  edit?.(rows);
  const ribbon = { counts: { rates: 0, products: 0, providers: 0 }, range: { min: null, max: null, mean: null, median: null }, providers: [] };
  const input: CorePayload = { schema_version: 1, run_date: manifest.run_date, brands: {}, rba: [],
    sections: { Savings: { rates: rows, ribbon }, Mortgage: { rates: [], ribbon }, TD: { rates: [], ribbon } } };
  const { core, integrity: coreIntegrity } = normalizeCoreWithIntegrity(input, { coreSha256: manifest.files.core.sha256 });
  const details: DetailsPayload = { schema_version: 1, run_date: input.run_date, products: { [key]: detail as ProductDetail } };
  bindVerifiedDetails(details, manifest.files.details.sha256);
  const context = { core, coreIntegrity, details, manifest };
  return { rows, context, read: (i = 0) => savingsBands(context, rows[i]!, rows[i]!.rate) };
}

test('one exported rate can cover three distinct marginal bands, without creating extra quotes', () => {
  const { rows, read } = fixture();
  const data = read(1)!;
  expect(data).toMatchObject({ original: true, count: 5, start: 3, peak: .059 });
  expect(data.bands.map(b => [b.low, b.high, b.price?.rate])).toEqual([
    [1, 4999999, '0.059'], [5000000, 14999999, '0.059'], [15000000, 24999999, '0.059'],
    [25000000, 99999999, '0.0475'], [100000000, null, '0.0475'],
  ]);
  expect(rows).toHaveLength(2);
  expect(read()!.bands.every(b => b.price?.method === 'PER_TIER')).toBe(true);
});

test('legacy intervals preserve the unlisted middle and never fill it or extrapolate a top tier', () => {
  const { read } = fixture({});
  expect(read()).toMatchObject({ original: false, count: 2, start: 0,
    bands: [{ high: 4999999 }, { low: 5000000, high: 24999999, price: null }, { high: 99999999 }] });
  expect(read(1)!.start).toBe(2);
  const zero = fixture({}, rows => { rows[0]!.rate = '0'; });
  expect(zero.read()!.bands[0]!.price?.rate).toBe('0');
});

test('consecutive whole-dollar exports retain the two original ends without creating a fractional tier', () => {
  const f = fixture({}, rows => { rows[0]!.balance_max = '249999'; });
  expect(f.read()?.bands.map(b => [b.low, b.high])).toEqual([[1, 24999900], [25000000, 99999999]]);
});

test('source mutations, mixed editions, disconnected rows and stale rates cannot supply a chart', () => {
  const detail = bank();
  const { context, rows, read } = fixture(detail);
  const row = rows[0]!;
  expect(savingsBands(context, { ...row }, row.rate)).toBeNull();
  expect(savingsBands(context, row, '0.05')).toBeNull();
  expect(savingsBands({ ...context, details: { ...context.details } }, row, row.rate)).toBeNull();
  expect(savingsBands({ ...context, core: { ...context.core } }, row, row.rate)).toBeNull();
  detail.offerTerms.slots.reverse();
  expect(read()).toBeNull();
  expect(fixture({ ...bank(), offerEvidenceStatus: 'retained_source_unavailable' }).read()).toBeNull();
  expect(fixture({ offerTerms: bank().offerTerms }).read()).toBeNull();
});

test.each([
  { balance_max: '60000' }, { balance_max: '49999.99001' }, { currency: 'NZD' }, { rate: '0.0590000000000001' },
  { rate_index: 2 }, { rate_type: 'BONUS' }, { public_offer_id: 'retail' }, { balance_min: -1 },
  { balance_scope_evidence: { status: 'conflict' } },
])('divergent evidence %j stays outside the source chart', patch => {
  expect(fixture(bank(), rows => { Object.assign(rows[0]!, patch); }).read()).toBeNull();
});

test('an exact shared source boundary belongs to the higher tier, overlaps and invalid data disable expansion', () => {
  const input = (low: string) => {
    const detail = bank();
    const tiers = detail.offerEvidence.entries[0]![3] as (string | number)[][];
    tiers[1]![2] = low;
    return fixture(detail).read();
  };
  expect(input('49999.99')!.bands[0]!.exclusive).toBe(true);
  for (const low of ['0', '49999.98', '50000.001', 'not a number']) expect(input(low)).toBeNull();
  expect(fixture({}, rows => { rows[1]!.balance_min = 49999; }).read()).toBeNull();
});

test('a posted zero is distinct from a gap while the whole-balance method stays tied to its own quote', () => {
  const detail = bank();
  const last = detail.offerEvidence.entries[1]!;
  const quote = last[1] as (string | number | null)[];
  quote[1] = '0.0000';
  const tiers = last[3] as (string | number)[][];
  tiers[0]![5] = 'WHOLE_BALANCE';
  const data = fixture(detail, rows => { rows[1]!.rate = '0'; }).read(1)!;
  expect(data.bands[3]!.price).toMatchObject({ method: 'WHOLE_BALANCE', rate: '0.0000' });
  expect(data.bands[4]!.price?.method).toBe('PER_TIER');
  tiers[0]![4] = 'MONTH';
  expect(fixture(detail, rows => { rows[1]!.rate = '0'; }).read()).toBeNull();
});

test('the two banking-day cutoffs retain their distinct sources and open or closed endpoint', () => {
  let tree: ReactTestRenderer;
  act(() => {
    tree = TestRenderer.create(<BonusMeasures items={[
      { kind: 'penultimateBankingDay', value: 0, sources: ['term'] },
      { kind: 'penultimateBankingDay', value: 1, sources: [1] },
    ]} />);
  });
  const screen = JSON.stringify((tree! as ReactTestRenderer & { toJSON(): unknown }).toJSON());
  expect(screen).toContain('Rule conflict');
  expect(screen).toMatch(/Rate wording.*Before.*exclusive-deadline.*Condition wording.*On or before.*inclusive-deadline/);
  act(() => { tree.unmount(); });
});

test('the adjustable chart follows all five source bands and resets to the exact quote on refresh', () => {
  let tree: ReactTestRenderer;
  const chart = (f: ReturnType<typeof fixture>) => <ProductSpread rows={f.rows} selected={f.rows[0]!}
    displayed={f.rows[0]!.rate} savings={f.context} />;
  const f = fixture();
  act(() => { tree = TestRenderer.create(chart(f)); });
  type CursorProps = {
    accessibilityValue: { text: string };
    onAccessibilityAction: (event: { nativeEvent: { actionName: string } }) => void;
  };
  const target = () => (tree as ReactTestRenderer & {
    root: { findAllByProps: (props: { accessibilityRole: string }) => { props: CursorProps }[] };
  }).root.findAllByProps({ accessibilityRole: 'adjustable' })[0]!.props;
  const step = () => act(() => target().onAccessibilityAction({ nativeEvent: { actionName: 'increment' } }));
  const text = () => target().accessibilityValue.text;
  expect(text()).toContain('$0.01–$49,999.99');
  step();
  expect(text()).toContain('$50k–$149,999.99');
  step();
  expect(text()).toContain('5.90% · Marginal tier');
  step();
  expect(text()).toContain('4.75% · Marginal tier');
  step();
  expect(text()).toContain('$1m+');
  expect(f.rows[0]!.balance_max).toBe('49999.99');
  act(() => { tree.update(chart(fixture({}))); });
  expect(text()).toContain('Method unknown');
  step();
  expect(text()).toContain('No listed rate');
  act(() => { tree.unmount(); });
});
