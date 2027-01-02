import { bootMark } from '../lib/bootTrace';
import { afterFirstValue, isFirstValuePending } from '../lib/firstValue';
import { COMPACT_HISTORY_NORMALIZATION_VERSION, HISTORY_DERIVATION_VERSION } from './historyDerivation';
import { cache } from './cache';
import {
  downloadBankInsights,
  downloadBankSpreadHistory,
  downloadDetails,
  downloadHistoryBanks,
  downloadRbaCalendar,
  downloadSearchIndex,
} from './payload';
import { shouldWarmDetails } from './optionalPrefs';
import { verifiedDetailsSha } from './detailsIdentity';
import { dailyHistorySha } from './historyDaily';
import { normalizeHistoryBanksPayload } from './historyPayload';
import type { HistoryBanksPayload } from './historyPayload';
import { normalizeBankInsightsPayload } from './bankInsights';
import {
  normalizeProductHistoryPayload,
  syncProductHistoryFromDailyPayloads,
  type ProductHistoryPurpose,
  type ProductHistoryPayload,
} from './productHistory';
import { effectiveBankInsights, effectiveDeepSearch, effectiveHistoryRibbon } from '../lib/proAccess';
import { backgroundPayloadWork, type BackgroundWorkOutcome, type BackgroundWorkHandle } from '../lib/backgroundPayloadWork';
import { debugLog } from '../lib/debugLog';
import { isLocalAppHealthAudit } from '../lib/appHealthTransportGuard';
import { logDegradation, logEnsureSkipped } from '../lib/degradationLog';
import type { AppState, StoreGet, StoreSet } from './storeTypes';
import { yieldToUi } from '../lib/yieldToUi';
import {
  historyBanksSyncState,
  productHistorySyncState,
  readValidatedHistoryBanks,
} from './storeHelpers';
import {
  buildSuitabilityIndex,
  installSuitabilityIndex,
  rebuildAndInstallSuitabilityIndex,
  getSuitabilityIndex,
  suitabilityIndexMatches,
} from './suitabilityIndex';
import { isSuitabilityFilterReady } from './suitabilityGate';
import { computeChanges, notify } from './notifications';
import {
  integrateRbaCalendarIntoCore,
  refreshRbaCalendarFromOfficial,
} from './rbaOfficialLive';
import { replaceAssetData } from './assetState';
import { rebindCoreIntegrity } from './sectionIntegrity';
import { samePayloadIdentity } from './payloadRevision';
import { waitForBankRateHistoryPreparation } from './storeBankRateHistory';
import { cachedHistoricalBankRateCatalogue } from './historicalBankRateCatalogueStore';
import { parseHistoryDatesIndex } from './historyDatesIndex';
import { HistoryCapacityError } from './historyCapacity';
import { createMissingPublicPayloadRecovery } from './missingPublicPayloadRecovery';
import { stagedSpreadFor } from './stagedOptionalAssets';

/** Coalesce concurrent ensureDetails callers onto one in-flight load. */
let detailsEnsureInFlight: Promise<void> | null = null;
let detailsWorkInFlight: BackgroundWorkHandle | null = null;
/** Bumped when a force warm abandons a hung/stale in-flight ensure. */
let detailsEnsureGeneration = 0;
/** Coalesce deep-search loads for the same content-addressed data edition. */
let searchIndexEnsureInFlight: { key: string; promise: Promise<void> } | null = null;
let historyBanksRequest = 0;
let historyBanksInFlightManifest: AppState['manifest'] = null;

