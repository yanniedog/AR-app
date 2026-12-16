import { bankRateScope, buildBankRateChart, rateTierSignature as referenceSignature, snapshotBankRates, summarizeBankRates, MAX_BANK_RATE_PERCENT } from '../src/data/bankRateOverview';
import { rateTierSignature } from '../src/data/deviceRateTierSignature';
import { EMPTY_PROFILE, profileFilterRows } from '../src/data/profile';
import type { CorePayload, RateRow } from '../src/types';

const row = (rate: string, extra: Partial<RateRow> = {}): RateRow => ({ provider: 'Alpha', product_key: 'a', product_name: 'Loan', rate, rate_type: 'VARIABLE', ...extra });
const core = (rows: RateRow[]) => ({ run_date: '2026-09-22', sections: { Mortgage: { rates: rows }, Savings: { rates: [] }, TD: { rates: [] } } }) as unknown as CorePayload;

test('tier identity retains its bytes across row layouts without per-comparison ICU allocations', () => {
  const first = { ...row('0.06'), source_note: 'café' };
  const other = { ...row('0.07'), balance_min: 0 };
  const rows = [first, { ...first, source_note: '' }, other, Object.fromEntries(Object.entries(first).reverse())];
  const expected = rows.map(item => referenceSignature(item as RateRow));
  const compare = jest.spyOn(String.prototype, 'localeCompare');
  try {
    expect(rows.map(item => rateTierSignature(item as RateRow))).toEqual(expected);
    expect(compare).not.toHaveBeenCalled();
  } finally { compare.mockRestore(); }
});

test('enrichment preserves exact rate descriptors and leaves financial fields in the key', () => {
  const base = { ...row('0.01'), lvr_tier: 'lvr_60-70%', term_months: 12, balance_min: 2, balance_max: 1000, interest_payment: 'P1M', currency: 'GBP' };
  const extra = { has_lender_website: true, broadly_available: true, rate_structure: 'variable',
    lvr_min: 60, lvr_max: 70, lvr_min_inclusive: false, lvr_max_inclusive: true,
    balance_scope_evidence: { cdr: { minimum: '2', maximum: '1000', minimumKind: 'inclusive', maximumKind: 'inclusive' } } };
  const enriched = { ...base, ...extra, rate: '0.02', rate_index: 8 } as unknown as RateRow;
  for (const signature of [referenceSignature, rateTierSignature]) {
    expect(signature(enriched)).toBe(signature(base as RateRow));
    expect(signature({ ...enriched, lvr_min_inclusive: true })).not.toBe(signature(enriched));
    expect(signature({ ...enriched, lvr_max: 75 })).not.toBe(signature(enriched));
    expect(signature({ ...enriched, rate_structure: 'fixed' })).not.toBe(signature(enriched));
    expect(signature({ ...enriched, balance_scope_evidence: {} } as RateRow)).not.toBe(signature(enriched));
    expect(signature(row('0.01', { lvr_min: 70 }))).not.toBe(signature(row('0.01', { lvr_min: 80 })));
    for (const field of ['lvr_tier', 'term_months', 'balance_min', 'currency', 'interest_payment', 'future_dimension']) {
      expect(signature({ ...enriched, [field]: 'different' })).not.toBe(signature(enriched));
    }
  }
});

test('all four statistics use eligible tiers, including zero; odd and even medians', () => {
  const rates = [row('0'), row('0.02'), row('0.06'), row('0.12'), row('invalid')];
  expect(summarizeBankRates(rates).Alpha).toEqual({ min: 0, mean: 5, median: 4, max: 12, count: 4 });
  expect(summarizeBankRates(rates.slice(0, 3)).Alpha.median).toBe(2);
});

test('section totals preserve unequal bank populations instead of averaging bank medians', () => {
  const rows = [row('0.01'), row('0.01'), row('0.01'), row('0.09', { provider: 'Beta' })];
  const result = snapshotBankRates(bankRateScope({ Mortgage: rows, Savings: [], TD: [] }));
  expect(result.sectionTotals?.Mortgage).toEqual({ min: 1, mean: 3, median: 1, max: 9, count: 4 });
  expect(result.sectionTotals?.Savings).toBeUndefined();
  expect(buildBankRateChart({ '2026-09-22': result }, 'Mortgage', 'median', false, null).lines.map(line => line.provider))
    .toEqual(['Alpha', 'Beta']);
});

