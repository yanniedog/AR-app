import { DEFAULT_PREFS, type AppState, type StoreGet, type StoreSet } from './storeTypes';
import { cache } from './cache';
import { prepareBankRateHistoryAfterPaint } from './storeBankRateHistory';
import { parseHistoryDatesIndex, selectedProductEvidenceHead } from './historyDatesIndex';
import {
  effectiveDeepSearch,
  effectiveHistoryRibbon,
} from '../lib/proAccess';
import { debugLog } from '../lib/debugLog';
import { logRetry, logSuitabilityExclusions } from '../lib/degradationLog';
import { yieldToPaintFrames, yieldToUi } from '../lib/yieldToUi';
import { countSuitabilityExclusions } from './access';
import { noDataErrorMessage, readValidatedHistoryBanks } from './storeHelpers';
import { SECTION_ORDER } from '../constants';
import type { CorePayload } from '../types';
import { normalizeProductHistoryPayload } from './productHistory';
import { afterFirstValue } from '../lib/firstValue';
import { bootMark } from '../lib/bootTrace';
import {
  clearSuitabilityIndex,
  closeSuitabilityGateUntilRebuild,
  hydrateSuitabilityIndex,
  openProjectedBrowseGate,
} from './suitabilityIndex';

function reportSuitabilityExclusions(core: CorePayload | null | undefined): void {
  if (!core) return;
  const rows = SECTION_ORDER.flatMap((section) => core.sections[section]?.rates ?? []);
  logSuitabilityExclusions(core.run_date, countSuitabilityExclusions(rows));
}

function deferSuitabilityReport(core: CorePayload, get: StoreGet): void {
  // Jest tears its RN module registry down immediately after assertions; do
  // not leave a diagnostic-only InteractionManager continuation behind.
  if (process.env.NODE_ENV === 'test') return;
  void afterFirstValue().then(() => yieldToUi()).then(() => {
    if (get().core?.run_date === core.run_date) reportSuitabilityExclusions(core);
  });
}

