import { CRASH_REPORTS_AVAILABLE } from '../lib/crashlyticsMode';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as BackgroundTask from 'expo-background-task';
import { create } from 'zustand';

import { DEFAULT_INTERESTS, normalizeInterests, resolveInterestSection } from './interests';
import { normalizeProfileFilters } from './profile';
import { withoutRetiredProfileFeatures } from './profileRequirements';
import { normalizeRatesPageSize } from './ratesPagination';
import { normalizeCalcInputs } from './calc';
import { migrateLegacyCalculatorInputs } from './userRateScenario';
import { openMortgageComparisonProfile } from './mortgageComparisonProfile';
import { openProviderBrowseStorage } from './providerBrowseStorage';
import { openRatesSessionStorage } from './ratesSessionStorage';
import { bootstrapInitialState, createBootstrapActions } from './storeBootstrap';
import { createRefreshActions } from './storeRefresh';
import { createEnsureActions } from './storeEnsure';
import { createUserActions, flushPendingAfterHydrate } from './storeUser';
import {
  CURRENT_PRIVACY_CHOICE_VERSION,
  DEFAULT_PREFS,
  migratedMortgageRatePreference,
  type AppState,
} from './storeTypes';
import type { SectionKey } from '../types';
import { SECTION_ORDER } from '../constants';
import { normalizeSavedRates } from './savedRates';
import { normalizeProductSubscriptionIds, refreshProductSubscriptionLabels } from './subscriptions';
import { loadTrackedRatesSecureResult, normalizeTrackedRates } from './trackedRates';
import { debugLog, PAYLOAD_RUN_DATE_TAG } from '../lib/debugLog';
import { setCrashReportsEnabled } from '../lib/observability';
import { recoverInterruptedPerformanceAudit } from '../lib/performanceAuditRollback';
import { verifiedCatalogueDetails } from './detailsCatalogue';
import { selectMandatoryEligibility } from './mandatoryEligibility';
import { installMandatoryEligibility } from './eligibilityGate';
import { configurePassiveAuditState, runPassiveAuditSlice } from '../lib/passiveAudit';

// Expo/Metro emits Zustand's ESM middleware `import.meta.env` checks into a
// classic web script. Use the package's CommonJS condition until upstream's
// React Native Web build no longer requires this compatibility path.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createJSONStorage, persist } = require('zustand/middleware') as typeof import('zustand/middleware');

export { shouldWarmDetails } from './optionalPrefs';
export type { Prefs, Status } from './storeTypes';
export { DEFAULT_PREFS } from './storeTypes';

type StoreApi = {
  persist?: { rehydrate?: () => void | Promise<void> };
  getState: () => AppState;
};

