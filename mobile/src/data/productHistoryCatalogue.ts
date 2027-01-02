import { SECTION_KEYS } from '../types';
import type { DatesIndex } from './datesIndex';
import { historicalCatalogueArchiveReceipt, historicalCatalogueSelection, isPreparedHistoricalBankRateCatalogue, preparedReadySources, type PreparedHistoricalBankRateCatalogue } from './historicalBankRateCatalogue';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import { isExplicitTermDepositProduct } from './sectionIntegrity';
import { payableMortgageSpans, payableReadyHistory } from './historicalLoadingCorrections';
import { historicalSourceIdentity } from './historyIdentity';
import { assertHistoryDateCapacity, assertHistoryReceiptCapacity, ProductHistoryBudget } from './historyCapacity';

const checkedIndexes = new WeakSet<DatesIndex>();
const indexOwners = new WeakMap<DatesIndex, PreparedHistoricalBankRateCatalogue>();
const indexConflicts = new WeakMap<DatesIndex, ReadonlySet<string>>();
const mergedIndexes = new WeakMap<PreparedHistoricalBankRateCatalogue, WeakMap<DatesIndex, DatesIndex>>();

/** A caller may be behind retained corrections or ahead of the archive. Select
 * the greatest head per date; equal-revision equivocation cannot authorize data. */
export function productCatalogueIndex(prepared: PreparedHistoricalBankRateCatalogue | null | undefined,
  caller: DatesIndex | null | undefined): DatesIndex | undefined {
  const selection = prepared && historicalCatalogueSelection(prepared);
  const selected = selection?.index;
  if (selected && selection) indexConflicts.set(selected, selection.conflicts);
  if (!prepared || !selected || caller === selected || !caller || indexOwners.get(caller) === prepared) {
    const result = caller ?? selected ?? undefined;
    if (result && !checkedIndexes.has(result)) { assertHistoryDateCapacity(result.dates); assertHistoryReceiptCapacity(Object.keys(result.revision_heads ?? {})); checkedIndexes.add(result); }
    return result;
  }
  const cache = mergedIndexes.get(prepared) ?? new WeakMap<DatesIndex, DatesIndex>();
  if (cache.has(caller)) return cache.get(caller);
  assertHistoryDateCapacity(caller.dates);
  assertHistoryDateCapacity(selected.dates);
  const dates = [...new Set([...selected.dates, ...caller.dates])].sort();
  assertHistoryDateCapacity(dates);
  assertHistoryReceiptCapacity(Object.keys(selected.revision_heads ?? {}), Object.keys(caller.revision_heads ?? {}));
  const heads = { ...selected.revision_heads }, conflicts = new Set(indexConflicts.get(selected));
  for (const [day, head] of Object.entries(caller.revision_heads ?? {})) {
    const previous = heads[day];
    if (!previous || head.revision > previous.revision) { heads[day] = head; conflicts.delete(day); }
    else if (head.revision === previous.revision && (head.manifest_sha256 !== previous.manifest_sha256 ||
      head.bundle_sha256 !== previous.bundle_sha256 || head.generation_id !== previous.generation_id)) {
      delete heads[day]; conflicts.add(day);
    }
  }
  const result: DatesIndex = { ...selected, dates, count: dates.length, min_date: dates[0], latest_date: dates.at(-1)!, revision_heads: heads };
  checkedIndexes.add(result); indexOwners.set(result, prepared); indexConflicts.set(result, conflicts);
  cache.set(caller, result); mergedIndexes.set(prepared, cache);
  return result;
}
export const productCatalogueIndexConflicts = (index: DatesIndex | null | undefined, day: string): boolean =>
  !!index && !!indexConflicts.get(index)?.has(day);

/** Producer observations retain their own identity; never relabel them as a
 * public core edition just because their calendar date is the same. */
export function readyProductHistoryIdentity(prepared: PreparedHistoricalBankRateCatalogue | null | undefined,
  index: DatesIndex | undefined, day: string): string | undefined {
  if (!prepared) return undefined;
  const selection = historicalCatalogueSelection(prepared);
  index = productCatalogueIndex(prepared, index);
  if (selection && !selection.dates.has(day)) return readyProductHistoryIdentity(selection.fallback, index, day);
  const inputs = preparedReadySources(prepared);
  const input = inputs?.find(item => item.acceptedDates.includes(day));
  const trustedLegacy = !inputs && isPreparedHistoricalBankRateCatalogue(prepared);
  const source = input?.ready.sources[day] ?? (trustedLegacy && !prepared.catalogue.unavailable_dates[day]
    ? prepared.catalogue.sources[day] : undefined);
  if (!source) return undefined;
  if (source.kind === 'published_core') return !productCatalogueIndexConflicts(index, day) && index?.revision_heads?.[day]?.manifest_sha256 === source.manifest_sha256
    ? historicalSourceIdentity(index, day) : undefined;
  return input ? `prepared:${input.ready.compiler_sha256}:${source.banks_sha256}` :
    `catalogue:${bytesToHex(sha256(utf8ToBytes(JSON.stringify([historicalCatalogueArchiveReceipt(prepared) ?? null, source]))))}`;
}