export function createBootstrapActions(
  set: StoreSet,
  get: StoreGet,
  getStore: () => { persist?: { rehydrate?: () => void | Promise<void> } },
) {
  return {
    async bootstrap(opts: { skipRefresh?: boolean } = {}) {
      if (get().status === 'ready' || get().status === 'loading') return;
      debugLog.info('store', 'bootstrap');
      const started = Date.now();
      set({
        status: 'loading',
        error: null,
        coreAssetState: { status: 'loading', data: get().coreIntegrity },
      });

      try {
        await getStore().persist?.rehydrate?.();
      } catch (err) {
        debugLog.warn('store', `prefs rehydrate failed: ${String((err as Error)?.message ?? err)}`);
      }

      try {
        const prefs = get().prefs;
        const cachedBundle = await cache.readBundle();
        bootMark('cache-read');
        // P0.7 first paint: prefer last-good verified remote/cache. APK privacy
        // forbids shipping product datasets, so sample bytes stay on disk only
        // and never become the painted edition.
        const bundle = cachedBundle?.meta.source === 'sample' ? null : cachedBundle;
        if (bundle) {
          debugLog.info('store', `cache hit run_date=${bundle.core.run_date} source=${bundle.meta.source}`);
          clearSuitabilityIndex();
          const suitabilityIndex = await hydrateSuitabilityIndex(
            bundle.core.run_date,
            bundle.meta.coreSha,
            bundle.meta.manifest.files.details.sha256,
          );
          const selectedHead = selectedProductEvidenceHead(bundle.meta.historyDatesIndex, bundle.meta.manifest);
          if (!suitabilityIndex) {
            closeSuitabilityGateUntilRebuild();
            if (selectedHead && bundle.meta.coreSha === bundle.meta.manifest.files.core.sha256 &&
                openProjectedBrowseGate(bundle.core, bundle.integrity, bundle.meta.manifest)) bootMark('browse-ready');
          }
          set({
            core: bundle.core,
            coreIntegrity: bundle.integrity,
            coreAssetState: bundle.meta.source === 'sample'
              ? { status: 'sample', data: bundle.integrity }
              : { status: 'cached', data: bundle.integrity },
            manifest: bundle.meta.manifest,
            productEvidenceHead: selectedHead,
            previousRateEdition: undefined,
            source: bundle.meta.source,
            status: 'ready',
            error: null,
            bankRateHistoryLoading: true,
            searchIndexStatus: 'idle',
            searchIndex: null,
            searchIndexError: null,
            historyBanks: null,
            productHistory: null,
          });
          bootMark('core-ready');
          debugLog.info('store', `cached core ready elapsed_ms=${Date.now() - started}`);
          void prepareBankRateHistoryAfterPaint(set, get, bundle.core, bundle.meta.manifest,
            parseHistoryDatesIndex(bundle.meta.historyDatesIndex, bundle.meta.manifest), null,
            { readCachedDetails: true });
          if (!suitabilityIndex || !bundle.meta.detailsSha) {
            // Details missing from the cache (index written, details write interrupted) also warm.
            // Defer past first paint so cold open stays interactive. Details
            // validation previously stacked with history on the JS thread
            // immediately after status=ready (audit paste: 50s+ each).
            // ensureDetails still claims the load synchronously once started,
            // so the normal refresh warm safely coalesces.
            void (async () => {
              await yieldToPaintFrames(2);
              if (get().core !== bundle.core || get().manifest !== bundle.meta.manifest) return;
              await get().ensureDetails({ force: true });
            })();
          }
          // Defer diagnostics so the first paint is not blocked by ~3.6k regex scans.
          deferSuitabilityReport(bundle.core, get);

          // Make the current edition interactive before reading any optional
          // cache. Keep refresh behind the predecessor read so it cannot drop
          // an adjacent edition's movement evidence.
          await afterFirstValue(2500);
          if (get().core !== bundle.core || get().manifest !== bundle.meta.manifest) return;
          try {
            const [rawCachedSearch, cachedOptionalMeta, cachedHistory, cachedProductHistory, cachedPreviousRateEdition] = await Promise.all([
              effectiveDeepSearch(prefs) ? cache.readSearchIndex() : Promise.resolve(null),
              effectiveDeepSearch(prefs) ? cache.readOptionalMeta() : Promise.resolve(null),
              effectiveHistoryRibbon(prefs) ? readValidatedHistoryBanks(() =>
                get().core === bundle.core && get().manifest === bundle.meta.manifest && !get().historyBanks) : Promise.resolve(null),
              // Bank insights are free, but remain screen-lazy so first paint does
              // not hydrate product history unless the user enabled history charts.
              effectiveHistoryRibbon(prefs)
                ? cache.readProductHistory().then((raw) => {
                    const normalized = normalizeProductHistoryPayload(raw);
                    if (!normalized) return null;
                    // Only hydrate when the cache matches today's core — a killed
                    // mid-refresh must not show yesterday's product series.
                    const coreSha = bundle.meta.coreSha ?? '';
                    const runOk = normalized.run_date === bundle.core.run_date;
                    const shaOk = !!coreSha && normalized.core_sha === coreSha;
                    return runOk && shaOk ? normalized : null;
                  })
                : Promise.resolve(null),
              cache.readPreviousRateEdition(),
            ]);
            const searchAsset = bundle.meta.manifest.files.search_index;
            const cachedSearch =
              rawCachedSearch &&
              searchAsset &&
              rawCachedSearch.run_date === bundle.core.run_date &&
              cachedOptionalMeta?.coreSha === bundle.meta.coreSha &&
              cachedOptionalMeta.searchIndexSha === searchAsset.sha256
                ? rawCachedSearch
                : null;
            if (rawCachedSearch && !cachedSearch) {
              debugLog.warn('store', 'ignoring search index that does not match the cached core revision');
            }
            const live = get();
            if (live.core !== bundle.core || live.manifest !== bundle.meta.manifest) return;
            set({
              ...(cachedPreviousRateEdition && cachedPreviousRateEdition.runDate < bundle.core.run_date &&
                !live.previousRateEdition ? { previousRateEdition: cachedPreviousRateEdition } : {}),
              ...(cachedSearch && !live.searchIndex && live.searchIndexStatus === 'idle' && effectiveDeepSearch(live.prefs)
                ? { searchIndex: cachedSearch, searchIndexStatus: 'ready' as const, searchIndexError: null } : {}),
              ...(cachedHistory && !live.historyBanks && effectiveHistoryRibbon(live.prefs) ? { historyBanks: cachedHistory } : {}),
              ...(cachedProductHistory && !live.productHistory && effectiveHistoryRibbon(live.prefs)
                ? { productHistory: cachedProductHistory } : {}),
            });
          } catch (error) {
            debugLog.warn('store', `optional startup cache unavailable: ${String(error)}`);
          }
        } else {
          set({ status: 'idle', error: null });
          if (!opts.skipRefresh) {
            const refreshed = await get().refresh({});
            bootMark(get().core ? 'refresh-done' : 'load-failed');
            // false also means another refresh already owns this load; that
            // refresh settles the status itself.
            if (!refreshed && !get().refreshing && get().status !== 'ready' && get().status !== 'error') {
              set({ status: 'error', error: noDataErrorMessage() });
            }
            return;
          }
          set({
            status: 'error',
            error: noDataErrorMessage(),
          });
          return;
        }
      } catch (err) {
        const msg = String((err as Error)?.message ?? err);
        debugLog.error('store', `bootstrap failed: ${msg}`);
        bootMark('load-failed');
        set({
          status: 'error',
          error: msg,
          loadFailure: { kind: 'error', httpStatus: null, at: new Date().toISOString() },
          coreAssetState: { status: 'error', data: get().coreIntegrity, error: msg },
        });
        return;
      }

      if (!opts.skipRefresh) void get().refresh({});
    },

    async retryDataLoad(opts: { automatic?: boolean } = {}) {
      // One recovery attempt at a time; the unavailable state stays steady
      // (no error -> idle -> error flicker) until it settles.
      if (get().retrying || get().refreshing) return;
      const automatic = opts.automatic === true;
      logRetry('retryDataLoad', 'start');
      debugLog.info('store', `retryDataLoad automatic=${automatic}`);
      set({ retrying: true });
      try {
        if (!get().core) {
          // Only a verified downloaded edition is worth a cache bootstrap. An
          // expired bundled/cached sample is intentionally not displayable, so
          // recover online without leaving the unavailable state first.
          const meta = await cache.readMeta().catch(() => null);
          if (meta && meta.source !== 'sample') {
            set({ status: 'idle', error: null });
            await get().bootstrap({ skipRefresh: true });
          }
        }
        await get().refresh({ repairCache: true, manual: !automatic });
        if (!get().core && get().status !== 'error' && !get().refreshing) {
          set({ status: 'error', error: get().error ?? noDataErrorMessage() });
        }
      } finally {
        set({ retrying: false });
      }
      if (get().refreshOutcome === 'failure') {
        logRetry('retryDataLoad', 'failure', get().error ?? 'refresh failed');
      } else {
        logRetry('retryDataLoad', 'success');
      }
    },

    async loadSampleFallback() {
      // Compatibility for persisted callers; never seed business data from the APK.
      if (!get().core) set({ status: 'error', error: noDataErrorMessage() });
    },

    async ensureCoreLoaded() {
      if (get().core) return;
      const [bundle, cachedPreviousRateEdition] = await Promise.all([
        cache.readBundle(),
        cache.readPreviousRateEdition(),
      ]);
      if (bundle && bundle.meta.source !== 'sample') {
        set({
          previousRateEdition: cachedPreviousRateEdition && cachedPreviousRateEdition.runDate < bundle.core.run_date
            ? cachedPreviousRateEdition
            : undefined,
          core: bundle.core,
          coreIntegrity: bundle.integrity,
          coreAssetState: { status: 'cached', data: bundle.integrity },
          manifest: bundle.meta.manifest,
          productEvidenceHead: selectedProductEvidenceHead(bundle.meta.historyDatesIndex, bundle.meta.manifest),
          source: bundle.meta.source,
        });
      }
    },
  } satisfies Pick<
    AppState,
    'bootstrap' | 'retryDataLoad' | 'loadSampleFallback' | 'ensureCoreLoaded'
  >;
}

