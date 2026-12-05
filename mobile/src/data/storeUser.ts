import type { LegacyProductAliasMap } from '../contracts/v3/canonicalCoreAdapter';
import type { SectionKey } from '../types';
import { SECTION_ORDER } from '../constants';
import { cache } from './cache';
import { resetRbaMarketOutlookRuntimeCache } from './rbaMarketOutlook';
import { resetDetailSearchIndexCache } from './detailSearch';
import { getPublicRateCatalogueSnapshot } from './publicRateCatalogue';
import { bindCurrentPublicRow } from './publicRateIntegration';
import {
  addSubscription,
  findSearchSubscription as lookupSearchSubscription,
  isProductSubscribed as productIsSubscribed,
  makeProductSubscription,
  makeSearchSubscription,
  migrateProductSubscriptionAliases,
  productSubscriptionId,
  removeSubscription as dropSubscription,
  type Subscription,
} from './subscriptions';
import { normalizeInterests, resolveInterestSection } from './interests';
import { debugLog } from '../lib/debugLog';
import { hapticSelection } from '../lib/haptics';
import { clearSuitabilityIndex } from './suitabilityIndex';
import type { AppState, Prefs, StoreGet, StoreSet } from './storeTypes';
import {
  isSavedRate as savedRateExists,
  makeLegacySavedRateRef,
  migrateSavedRateProductAliases,
  toggleSavedRateRefs,
} from './savedRates';
import {
  normalizeTrackedRates,
  queueTrackedRatesSecureSave,
  setTrackedRateDate,
} from './trackedRates';
import { maybeOfferFirstSaveAlertNudge } from '../lib/firstSaveAlertNudge';

/** Deferred Save subscribe/nudge work until prefs rehydrate. */
const pendingAfterHydrate: Array<() => void> = [];

/** Run queued Save follow-ups once `hydrated` becomes true (store subscribe). */
export function flushPendingAfterHydrate(): void {
  const runs = pendingAfterHydrate.splice(0);
  for (const run of runs) run();
}

/** Wait until persisted prefs/favorites rehydrate before subscribe-or-nudge. */
function afterHydrated(get: StoreGet, run: () => void): void {
  if (get().hydrated) {
    run();
    return;
  }
  pendingAfterHydrate.push(run);
}

function persistTrackedRates(value: AppState['trackedRates']): void {
  void queueTrackedRatesSecureSave(value).catch((error) => {
      debugLog.error('tracked-rates', `secure metadata save failed: ${String((error as Error)?.message ?? error)}`);
  });
}

/** Pure persisted-state migration used by the dormant v3 bridge coordinator. */
export function migrateLegacyUserProductKeys(
  savedRates: AppState['savedRates'],
  subscriptions: AppState['subscriptions'],
  aliases: LegacyProductAliasMap,
) {
  const migratedSavedRates = migrateSavedRateProductAliases(savedRates, aliases);
  const migratedSubscriptions = migrateProductSubscriptionAliases(subscriptions, aliases);
  return {
    savedRates: migratedSavedRates,
    favorites: [...new Set(migratedSavedRates.map((ref) => ref.productKey))],
    subscriptions: migratedSubscriptions.subscriptions,
    droppedExactSubscriptionIds: migratedSubscriptions.droppedExactSubscriptionIds,
  };
}

function setPreferences(
  set: StoreSet,
  get: StoreGet,
  values: Partial<Prefs>,
  warmAssets = true,
): void {
  const current = get().prefs;
  const changed = new Set(
    (Object.keys(values) as (keyof Prefs)[]).filter(
      (key) => !Object.is(current[key], values[key]),
    ),
  );
  if (changed.size === 0) return;

  const interests = values.interests === undefined
    ? current.interests
    : normalizeInterests(values.interests);
  const requestedDefault = values.defaultSection ?? current.defaultSection;
  const prefs: Prefs = {
    ...current,
    ...values,
    interests,
    defaultSection: SECTION_ORDER.includes(requestedDefault) ? requestedDefault : interests[0],
  };
  const partial: Partial<AppState> = { prefs };
  if (changed.has('enableDeepSearch') && !prefs.enableDeepSearch) {
    partial.searchIndex = null;
    partial.searchIndexStatus = 'idle';
    partial.searchIndexError = null;
  }
  if (changed.has('showHistoryRibbon')) {
    partial.historyBanksError = null;
  }
  set(partial);

  if (!warmAssets) return;
  if (changed.has('enableDeepSearch') && prefs.enableDeepSearch) {
    void get().ensureSearchIndex();
    void get().ensureDetails();
  }
  if (
    changed.has('profileFilters') &&
    prefs.profileFilters.accountFeatures.length > 0
  ) {
    void get().ensureDetails();
  }
  if (changed.has('showHistoryRibbon') && prefs.showHistoryRibbon) {
    // Trends + product history screens expect assets immediately after the
    // toggle; do not wait for the next manual refresh.
    void get().ensureHistoryBanks();
    void get().ensureBankInsights();
  }
}