const storeRef: { current: StoreApi | null } = { current: null };

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...bootstrapInitialState,
      ...createBootstrapActions(set, get, () => storeRef.current!),
      ...createRefreshActions(set, get),
      ...createEnsureActions(set, get),
      ...createUserActions(set, get),
    }),
    {
      name: 'ar-rates',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        prefs: Object.fromEntries(
          Object.entries(s.prefs).filter(([key]) =>
            key !== 'calc' && key !== 'onboarded' &&
            key !== 'diagnosticsEnabled' &&
            key !== 'developerToolsUnlocked' &&
            key !== 'rateIntelligencePro'),
        ) as AppState['prefs'],
        savedRates: s.savedRates,
        // Kept for one compatibility cycle so older builds still see product-wide saves.
        favorites: s.favorites,
        subscriptions: s.subscriptions,
        activeSection: s.activeSection,
      }),
      merge: (persisted, current) => {
        const p = persisted as Partial<AppState> | undefined;
        const persistedPrefs = p?.prefs ? { ...p.prefs } as Partial<AppState['prefs']> : undefined;
        // Retire completion without changing any explicit preference or privacy choice.
        if (persistedPrefs) {
          // Retired settings: rates and APK updates always use any available connection.
          for (const key of ['onboarded', 'wifiOnly', 'apkUpdatesWifiOnly', 'apkUpdatesAutoDownload']) {
            delete (persistedPrefs as Record<string, unknown>)[key];
          }
        }
        const hasCurrentPrivacyChoice =
          persistedPrefs?.privacyChoiceVersion === CURRENT_PRIVACY_CHOICE_VERSION;
        const hasPreviousPrivacyChoice =
          persistedPrefs?.privacyChoiceVersion === 1 ||
          persistedPrefs?.privacyChoiceVersion === 2 ||
          persistedPrefs?.privacyChoiceVersion === 3;
        const hasRecordedPrivacyChoice =
          hasCurrentPrivacyChoice || hasPreviousPrivacyChoice;
        const savedRates = normalizeSavedRates(p?.savedRates, p?.favorites);
        // A background rehydrate must not erase private metadata while the
        // SecureStore companion is being read. Initial hydration has no prior
        // tracked state; later rehydrates retain the live state as the base.
        const trackedRates = normalizeTrackedRates(
          current.hydrated ? current.trackedRates : p?.trackedRates,
          savedRates,
        );
        const prefs = {
          ...DEFAULT_PREFS,
          ...persistedPrefs,
          // The old combined diagnostics flag was on by default and was not
          // informed, granular consent. Never migrate it to either collector.
          crashReportsEnabled: hasRecordedPrivacyChoice
            ? persistedPrefs?.crashReportsEnabled === true
            : DEFAULT_PREFS.crashReportsEnabled,
          sessionReplayEnabled: hasRecordedPrivacyChoice
            ? persistedPrefs?.sessionReplayEnabled === true
            : DEFAULT_PREFS.sessionReplayEnabled,
          privacyChoiceVersion: hasCurrentPrivacyChoice
            ? CURRENT_PRIVACY_CHOICE_VERSION
            : 0,
          diagnosticsEnabled: false,
          ...migratedMortgageRatePreference(persistedPrefs),
          interests: normalizeInterests(persistedPrefs?.interests ?? DEFAULT_INTERESTS),
          profileFilters: withoutRetiredProfileFeatures({ ...normalizeProfileFilters(persistedPrefs?.profileFilters), lvrTiers: [] }),
          ratesPageSize: normalizeRatesPageSize(persistedPrefs?.ratesPageSize),
          calc: normalizeCalcInputs(persistedPrefs?.calc),
        };
        const persistedActiveSection = p?.activeSection;
        const isValidActiveSection =
          typeof persistedActiveSection === 'string' &&
          SECTION_ORDER.includes(persistedActiveSection as SectionKey);
        const activeSection = isValidActiveSection
          ? (persistedActiveSection as SectionKey)
          : resolveInterestSection(prefs.interests, prefs.defaultSection);
        return {
          ...current,
          ...p,
          ...(Array.isArray(p?.subscriptions)
            ? { subscriptions: refreshProductSubscriptionLabels(normalizeProductSubscriptionIds(p.subscriptions)).map(sub => ('filters' in sub && sub.filters?.lvrTiers?.length ? { ...sub, filters: { ...sub.filters, lvrTiers: [] } } : sub)) }
            : {}),
          prefs,
          savedRates,
          trackedRates,
          favorites: [...new Set(savedRates.map((ref) => ref.productKey))],
          activeSection,
        };
      },
      onRehydrateStorage: () => () => {
        // A deep audit journals every reversible user-state mutation before it
        // starts. Recover that snapshot before declaring hydration complete so
        // process death cannot strand temporary settings or saved products.
        void recoverInterruptedPerformanceAudit(useStore)
          .then(async () => {
            const state = useStore.getState();
            const savedRatesBeforeLoad = state.savedRates;
            const trackedRatesBeforeLoad = state.trackedRates;
            const comparisonLoad = openMortgageComparisonProfile();
            // Warm durable Rates/lender list filters before UI initializes so an
            // APK upgrade cannot drop variable/fixed and peer facet choices.
            // Bound the wait so a hung AsyncStorage read cannot block hydration.
            const sessionLoads = Promise.all([
              openRatesSessionStorage(),
              openProviderBrowseStorage(),
            ]);
            const sessionWarm = Promise.race([
              sessionLoads,
              new Promise<void>((resolve) => setTimeout(resolve, 1500)),
            ]);
            let secureLoad = await loadTrackedRatesSecureResult(state.savedRates);
            if (secureLoad.status === 'unavailable') {
              // WHEN_UNLOCKED storage can be temporarily unavailable during a
              // background wake. Retry once, then retain live metadata.
              await new Promise((resolve) => setTimeout(resolve, 150));
              secureLoad = await loadTrackedRatesSecureResult(state.savedRates);
            }
            const latest = useStore.getState();
            // Preserve any save, date edit, or date clear performed while the
            // native read was pending. Array identity changes on every action.
            if (
              latest.savedRates === savedRatesBeforeLoad &&
              latest.trackedRates === trackedRatesBeforeLoad &&
              secureLoad.status === 'ready'
            ) {
              useStore.setState({ trackedRates: secureLoad.trackedRates });
            }
            await Promise.all([comparisonLoad, sessionWarm]);
          })
          .catch((error) => {
            debugLog.error(
              'perf-audit',
              `interrupted state restoration failed: ${String((error as Error)?.message ?? error)}`,
            );
          })
          .finally(() => {
            const legacyCalc = useStore.getState().prefs.calc;
            void migrateLegacyCalculatorInputs(legacyCalc);
            useStore.setState({ hydrated: true });
          });
      },
    },
  ),
);