export function productCatalogueDates(prepared: PreparedHistoricalBankRateCatalogue): string[] {
  const fallback = historicalCatalogueSelection(prepared)?.fallback;
  const dates = [...new Set([...prepared.catalogue.run_dates, ...(fallback ? productCatalogueDates(fallback) : [])])].sort();
  assertHistoryDateCapacity(dates);
  return dates;
}

/** Project the existing product-best ledger from a validated full-tier catalogue.
 * This does not replace the separate, evidence-aware filtered bank graph engine.
 * Only exact selected public editions can receive public revision identities;
 * raw producer observations retain their own provenance and are not relabelled. */
export async function productRatesFromHistoricalCatalogue(
  prepared: PreparedHistoricalBankRateCatalogue,
  index: DatesIndex | null,
  requestedDates: readonly string[],
  isCurrent: () => boolean = () => true,
  yieldWork: () => Promise<void> = () => {
    // Lazy for Node tooling, literal require for Metro and the repository's Jest runtime.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require('../lib/yieldToUi') as typeof import('../lib/yieldToUi')).yieldToUi(0);
  },
  budget = new ProductHistoryBudget(requestedDates.length),
): Promise<Map<string, Map<string, number>>> {
  assertHistoryDateCapacity(requestedDates);
  return project(prepared, index, requestedDates, isCurrent, yieldWork, budget);
}

async function project(prepared: PreparedHistoricalBankRateCatalogue, index: DatesIndex | null,
  requestedDates: readonly string[], isCurrent: () => boolean, yieldWork: () => Promise<void>,
  budget: ProductHistoryBudget): Promise<Map<string, Map<string, number>>> {
  const catalogue = prepared.catalogue;
  const selection = historicalCatalogueSelection(prepared);
  index = productCatalogueIndex(prepared, index) ?? null;
  const requested = new Set(requestedDates), selected = new Set(index?.dates ?? []);
  const readySources = preparedReadySources(prepared);
  const fallbackRates = selection?.fallback ? await project(selection.fallback, index,
    requestedDates.filter(day => !selection.dates.has(day)), isCurrent, yieldWork, budget) : new Map<string, Map<string, number>>();
  const trustedLegacy = !readySources && isPreparedHistoricalBankRateCatalogue(prepared);
  const result = fallbackRates;
  const byPosition = catalogue.run_dates.map(day => {
    const source = catalogue.sources[day], head = index?.revision_heads?.[day];
    if (!requested.has(day) || !source || catalogue.unavailable_dates[day] || (selection && !selection.dates.has(day))) return null;
    if (source.kind === 'published_core' ? productCatalogueIndexConflicts(index, day) || !selected.has(day) || !head || source.manifest_sha256 !== head.manifest_sha256 : !readySources && !trustedLegacy) return null;
    const rates = result.get(day) ?? new Map<string, number>();
    result.set(day, rates);
    return rates;
  });
  if (!byPosition.some(rates => rates !== null)) return result;
  await yieldWork();
  if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
  let count = 0, started = Date.now();
  if (readySources) {
    for (const { ready, acceptedDates } of readySources) {
      const accepted = new Set(acceptedDates);
      const positions = ready.run_dates.map(day => accepted.has(day) && requested.has(day) && (!selection || selection.dates.has(day)) ? result.get(day) : undefined);
      const { products } = payableReadyHistory(ready);
      for (const section of SECTION_KEYS) for (const [key, spans] of products[section]) {
        for (const [start, length, best] of spans) for (let position = start; position < start + length; position++) {
          const rates = positions[position];
          if (rates) {
            const previous = rates.get(key), value = best / 100;
            budget.setRate(rates, key, previous === undefined ? value : section === 'Mortgage' ? Math.min(previous, value) : Math.max(previous, value));
          }
          if (++count % 64 === 0 && Date.now() - started >= 8) {
            await yieldWork();
            if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
            started = Date.now();
          }
        }
      }
    }
    if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
    return result;
  }
  for (const section of SECTION_KEYS) for (const tier of catalogue.sections[section]) {
    if (++count % 64 === 0 && Date.now() - started >= 8) {
      await yieldWork();
      if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
      started = Date.now();
    }
    // Match downloadCore normalization exactly, without exposing a quarantined
    // Savings row or applying today's profile to historical product-best values.
    if (section === 'Savings' && isExplicitTermDepositProduct(tier.row)) continue;
    const spans = section === 'Mortgage' ? payableMortgageSpans(catalogue, tier) : tier.spans;
    for (const [start, length, values] of spans) {
      // Schema 2 stores sorted percentage points, including values below 1%.
      const value = (section === 'Mortgage' ? values[0] : values[values.length - 1]) / 100;
      for (let position = start; position < start + length; position++) {
        const rates = byPosition[position];
        if (rates) {
          const previous = rates.get(tier.row.product_key);
          budget.setRate(rates, tier.row.product_key, previous === undefined ? value :
            section === 'Mortgage' ? Math.min(previous, value) : Math.max(previous, value));
        }
        if (++count % 64 === 0 && Date.now() - started >= 8) {
          await yieldWork();
          if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
          started = Date.now();
        }
      }
    }
  }
  if (!isCurrent()) throw new Error('Product history catalogue projection superseded');
  return result;
}