export function createUserActions(set: StoreSet, get: StoreGet) {
  return {
    getDetail(productKey: string) {
      return get().details?.products?.[productKey] ?? null;
    },

    toggleFavorite(key: string) {
      const favorites = get().favorites;
      const removing = favorites.includes(key);
      const savedRates = removing
        ? get().savedRates.filter((ref) => ref.productKey !== key)
        : [...get().savedRates, makeLegacySavedRateRef(key)];
      const trackedRates = normalizeTrackedRates(get().trackedRates, savedRates);
      set({
        favorites: removing ? favorites.filter((k) => k !== key) : [...favorites, key],
        savedRates,
        trackedRates,
      });
      persistTrackedRates(trackedRates);
      hapticSelection();
    },

    isFavorite(key: string) {
      return get().savedRates.some((ref) => ref.productKey === key);
    },

    toggleSavedRate(row: Parameters<AppState['toggleSavedRate']>[0], scope: Parameters<AppState['toggleSavedRate']>[1] = 'rate') {
      const catalogue = get().manifest?.public_rate_catalogue ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
      const bound = catalogue ? bindCurrentPublicRow(row, catalogue) : row;
      const currentSaved = get().savedRates;
      const alreadySavedExact = scope === 'rate' && currentSaved.some(
        (ref) =>
          ref.productKey === bound.product_key &&
          ref.scope === 'rate' &&
          (bound.public_offer_id
            ? ref.offerId === bound.public_offer_id
            : !ref.offerId && bound.rate_index != null && ref.rateIndex === bound.rate_index),
      );
      // Discovery alone is not evidence that an indexed tier has no public offer,
      // and tapping an already-saved exact rate must remove it rather than convert it.
      const selectedScope = scope === 'rate' && !alreadySavedExact && catalogue?.status === 'ready' && catalogue.allLoaded && !bound.public_offer_id ? 'product' : scope;
      const previousIds = new Set(currentSaved.map((item) => item.id));
      const savedRates = toggleSavedRateRefs(currentSaved, bound, selectedScope);
      const trackedRates = normalizeTrackedRates(get().trackedRates, savedRates);
      set({
        savedRates,
        trackedRates,
        favorites: [...new Set(savedRates.map((item) => item.productKey))],
      });
      persistTrackedRates(trackedRates);
      const added = savedRates.some((item) => !previousIds.has(item.id));
      if (added) {
        const rateIndex = selectedScope === 'product' ? null : bound.rate_index ?? null;
        const savedId = savedRates.find((item) => !previousIds.has(item.id))?.id;
        afterHydrated(get, () => {
          // Re-check live prefs and that this exact save is still present.
          if (savedId && !get().savedRates.some((item) => item.id === savedId)) return;
          if (get().prefs.notificationsEnabled) {
            get().subscribeProduct(bound.product_key, rateIndex, bound, selectedScope);
            return;
          }
          // Retention: one facts-only Enable-alerts nudge after the first successful Save.
          maybeOfferFirstSaveAlertNudge(
            { row: bound, scope: selectedScope },
            {
              notificationsAlreadyEnabled: false,
              enableAlertsForSaved: () => {
                const offerId = selectedScope === 'product' ? undefined : bound.public_offer_id;
                if (!savedRateExists(get().savedRates, bound.product_key, rateIndex, offerId)) return 'gone';
                const catalogue = get().manifest?.public_rate_catalogue
                  ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
                const row = selectedScope === 'product'
                  ? { ...bound, public_offer_id: undefined, public_programme_id: undefined }
                  : catalogue ? bindCurrentPublicRow(bound, catalogue) : bound;
                if (catalogue && rateIndex != null && !row.public_offer_id) return false;
                if (productIsSubscribed(get().subscriptions, bound.product_key, rateIndex, row.public_offer_id)) {
                  setPreferences(set, get, { notificationsEnabled: true });
                  return true;
                }
                // Prefs + subscription in one mutation so a crash cannot enable alerts alone.
                set({
                  prefs: { ...get().prefs, notificationsEnabled: true },
                  subscriptions: addSubscription(
                    get().subscriptions,
                    makeProductSubscription(row, rateIndex),
                  ),
                });
                return true;
              },
            },
          );
        });
      }
      hapticSelection();
    },

    removeSavedRate(id: string) {
      const savedRates = get().savedRates.filter((item) => item.id !== id);
      const trackedRates = normalizeTrackedRates(get().trackedRates, savedRates);
      set({
        savedRates,
        trackedRates,
        favorites: [...new Set(savedRates.map((item) => item.productKey))],
      });
      persistTrackedRates(trackedRates);
    },

    restoreSavedRate(ref: Parameters<AppState['restoreSavedRate']>[0], tracked?: Parameters<AppState['restoreSavedRate']>[1]) {
      if (get().savedRates.some((item) => item.id === ref.id)) return;
      const savedRates = [...get().savedRates, ref];
      const trackedRates = normalizeTrackedRates(
        tracked ? [...get().trackedRates, tracked] : get().trackedRates,
        savedRates,
      );
      set({
        savedRates,
        trackedRates,
        favorites: [...new Set(savedRates.map((item) => item.productKey))],
      });
      persistTrackedRates(trackedRates);
    },

    async setTrackedRateRelevantDate(id: string, relevantDate: string | null, kind: Parameters<AppState['setTrackedRateRelevantDate']>[2]) {
      const previous = get().trackedRates;
      const trackedRates = setTrackedRateDate(previous, id, relevantDate, kind);
      set({ trackedRates });
      try {
        await queueTrackedRatesSecureSave(trackedRates);
      } catch (error) {
        // Only undo this optimistic edit if no newer tracked-rate action has
        // replaced it while the native write was pending.
        if (get().trackedRates === trackedRates) set({ trackedRates: previous });
        throw error;
      }
    },

    isRateSaved(productKey: string, rateIndex: number | null, selectedOfferId?: string) {
      if (selectedOfferId) return savedRateExists(get().savedRates, productKey, rateIndex, selectedOfferId);
      const catalogue = get().manifest?.public_rate_catalogue ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
      if (!catalogue || !get().savedRates.some(ref => ref.productKey === productKey)) return savedRateExists(get().savedRates, productKey, rateIndex);
      const row = Object.values(get().core?.sections ?? {}).flatMap(section => section.rates)
        .find(candidate => candidate.product_key === productKey && (candidate.rate_index ?? null) === rateIndex);
      const offerId = catalogue && row ? bindCurrentPublicRow(row, catalogue).public_offer_id : undefined;
      return savedRateExists(get().savedRates, productKey, rateIndex, offerId);
    },

    subscribeProduct(productKey: string, rateIndex: number | null, labelRow: Parameters<AppState['subscribeProduct']>[2], scope = 'rate') {
      const catalogue = get().manifest?.public_rate_catalogue ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
      const row = scope === 'product'
        ? { ...labelRow, public_offer_id: undefined, public_programme_id: undefined }
        : catalogue ? bindCurrentPublicRow(labelRow, catalogue) : labelRow;
      if (catalogue && rateIndex != null && !row.public_offer_id) return false;
      if (productIsSubscribed(get().subscriptions, productKey, rateIndex, row.public_offer_id)) return false;
      set({
        subscriptions: addSubscription(
          get().subscriptions,
          makeProductSubscription(row, rateIndex),
        ),
      });
      return true;
    },

    unsubscribeProduct(productKey: string, rateIndex: number | null, selectedOfferId?: string | null) {
      const catalogue = get().manifest?.public_rate_catalogue ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
      const row = catalogue ? Object.values(get().core?.sections ?? {}).flatMap(section => section.rates)
        .find(candidate => candidate.product_key === productKey && (candidate.rate_index ?? null) === rateIndex) : undefined;
      const offerId = selectedOfferId === undefined && row && catalogue
        ? bindCurrentPublicRow(row, catalogue).public_offer_id : selectedOfferId ?? undefined;
      const id = productSubscriptionId(productKey, rateIndex, offerId);
      set({ subscriptions: dropSubscription(get().subscriptions, id) });
    },

    subscribeSearch(input: Parameters<AppState['subscribeSearch']>[0]) {
      if (lookupSearchSubscription(get().subscriptions, input)) return false;
      set({
        subscriptions: addSubscription(get().subscriptions, makeSearchSubscription(input)),
      });
      return true;
    },

    unsubscribeSearch(id: string) {
      get().removeSubscription(id);
    },

    removeSubscription(id: string) {
      set({ subscriptions: dropSubscription(get().subscriptions, id) });
    },

    restoreSubscription(sub: Subscription) {
      if (get().subscriptions.some((s) => s.id === sub.id)) return;
      set({ subscriptions: addSubscription(get().subscriptions, sub) });
    },

    isProductSubscribed(productKey: string, rateIndex: number | null, selectedOfferId?: string) {
      if (selectedOfferId) return productIsSubscribed(get().subscriptions, productKey, rateIndex, selectedOfferId);
      const catalogue = get().manifest?.public_rate_catalogue ? getPublicRateCatalogueSnapshot(get().manifest) : undefined;
      if (!catalogue || !get().subscriptions.some(sub => sub.kind === 'product' && sub.productKey === productKey)) return productIsSubscribed(get().subscriptions, productKey, rateIndex);
      const row = Object.values(get().core?.sections ?? {}).flatMap(section => section.rates).find(candidate => candidate.product_key === productKey && (candidate.rate_index ?? null) === rateIndex);
      return productIsSubscribed(get().subscriptions, productKey, rateIndex, row ? bindCurrentPublicRow(row, catalogue).public_offer_id : undefined);
    },

    findSearchSubscription(input: Parameters<AppState['findSearchSubscription']>[0]) {
      return lookupSearchSubscription(get().subscriptions, input);
    },

    setActiveSection(section: SectionKey) {
      set({ activeSection: resolveInterestSection(get().prefs.interests, section) });
    },

    setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
      setPreferences(set, get, { [key]: value } as Partial<Prefs>);
    },

    setPrefs(values: Partial<Prefs>, options?: { warmAssets?: boolean }) {
      setPreferences(set, get, values, options?.warmAssets);
    },

    async clearCache() {
      debugLog.info('store', 'clearCache');
      await resetRbaMarketOutlookRuntimeCache(() => cache.clear());
      resetDetailSearchIndexCache();
      clearSuitabilityIndex();
      set({
        core: null,
        previousRateEdition: undefined,
        bankRateHistoryLoading: false,
        coreIntegrity: null,
        coreAssetState: {
          status: 'unavailable',
          data: null,
          reason: 'The local cache was cleared.',
        },
        details: null,
        searchIndex: null,
        searchIndexStatus: 'idle',
        searchIndexError: null,
        historyBanks: null,
        historyBanksError: null,
        bankInsights: null,
        bankInsightsError: null,
        productHistory: null,
        productHistoryError: null,
        manifest: null,
        status: 'idle',
        source: 'sample',
      });
      await get().bootstrap();
    },

    clearRefreshOutcome() {
      set({ refreshOutcome: null });
    },
  } satisfies Pick<
    AppState,
    | 'getDetail'
    | 'toggleFavorite'
    | 'isFavorite'
    | 'toggleSavedRate'
    | 'removeSavedRate'
    | 'restoreSavedRate'
    | 'setTrackedRateRelevantDate'
    | 'isRateSaved'
    | 'subscribeProduct'
    | 'unsubscribeProduct'
    | 'subscribeSearch'
    | 'unsubscribeSearch'
    | 'removeSubscription'
    | 'restoreSubscription'
    | 'isProductSubscribed'
    | 'findSearchSubscription'
    | 'setPref'
    | 'setPrefs'
    | 'setActiveSection'
    | 'clearCache'
    | 'clearRefreshOutcome'
  >;
}