storeRef.current = useStore;
configurePassiveAuditState(() => useStore.getState());

function refreshMandatoryEligibility(state: AppState): void {
  const verified = verifiedCatalogueDetails(state.core, state.coreIntegrity, state.manifest, state.details);
  installMandatoryEligibility(selectMandatoryEligibility(state.core, state.prefs.profileFilters, verified?.products ?? null));
}
refreshMandatoryEligibility(useStore.getState());
useStore.subscribe((state, previous) => {
  if (state.hydrated && !previous.hydrated) flushPendingAfterHydrate();
  if (state.core !== previous.core || state.coreIntegrity !== previous.coreIntegrity || state.manifest !== previous.manifest
    || state.details !== previous.details || state.prefs.profileFilters !== previous.prefs.profileFilters) {
    refreshMandatoryEligibility(state);
  }
});

export async function runScheduledBackgroundRefresh(): Promise<BackgroundTask.BackgroundTaskResult> {
  const startedAt = Date.now();
  try {
    try {
      await useStore.persist?.rehydrate?.();
    } catch {
      // proceed with defaults if rehydrate fails
    }
    const prefs = useStore.getState().prefs;
    await setCrashReportsEnabled(
      CRASH_REPORTS_AVAILABLE && prefs.privacyChoiceVersion === CURRENT_PRIVACY_CHOICE_VERSION &&
        prefs.crashReportsEnabled,
    ).catch((error) => {
      // Diagnostics are optional. A native consent-state failure must not
      // prevent the scheduled rates refresh from running.
      debugLog.warn(
        'privacy',
        `background crash-reporting confirmation failed: ${String((error as Error)?.message ?? error)}`,
      );
    });
    debugLog.info('background-maintenance', 'scheduled refresh started');
    await useStore.getState().ensureCoreLoaded();
    useStore.setState({ refreshOutcome: null });
    const changed = await useStore.getState().refresh({ background: true });
    if (useStore.getState().refreshOutcome === 'failure') {
      throw new Error('Scheduled rates refresh failed');
    }
    debugLog.info(
      'background-maintenance',
      `scheduled refresh complete changed=${changed} durationMs=${Date.now() - startedAt}`,
    );
    // Reuse the data this existing task already loaded. Passive audit never
    // initiates its own refresh, history load, or network request.
    await runPassiveAuditSlice(true);
    await debugLog.flushToFile();
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch (error) {
    debugLog.error(
      'background-maintenance',
      `scheduled refresh failed durationMs=${Date.now() - startedAt}: ${String((error as Error)?.message ?? error)}`,
    );
    await debugLog.flushToFile().catch(() => {});
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
}

let lastShownEdition: string | null = null;
useStore.subscribe((state) => {
  const core = state.core;
  const integrity = state.coreIntegrity;
  const digest = core && integrity?.core === core ? integrity.coreSha256 : null;
  const marker = core ? `shown=${core.run_date} core=${digest ?? 'unknown'}` : null;
  if (marker === lastShownEdition) return;
  lastShownEdition = marker;
  debugLog.info(PAYLOAD_RUN_DATE_TAG, marker ?? 'cleared');
});