export function createEnsureActions(set: StoreSet, get: StoreGet) {
  const recoverMissingPublication = createMissingPublicPayloadRecovery(get);
  // Only values verified by this action may bypass the disk cache. A bare
  // bankSpreadHistory value in the store is not evidence of its generation.
  let verifiedSpread: {
    coreSha: string;
    spreadSha: string;
    runDate: string;
    payload: AppState['bankSpreadHistory'];
  } | null = null;
  const retainVerifiedSpread = (
    identity: { coreSha: string; spreadSha: string; runDate: string },
    payload: NonNullable<AppState['bankSpreadHistory']>,
  ) => {
    // A reused verification must not allow later in-place edits to bypass the
    // disk validator. These normalized records contain only objects/arrays.
    for (const series of Object.values(payload.banks)) {
      for (const values of Object.values(series)) Object.freeze(values);
      Object.freeze(series);
    }
    Object.freeze(payload.banks);
    Object.freeze(payload.cohorts);
    Object.freeze(payload.run_dates);
    Object.freeze(payload);
    verifiedSpread = { ...identity, payload };
  };
  const revisionBoundSet = (): StoreSet => {
    const captured = get().manifest;
    return (patch) => {
      const current = get().manifest;
      if ((captured?.payload_revision || current?.payload_revision) &&
          (!current || !samePayloadIdentity(captured, current))) return;
      set(patch);
    };
  };
  const datasetStillCurrent = (
    runDate: string,
    coreSha: string,
    detailsSha: string,
    detailsRunDate: string | null | undefined,
  ): boolean => {
    const cur = get();
    return (
      cur.core?.run_date === runDate &&
      (cur.manifest?.files.core.sha256 ?? '') === coreSha &&
      (cur.manifest?.files.details.sha256 ?? '') === detailsSha &&
      (cur.details?.run_date ?? null) === (detailsRunDate ?? null)
    );
  };

  return {
    async ensureDetails(
      opts: { forProductView?: boolean; force?: boolean; abandonInFlight?: boolean } = {},
    ) {
      const { forProductView = false, force = false, abandonInFlight = false } = opts;
      if (!get().core) return;

      // Wait for the in-flight load instead of silently no-oping — Home's
      // force-warm used to miss the post-ingest rebuild when bootstrap/refresh
      // had already claimed detailsLoading. Same-frame force callers still
      // coalesce; abandonInFlight escapes a hung owner (Home Retry).
      if (detailsEnsureInFlight) {
        if (!abandonInFlight) {
          await detailsEnsureInFlight;
          return;
        }
        detailsEnsureGeneration += 1;
        detailsWorkInFlight?.stage('Abandoning superseded details request');
        detailsWorkInFlight?.finish('superseded');
        detailsWorkInFlight = null;
        detailsEnsureInFlight = null;
      }

      const { details, core, manifest, source, detailsLoading, prefs, subscriptions } = get();
      if (!core) return;
      if (!abandonInFlight && detailsLoading) return;
      if (!forProductView && !force && !shouldWarmDetails(prefs, subscriptions)) return;

      const wantSha = manifest?.files.details.sha256 ?? null;
      const detailsSha = wantSha ?? '';
      const coreSha = manifest?.files.core.sha256 ?? '';
      const runDate = core.run_date;
      const myGeneration = detailsEnsureGeneration;
      let reensureAfter = false;

      const work = backgroundPayloadWork.begin('Product details and suitability index', runDate, 'Reading details cache metadata');
      detailsWorkInFlight = work;
      let workOutcome: BackgroundWorkOutcome = 'unavailable';
      const run = (async () => {
        // Claim the load before the first await. Home, Browse, and product screens
        // can request details in the same frame; without this synchronous claim
        // they can all pass the initial guard and parse/download the large asset.
        set({ detailsLoading: true });
        try {
          const meta = await cache.readMeta();
          if (myGeneration !== detailsEnsureGeneration) return;
          // Verified details already in memory count even while their disk receipt is still
          // pending (a first-install save follows the first Rates paint).
          const heldVerified = details != null && !!wantSha && verifiedDetailsSha(details) === wantSha;
          const shaOk = !wantSha || meta?.detailsSha === wantSha;
          if (details && details.run_date === core.run_date && (shaOk || heldVerified) && (!wantSha || verifiedDetailsSha(details) === wantSha)) {
            workOutcome = 'completed';
            if (!suitabilityIndexMatches(getSuitabilityIndex(), runDate, coreSha, detailsSha)) {
              work.stage('Rebuilding suitability index from loaded details');
              const builtLoaded = await rebuildAndInstallSuitabilityIndex(
                core,
                details,
                detailsSha,
                () => datasetStillCurrent(runDate, coreSha, detailsSha, details.run_date),
                coreSha,
              );
              if (builtLoaded) bootMark('suitability-built');
            }
            return;
          }

          const datasetUnchanged = () => {
            if (myGeneration !== detailsEnsureGeneration) return false;
            const cur = get();
            return (
              cur.core?.run_date === core.run_date &&
              cur.manifest?.files.core.sha256 === manifest?.files.core.sha256 &&
              cur.manifest?.files.details.sha256 === manifest?.files.details.sha256
            );
          };

          // A stale details file expands to several megabytes. Its hash mismatch
          // already proves it cannot satisfy this core, so do not parse it merely
          // to throw it away before downloading the current asset.
          work.stage('Reading and validating cached product details');
          const cached = shaOk ? await cache.readDetails({
            stage: stage => work.stage(({ read: 'Details cache read', parse: 'Details JSON parse', verify: 'Details integrity check' } as const)[stage]),
            checkpoint: work.checkpoint,
          }) : null;
          if (cached) bootMark('details-cache-read');
          if (cached && cached.run_date === core.run_date && (!wantSha || verifiedDetailsSha(cached) === wantSha)) {
            if (datasetUnchanged()) {
              workOutcome = 'completed';
              // Publish with the gate opening, as for downloaded details: one preparation pass.
              const publishCached = () => {
                if (datasetUnchanged() && get().details !== cached) set({ details: cached });
              };
              work.stage('Rebuilding suitability index from cached details');
              let builtCached: Awaited<ReturnType<typeof rebuildAndInstallSuitabilityIndex>> = null;
              try {
                builtCached = await rebuildAndInstallSuitabilityIndex(
                  core,
                  cached,
                  detailsSha,
                  datasetUnchanged,
                  coreSha,
                  publishCached,
                );
              } finally {
                publishCached();
              }
              if (builtCached) bootMark('suitability-built');
            }
            return;
          }
          if (source === 'remote' && manifest) {
            work.stage('Downloading and decoding product details');
            bootMark('details-start');
            const downloaded = await downloadDetails(
              manifest.files.details.url,
              manifest.files.details.sha256,
              { expectedBytes: manifest.files.details.bytes, requireExactBytes: !!manifest.payload_revision,
                maxCompressedBytes: 64 * 1024 * 1024, maxInflatedBytes: 192 * 1024 * 1024 },
            );
            bootMark('details-fetched');
            const fresh = downloaded.details;
            if (!datasetUnchanged()) return;
            // Open the suitability gate first: the first Rates paint waits for it, while
            // hashing and writing the multi-megabyte details cache does not need to.
            // Details join the store in the same tick as the gate opening. Publishing them
            // earlier made every details consumer prepare its rows twice, once for the new
            // details and again when the gate opened, while the index build competed for the thread.
            const publishFresh = () => {
              if (datasetUnchanged() && get().details !== fresh) set({ details: fresh });
            };
            work.stage('Rebuilding suitability index from downloaded details');
            let builtFresh: Awaited<ReturnType<typeof rebuildAndInstallSuitabilityIndex>> = null;
            try {
              builtFresh = await rebuildAndInstallSuitabilityIndex(
                core,
                fresh,
                manifest.files.details.sha256,
                datasetUnchanged,
                coreSha,
                publishFresh,
              );
            } finally {
              publishFresh();
            }
            if (builtFresh) bootMark('suitability-built');
            if (!datasetUnchanged()) return;
            const persist = async (stillCurrent: () => boolean): Promise<boolean> => {
              await cache.writeDetails(downloaded.compressed ?? downloaded.text,
                manifest.payload_revision ? manifest.files.details.sha256 : undefined, manifest.files.details.sha256);
              if (!stillCurrent()) return false;
              await cache.updateMeta({
                // Optional manifest entries may have been refreshed since this ensure began.
                manifest: get().manifest ?? manifest,
                source: 'remote',
                savedAt: new Date().toISOString(),
                coreSha: manifest.files.core.sha256,
                detailsSha: manifest.files.details.sha256,
              });
              if (!stillCurrent()) return false;
              bootMark('details-saved');
              return true;
            };
            if (isFirstValuePending()) {
              // Hashing and writing the multi-megabyte cache starves the first Rates paint, so it
              // follows it. The ensure completes now: callers and loading flags must not wait on it.
              const sameDataset = () => {
                const cur = get();
                return cur.core?.run_date === core.run_date &&
                  cur.manifest?.files.core.sha256 === manifest.files.core.sha256 &&
                  cur.manifest?.files.details.sha256 === manifest.files.details.sha256;
              };
              void (async () => {
                await afterFirstValue();
                if (sameDataset()) await persist(sameDataset);
              })().catch((err) => debugLog.warn('store', `details cache save failed: ${String((err as Error)?.message ?? err)}`));
              workOutcome = 'completed';
              return;
            }
            work.stage('Saving verified product details');
            if (!(await persist(datasetUnchanged))) return;
            workOutcome = 'completed';
            return;
          }
        } catch (err) {
          workOutcome = 'failed';
          if (myGeneration !== detailsEnsureGeneration) return;
          recoverMissingPublication(err, manifest, () => get().ensureDetails({ force: true, forProductView }));
          const msg = String((err as Error)?.message ?? err);
          debugLog.warn('store', `ensureDetails failed: ${msg}`);
          logDegradation('warn', 'store.ensureFailed', { fn: 'ensureDetails', error: msg });
        } finally {
          if (myGeneration !== detailsEnsureGeneration) return;
          set({ detailsLoading: false });
          const cur = get();
          const movedOn =
            cur.core?.run_date !== core.run_date ||
            cur.manifest?.files.core.sha256 !== manifest?.files.core.sha256 ||
            cur.manifest?.files.details.sha256 !== manifest?.files.details.sha256;
          if (cur.core && movedOn) {
            // Defer until after detailsEnsureInFlight clears in tracked.finally —
            // calling ensureDetails here would coalesce onto this same promise.
            reensureAfter = true;
            return;
          }
          // Last resort: if details for this manifest are already trusted on disk
          // but the suitability index is still sealed, rebuild from those details.
          // Never open a core-only / stale-details gate here — that can mark
          // restricted products as broadly available after a transient details
          // failure. Home's retry UI covers a still-closed gate once loading settles.
          if (cur.core && !isSuitabilityFilterReady(false)) {
            const liveCoreSha = cur.manifest?.files.core.sha256 ?? '';
            const wantDetailsSha = cur.manifest?.files.details.sha256 ?? '';
            const meta = await cache.readMeta();
            const detailsShaTrusted =
              !!wantDetailsSha && meta?.detailsSha === wantDetailsSha;
            const liveDetails =
              detailsShaTrusted && cur.details?.run_date === cur.core.run_date
                ? cur.details
                : null;
            if (!liveDetails) {
              debugLog.warn(
                'store',
                'ensureDetails leaving suitability gate closed (no trusted matching details)',
              );
              return;
            }
            const liveRunDate = cur.core.run_date;
            const stillThisCore = () =>
              get().core?.run_date === liveRunDate &&
              (get().manifest?.files.core.sha256 ?? '') === liveCoreSha &&
              (get().manifest?.files.details.sha256 ?? '') === wantDetailsSha;
            work.stage('Recovering suitability index from trusted details');
            debugLog.warn(
              'store',
              'ensureDetails rebuilding suitability index from trusted details',
            );
            const installed = await rebuildAndInstallSuitabilityIndex(
              cur.core,
              liveDetails,
              wantDetailsSha,
              stillThisCore,
              liveCoreSha,
            );
            if (!installed && stillThisCore() && !isSuitabilityFilterReady(false)) {
              const built = await buildSuitabilityIndex(
                cur.core,
                liveDetails,
                wantDetailsSha,
                liveCoreSha,
              );
              if (stillThisCore()) installSuitabilityIndex(built);
            }
            if (stillThisCore() && isSuitabilityFilterReady(false)) workOutcome = 'completed';
          }
        }
      })();

      const tracked = run.catch(error => { workOutcome = 'failed'; throw error; }).finally(() => {
        work.finish(myGeneration !== detailsEnsureGeneration || get().core?.run_date !== runDate ||
          (get().manifest?.files.core.sha256 ?? '') !== coreSha ||
          (get().manifest?.files.details.sha256 ?? '') !== detailsSha ? 'superseded' : workOutcome);
        if (detailsWorkInFlight === work) detailsWorkInFlight = null;
        if (detailsEnsureInFlight === tracked) detailsEnsureInFlight = null;
        if (reensureAfter && myGeneration === detailsEnsureGeneration) {
          void get().ensureDetails(opts);
        }
      });
      detailsEnsureInFlight = tracked;
      return tracked;
    },

    async ensureSearchIndex() {
      if (!effectiveDeepSearch(get().prefs)) {
        logEnsureSkipped('ensureSearchIndex', 'proGate');
        set({ searchIndexStatus: 'idle', searchIndexError: null });
        return;
      }
      const { core, manifest, source, searchIndex } = get();
      if (!core) {
        set({ searchIndexStatus: 'unavailable', searchIndexError: 'Rates are not ready yet.' });
        return;
      }
      if (!manifest?.files.search_index) {
        set({
          searchIndexStatus: 'unavailable',
          searchIndexError: 'Deep search is not available for this data edition.',
        });
        return;
      }
      const asset = manifest.files.search_index;
      const coreSha = manifest.files.core.sha256;
      const editionKey = `${coreSha}:${asset.sha256}`;
      if (searchIndexEnsureInFlight?.key === editionKey) {
        return searchIndexEnsureInFlight.promise;
      }
      const editionStillCurrent = () => {
        const current = get();
        return effectiveDeepSearch(current.prefs) &&
          current.core?.run_date === core.run_date &&
          current.manifest?.files.core.sha256 === coreSha &&
          current.manifest?.files.search_index?.sha256 === asset.sha256;
      };
      const run = (async () => {
        set({ searchIndexStatus: 'loading', searchIndexError: null });
        try {
          const meta = await cache.readOptionalMeta();
          if (!editionStillCurrent()) return;
          const shaFresh = meta?.coreSha === coreSha && meta?.searchIndexSha === asset.sha256;
          if (searchIndex && searchIndex.run_date === core.run_date && shaFresh) {
            set({ searchIndexStatus: 'ready', searchIndexError: null });
            return;
          }
          const cached = await cache.readSearchIndex();
          if (!editionStillCurrent()) return;
          if (cached && cached.run_date === core.run_date && shaFresh) {
            set({ searchIndex: cached, searchIndexStatus: 'ready', searchIndexError: null });
            return;
          }
          if (isLocalAppHealthAudit()) {
            set({
              searchIndex: null,
              searchIndexStatus: 'unavailable',
              searchIndexError: 'Deep search is not cached for this data edition. Basic name search still works.',
            });
            return;
          }
          if (source !== 'remote') {
            set({
              searchIndexStatus: 'unavailable',
              searchIndexError: 'Deep search needs the optional live search index.',
            });
            return;
          }
          const { text, searchIndex: fresh } = await downloadSearchIndex(asset.url, asset.sha256);
          if (!editionStillCurrent()) return;
          await cache.writeSearchIndex(text, manifest.payload_revision ? asset.sha256 : undefined);
          if (!editionStillCurrent()) return;
          await cache.writeOptionalMeta({ coreSha, searchIndexSha: asset.sha256 });
          if (!editionStillCurrent()) return;
          set({ searchIndex: fresh, searchIndexStatus: 'ready', searchIndexError: null });
        } catch (err) {
          recoverMissingPublication(err, manifest, () => get().ensureSearchIndex());
          const msg = String((err as Error)?.message ?? err);
          debugLog.warn('store', `ensureSearchIndex failed: ${msg}`);
          logDegradation('warn', 'store.ensureFailed', { fn: 'ensureSearchIndex', error: msg });
          if (editionStillCurrent()) {
            set({
              searchIndexStatus: 'error',
              searchIndexError: 'Deep search could not be loaded. Basic name search still works.',
            });
          }
        }
      })();
      const tracked = run.finally(() => {
        if (searchIndexEnsureInFlight?.promise === tracked) searchIndexEnsureInFlight = null;
      });
      searchIndexEnsureInFlight = { key: editionKey, promise: tracked };
      return tracked;
    },

    async ensureHistoryBanks(opts: { force?: boolean } = {}) {
      const boundSet = revisionBoundSet();
      const requested = get(); let requestId = 0;
      const isCurrent = () => get().core === requested.core && get().manifest === requested.manifest && get().source === requested.source &&
        (!requestId || requestId === historyBanksRequest);
      const set: StoreSet = patch => { if (isCurrent()) boundSet(patch); };
      const { force = false } = opts;
      if (!effectiveHistoryRibbon(get().prefs)) {
        logEnsureSkipped('ensureHistoryBanks', 'proGate');
        return;
      }
      // Trends + refresh + product screens all call this; coalesce so we never
      // download the compact asset three times at once.
      // Key on core + history asset revision so a same-core manifest that only
      // bumps history_banks.sha256 starts a fresh ensure instead of joining stale work.
      const currentCoreSha = get().manifest?.files.core.sha256 ?? '';
      const currentHistorySha = get().manifest?.files.history_banks?.sha256 ?? '';
      if (
        !force &&
        historyBanksSyncState.inFlight &&
        historyBanksSyncState.inFlightCoreSha === currentCoreSha &&
        historyBanksSyncState.inFlightHistorySha === currentHistorySha && historyBanksInFlightManifest === requested.manifest
      ) {
        return historyBanksSyncState.inFlight;
      }
      requestId = ++historyBanksRequest;
      const run = (async () => {
        if (force) set({ historyBanksError: null });
        debugLog.info('store', 'ensureHistoryBanks start');
        // #region agent log
        const _hbT0 = Date.now();
        debugLog.debug(
          'perf',
          `ensureHistoryBanks start force=${force} coreSha=${currentCoreSha.slice(0, 12)}`,
        );
        // #endregion
        const { core, manifest, source, historyBanks } = get();
        if (!core) {
          debugLog.debug('store', 'ensureHistoryBanks skipped (no core)');
          return;
        }
        if (source !== 'remote' || !manifest) {
          set({ historyBanks: null, historyBanksError: null });
          return;
        }

        const coreSha = manifest.files.core.sha256;
        const meta = await cache.readOptionalMeta();
        if (!isCurrent()) return;
        const shaMatches = (sha?: string) => meta?.coreSha === coreSha && meta?.historyBanksSha === sha;
        const cached = historyBanks ?? (await readValidatedHistoryBanks(isCurrent));
        if (!isCurrent()) return;

        const installHistory = async (validated: HistoryBanksPayload, sha: string) => {
          if (!isCurrent()) return;
          await yieldToUi();
          if (!isCurrent()) return;
          const text = JSON.stringify(validated);
          await cache.writeHistoryBanks(text, manifest.payload_revision && /^[a-f0-9]{64}$/.test(sha) ? sha : undefined, isCurrent);
          if (!isCurrent()) return;
          await cache.writeOptionalMeta({ coreSha, historyBanksSha: sha }, isCurrent);
          if (!isCurrent()) return;
          set({ historyBanks: validated, historyBanksError: null });
          debugLog.info(
            'store',
            `ensureHistoryBanks ok run_date=${validated.run_date} slices=${validated.run_dates.length}`,
          );
          // #region agent log
          debugLog.debug(
            'perf',
            `ensureHistoryBanks ok ms=${Date.now() - _hbT0} slices=${validated.run_dates.length}`,
          );
          // #endregion
        };

        const compactAsset = manifest.files.history_banks;
        if (manifest.payload_revision && !compactAsset) {
          set({ historyBanks: null, historyBanksError: null });
          return;
        }
        if (compactAsset) {
          if (!force && cached && cached.run_date === core.run_date && cached.normalization_version === COMPACT_HISTORY_NORMALIZATION_VERSION && shaMatches(compactAsset.sha256)) {
            set({ historyBanks: cached, historyBanksError: null });
            // #region agent log
            debugLog.debug(
              'perf',
              `ensureHistoryBanks cacheHit ms=${Date.now() - _hbT0} slices=${cached.run_dates.length}`,
            );
            // #endregion
            return;
          }
          try {
            const { historyBanks: fresh } = await downloadHistoryBanks(
              compactAsset.url,
              compactAsset.sha256,
            );
            const validated = normalizeHistoryBanksPayload(fresh);
            if (!validated) {
              debugLog.error(
                'store',
                'ensureHistoryBanks rejected payload after download (validation failed)',
              );
              throw new Error('history_banks payload failed validation');
            }
            validated.normalization_version = COMPACT_HISTORY_NORMALIZATION_VERSION;
            await installHistory(validated, compactAsset.sha256);
            return;
          } catch (err) {
            recoverMissingPublication(err, manifest, () => get().ensureHistoryBanks({ force: true }));
            const msg = String((err as Error)?.message ?? err);
            debugLog.warn(
              'store',
              `ensureHistoryBanks compact asset failed: ${msg}`,
            );
            // #region agent log
            debugLog.debug(
              'perf',
              `ensureHistoryBanks compactFail ms=${Date.now() - _hbT0} err=${msg}`,
            );
            // #endregion
            // A transient failure of the tiny compact asset must not fan out to
            // dozens of dated 11 MB cores. Keep any usable cache and let the
            // explicit Retry action try this asset again.
            set({
              historyBanks: cached?.normalization_version === COMPACT_HISTORY_NORMALIZATION_VERSION && cached.run_date === core.run_date && shaMatches(compactAsset.sha256) ? cached : null,
              historyBanksError: msg,
            });
            return;
          }
        }


        // A legacy publication without a prepared summary must not rebuild it
        // from dozens of dated cores. Keep only a previously validated daily
        // summary bound to this exact core; READY profile history is separate.
        const saved = normalizeHistoryBanksPayload(cached);
        const reusable = saved?.run_date === core.run_date &&
          saved.derivation_version === HISTORY_DERIVATION_VERSION &&
          saved.source_identities?.[core.run_date] === `core:${coreSha}` &&
          shaMatches(dailyHistorySha(saved.run_dates)) ? saved : null;
        set({
          historyBanks: reusable,
          historyBanksError: reusable
            ? 'Saved history is available. Refresh data to download the prepared history summary.'
            : 'This data edition has no prepared history summary. Refresh data to load a current edition.',
        });
      })();
      historyBanksInFlightManifest = requested.manifest;
      historyBanksSyncState.inFlightCoreSha = currentCoreSha;
      historyBanksSyncState.inFlightHistorySha = currentHistorySha;
      const promise = run.finally(() => {
        if (historyBanksSyncState.inFlight === promise) {
          historyBanksSyncState.inFlight = null;
          historyBanksSyncState.inFlightCoreSha = null;
          historyBanksSyncState.inFlightHistorySha = null;
        }
      });
      historyBanksSyncState.inFlight = promise;
      return promise;
    },

    async ensureBankInsights(opts: { force?: boolean; cacheOnly?: boolean } = {}) {
      const set = revisionBoundSet();
      const { force = false, cacheOnly = false } = opts;
      if (!effectiveBankInsights()) {
        logEnsureSkipped('ensureBankInsights', 'proGate');
        return;
      }
      const { core, manifest, source, bankInsights } = get();
      if (!core) return;
      if (source !== 'remote' || !manifest) {
        set({
          bankInsights: null,
          bankInsightsError: cacheOnly ? null : 'Bank response analysis needs the latest online dataset.',
        });
        return;
      }
      const asset = manifest.files.bank_history;
      if (!asset) {
        logDegradation('warn', 'store.ensureUnavailable', { fn: 'ensureBankInsights', reason: 'manifest_missing_asset' });
        set(cacheOnly ? { bankInsights: null, bankInsightsError: null } : { bankInsightsError: 'bank history unavailable' });
        return;
      }
      if (force) set({ bankInsightsError: null });
      const coreSha = manifest.files.core.sha256;
      const cacheEditionStillCurrent = () => {
        const current = get();
        return current.source === 'remote' && current.core?.run_date === core.run_date &&
          current.manifest?.run_date === core.run_date &&
          current.manifest?.files.core.sha256 === coreSha &&
          current.manifest?.files.bank_history?.sha256 === asset.sha256 &&
          current.manifest?.files.bank_history?.url === asset.url;
      };
      const installedByConcurrentSuccess = () => {
        const current = get();
        return cacheEditionStillCurrent() && current.bankInsights !== bankInsights &&
          current.bankInsights?.run_date === core.run_date && current.bankInsightsError == null;
      };
      const meta = await cache.readOptionalMeta();
      if (cacheOnly && !cacheEditionStillCurrent()) return;
      const fresh = (p: ReturnType<StoreGet>['bankInsights']) =>
        !!p && (!cacheOnly || Boolean(coreSha) && Boolean(asset.sha256)) &&
        p.run_date === core.run_date && meta?.coreSha === coreSha && meta?.bankInsightsSha === asset.sha256;
      if ((!force || cacheOnly) && fresh(bankInsights)) {
        set({ bankInsightsError: null });
        return;
      }
      const cached = force && !cacheOnly ? null : normalizeBankInsightsPayload(await cache.readBankInsights(), { fromCache: true });
      if (cacheOnly && !cacheEditionStillCurrent()) return;
      if ((!force || cacheOnly) && fresh(cached)) {
        if (!cacheEditionStillCurrent()) return;
        set({ bankInsights: cached, bankInsightsError: null });
        return;
      }
      if (cacheOnly) {
        if (installedByConcurrentSuccess()) return;
        // Absence is terminal availability for a local audit, without attempting
        // transport or treating an old edition as current bank intelligence.
        set({ bankInsights: null, bankInsightsError: null });
        logEnsureSkipped('ensureBankInsights', 'cache_only_unavailable');
        return;
      }
      try {
        const { bankInsights: downloaded } = await downloadBankInsights(asset.url, asset.sha256);
        // A refresh can adopt another bank-history edition while this download runs.
        if (!cacheEditionStillCurrent()) return;
        await cache.writeBankInsights(JSON.stringify(downloaded), manifest.payload_revision ? asset.sha256 : undefined);
        await cache.writeOptionalMeta({ coreSha, bankInsightsSha: asset.sha256 });
        if (!cacheEditionStillCurrent()) return;
        set({ bankInsights: downloaded, bankInsightsError: null });
        debugLog.info(
          'store',
          `ensureBankInsights ok run_date=${downloaded.run_date} banks=${Object.keys(downloaded.banks).length} events=${downloaded.events.length}`,
        );
      } catch (err) {
        // A same-edition success may have arrived after this caller started.
        // Do not erase it or its availability, and never publish a stale failure.
        if (!cacheEditionStillCurrent() || installedByConcurrentSuccess()) return;
        recoverMissingPublication(err, manifest, () => get().ensureBankInsights({ force: true }));
        const msg = String((err as Error)?.message ?? err);
        debugLog.warn('store', `ensureBankInsights failed: ${msg}`);
        logDegradation('warn', 'store.ensureFailed', { fn: 'ensureBankInsights', error: msg });
        const fallback = manifest.payload_revision ? null : force ? bankInsights : cached ?? bankInsights ?? null;
        set({ bankInsights: fallback, bankInsightsError: msg });
      }
    },

    async ensureBankSpreadHistory(opts: { force?: boolean; cacheOnly?: boolean } = {}) {
      const { force = false, cacheOnly = false } = opts;
      const { core, manifest, source } = get();
      if (!core) return;
      if (source !== 'remote' || !manifest) {
        set({ bankSpreadHistory: null, bankSpreadHistoryError: cacheOnly ? null : 'Bank spread history needs the latest online dataset.' });
        return;
      }
      const asset = manifest.files.bank_spread_history;
      if (!asset) {
        set({ bankSpreadHistory: null, bankSpreadHistoryError: cacheOnly ? null : 'Mortgage and savings spread history is not available yet.' });
        return;
      }
      if (force) set({ bankSpreadHistoryError: null });
      const snapshot = {
        runDate: core.run_date,
        coreSha: manifest.files.core.sha256,
        spreadSha: asset.sha256,
      };
      const currentMatches = (expected = snapshot) => {
        const live = get();
        return (
          live.source === 'remote' &&
          live.core?.run_date === expected.runDate &&
          live.manifest?.files.core.sha256 === expected.coreSha &&
          live.manifest?.files.bank_spread_history?.sha256 === expected.spreadSha
        );
      };
      const hasVerifiedCurrentSpread = () => !!verifiedSpread && currentMatches() &&
        verifiedSpread.coreSha === snapshot.coreSha && verifiedSpread.spreadSha === snapshot.spreadSha &&
        verifiedSpread.runDate === snapshot.runDate && verifiedSpread.payload === get().bankSpreadHistory;
      const liveSnapshot = () => {
        const live = get();
        const liveAsset = live.manifest?.files.bank_spread_history;
        if (live.source !== 'remote' || !live.core || !live.manifest || !liveAsset) return null;
        return {
          runDate: live.core.run_date,
          coreSha: live.manifest.files.core.sha256,
          spreadSha: liveAsset.sha256,
        };
      };
      if (!force || cacheOnly) {
        const staged = stagedSpreadFor(manifest);
        if (staged && currentMatches()) {
          retainVerifiedSpread(snapshot, staged);
          set({ bankSpreadHistory: staged, bankSpreadHistoryError: null });
          return;
        }
        if (hasVerifiedCurrentSpread()) {
          set({ bankSpreadHistoryError: null });
          return;
        }
        let cacheError: string | null = null;
        const cached = await cache.readBankSpreadHistoryFor(
          snapshot.coreSha,
          snapshot.spreadSha,
          snapshot.runDate,
          () => currentMatches(snapshot),
        )
          .catch(error => { cacheError = String((error as Error)?.message ?? error); return null; });
        if (!currentMatches()) return;
        // A normal ensure may have installed this same authenticated edition
        // while disk I/O was pending. Its verified value wins over stale reads.
        if (cacheOnly && hasVerifiedCurrentSpread()) return;
        if (cached?.run_date === snapshot.runDate) {
          retainVerifiedSpread(snapshot, cached);
          set({ bankSpreadHistory: cached, bankSpreadHistoryError: null });
          return;
        }
        if (cacheOnly && cacheError) {
          set({ bankSpreadHistory: null, bankSpreadHistoryError: cacheError });
          return;
        }
      }
      // An audit may hydrate the authenticated edition already on this device.
      // A cache miss remains unavailable; it must never initiate transport or
      // retain an unverified in-memory payload from another edition.
      if (cacheOnly) {
        if (currentMatches()) set({ bankSpreadHistory: null, bankSpreadHistoryError: null });
        return;
      }
      try {
        const { bankSpreadHistory: downloaded, verifiedBytes } = await downloadBankSpreadHistory(
          asset.url,
          asset.sha256,
          {
            fileName: asset.name,
            expectedBytes: asset.bytes,
            requireExactBytes: true,
          },
        );
        if (!currentMatches()) return;
        if (downloaded.run_date !== snapshot.runDate) {
          throw new Error('bank_spread_history run_date does not match the live core');
        }
        await cache.writeBankSpreadHistoryFor(
          snapshot.coreSha,
          snapshot.spreadSha,
          snapshot.runDate,
          verifiedBytes,
          () => currentMatches(snapshot),
        );
        if (!currentMatches()) return;
        retainVerifiedSpread(snapshot, downloaded);
        set({ bankSpreadHistory: downloaded, bankSpreadHistoryError: null });
      } catch (error) {
        recoverMissingPublication(error, manifest, () => get().ensureBankSpreadHistory({ force: true }));
        const message = String((error as Error)?.message ?? error);
        const live = liveSnapshot();
        if (!live) return;
        const failedGenerationStillCurrent = currentMatches(snapshot);
        const fallback = await cache.readBankSpreadHistoryFor(
          live.coreSha,
          live.spreadSha,
          live.runDate,
          () => currentMatches(live),
        )
          .catch(() => null);
        if (!currentMatches(live)) return;
        if (fallback?.run_date === live.runDate) {
          retainVerifiedSpread(live, fallback);
          set({
            bankSpreadHistory: fallback,
            bankSpreadHistoryError: failedGenerationStillCurrent ? message : null,
          });
        } else if (failedGenerationStillCurrent) {
          set({ bankSpreadHistory: null, bankSpreadHistoryError: message });
        }
      }
    },

    async ensureRbaCalendar() {
      const set = revisionBoundSet();
      const { core, manifest, source, rbaCalendar, rbaCalendarSha } = get();
      if (!core || source !== 'remote' || !manifest) {
        if (source !== 'remote' || !manifest) {
          set({ rbaCalendar: null, rbaCalendarSha: null, rbaCalendarError: null });
        }
        return;
      }
      const asset = manifest.files.rba_calendar;
      if (!asset) {
        set({ rbaCalendar: null, rbaCalendarSha: null, rbaCalendarError: 'rba calendar unavailable' });
        return;
      }
      let calendar = rbaCalendar && rbaCalendarSha === asset.sha256 ? rbaCalendar : null;
      try {
        if (!calendar) {
          const { rbaCalendar: downloaded } = await downloadRbaCalendar(asset.url, asset.sha256);
          calendar = downloaded;
        }
        const reconciled = await refreshRbaCalendarFromOfficial(calendar);
        const live = get();
        if (
          live.rbaCalendar !== rbaCalendar ||
          live.manifest?.files.rba_calendar?.sha256 !== asset.sha256 ||
          live.manifest?.files.core.sha256 !== manifest.files.core.sha256
        ) return;
        const nextCore = live.core ? integrateRbaCalendarIntoCore(live.core, reconciled) : live.core;
        const nextIntegrity = nextCore && live.coreIntegrity
          ? rebindCoreIntegrity(live.coreIntegrity, nextCore)
          : live.coreIntegrity;
        if (nextCore === live.core && nextIntegrity === live.coreIntegrity &&
            reconciled === live.rbaCalendar && live.rbaCalendarSha === asset.sha256 &&
            live.rbaCalendarError === null) {
          if (live.prefs.notificationsEnabled) await notify([], undefined, () => get().prefs.notificationsEnabled && get().manifest === manifest)
            .catch(error => debugLog.warn('notify', String(error)));
          return;
        }
        set({
          core: nextCore,
          coreIntegrity: nextIntegrity,
          ...(nextIntegrity
            ? { coreAssetState: replaceAssetData(live.coreAssetState, nextIntegrity) }
            : {}),
          rbaCalendar: reconciled,
          rbaCalendarSha: asset.sha256,
          rbaCalendarError: null,
        });
        debugLog.info(
          'store',
          `ensureRbaCalendar ok decisions=${reconciled.decisions.length} schedule=${reconciled.schedule.length}`,
        );
        if (live.core && nextCore && nextCore !== live.core && live.prefs.notificationsEnabled) {
          const messages = computeChanges(
            live.core,
            nextCore,
            live.savedRates?.length ? live.savedRates : live.favorites,
            live.prefs.rateMoveThresholdBps,
            live.subscriptions,
            live.details?.products ?? null,
            live.details?.products ?? null,
            live.prefs.depositRankMetric,
            live.prefs.mortgageRateMetric,
          );
          const rbaMessages = messages.filter((message) => message.title.startsWith('RBA'));
          await notify(rbaMessages, undefined,
            () => get().prefs.notificationsEnabled && get().manifest === manifest)
            .catch(error => debugLog.warn('notify', String(error)));
        }
      } catch (err) {
        if (get().rbaCalendar !== rbaCalendar || get().manifest !== manifest) return;
        recoverMissingPublication(err, manifest, () => get().ensureRbaCalendar());
        const msg = String((err as Error)?.message ?? err);
        debugLog.warn('store', `ensureRbaCalendar failed: ${msg}`);
        set({
          ...(calendar ? { rbaCalendar: calendar, rbaCalendarSha: asset.sha256 } : {}),
          rbaCalendarError: msg,
        });
      }
    },

    async retryHistoryBanks() {
      if (!effectiveHistoryRibbon(get().prefs)) return;
      set({ historyBanksError: null });
      const { manifest } = get();
      if (!manifest?.files.history_banks) {
        await get().refresh({ manual: true });
      }
      await get().ensureHistoryBanks({ force: true });
    },

    async retryBankInsights() {
      if (!effectiveBankInsights()) {
        logEnsureSkipped('retryBankInsights', 'proGate');
        return;
      }
      set({ bankInsightsError: null });
      const { manifest } = get();
      if (!manifest?.files.bank_history) {
        await get().refresh({ manual: true });
      }
      await get().ensureBankInsights({ force: true });
    },

    async retryBankSpreadHistory() {
      set({ bankSpreadHistoryError: null });
      if (!get().manifest?.files.bank_spread_history) await get().refresh({ manual: true });
      await get().ensureBankSpreadHistory({ force: true });
    },

    async ensureProductHistory(
      opts: { force?: boolean; purpose?: ProductHistoryPurpose } = {},
    ) {
      const { force = false, purpose = 'history_ribbon' } = opts;
      const prefs = get().prefs;
      const permitted =
        purpose === 'bank_move'
          ? effectiveBankInsights()
          : effectiveHistoryRibbon(prefs);
      if (!permitted) {
        logEnsureSkipped('ensureProductHistory', `${purpose}Gate`);
        return;
      }
      const currentCoreSha = get().manifest?.files.core.sha256 ?? '';
      const currentBundleSha = get().manifest?.payload_revision?.bundle_sha256 ?? '';
      if (
        !force &&
        productHistorySyncState.inFlight &&
        productHistorySyncState.inFlightCoreSha === currentCoreSha &&
        productHistorySyncState.inFlightBundleSha === currentBundleSha
      ) {
        return productHistorySyncState.inFlight;
      }
      const run = (async () => {
        if (force) set({ productHistoryError: null });
        const { core, manifest, source, productHistory } = get();
        if (!core) return;
        if (source !== 'remote') {
          set({ productHistory: null, productHistoryError: null });
          return;
        }
        const coreSha = manifest?.files.core.sha256 ?? '';
        const startingRequest = productHistorySyncState.request;
        let cached: ProductHistoryPayload | null;
        try {
          cached = productHistory ?? normalizeProductHistoryPayload(await cache.readProductHistory());
        } catch (err) {
          const latest = get();
          const msg = String((err as Error)?.message ?? err);
          debugLog.warn('store', `ensureProductHistory retained cache unavailable: ${msg}`);
          if (latest.source === 'remote' && latest.core === core && latest.manifest === manifest &&
              latest.productHistory === productHistory && productHistorySyncState.request === startingRequest) {
            // An over-capacity cache is not a missing cache. Do not overwrite it
            // or erase the in-memory checkpoint with a weaker history.
            set({ productHistoryError: msg });
          }
          return;
        }
        const current = get();
        const manifestStillCurrent = () => {
          const latest = get().manifest;
          return !(manifest?.payload_revision || latest?.payload_revision) ||
            (!!latest && samePayloadIdentity(manifest, latest));
        };
        if (
          current.source !== 'remote' ||
          current.core?.run_date !== core.run_date ||
          (current.manifest?.files.core.sha256 ?? '') !== coreSha || !manifestStillCurrent()
        ) {
          return;
        }
        // An unchanged date axis/current core does not prove historical assets
        // are unchanged. The sync checks the small index before reusing slices.
        const requestId = ++productHistorySyncState.request;
        let lastPublished = cached && coreSha && cached.core_sha === coreSha && cached.run_date === core.run_date
          ? cached : null;
        const revisionIsCurrent = () => {
          const current = get();
          return (
            requestId === productHistorySyncState.request &&
            current.source === 'remote' &&
            current.core?.run_date === core.run_date &&
            (current.manifest?.files.core.sha256 ?? '') === coreSha && manifestStillCurrent()
          );
        };
        try {
          let finalCheckpointPublished = false;
          const persistCheckpoint = async (
            checkpoint: ProductHistoryPayload,
            logSuffix: string,
          ): Promise<boolean> => {
            if (!revisionIsCurrent()) return false;
            // An identity-equal result is the immutable current cache. Do not
            // stringify and atomically rewrite it on product-screen entry.
            if (checkpoint === cached) {
              const current = get();
              if (current.productHistory !== checkpoint || current.productHistoryError) {
                set({ productHistory: checkpoint, productHistoryError: null });
              }
              lastPublished = checkpoint;
              return true;
            }
            // ~2.7k products × dozens of dates — stringify can stall the JS
            // thread, so every durable checkpoint yields around the work.
            await yieldToUi();
            const text = JSON.stringify(checkpoint);
            await yieldToUi();
            if (!revisionIsCurrent()) return false;
            await cache.writeProductHistory(text);
            if (!revisionIsCurrent()) return false;
            set({ productHistory: checkpoint, productHistoryError: null });
            lastPublished = checkpoint;
            debugLog.info(
              'store',
              `ensureProductHistory checkpoint run_date=${checkpoint.run_date} slices=${checkpoint.run_dates.length} ${logSuffix}`,
            );
            return true;
          };
          await waitForBankRateHistoryPreparation(get);
          if (!revisionIsCurrent()) return;
          const meta = await cache.readMeta?.(true).catch(error => {
            if (error instanceof HistoryCapacityError) throw error; return null;
          }) ?? null;
          if (!revisionIsCurrent()) return;
          const fallbackIndex = manifest && meta?.source === 'remote' && meta.coreSha === coreSha &&
            meta.manifest.files?.core?.sha256 === coreSha &&
            meta.manifest.files?.details?.sha256 === manifest.files.details.sha256 && samePayloadIdentity(meta.manifest, manifest)
            ? parseHistoryDatesIndex(meta.historyDatesIndex, manifest, true) : null;
          const synced = await syncProductHistoryFromDailyPayloads({
            targetRunDate: core.run_date,
            currentCore: core,
            coreSha,
            existing: cached,
            catalogue: cachedHistoricalBankRateCatalogue(get().core!),
            preparedOnly: true,
            fallbackIndex,
            allowNetwork: !isLocalAppHealthAudit(),
            isCurrent: revisionIsCurrent,
            onCheckpoint: async (checkpoint, progress) => {
              const published = await persistCheckpoint(
                checkpoint,
                `ok=${progress.successfulDates}/${progress.totalMissingDates} done=${progress.done}`,
              );
              if (published && progress.done) finalCheckpointPublished = true;
            },
          });
          if (!revisionIsCurrent()) {
            debugLog.info('store', `ensureProductHistory superseded run_date=${synced.run_date}`);
            return;
          }
          // Keep callers robust if a custom/test sync implementation returns a
          // final payload without invoking the progressive callback.
          if (!finalCheckpointPublished) {
            await persistCheckpoint(synced, 'done=true');
          }
          debugLog.info(
            'store',
            `ensureProductHistory ok run_date=${synced.run_date} slices=${synced.run_dates.length} products=${Object.keys(synced.products).length}`,
          );
        } catch (err) {
          const msg = String((err as Error)?.message ?? err);
          debugLog.warn('store', `ensureProductHistory failed: ${msg}`);
          logDegradation('warn', 'store.ensureFailed', { fn: 'ensureProductHistory', error: msg });
          if (!revisionIsCurrent()) return;
          if (err instanceof HistoryCapacityError) set({ productHistoryError: msg });
          else set({ productHistory: lastPublished, productHistoryError: msg });
        }
      })();
      productHistorySyncState.inFlightCoreSha = currentCoreSha;
      productHistorySyncState.inFlightBundleSha = currentBundleSha;
      const promise = run.finally(() => {
        if (productHistorySyncState.inFlight === promise) {
          productHistorySyncState.inFlight = null;
          productHistorySyncState.inFlightCoreSha = null;
          productHistorySyncState.inFlightBundleSha = null;
        }
      });
      productHistorySyncState.inFlight = promise;
      return promise;
    },
  } satisfies Pick<
    AppState,
    | 'ensureDetails'
    | 'ensureSearchIndex'
    | 'ensureHistoryBanks'
    | 'ensureBankInsights'
    | 'ensureBankSpreadHistory'
    | 'ensureRbaCalendar'
    | 'ensureProductHistory'
    | 'retryHistoryBanks'
    | 'retryBankInsights'
    | 'retryBankSpreadHistory'
  >;
}
