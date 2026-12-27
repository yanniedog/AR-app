import { HISTORY_DERIVATION_VERSION, historyDateStatuses } from './historyDerivation';
import { resolveLegacyPublications } from './historicalPublication';
import type { CorePayload } from '../types';
import { debugLog } from '../lib/debugLog';
import { yieldToUi } from '../lib/yieldToUi';
import type { DatesIndex } from './datesIndex';
import { normalizeTimelineDates } from './bankHistoryTransform';
import { assertHistoricalIdentitiesAdvance, historicalRevisionHighWater, historicalSourceIdentity, normalizeHistoryIdentities } from './historyIdentity';
import { bestRatesForCore, productKeysForCore, buildProductHistoryFromRatesAsync, type ProductHistoryPayload } from './productHistoryModel';
import { historicalCatalogueSelection, preparedReadySources, type PreparedHistoricalBankRateCatalogue } from './historicalBankRateCatalogue';
import { assertHistoryDateCapacity, assertHistoryReceiptCapacity, assertProductHistoryCapacity, HistoryCapacityError, ProductHistoryBudget } from './historyCapacity';
import { productCatalogueDates, productCatalogueIndex, productCatalogueIndexConflicts, productRatesFromHistoricalCatalogue, readyProductHistoryIdentity } from './productHistoryCatalogue';
import {
  createDatedFetchCircuit,
  DATED_FETCH_CIRCUIT_LIMIT,
  downloadDatedCore,
  fetchDatesIndexJson,
  historyDatesUpTo,
} from './historyDaily';

export interface SyncProductHistoryOpts {
  targetRunDate: string;
  currentCore: CorePayload;
  coreSha?: string;
  existing?: ProductHistoryPayload | null;
  /** Already validated, transport-bound history for the current core owner. */
  catalogue?: PreparedHistoricalBankRateCatalogue | null;
  /** Runtime consumers never rebuild missing producer history from dated cores. */
  preparedOnly?: boolean;
  /** Exact current-manifest receipt already validated by the cache reader. */
  fallbackIndex?: DatesIndex | null;
  /** Local audits must project verified cache data without starting transport. */
  allowNetwork?: boolean;
  /** Override circuit trip threshold (tests). */
  circuitLimit?: number;
  /** Legacy callers may request a warm-up cadence; publication waits for full capacity validation. */
  checkpointEvery?: number;
  /** Publish a usable recent-history checkpoint while older dates keep warming. */
  onCheckpoint?: (
    payload: ProductHistoryPayload,
    progress: ProductHistorySyncProgress,
  ) => void | Promise<void>;
  /** Stops work when the core revision that requested the sync is no longer current. */
  isCurrent?: () => boolean;
}

export interface ProductHistorySyncProgress {
  successfulDates: number;
  attemptedDates: number;
  totalMissingDates: number;
  lastRunDate: string | null;
  done: boolean;
  circuitOpen: boolean;
}

/**
 * Incrementally download the dated cores missing from `existing` and (re)build the
 * per-product history. The current day is always recomputed from `currentCore`.
 *
 * Version 3 retains every downloaded product, so catalogue growth needs no full
 * re-download. Older caches migrate progressively once; corrected publication
 * identities invalidate only their affected dates.
 */
