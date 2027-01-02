import type { CorePayload, Manifest } from '../types';
import type { DatesIndex } from './datesIndex';
import type { HistoricalBankRateReady } from './historicalBankRateReadyWire';
import type { ReadyHistorySource } from './historicalBankRateReady';
import { prepareHistoricalBankRateReadySources, type PreparedHistoricalBankRateCatalogue } from './historicalBankRateCatalogue';
import { clearHistoricalBankRateCatalogue, historicalCatalogueOwner, installPreparedHistoricalBankRateCatalogue, markPreparedHistoricalBankRateHistory } from './historicalBankRateCatalogueStore';
import { cache } from './cache';
import { parseHistoryDatesIndex, selectBoundedReadyHistoryReceipts } from './historyDatesIndex';
import { assertReadyHistoryCapacity } from './historicalBankRateReadyAcceptance';
import { HistoryCapacityError, assertCapacityCount, assertHistoryDateCapacity, HISTORY_CAPACITY } from './historyCapacity';
import type { PayloadRevisionHead } from './payloadRevision';
import { backgroundPayloadWork } from '../lib/backgroundPayloadWork';
import { yieldToUi } from '../lib/yieldToUi';
import { compactPublicReadyHistory, decodeRetainedReadyHistory, encodeRetainedReadyHistory, needsRetainedReadyMigration, type RetainedReadyHistory } from './historicalBankRateReadyRetention';
import { debugLog } from '../lib/debugLog';

interface ReadyHistorySelection {
  sources: HistoricalBankRateReady[]; receipt: string; prepared: PreparedHistoricalBankRateCatalogue;
  heads: ReadonlyMap<string, PayloadRevisionHead>; dates: ReadonlySet<string>; conflicts: ReadonlySet<string>;
}
export interface ReadyHistoryPlan extends ReadyHistorySelection {
  missing: readonly string[];
  retentionText: string | null;
}
const installed = new WeakMap<CorePayload, ReadyHistorySelection>();
export const selectedPreparedHistoryHeads = (core: CorePayload) => installed.get(historicalCatalogueOwner(core));

/** Select receipts and date masks only. Classification, tier merging and archive
 * rebuilding are producer work; missing or superseded dates remain gaps. */