export const bootstrapInitialState = {
  status: 'idle' as const,
  refreshing: false,
  postRefreshWarming: false,
  bankRateHistoryLoading: false,
  source: 'sample' as const,
  manifest: null,
  productEvidenceHead: null,
  previousRateEdition: undefined,
  core: null,
  coreIntegrity: null,
  coreAssetState: {
    status: 'unavailable' as const,
    data: null,
    reason: 'No validated core has been loaded.',
  },
  details: null,
  searchIndex: null,
  searchIndexStatus: 'idle' as const,
  searchIndexError: null,
  historyBanks: null,
  historyBanksError: null,
  bankInsights: null,
  bankInsightsError: null,
  bankSpreadHistory: null,
  bankSpreadHistoryError: null,
  rbaCalendar: null,
  rbaCalendarSha: null,
  rbaCalendarError: null,
  productHistory: null,
  productHistoryError: null,
  detailsLoading: false,
  error: null,
  offline: false,
  lastCheckedAt: null,
  payloadProgress: null,
  refreshOutcome: null,
  loadFailure: null,
  retrying: false,
  pendingIngestRunDate: null,
  hydrated: false,
  activeSection: DEFAULT_PREFS.defaultSection,
  prefs: DEFAULT_PREFS,
  savedRates: [],
  trackedRates: [],
  favorites: [] as string[],
  subscriptions: [],
};
