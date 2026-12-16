import { mortgageComparisonMatch, mortgageComparisonRows, mortgageComparisonRowsCooperatively, prepareMortgageComparisonRow, prepareMortgageComparisonRowsCooperatively, indexedMortgageComparisonRows } from '../src/data/mortgageComparison';
import { catalogue, product, programme } from '../testUtils/publicRateJourney';
import { publicRecommendationRows, resolvedPublicRankingRows, sourceRowForPublicRow } from '../src/data/publicRateIntegration';
import { scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively } from '../src/data/rateConditions';
import { cooperativeSliceMs } from '../src/lib/firstValue';
import { selectedConstraintFixture } from '../testUtils/selectedTargetConstraints';
import type { HistoricalBankRateCatalogue } from '../src/data/historicalBankRateCatalogueWire';
import type { RateRow } from '../src/types';
import retainedBankRates from './fixtures/public_rates/history-rich-producer-6d33142.json';
import { sampleCore } from '../src/data/sample';
const row: RateRow = { product_key: 'loan', provider: 'Bank', product_name: 'Loan', rate_index: 4,
  rate: '0.05', lvr_tier: 'lvr_=80%', balance_min: 100000, balance_max: 900000 };

test('a core-only page keeps the same bounds and unverified decisions as the full matcher', async () => {
  const rows = [row, { ...row, lvr_tier: 'lvr_=50%' }, { ...row, balance_min: 700000 }];
  for (const lvr of ['50', '65', '80', '81']) {
    const inputs = { loanAmount: '500000', lvr };
    const expected = mortgageComparisonRows(rows, inputs);
    const actual = await mortgageComparisonRowsCooperatively(rows, inputs,
      { core: sampleCore, details: null, manifest: null, coreIntegrity: null }, { yieldControl: async () => {} });
    expect(actual?.rows).toEqual(expected.rows);
    expect(actual?.unverified).toBe(expected.unverified);
    for (const value of rows) expect(actual?.unverifiedRows.has(value)).toBe(expected.unverifiedRows.has(value));
  }
});

test('full mortgage pricing reuses the leading decisions without changing published row order', async () => {
  const book = retainedBankRates as unknown as HistoricalBankRateCatalogue;
  const rows: RateRow[] = book.sections.Mortgage.map(tier => ({
    ...tier.row, rate: String(tier.spans[0][2][0] / 100),
  }));
  const observed = rows[0];
  const balance = observed.balance_min;
  const readBalance = jest.fn(() => balance);
  Object.defineProperty(observed, 'balance_min', { get: readBalance });
  const inputs = { loanAmount: '', lvr: '60' };
  const yieldControl = async () => {};
  const full = await mortgageComparisonRowsCooperatively(rows, inputs, undefined, { yieldControl });
  const singlePassReads = readBalance.mock.calls.length;
  expect(full?.rows).toContain(observed);
  expect(singlePassReads).toBeGreaterThan(0);
  readBalance.mockClear();
  const onReady = jest.fn(() => true);
  const combined = await mortgageComparisonRowsCooperatively(rows, inputs, undefined, {
    yieldControl, leading: { rows: rows.slice(0, 2), onReady },
  });
  expect(onReady).toHaveBeenCalledWith(expect.objectContaining({ rows: expect.arrayContaining([observed]) }));
  expect(combined?.rows).toEqual(full?.rows);
  expect(combined?.unverified).toBe(full?.unverified);
  expect(readBalance).toHaveBeenCalledTimes(singlePassReads);
});

test('full amount-only pricing can cancel before scanning every candidate after the leading page', async () => {
  const rows = Array<RateRow>(128).fill(row);
  const readLast = jest.fn(() => row);
  Object.defineProperty(rows, rows.length - 1, { get: readLast });
  let fullPass = false;
  let cancelled = false;
  let clock = 0;
  const result = await mortgageComparisonRowsCooperatively(rows, { loanAmount: '500000', lvr: '' }, undefined, {
    leading: { rows: [row], onReady: () => { fullPass = true; return true; } },
    now: () => (clock += 20),
    yieldControl: async () => { if (fullPass) cancelled = true; },
    cancelled: () => cancelled,
  });
  expect(fullPass).toBe(true);
  expect(result).toBeNull();
  expect(readLast).not.toHaveBeenCalled();
});

test('cooperative pricing skips condition parsing for rows outside the listed LVR', async () => {
  const fixture = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'LVR up to 90%.' }]);
  const rateConditions = fixture.details.products[row.product_key].rateConditions!;
  const entries = rateConditions.entries;
  const readEntries = jest.fn(() => entries);
  Object.defineProperty(rateConditions, 'entries', { get: readEntries });
  const control = { yieldControl: async () => {} };

  const excluded = await mortgageComparisonRowsCooperatively(fixture.rows, { loanAmount: '', lvr: '85' }, fixture, control);
  expect(excluded?.rows).toEqual([]);
  expect(readEntries).not.toHaveBeenCalled();

  const included = await mortgageComparisonRowsCooperatively(fixture.rows, { loanAmount: '', lvr: '80' }, fixture, control);
  expect(included?.rows).toEqual(fixture.rows);
  expect(readEntries).toHaveBeenCalled();
});