export async function planReadyBankRateHistory(core: CorePayload, manifest: Manifest,
  freshIndex: DatesIndex | null, detached: HistoricalBankRateReady | null,
  isCurrent: () => boolean = () => true): Promise<ReadyHistoryPlan | null> {
  const work = backgroundPayloadWork.begin('Prepared bank history', core.run_date, 'Opening prepared fallback', isCurrent);
  try {
    if (!isCurrent()) return null;
    if (core.run_date !== manifest.run_date) { work.finish('unavailable'); return null; }
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getBundledHistoricalBankRateReady, bundledHistoricalReadyBinding } = require('./bundledHistoricalBankRateReady') as typeof import('./bundledHistoricalBankRateReady');
    const checkpoint = async () => { await yieldToUi(0); if (!isCurrent()) throw new Error('Prepared history superseded'); work.checkpoint(); };
    // Shared immutable fallback decoding may outlive this core owner. Let a
    // successor join it; ownership is checked after the shared result resolves.
    const baseline = await getBundledHistoricalBankRateReady({ yieldControl: async () => {
      await yieldToUi(0); work.checkpoint();
    } });
    if (!isCurrent()) return null;
    work.stage('Selecting exact historical publications');
    const capacityAwareFallback = (error: unknown): null => { if (error instanceof HistoryCapacityError) throw error; return null; };
    const meta = await cache.readMeta?.(true).catch(capacityAwareFallback) ?? null;
    if (!isCurrent()) return null;
    const savedIndex = meta ? parseHistoryDatesIndex(meta.historyDatesIndex, meta.manifest, true) : null;
    const decodeStrict = (text: string) => decodeRetainedReadyHistory(text, checkpoint, true);
    const retained = await cache.readRetainedReadyHistory?.(decodeStrict, true).catch(capacityAwareFallback) ?? null;
    if (!isCurrent()) return null;
    const baselineIndex = bundledHistoricalReadyBinding.index;
    // Keep the greatest known revision independently for every date. Choosing
    // one entire index can lose corrections when two indexes advance different
    // dates. Equal-revision equivocation fails closed for that date.
    const { heads, conflicts, selectedDates, calendarBudget, reserve } = selectBoundedReadyHistoryReceipts(
      [baselineIndex, savedIndex, freshIndex], retained?.heads ?? {}, retained?.conflicts ?? [], core.run_date);
    const covered = new Set<string>();
    const inputs: ReadyHistorySource[] = [];
    for (const ready of [detached, retained?.ready, baseline]) if (ready) {
      assertReadyHistoryCapacity(ready);
      // Full source axes matter even where observations are unavailable or not selected.
      for (const day of ready.run_dates) reserve(calendarBudget, day);
      const acceptedDates = ready.run_dates.filter(day => {
        const source = ready.sources[day];
        if (day > core.run_date || covered.has(day) || !source || ready.unavailable_dates[day]) return false;
        if (source.kind === 'published_core' && (conflicts.has(day) || source.manifest_sha256 !== heads.get(day)?.manifest_sha256)) return false;
        reserve(calendarBudget, day); reserve(covered, day);
        return true;
      });
      inputs.push({ ready, acceptedDates });
    }
    assertHistoryDateCapacity([...calendarBudget]);
    const receipt = JSON.stringify([inputs.map(input => input.acceptedDates), [...selectedDates].sort()]);
    const previous = installed.get(historicalCatalogueOwner(core));
    const prepared = previous?.receipt === receipt && previous.sources.length === inputs.length &&
      previous.sources.every((ready, index) => ready === inputs[index].ready)
      ? previous.prepared : prepareHistoricalBankRateReadySources(inputs);
    if (!prepared || !isCurrent()) {
      work.finish('unavailable'); return null;
    }
    const calendar = [...prepared.catalogue.run_dates];
    for (const day of calendar) reserve(calendarBudget, day);
    assertHistoryDateCapacity([...calendarBudget]);
    for (let date = Date.parse(calendar.at(-1)!) + 86_400_000; date < Date.parse(core.run_date); date += 86_400_000) {
      assertCapacityCount(calendar.length + 1, HISTORY_CAPACITY.days, 'retained ready calendar');
      const day = new Date(date).toISOString().slice(0, 10);
      reserve(calendarBudget, day);
      calendar.push(day);
    }
    assertHistoryDateCapacity([...calendarBudget]);
    const missing = [...new Set([...calendar, ...selectedDates])]
      .filter(day => day < core.run_date && !covered.has(day)).sort();
    // Retain only public observations the APK cannot restore. Independent
    // selected-contract observations belong to their current core's payload.
    const retainedDates = new Set<string>();
    const retentionInputs: ReadyHistorySource[] = [];
    for (const ready of [detached, retained?.ready]) if (ready) {
      const acceptedDates = Object.entries(ready.sources).filter(([day, source]) => {
        const bundled = baseline?.sources[day];
        if (day > core.run_date || retainedDates.has(day) || source.kind !== 'published_core' || ready.unavailable_dates[day] ||
          conflicts.has(day) || source.manifest_sha256 !== heads.get(day)?.manifest_sha256 ||
          (bundled?.kind === 'published_core' && !baseline!.unavailable_dates[day] && bundled.manifest_sha256 === source.manifest_sha256)) return false;
        retainedDates.add(day); return true;
      }).map(([day]) => day);
      if (acceptedDates.length) retentionInputs.push({ ready, acceptedDates });
    }
    const sourceReceipt = (values: readonly ReadyHistorySource[]) => JSON.stringify(values.flatMap(input => input.acceptedDates.map(day =>
      [day, input.ready.sources[day]])).sort(([a], [b]) => String(a).localeCompare(String(b))));
    const retainedInputs = retained?.ready ? [{ ready: retained.ready, acceptedDates: Object.keys(retained.ready.sources) }] : [];
    const nextHeads = Object.fromEntries([...heads].sort(([a], [b]) => a.localeCompare(b)));
    const nextConflicts = [...conflicts].sort();
    let retentionText: string | null = null;
    if (needsRetainedReadyMigration(retained) || sourceReceipt(retentionInputs) !== sourceReceipt(retainedInputs) ||
        JSON.stringify(nextHeads) !== JSON.stringify(retained?.heads ?? {}) ||
        JSON.stringify(nextConflicts) !== JSON.stringify(retained?.conflicts ?? [])) {
      try {
        work.stage('Retaining verified prepared public dates');
        const ready = await compactPublicReadyHistory(retentionInputs, checkpoint);
        const checkpointValue: RetainedReadyHistory = { schema_version: 1, ready, heads: nextHeads, conflicts: nextConflicts };
        retentionText = await encodeRetainedReadyHistory(checkpointValue, checkpoint);
        if (!isCurrent()) return null;
      } catch (error) {
        if (!isCurrent()) return null;
        if (error instanceof HistoryCapacityError) throw error;
        debugLog.warn('bank-history-ready', `Public retention checkpoint unavailable; previous cache preserved: ${String((error as Error)?.message ?? error)}`);
      }
    }
    if (!isCurrent()) return null;
    work.finish(detached ? 'completed' : 'fallback');
    return { sources: inputs.map(input => input.ready), receipt, prepared, heads, dates: selectedDates, conflicts, missing, retentionText };
  } catch (error) {
    work.finish('failed');
    throw error;
  } finally {
    if (!isCurrent()) work.finish('superseded');
  }
}

