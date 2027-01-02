import type { CorePayload, Manifest } from '../types';
import type { DatesIndex } from './datesIndex';
import type { HistoricalBankRateCatalogue } from './historicalBankRateCatalogueWire';
import { prepareHistoricalBankRateCatalogueAsync, selectHistoricalCatalogueDates } from './historicalBankRateCatalogue';
import { planReadyBankRateHistory, commitReadyBankRateHistory, type ReadyHistoryPlan } from './historicalBankRateReadySync';
import { cachedHistoricalBankRateCatalogue, installPreparedHistoricalBankRateCatalogue } from './historicalBankRateCatalogueStore';
import { yieldToUi } from '../lib/yieldToUi';
import { HistoryCapacityError, assertCapacityCount, assertHistoryDateCapacity, HISTORY_CAPACITY } from './historyCapacity';

export interface LegacyBankRateHistoryResult {
  ready: boolean;
  /** At least one verified archive date was actually selected. */
  contributed: boolean;
}

/** Use only a transport-verified archive. Reuse the ready path's revision
 * high-water selection, public fallback and durable receipts; never load the
 * old raw APK snapshot or download dated cores. */
export async function prepareLegacyBankRateHistory(core: CorePayload, manifest: Manifest, index: DatesIndex | null,
  archive: HistoricalBankRateCatalogue, isCurrent: () => boolean): Promise<LegacyBankRateHistoryResult> {
  // Refuse excessive combined date work before any legacy installation.
  const dateBudget = new Set<string>();
  const reserve = (day: string) => {
    if (!dateBudget.has(day)) { assertCapacityCount(dateBudget.size + 1, HISTORY_CAPACITY.days, 'legacy ready date union'); dateBudget.add(day); }
  };
  for (const day of archive.run_dates) reserve(day);
  for (const day of index?.dates ?? []) reserve(day);
  for (const day of Object.keys(index?.revision_heads ?? {})) reserve(day);
  reserve(core.run_date);
  assertHistoryDateCapacity([...dateBudget]);
  let plan: ReadyHistoryPlan | null = null;
  try { plan = await planReadyBankRateHistory(core, manifest, index, null, isCurrent); }
  catch (error) {
    if (error instanceof HistoryCapacityError) throw error;
    /* Independent verified observations do not require the signed fallback. */
  }
  if (!isCurrent()) return { ready: false, contributed: false };
  const selected = plan;
  const fallback = selected?.prepared ?? null;
  for (const day of selected?.dates ?? []) reserve(day);
  for (const day of selected?.heads.keys() ?? []) reserve(day);
  for (const day of fallback?.catalogue.run_dates ?? []) reserve(day);
  assertHistoryDateCapacity([...dateBudget]);
  // Without selected heads only independent producer observations are usable.
  const dates = new Set(archive.run_dates.filter(day => {
    const source = archive.sources[day];
    return day <= core.run_date && source && !archive.unavailable_dates[day] &&
      (source.kind !== 'published_core' || (selected && !selected.conflicts.has(day) &&
        source.manifest_sha256 === selected.heads.get(day)?.manifest_sha256));
  }));
  // Validation is shared by archive identity. One retired consumer must not
  // cancel a live successor joining the same immutable archive.
  const primary = await prepareHistoricalBankRateCatalogueAsync(archive, () => yieldToUi(0));
  if (!isCurrent()) return { ready: false, contributed: false };
  if (!primary) {
    const ready = plan ? await commitReadyBankRateHistory(core, plan, isCurrent) : !!cachedHistoricalBankRateCatalogue(core);
    return { ready, contributed: false };
  }
  // Keep known unavailable days even without a usable fallback. This calendar
  // does not authorize the supplied index's public revision receipts.
  const knownDates = [...new Set([...(selected?.dates ?? selected?.heads.keys() ?? []), ...(index?.dates ?? [])])].sort();
  const selectedIndex: DatesIndex | undefined = knownDates.length ? {
    schema_version: 1, revision_protocol: 1, dates: knownDates, count: knownDates.length,
    min_date: knownDates[0], latest_date: knownDates.at(-1)!, revision_heads: Object.fromEntries(selected?.heads ?? []),
  } : undefined;
  const covered = new Set([...dates, ...Object.keys(fallback?.catalogue.sources ?? {})]);
  const calendar = new Set([...archive.run_dates, ...(fallback?.catalogue.run_dates ?? []), ...(selectedIndex?.dates ?? []), ...(index?.dates ?? [])]);
  for (let time = Date.parse(archive.run_dates.at(-1)!) + 86_400_000; time < Date.parse(core.run_date); time += 86_400_000) {
    const day = new Date(time).toISOString().slice(0, 10);
    reserve(day); calendar.add(day);
  }
  assertHistoryDateCapacity([...dateBudget]);
  const combined = selectHistoricalCatalogueDates(primary, dates, fallback, selectedIndex, selected?.conflicts);
  const missing = [...calendar].filter(day => day < core.run_date && !covered.has(day)).sort();
  if (!isCurrent()) return { ready: false, contributed: false };
  if (plan) {
    const committed = await commitReadyBankRateHistory(core, plan, isCurrent, combined, missing);
    return { ready: committed, contributed: committed && dates.size > 0 };
  }
  installPreparedHistoricalBankRateCatalogue(core, combined, missing);
  return { ready: dates.size > 0, contributed: dates.size > 0 };
}
