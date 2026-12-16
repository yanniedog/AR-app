import capture from './fixtures/nab_lvr_app_contract_2026-10-14.json';
import compiler from '../contracts/history-ready/compiler-manifest.json';
import type { RateRow } from '../src/types';
import { rateConditionalFacts, rateConditionality } from '../src/data/rateConditionalFacts';
import { quickEstimateUnavailableReason } from '../src/data/calc';
import { rankFraction } from '../src/data/selectors';
import { historyLvrTier, lvrRangeForRow, matchesLvrRow, matchesLvrTier, parseLvrRange } from '../src/data/lvrRange';
import { hasUnspecifiedMortgageLvr } from '../src/data/accountClass';
import { isBroadlyAvailable, isConditionalDepositRate } from '../src/data/rateClassification';
import { compileHistoricalBankRateReady } from '../src/data/historicalBankRateReadyCompiler';
import { RATE_OBSERVATION_FIELDS } from '../src/data/bankRateOverview';

const mortgage = (capture.rates as RateRow[]).find(r => r.lvr_tier === 'lvr_>=80.01-95%')!;

test('authoritative endpoints outrank the display label in both native and prepared filters', () => {
  const original = { ...mortgage, lvr_min: 85, lvr_min_inclusive: true, lvr_max: 90, lvr_max_inclusive: false };
  expect(matchesLvrRow(original, [mortgage.lvr_tier!])).toBe(false);
  expect(matchesLvrRow(original, ['lvr_>=85-<90%'])).toBe(true);
  const row = { ...Object.fromEntries(Object.entries(mortgage).filter(([key]) => !RATE_OBSERVATION_FIELDS.has(key))),
    lvr_min: 85, lvr_min_inclusive: true, lvr_max: 90, lvr_max_inclusive: false };
  const day = capture.observed_on;
  const ready = compileHistoricalBankRateReady({
    schema_version: 2, run_dates: [day], unavailable_dates: {}, evidence: [{ status: 'unknown' }],
    sources: { [day]: { kind: 'retained_legacy_export', banks_sha256: capture.response_sha256, bytes: 352347 } },
    sections: { Savings: [], TD: [], Mortgage: [{ row, spans: [[0, 1, [Number(mortgage.rate) * 100], 0]] }] },
  }, compiler.sha256);
  expect(ready.sections.Mortgage).toHaveLength(1);
  const facet = ready.sections.Mortgage[0][1][3];
  expect(facet).toBe('lvr_>=85-<90%');
  expect(matchesLvrTier(facet, [mortgage.lvr_tier!])).toBe(false);
  expect(parseLvrRange(String(facet))).toEqual(lvrRangeForRow(original));
});

test.each([
  { lvr_min: 65, lvr_max: '70' }, { lvr_min: null }, { lvr_max: NaN }, { lvr_min: Infinity },
  { lvr_max: 90, lvr_min_inclusive: true }, { lvr_min: 80, lvr_max_inclusive: false },
  { lvr_min: 80, lvr_min_inclusive: 'true' }, { lvr_min: 90, lvr_max: 70 },
])('malformed endpoints cannot fall back to a matching label %#', bad => {
  const row = { lvr_tier: mortgage.lvr_tier, ...bad } as unknown as RateRow;
  expect(lvrRangeForRow(row)).toBeNull();
  expect(hasUnspecifiedMortgageLvr(row)).toBe(true);
  expect(matchesLvrRow(row, [mortgage.lvr_tier!])).toBe(false);
  expect(() => historyLvrTier(row)).toThrow('LVR');
});

test('the ready interval grammar round-trips including percentages below one', () => {
  for (const row of [{ lvr_min: 0.5, lvr_max: 0.75 }, { lvr_min: 65 }, { lvr_max: 90 },
    { lvr_min: 0.00000012, lvr_max: 85 }, { lvr_min: 90, lvr_max: 90 }]) {
    expect(parseLvrRange(historyLvrTier(row)!)).toEqual(lvrRangeForRow(row));
  }
  expect(matchesLvrRow({ lvr_tier: 'lvr_unspecified' }, ['lvr_unspecified'])).toBe(true);
});

test.each([
  { rate_structure: 'fixed', ribbon_rate_structure: 'intro' },
  { rate_structure: 'base', ribbon_deposit_kind: 'bonus' },
  { rate_structure: ' introductory ', ribbon_rate_structure: 'fixed' },
])('all conditional signals independently prevent a default deposit match %#', flags => {
  const rate = { ...flags, broadly_available: true } as RateRow;
  expect(isConditionalDepositRate(rate)).toBe(true);
  expect(isBroadlyAvailable(rate)).toBe(false);
  expect(isConditionalDepositRate({ ...mortgage, ...flags })).toBe(false);
});

test.each([
  ['Savings', { ribbon_deposit_kind: 'base', rate_structure: 'bonus' }, 'bonus'],
  ['Savings', { rate_structure: 'base', ribbon_rate_structure: ' INTRO ' }, 'intro'],
  ['Savings', { ribbon_deposit_kind: 'base', taxonomy_path: 'SAVINGS.BONUS' }, 'bonus'],
  ['TD', { rate_structure: 'fixed', ribbon_rate_structure: 'introductory' }, 'intro'],
  ['TD', { rate_structure: 'base', ribbon_deposit_kind: 'bonus' }, 'bonus'],
  ['TD', { rate_structure: 'base', taxonomy_path: 'TERM_DEPOSIT.INTRO.FLAT' }, 'intro'],
] as const)('conditional %s ranks only on documented ongoing rates %#', (section, flags, expected) => {
  const row: RateRow = { provider: 'Bank', product_key: 'k', product_name: 'P', term: 'P6M',
    account_class: 'standard', rate: '0.05', ...flags };
  expect(isConditionalDepositRate(row)).toBe(true);
  expect(rateConditionality(row, section)).toBe(expected);
  expect(rateConditionalFacts(row, section).conditional).toBe(true);
  expect(quickEstimateUnavailableReason(row, section)).toContain('conditions');
  expect(rankFraction(row, section, 'max')).toBe(0.05);
  for (const ongoing_rate of [undefined, null, '', ' ', '0x0', '-0.01', 'bad']) {
    const offer = { ...row, ongoing_rate } as RateRow;
    expect(rankFraction(offer, section, 'base')).toBeNull();
    expect(rateConditionalFacts(offer, section).facts).toContainEqual({ kind: 'ongoing-rate', state: 'unknown' });
  }
  expect(rankFraction({ ...row, ongoing_rate: '0' }, section, 'base')).toBe(0);
  expect(rankFraction({ ...row, ongoing_rate: '0.011' }, section, 'base')).toBe(0.011);
  expect(rateConditionality({ ...mortgage, ...flags }, 'Mortgage')).toBe('none');
});