/** Publish only a fully validated plan. A legacy caller can provide its already
 * capacity-checked combined catalogue, without ever publishing a partial ready
 * fallback. The original ready selection stays the reusable fallback identity. */
export async function commitReadyBankRateHistory(core: CorePayload, plan: ReadyHistoryPlan,
  isCurrent: () => boolean, publication = plan.prepared, missing = plan.missing): Promise<boolean> {
  if (!isCurrent()) return false;
  try {
    if (plan.retentionText !== null) {
      const checkpoint = async () => { await yieldToUi(0); if (!isCurrent()) throw new Error('Prepared history superseded'); };
      await cache.writeRetainedReadyHistory?.(plan.retentionText, isCurrent,
        text => decodeRetainedReadyHistory(text, checkpoint, true));
    }
  } catch (error) {
    if (!isCurrent()) return false;
    if (error instanceof HistoryCapacityError) throw error;
    debugLog.warn('bank-history-ready', `Public retention checkpoint unavailable; previous cache preserved: ${String((error as Error)?.message ?? error)}`);
  }
  if (!isCurrent()) return false;
  clearHistoricalBankRateCatalogue(core);
  installPreparedHistoricalBankRateCatalogue(core, publication, missing);
  const { sources, receipt, prepared, heads, dates, conflicts } = plan;
  installed.set(historicalCatalogueOwner(core), { sources, receipt, prepared, heads, dates, conflicts });
  return true;
}

export async function prepareReadyBankRateHistory(core: CorePayload, manifest: Manifest,
  freshIndex: DatesIndex | null, detached: HistoricalBankRateReady | null,
  isCurrent: () => boolean = () => true): Promise<boolean> {
  markPreparedHistoricalBankRateHistory(core);
  const plan = await planReadyBankRateHistory(core, manifest, freshIndex, detached, isCurrent);
  if (!plan) { if (isCurrent()) clearHistoricalBankRateCatalogue(core); return false; }
  return commitReadyBankRateHistory(core, plan, isCurrent);
}
