import type { HistoricalBankRateCatalogue, HistoricalCatalogueSpan, HistoricalCatalogueTier } from './historicalBankRateCatalogueWire';
import type { HistoricalBankRateReady, ReadyHistoryCohort, ReadyHistoryEvent, ReadyProductRates } from './historicalBankRateReadyWire';
import { books, retainedSources } from './publishedLoadingCorrections.registry.json';

type Axis = Pick<HistoricalBankRateCatalogue, 'run_dates' | 'sources'>;
type Product = ReadyProductRates['Mortgage'][number];
type Span = Product[1][number];
const known = new Set(books.flatMap(b => b.charges.map(c => c.productKey)));
const corrected = new WeakMap<HistoricalBankRateReady, HistoricalBankRateReady>();

// The day, selected export or issued core and product must agree. A newer
// projection can use the same source bytes. Only its old 4% entry is affected.
function reviewed(axis: Axis, index: number) {
  const day = axis.run_dates[index], source = axis.sources[day];
  if (!source || !Object.hasOwn(retainedSources, day)) return;
  const book = books.find(b => Object.hasOwn(b.editions, day));
  if (!book) return;
  const matches = source.kind === 'published_core'
    ? source.core_sha256 === (book.editions as Record<string, string | undefined>)[day]
    : source.kind === 'selected_contract' && source.banks_sha256 === retainedSources[day as keyof typeof retainedSources];
  if (matches) return book.charges;
}

/** Preserve original ordinals and unreviewed days in a split catalogue span. */
export function payableMortgageSpans(axis: Axis, tier: HistoricalCatalogueTier): HistoricalCatalogueSpan[] {
  const { row, spans } = tier;
  if (!known.has(row.product_key) || row.repayment_type !== 'INTEREST_ONLY' ||
      row.rate_type !== 'FIXED' || row.term !== 'P1M' || row.provider !== 'La Trobe Financial') return spans;
  const result: HistoricalCatalogueSpan[] = [];
  for (const span of spans) {
    const [start, length, values, evidence] = span;
    if (!values.includes(4)) { result.push(span); continue; }
    let prior: HistoricalCatalogueSpan | undefined;
    for (let i = start; i < start + length; i++) {
      if (reviewed(axis, i)?.some(c => c.productKey === row.product_key)) {
        if (values.length !== 1) throw new Error('Ambiguous historical mortgage tier');
        prior = undefined;
      } else if (prior) prior[1]++;
      else { prior = [i, 1, values, evidence]; result.push(prior); }
    }
  }
  return result;
}

function payableProduct(axis: Axis, item: Product, excluded: Map<number, Set<string>>): Product {
  const [key, spans] = item;
  if (!known.has(key)) return item;
  const result: Span[] = [];
  for (const [start, length, value] of spans) {
    if (value !== 4) { result.push([start, length, value]); continue; }
    for (let i = start; i < start + length; i++) {
      const charge = reviewed(axis, i)?.find(c => c.productKey === key);
      if (charge) {
        const keys = excluded.get(i) ?? new Set<string>();
        if (keys.has(key)) throw new Error('Ambiguous historical mortgage product');
        keys.add(key);
        excluded.set(i, keys);
      }
      const rate = charge?.payablePercent ?? value;
      const last = result.at(-1);
      if (last && last[2] === rate && last[0] + last[1] === i) last[1]++;
      else result.push([i, 1, rate]);
    }
  }
  return [key, result];
}

function loadingCohort([provider, dims]: ReadyHistoryCohort) {
  return provider === 'La Trobe Financial' && dims[0] === 'UNCONSTRAINED' && dims[1] === 'FIXED'
    && dims[2] === 'interest_only' && dims[3] === 'lvr_unspecified';
}

// A prepared history holds counts by day and feature set. Recompute only
// the affected percentage's deltas. Never drop other prices in the cohort.
function payableCohort(cohort: ReadyHistoryCohort, excluded: Map<number, Set<string>>, removed: Map<number, number>) {
  if (!loadingCohort(cohort) || !cohort[5].some(([, changes]) => changes.some(([rate]) => rate === 4))) return [cohort];
  const events = new Map(cohort[5]);
  const dates = new Set(events.keys());
  for (const index of excluded.keys()) { dates.add(index); dates.add(index + 1); }
  let active = 0, previous = 0;
  const timeline: ReadyHistoryEvent[] = [];
  for (const index of [...dates].sort((a, b) => a - b)) {
    const changes = events.get(index) ?? [];
    for (const [rate, delta] of changes) if (rate === 4) active += delta;
    const count = excluded.has(index) ? 0 : active;
    if (active !== count) removed.set(index, (removed.get(index) ?? 0) + active - count);
    const next = changes.filter(([rate]) => rate !== 4);
    if (count !== previous) next.push([4, count - previous]);
    if (next.length) timeline.push([index, next.sort(([a], [b]) => a - b)]);
    previous = count;
  }
  if (!timeline.length) return [];
  const copy: ReadyHistoryCohort = [...cohort];
  copy[5] = timeline;
  return [copy];
}

/** Only for the display projection. Retention and compiler verification use the original. */
export function payableReadyHistory(ready: HistoricalBankRateReady): HistoricalBankRateReady {
  const cached = corrected.get(ready);
  if (cached) return cached;
  const excluded = new Map<number, Set<string>>(), removed = new Map<number, number>();
  const products = ready.products.Mortgage.map(item => payableProduct(ready, item, excluded));
  if (!excluded.size) { corrected.set(ready, ready); return ready; }
  const mortgage = ready.sections.Mortgage.flatMap(row => payableCohort(row, excluded, removed));
  for (const [index, keys] of excluded) {
    if (removed.get(index) !== keys.size) throw new Error('Historical mortgage cohorts do not reconcile');
  }
  const result = { ...ready, products: { ...ready.products, Mortgage: products }, sections: { ...ready.sections, Mortgage: mortgage } };
  corrected.set(ready, result);
  return result;
}