test('verified source LVR overrides a conflicting normalized tier with exact inclusive/exclusive edges', () => {
  const f = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'LVR up to 70%.' }]);
  expect(scopedRateConditions(f.rows[0], 'Mortgage', f).status).toBe('available');
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '75' }, f)).toBe('outside');
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '70' }, f)).toBe('listed');
  expect(mortgageComparisonRows(f.rows, { loanAmount: '', lvr: '75' }, f).rows).toEqual([]);
  const exclusive = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'LVR below 70%.' }]);
  expect(mortgageComparisonMatch(exclusive.rows[0], { loanAmount: '', lvr: '70' }, exclusive)).toBe('outside');
});
test('admitted loan amount limits override normalized bounds and preserve open upper edges', () => {
  const f = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'Loan amount below $500000.' }]);
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '500000', lvr: '' }, f)).toBe('outside');
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '499999.99', lvr: '' }, f)).toBe('listed');
  const wider = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'Borrowing amount up to $1000000.' }]);
  expect(mortgageComparisonMatch(wider.rows[0], { loanAmount: '950000', lvr: '' }, wider)).toBe('listed');
});
test('published LVR exclusion is conclusive even when unrelated conditions stay unresolved', () => {
  const f = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'LVR up to 70%.' },
    { rateIndex: 4, text: 'LVR up to 90% for eligible staff.', sourcePointer: '/data/lendingRates/3/applicabilityConditions/0/additionalInfo' }]);
  const original = JSON.stringify(f.rows);
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '65' }, f)).toBe('unverified');
  expect(mortgageComparisonRows(f.rows, { loanAmount: '', lvr: '65' }, f).rows).toEqual(f.rows);
  // 75% is outside the admitted ≤70% band; unresolved staff wording cannot keep it listed.
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '75' }, f)).toBe('outside');
  expect(mortgageComparisonRows(f.rows, { loanAmount: '', lvr: '75' }, f).rows).toEqual([]);
  expect(JSON.stringify(f.rows)).toBe(original);
});
test('independent exact ranges are alternatives and stale or cloned source context cannot supply exact bounds', () => {
  const f = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text: 'LVR up to 70%.' },
    { rateIndex: 4, text: 'LVR 75% to 80%.', sourcePointer: '/data/lendingRates/3/applicabilityConditions/0/additionalInfo' }]);
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '78' }, f)).toBe('listed');
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '73' }, f)).toBe('outside');
  expect(mortgageComparisonMatch({ ...f.rows[0] }, { loanAmount: '', lvr: '73' }, f)).toBe('listed');
  f.details.run_date = '2026-10-13';
  expect(mortgageComparisonMatch(f.rows[0], { loanAmount: '', lvr: '73' }, f)).toBe('listed');
});

test('real recommendation and resolved-price transformations retain only their admitted source occurrence', () => {
  const source = { ...row, product_key: product.productKey, provider: product.providerName, rate_index: 4 };
  const f = selectedConstraintFixture('Mortgage', [source], [{ rateIndex: 4, text: 'LVR up to 70%.' }]);
  const view = catalogue([programme({ sourceBindings: [{ rateIndex: 4, pointer: '/lendingRates/3' }],
    freshness: { state: 'current', checkedAt: new Date().toISOString(), lastSuccessAt: new Date().toISOString(), reasonCodes: [] } })]);
  const recommendations = publicRecommendationRows(f.rows, view, 'Mortgage', {});
  const resolved = resolvedPublicRankingRows(recommendations, view).rows;
  expect(resolved).toHaveLength(1);
  expect(resolved[0]).not.toBe(f.rows[0]);
  expect(sourceRowForPublicRow(resolved[0])).toBe(f.rows[0]);
  expect(scopedRateConditions(sourceRowForPublicRow(resolved[0]), 'Mortgage', f).status).toBe('available');
  expect(mortgageComparisonMatch(resolved[0], { loanAmount: '', lvr: '75' }, f)).toBe('outside');
  expect(mortgageComparisonMatch(resolved[0], { loanAmount: '', lvr: '70' }, f)).toBe('listed');
  const forged = { ...resolved[0] };
  expect(sourceRowForPublicRow(forged)).toBe(forged);
  expect(scopedRateConditions(sourceRowForPublicRow(forged), 'Mortgage', f).status).toBe('unavailable');
  const synthetic = resolvedPublicRankingRows(publicRecommendationRows([], view, 'Mortgage', {}), view).rows[0];
  expect(scopedRateConditions(sourceRowForPublicRow(synthetic), 'Mortgage', f).status).toBe('unavailable');
  resolved[0].rate_index = 5;
  expect(sourceRowForPublicRow(resolved[0])).toBe(resolved[0]);
});