export async function syncProductHistoryFromDailyPayloads(
  opts: SyncProductHistoryOpts,
): Promise<ProductHistoryPayload> {
  const targetRunDate = String(opts.targetRunDate || '').slice(0, 10);
  if (!targetRunDate) throw new Error('syncProductHistoryFromDailyPayloads: missing targetRunDate');
  // Do this before any refresh or checkpoint, including the identity fast path.
  assertProductHistoryCapacity(opts.existing);
  const preparedSources = opts.catalogue ? preparedReadySources(opts.catalogue) : null;
  const preparedOnly = opts.preparedOnly === true || preparedSources !== null;
  const preparedDates = new Set(preparedSources?.flatMap(input => [...input.acceptedDates]) ??
    (opts.catalogue ? productCatalogueDates(opts.catalogue).filter(day => !!readyProductHistoryIdentity(opts.catalogue, undefined, day)) : []));

  let indexedDates: string[] = [];
  let selectedIndex: DatesIndex | undefined;
  const revisionHighWater = historicalRevisionHighWater(
    opts.existing?.revision_high_water, opts.existing?.source_identities,
  );
  let networkAvailable = opts.allowNetwork !== false;
  let candidateIndex: DatesIndex | null | undefined;
  let publicIndexRejected = false;
  if (networkAvailable) {
    try { candidateIndex = await fetchDatesIndexJson(); }
    catch (err) {
      if (err instanceof HistoryCapacityError) throw err;
      networkAvailable = false;
      debugLog.warn('productHistory', `dates index unavailable; using verified cache receipt: ${String((err as Error)?.message ?? err)}`);
    }
  }
  if (!networkAvailable) candidateIndex = opts.fallbackIndex;
  candidateIndex = productCatalogueIndex(opts.catalogue, candidateIndex);
  try {
    if (!candidateIndex) throw new Error('No selected historical publication receipt');
    const candidateDates = historyDatesUpTo(candidateIndex, targetRunDate);
    assertHistoricalIdentitiesAdvance(candidateIndex, networkAvailable ? candidateDates : [...new Set([
      ...candidateDates, ...Object.keys(revisionHighWater).filter(day => day <= targetRunDate),
    ])], revisionHighWater);
    selectedIndex = candidateIndex;
    indexedDates = candidateDates;
  } catch (err) {
    if (err instanceof HistoryCapacityError) throw err;
    publicIndexRejected = !!candidateIndex;
    debugLog.warn(
      'productHistory',
      `dates index rejected; retaining cached/current dates: ${String((err as Error)?.message ?? err)}`,
    );
  }
  const wantedDates = normalizeTimelineDates([
    ...indexedDates,
    ...preparedDates,
    ...(opts.catalogue && historicalCatalogueSelection(opts.catalogue) ? productCatalogueDates(opts.catalogue) : []),
    ...(opts.existing?.run_dates ?? []),
    targetRunDate,
  ]);

  assertHistoryDateCapacity(wantedDates);
  // A retained rollback barrier is independent of the chart axis. Reserve
  // capacity for every selected date before the first progressive checkpoint.
  assertHistoryReceiptCapacity(Object.keys(revisionHighWater), wantedDates);
  const sameDerivation = opts.existing?.derivation_version === HISTORY_DERIVATION_VERSION;
  const publications = !preparedOnly && selectedIndex && networkAvailable ? await resolveLegacyPublications(selectedIndex, indexedDates.filter(d => d !== targetRunDate), opts.isCurrent) : new Map();
  const selectedIdentity = (date: string): string | undefined => {
    const independentOrSelected = readyProductHistoryIdentity(opts.catalogue, selectedIndex, date);
    const identity = independentOrSelected ?? (productCatalogueIndexConflicts(selectedIndex ?? candidateIndex, date) ? undefined :
      selectedIndex?.revision_heads?.[date] ? historicalSourceIdentity(selectedIndex, date) : publications.get(date)?.identity);
    return publicIndexRejected && identity?.startsWith('revision:') ? undefined : identity;
  };
  // A local receipt cannot re-resolve mutable legacy manifests. Preserve their
  // already verified cached slices, without inventing identities for new ones.
  const reusableDates = new Set((opts.existing?.run_dates ?? []).filter(date => {
    const previous = opts.existing?.source_identities?.[date];
    if (!sameDerivation || !previous) return false;
    const readyIdentity = readyProductHistoryIdentity(opts.catalogue, selectedIndex, date);
    // Independent producer observations belong to the current core's ready
    // payload. They neither need a public index nor survive its removal from
    // that payload; a failed index refresh must not keep an older producer's rate.
    if ([previous, readyIdentity].some(value => value?.startsWith('prepared:') || value?.startsWith('catalogue:'))) return previous === readyIdentity;
    if (productCatalogueIndexConflicts(candidateIndex, date)) return false;
    if (!selectedIndex) {
      // Rejecting a stale index must not erase an exact, already verified
      // corrected slice. It also must not bless an older/equivocating slice
      // when a stronger identity survived separately in the high-water ledger.
      return !revisionHighWater[date] || previous === revisionHighWater[date];
    }
    return preparedDates.has(date) ? previous === selectedIdentity(date) :
      !indexedDates.includes(date) || (opts.existing?.schema_version === 3 &&
        ((!networkAvailable && !selectedIndex.revision_heads?.[date]) || previous === selectedIdentity(date)));
  }));
  const sourceIdentities = Object.fromEntries([...reusableDates].map(date => [date, opts.existing!.source_identities![date]]));
  // Recent dates are useful to product charts immediately; older dates continue
  // warming in the same background task after progressive checkpoints land.
  let toFetch = wantedDates
    .filter((d) => d !== targetRunDate && !reusableDates.has(d) && (indexedDates.includes(d) || preparedDates.has(d)) && !!selectedIdentity(d))
    .sort((a, b) => b.localeCompare(a));

  // Matching immutable core identity and date axis prove today's point and all
  // retained history are already exact. Avoid rebuilding thousands of
  // product/date cells merely to return and persist the same ledger.
  if (
    opts.existing &&
    !publicIndexRejected &&
    opts.existing.schema_version === 3 &&
    sameDerivation &&
    !!opts.coreSha &&
    opts.existing.core_sha === opts.coreSha &&
    opts.existing.run_date === targetRunDate &&
    toFetch.length === 0 &&
    wantedDates.every(date => date === targetRunDate || reusableDates.has(date)) &&
    wantedDates.length === opts.existing.run_dates.length &&
    wantedDates.every((date, index) => date === opts.existing!.run_dates[index]) &&
    (opts.isCurrent?.() ?? true)
  ) {
    return opts.existing;
  }
  const budget = new ProductHistoryBudget(wantedDates.length);
  for (const key of Object.keys(opts.existing?.products ?? {})) budget.reserveKey(key);
  const keys = productKeysForCore(opts.currentCore, budget);
  const bestByDate = opts.catalogue && (selectedIndex || preparedDates.size) && toFetch.length
    ? await productRatesFromHistoricalCatalogue(opts.catalogue, selectedIndex ?? null, toFetch, opts.isCurrent, undefined, budget)
    : new Map<string, Map<string, number>>();
  const packedDates = bestByDate.size;
  for (const day of bestByDate.keys()) sourceIdentities[day] = selectedIdentity(day)!;
  toFetch = toFetch.filter(day => !bestByDate.has(day));
  // Today's exact installed rows always win, independently of a catalogue's
  // embedded current point or a subsequently published index correction.
  bestByDate.set(targetRunDate, bestRatesForCore(opts.currentCore, keys, budget));
  // The installed core may precede a newly selected revision for today. Its hash
  // remains authoritative; do not label it with an unacquired index head.
  if (opts.coreSha) sourceIdentities[targetRunDate] = `core:${opts.coreSha}`;

  debugLog.info(
    'productHistory',
    `sync start target=${targetRunDate} want=${wantedDates.length} packed=${packedDates} fetch=${toFetch.length}`,
  );
  // #region agent log
  const _syncT0 = Date.now();
  debugLog.debug(
    'perf',
    `productHistory syncStart want=${wantedDates.length} fetch=${toFetch.length} existing=${opts.existing?.run_dates?.length ?? 0}`,
  );
  // #endregion

  const isCurrent = opts.isCurrent ?? (() => true);
  let fetchedOk = 0;
  let attempted = 0;
  let lastRunDate: string | null = null;
  let circuitOpen = false;
  let superseded = false;

  const buildAvailable = async (): Promise<ProductHistoryPayload> => {
    // An empty authoritative map clears stale rates on failed/unselected dates,
    // while preserving those dates as explicit null gaps in every series.
    const availableRates = new Map(bestByDate);
    for (const date of wantedDates) if (!availableRates.has(date) && !reusableDates.has(date)) availableRates.set(date, new Map());
    const built = await buildProductHistoryFromRatesAsync([
      availableRates,
      keys,
      wantedDates,
      targetRunDate,
      opts.existing,
      opts.coreSha,
    ], () => yieldToUi(0));
    built.source_identities = normalizeHistoryIdentities(sourceIdentities, wantedDates);
    built.date_status = historyDateStatuses(wantedDates, built.source_identities);
    built.revision_high_water = historicalRevisionHighWater(revisionHighWater, sourceIdentities);
    assertProductHistoryCapacity(built);
    if (!Object.keys(built.products).length) {
      throw new Error('product history sync produced no series');
    }
    return built;
  };

  const publishCheckpoint = async (
    done: boolean,
    prepared?: ProductHistoryPayload,
  ): Promise<ProductHistoryPayload | null> => {
    if (!isCurrent()) {
      superseded = true;
      return null;
    }
    const built = prepared ?? await buildAvailable();
    if (!isCurrent()) { superseded = true; return null; }
    await opts.onCheckpoint?.(built, {
      successfulDates: fetchedOk,
      attemptedDates: attempted,
      totalMissingDates: toFetch.length,
      lastRunDate,
      done,
      circuitOpen,
    });
    return built;
  };

  // A ready-payload app never rebuilds its history by downloading dated cores.
  // Unprepared dates remain explicit gaps until the producer publishes them.
  if (!preparedOnly && networkAvailable && toFetch.length) {
    const circuit = createDatedFetchCircuit(opts.circuitLimit ?? DATED_FETCH_CIRCUIT_LIMIT);
    for (let fetchIndex = 0; fetchIndex < toFetch.length; fetchIndex += 1) {
      const runDate = toFetch[fetchIndex];
      if (!isCurrent()) {
        superseded = true;
        break;
      }
      if (circuit.isOpen) break;
      attempted += 1;
      let datedRates: Map<string, number>;
      try {
        const datedCore = await downloadDatedCore(runDate, selectedIndex, publications.get(runDate));
        if (!isCurrent()) {
          superseded = true;
          break;
        }
        datedRates = bestRatesForCore(datedCore, productKeysForCore(datedCore, budget), budget);
      } catch (err) {
        if (err instanceof HistoryCapacityError) throw err;
        circuit.failure();
        debugLog.warn(
          'productHistory',
          `dated core failed run_date=${runDate}: ${String((err as Error)?.message ?? err)}`,
        );
        if (circuit.isOpen) {
          circuitOpen = true;
          debugLog.warn(
            'productHistory',
            `dated fetch circuit open after ${opts.circuitLimit ?? DATED_FETCH_CIRCUIT_LIMIT} consecutive failures; skipping remaining`,
          );
          break;
        }
        continue;
      }
      bestByDate.set(runDate, datedRates);
      sourceIdentities[runDate] = selectedIdentity(runDate)!;
      circuit.success();
      fetchedOk += 1;
      lastRunDate = runDate;
      // Yield after every dated core so tab presses stay responsive during
      // the one-time ~60-day warm (production logs showed multi-minute JS stalls).
      await yieldToUi();
      // A later edition may introduce new keys. No partial durable replacement
      // until the complete bounded acquisition is accepted.
      // #region agent log
      if (fetchedOk === 1 || fetchedOk % 10 === 0 || fetchedOk === toFetch.length) {
        debugLog.debug(
          'perf',
          `productHistory fetchProgress ok=${fetchedOk}/${toFetch.length} elapsedMs=${Date.now() - _syncT0} last=${runDate}`,
        );
      }
      // #endregion
    }
  }

  const built = await buildAvailable();
  if (!isCurrent()) superseded = true;
  if (superseded) {
    debugLog.info(
      'productHistory',
      `sync superseded run_date=${targetRunDate} ok=${fetchedOk}/${toFetch.length}`,
    );
  } else {
    await publishCheckpoint(true, built);
  }
  debugLog.info(
    'productHistory',
    `sync ok run_date=${built.run_date} slices=${built.run_dates.length} products=${Object.keys(built.products).length}`,
  );
  return built;
}
