import fixture from './fixtures/publishedMortgageHistory.json';
import { retainedSources } from '../src/data/publishedLoadingCorrections.registry.json';
import { payableMortgageSpans, payableReadyHistory } from '../src/data/historicalLoadingCorrections';
import { validateHistoricalBankRateReady, type HistoricalBankRateReady } from '../src/data/historicalBankRateReadyWire';
import type { HistoricalCatalogueTier, HistoricalCatalogueSource } from '../src/data/historicalBankRateCatalogueWire';
import { historicalReadySnapshots } from '../src/data/historicalBankRateReady';
import { EMPTY_PROFILE } from '../src/data/profile';

// 17 December. The two original charge cohorts move between feature sets on
// 4 December. The fixture starts at their first observation and rebases offsets.
function load(): HistoricalBankRateReady {
  const { run_dates, products, sections, compiler } = JSON.parse(JSON.stringify(fixture)) as typeof fixture;
  const sources = { ...fixture.sources } as Record<string, HistoricalCatalogueSource>;
  sources[fixture.issued] = fixture.published as HistoricalCatalogueSource;
  return { run_dates, sources, schema_version: 1, semantic_revision: 'ar-history-ready-v1',
    compiler_sha256: compiler, unavailable_dates: {}, quarantined_tier_count: 0,
    products: { Mortgage: products as HistoricalBankRateReady['products']['Mortgage'], Savings: [], TD: [] },
    sections: { Mortgage: sections as HistoricalBankRateReady['sections']['Mortgage'], Savings: [], TD: [] } };
}

it('restores both payable timelines and keeps the archived counts untouched', () => {
  const ready = load(), original = JSON.stringify(ready);
  expect(validateHistoricalBankRateReady(ready)).toBe(true);
  const result = payableReadyHistory(ready);
  expect(validateHistoricalBankRateReady(result)).toBe(true);
  expect(JSON.stringify(ready)).toBe(original);
  expect(result.sections.Mortgage).toEqual([]);
  expect(result.products.Mortgage.map(([, spans]) => spans)).toEqual([
    [[0, 2, 7.04], [2, 30, 7.29]], [[0, 2, 7.24], [2, 30, 7.49]],
  ]);
  expect(payableReadyHistory(result)).toBe(result);
  expect(Object.keys(retainedSources).sort()).toEqual(ready.run_dates);
  for (const tier of fixture.tiers as HistoricalCatalogueTier[]) {
    const spans = payableMortgageSpans(ready, tier);
    expect(spans).toEqual(tier.row.repayment_type === 'INTEREST_ONLY' ? [] : tier.spans);
  }
});

it('splits a retained span around a revised source without cancelling unrelated prices', () => {
  const ready = load(), day = ready.run_dates[18];
  ready.sources[day] = ready.sources[ready.run_dates[0]];
  const events = ready.sections.Mortgage[0][5];
  events[0][1].unshift([0, 1]);
  events.at(-1)![1].unshift([0, -1]);
  const result = payableReadyHistory(ready);
  expect(validateHistoricalBankRateReady(result)).toBe(true);
  const iterator = historicalReadySnapshots(result, {
    interests: ['Mortgage'], includeNonStandard: true, profileFilters: EMPTY_PROFILE,
  });
  let step = iterator.next();
  while (!step.done) step = iterator.next();
  const snapshot = step.value;
  for (const d of ready.run_dates) {
    const bank = snapshot[d].Mortgage!['La Trobe Financial'];
    expect(bank.min).toBe(0);
    expect(bank.count).toBe(d === day ? 3 : 1);
  }
  const tier = (fixture.tiers as HistoricalCatalogueTier[]).find(t => t.row.repayment_type === 'INTEREST_ONLY')!;
  expect(payableMortgageSpans(ready, tier)).toEqual([[18, 1, [4], tier.spans[0][3]]]);
  expect(result.products.Mortgage[0][1]).toContainEqual([18, 1, 4]);
});

it('refuses to subtract from an ambiguous cohort and keeps other editions unchanged', () => {
  const ready = load();
  ready.sections.Mortgage.pop();
  expect(() => payableReadyHistory(ready)).toThrow('do not reconcile');
  const replaced = load();
  for (const day of replaced.run_dates) delete replaced.sources[day];
  expect(payableReadyHistory(replaced)).toBe(replaced);
});