test('prepared source matching preserves admitted alternatives, unknown wording and stale-context fallbacks exactly', () => {
  for (const text of ['LVR up to 70%.', 'LVR below 70%.', 'Loan amount below $500000.', 'LVR up to 90% for eligible staff.']) {
    const fixture = selectedConstraintFixture('Mortgage', [row], [{ rateIndex: 4, text }]);
    for (const stale of [false, true]) {
      if (stale) fixture.details.run_date = '2026-10-13';
      const prepared = new WeakMap(fixture.rows.map(value => [value, prepareMortgageComparisonRow(value, fixture)] as const));
      for (const loanAmount of ['', '499999.99', '500000', '950000']) for (const lvr of ['', '65', '70', '75', '101']) {
        const inputs = { loanAmount, lvr }, canonical = mortgageComparisonRows(fixture.rows, inputs, fixture);
        const indexed = indexedMortgageComparisonRows(fixture.rows, inputs, prepared);
        expect(indexed.rows).toEqual(canonical.rows); expect(indexed.unverified).toBe(canonical.unverified); expect(indexed.invalid).toBe(canonical.invalid);
        for (const value of fixture.rows) expect(indexed.unverifiedRows.has(value)).toBe(canonical.unverifiedRows.has(value));
      }
    }
  }
});

test('batch validates a shared product envelope once while applying each exact tier condition', () => {
  const fixture = selectedConstraintFixture('Mortgage', [row, { ...row, rate_index: 5 }], [
    { rateIndex: 4, text: 'LVR up to 70%.' },
    { rateIndex: 5, text: 'LVR up to 80%.' },
  ]);
  const envelope = fixture.details.products[row.product_key].rateConditions!;
  const entries = envelope.entries;
  const readEntries = jest.fn(() => entries);
  Object.defineProperty(envelope, 'entries', { get: readEntries });
  const comparison = { loanAmount: '', lvr: '75' };
  const expected = fixture.rows.filter(value => mortgageComparisonMatch(value, comparison, fixture) === 'listed');
  const readsWithoutBatching = readEntries.mock.calls.length;
  readEntries.mockClear();
  expect(mortgageComparisonRows(fixture.rows, comparison, fixture).rows).toEqual(expected);
  expect(expected).toEqual([fixture.rows[1]]);
  expect(readEntries.mock.calls.length).toBeLessThan(readsWithoutBatching);
});

test('large single-product preparation yields within the tier loop and honours cancellation', async () => {
  const rows = Array.from({ length: 240 }, (_, i) => ({ ...row, rate_index: i + 1 }));
  let clock = 0, cancelled = false;
  const yieldControl = jest.fn(async () => {});
  const prepared = await prepareMortgageComparisonRowsCooperatively(rows, undefined, {
    now: () => ++clock, yieldControl,
  });
  expect(prepared?.get(rows[239])).toEqual(prepareMortgageComparisonRow(rows[239]));
  // 60 grouping yields plus the initial yield are insufficient: metadata work
  // must also yield inside the one large product, before it completes.
  expect(yieldControl.mock.calls.length).toBeGreaterThan(61);
  expect(await prepareMortgageComparisonRowsCooperatively(rows, undefined, {
    cancelled: () => cancelled, yieldControl: async () => { cancelled = true; },
  })).toBeNull();
});

test('cooperative scopes pin a baseline and read one envelope per four-row slice', async () => {
  const rows = Array.from({ length: 80 }, (_, i) => ({ ...row, rate_index: i + 1 }));
  const fixture = selectedConstraintFixture('Mortgage', rows, rows.map(row => ({ rateIndex: row.rate_index!, text: 'LVR up to 80%.' })));
  const envelope = fixture.details.products[row.product_key].rateConditions!;
  const entries = envelope.entries, reads = jest.fn(() => entries);
  Object.defineProperty(envelope, 'entries', { get: reads, configurable: true });
  let clock = 0;
  const step = cooperativeSliceMs() / 4;
  const yieldControl = jest.fn(async () => {});
  const scoped = await scopedRateConditionsForRowsCooperatively(fixture.rows, 'Mortgage', fixture, {
    yieldControl, now: () => clock += step,
  });
  expect(yieldControl).toHaveBeenCalledTimes(21); // Initial pause plus one per four rows.
  expect(reads).toHaveBeenCalledTimes(21); // Pre-pause proof plus 20 active slices.
  reads.mockClear();
  expect(scoped).toEqual(scopedRateConditionsForRows(fixture.rows, 'Mortgage', fixture));
  expect(reads).toHaveBeenCalledTimes(1);
  Object.defineProperty(envelope, 'entries', { value: [], configurable: true });
  const invalid = await scopedRateConditionsForRowsCooperatively(fixture.rows, 'Mortgage', fixture, { yieldControl });
  expect(invalid?.every(value => value.status === 'unavailable')).toBe(true);
});