test('unrepresentable current rates are excluded while bounded extreme chart coordinates remain finite', () => {
  const stats = summarizeBankRates([row(String(Number.MAX_VALUE)), row('0.06')]);
  expect(stats.Alpha).toEqual({ min: 6, mean: 6, median: 6, max: 6, count: 1 });
  const boundary = summarizeBankRates([row(String(MAX_BANK_RATE_PERCENT)), row(String(MAX_BANK_RATE_PERCENT))]);
  const model = buildBankRateChart({ '2026-09-26': { Mortgage: boundary } }, 'Mortgage', 'mean', false, null);
  expect(Number.isFinite(model.min)).toBe(true);
  expect(Number.isFinite(model.max)).toBe(true);
  expect(model.max).toBeGreaterThan(model.min);
  expect(Number.isFinite((model.max - model.lines[0].points[0].value) / (model.max - model.min))).toBe(true);
});

test('profile filtering precedes every statistic, excludes sibling tiers and unknown features', () => {
  const rows = [row('0.06'), row('0.99', { rate_type: 'FIXED' }), row('0.88', { provider: 'Other', rate_type: 'FIXED' })];
  const matching = profileFilterRows(rows, { ...EMPTY_PROFILE, rateTypes: ['VARIABLE'] }, 'Mortgage');
  const scope = bankRateScope({ Mortgage: matching, Savings: [], TD: [] });
  expect(snapshotBankRates(scope).Mortgage).toEqual({ Alpha: { min: 6, mean: 6, median: 6, max: 6, count: 1 } });
  expect(profileFilterRows(rows, { ...EMPTY_PROFILE, accountFeatures: ['OFFSET'] }, 'Mortgage', null)).toEqual([]);
  const historical = snapshotBankRates(scope, core([row('0.05'), row('0.77', { rate_type: 'FIXED' })]));
  expect(historical.Mortgage!.Alpha.mean).toBe(5);
  expect(historical.Mortgage!.Alpha.count).toBe(1);
  expect(historical.sectionTotals?.Mortgage).toEqual({ min: 5, mean: 5, median: 5, max: 5, count: 1 });
});

test('recomputed scope cannot retain a formerly matching bank; section and statistic are independent', () => {
  const scope = bankRateScope({ Mortgage: [row('0.02'), row('0.06')], Savings: [row('0.04', { provider: 'Beta' })], TD: [row('0.08', { provider: 'Gamma' })] });
  const snapshots = { '2026-09-22': snapshotBankRates(scope) };
  expect(buildBankRateChart(snapshots, 'Mortgage', 'mean', false, null).lines[0].points[0].value).toBe(4);
  expect(buildBankRateChart(snapshots, 'Mortgage', 'max', false, null).lines[0].points[0].value).toBe(6);
  expect(buildBankRateChart(snapshots, 'TD', 'min', false, null).lines.map(l => l.provider)).toEqual(['Gamma']);
  expect(buildBankRateChart(snapshots, 'Savings', 'median', false, null).lines.map(l => l.provider)).toEqual(['Beta']);
});

test('gap needs both matching sides; absent dates remain on axis and no observations are invented', () => {
  const snapshot = snapshotBankRates(bankRateScope({ Mortgage: [row('0.06')], Savings: [row('0.04')], TD: [] }));
  const model = buildBankRateChart({ '2026-09-20': snapshot, '2026-09-21': {}, '2026-09-22': snapshot }, 'Mortgage', 'max', true, null);
  expect(model.dates).toHaveLength(3);
  expect(model.lines[0].points.map(p => p.value)).toEqual([2, 2]);
  expect(buildBankRateChart({ '2026-09-22': { Mortgage: snapshot.Mortgage } }, 'Mortgage', 'mean', true, null).lines).toEqual([]);
  expect(buildBankRateChart({}, 'Mortgage', 'mean', false, null)).toMatchObject({ min: 0, max: 1, lines: [] });
});
