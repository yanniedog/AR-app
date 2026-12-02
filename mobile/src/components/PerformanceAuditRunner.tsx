import { auditApplicationJournal, closeAuditApplicationJournal } from '../lib/auditApplicationJournal';
import {
  captureUserRateScenarioForAudit,
  ensureUserRateScenarioLoaded,
  restoreUserRateScenarioForAudit,
} from '../hooks/useUserRateScenario';
import { AuditDatasetChangedError, auditDatasetFailureMetrics, prepareAuditPublicCore, assertAuditPublicCataloguePinned } from '../lib/performanceAuditDataset';
import type { PublicCatalogueView } from '../data/publicRateIntegration';
import { validatePublicRateCapability } from '../data/publicRateWire';
import { beginPublicRateCatalogueAudit, preparePublicRateCatalogueForAudit, getPublicRateCatalogueSnapshot } from '../data/publicRateCatalogue';
import { normalizeUserRateScenario, type UserRateScenario } from '../data/userRateScenario';
import { calculatorAmount, MAX_CALCULATOR_DEPOSIT_AMOUNT } from '../data/calc';
import { buildLifecycleProjection } from '../data/projections';
import { buildProjectionAuditJourneyScenario } from '../lib/performanceAuditScenario';
import { auditSearchUsesBasicFallback, canPrepareAuditBankInsights, canPrepareAuditSearchIndex } from '../lib/performanceAuditProfile';
import { isVerifiedCalculatorSectionSelection } from '../lib/calculatorAuditSelection';
import { isVerifiedRatesPagePreparation } from '../lib/ratesAuditPage';
import { assertObservableAuditActionEffect } from '../lib/performanceAuditActionEvidence';
import { auditSearchEntryParams } from '../lib/performanceAuditActionParams';
import { AuditEvidenceBudget, AuditEvidenceCapacityError, auditActionResultEvidence } from '../lib/auditEvidenceCapacity';
import { isLocalAppHealthAudit } from '../lib/appHealthTransportGuard';
import { toPublicAppHealthReport } from '../lib/appHealth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Application from 'expo-application';
import * as Device from 'expo-device';
import * as FileSystem from 'expo-file-system/legacy';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Network from 'expo-network';
import { router, useNavigationContainerRef, usePathname, type Href } from 'expo-router';
import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import {
  BackHandler,
  AppState,
  Platform,
  useWindowDimensions,
} from 'react-native';

import { resolveSectionRibbonStatsCooperatively } from '../data/ribbonStats';
import { EMPTY_FILTERS, filterRowsCooperatively, rankFraction, sortRowsCooperatively } from '../data/selectors';
import { useStore } from '../data/store';
import { captureRatesSession, restoreRatesSession } from '../data/ratesSession';
import { setMortgageComparisonInputs, useMortgageComparison } from '../data/mortgageComparison';
import { childrenFromScopedCooperatively, rowsUnderCooperatively } from '../data/taxonomy';
import { SECTION_ORDER } from '../constants';
import { usePerformanceAuditRunGate } from '../hooks/usePerformanceAuditRunGate';
import { measureAuditBackNavigation, PerformanceAuditNavigationAnchor } from '../lib/performanceAuditNavigation';
import { createPerformanceAuditWakeLock } from '../lib/performanceAuditWakeLock';
import {
  getApkDownloadSnapshot,
  getHydratedApkDownloadSnapshot,
  type ApkDownloadSnapshot,
} from '../lib/appUpdate';
import { blocksPerformanceAudit } from '../lib/appUpdateDownloadLogic';
import { APP_UPDATE_AUDIT_SURFACE, runLiveUpdateReadiness } from '../lib/performanceAuditUpdate';
import { ANDROID_UPDATE_READINESS_AUDIT, dedicatedPerformanceAuditChecks,
  type DedicatedPerformanceAuditCheck } from '../lib/performanceAuditCheckInventory';
import {
  CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
  type AppHealthAuditMode,
  type AppHealthDataSnapshot,
} from '../lib/appHealth';
import { readLiveAppHealthSnapshot } from '../lib/appHealthLiveSource';
import {
  installAppHealthTransportGuard,
  type AppHealthTransportGuard,
  type AuditTransportTarget,
} from '../lib/appHealthTransportGuard';
import { debugLog, getDebugLogFlushDiagnostics } from '../lib/debugLog';
import { externalLinkAuditCheckId, runExternalLinkAuditCheck } from '../lib/performanceAuditLinks';
import { createExternalAuditLinkCollector, FIXED_EXTERNAL_AUDIT_LINKS, beginExternalLinkCapture, endExternalLinkCapture,
  getCapturedExternalAuditLinks } from '../lib/externalLinkInventory';
import type { TrustedExternalUrlRequest } from '../lib/trustedExternalUrl';
import { captureAuditPayloadWork } from '../lib/performanceAuditPayloadWork';
import { benchmarkPayloadCapacity } from '../lib/performanceAuditCapacity';
import { waitForAuditBackgroundWork, describeAuditBackgroundWork, classifyJourneyBackgroundObservation, journeyDetailsRequirementState, JourneyBackgroundDataError, type AuditBackgroundWorkWait } from '../lib/performanceAuditBackgroundWork';
import { isDebugLogUploadBusy, subscribeDebugLogUpload } from '../lib/debugLogSharing';
import { startPerformanceAuditLogUpload } from '../lib/performanceAuditSharing';
import {
  ScenarioReentryGate,
  type DeepAuditStep,
} from '../lib/performanceAuditPlan';
import {
  MAXIMUM_AUDIT_ASSETS,
  MAXIMUM_PERFORMANCE_AUDIT_PROFILE_ID,
  maximumPerformanceAuditPrefs,
  maximumPerformanceAuditProfileWasEnabled,
} from '../lib/performanceAuditProfile';
import {
  compactPerformanceAuditReadinessEvidence,
  performanceAuditReadinessRegistry,
  PerformanceAuditReadinessError,
  PerformanceAuditReadinessProbeError,
  PerformanceAuditReadinessTimeoutError,
  type PerformanceAuditReadinessKind,
  type PerformanceAuditReadinessSnapshot,
} from '../lib/performanceAuditReadiness';
import {
  beginPerformanceAuditRollback,
  PerformanceAuditRollbackOutcome,
  retryPerformanceAuditRollback,
  tryRestorePerformanceAuditRollback,
} from '../lib/performanceAuditRollback';
import {
  aggregateRepeatedJourneys,
  cancelPerformanceAudit,
  captureAuditTrace,
  failPerformanceAudit,
  flattenAuditLogText,
  ForegroundElapsed,
  formatAuditError,
  formatAuditErrorForLog,
  getPerformanceAuditPauseCount,
  getPerformanceAuditState,
  hasExplicitNonTimingFailure,
  isPerformanceAuditActive,
  markPerformanceAuditCheckStored,
  markPerformanceAuditCancelled,
  markPerformanceAuditRunning,
  measureAuditAction,
  pausePerformanceAudit,
  pathMatches,
  PERFORMANCE_AUDIT_LOG_TAG,
  PERFORMANCE_AUDIT_SCHEMA_VERSION,
  PerformanceAuditInactivityWatchdog,
  PerformanceAuditStepWatchdog,
  enforcePerformanceAuditStepLimit,
  updatePerformanceAuditEstimate,
  ResponsivenessMonitor,
  resolveAuditJourneyOptionalData,
  auditOptionalAssetAvailability,
  requiresPerformanceAuditRouteRecovery,
  resumePerformanceAudit,
  roundMetric,
  scoreLatency,
  subscribePerformanceAudit,
  summarizePerformanceAudit,
  summarizePartialPerformanceAudit,
  updatePerformanceAuditProgress,
  worstStatus,
  type AuditCheck,
  type AuditCheckStatus,
  type AuditMetricValue,
  type AuditEnvironment,
  type AuditJourney,
  type AuditAppIdentity,
  type PerformanceAuditReport,
  type ResponsivenessMetrics,
} from '../lib/performanceAudit';
import {
  compactAuditCheckForLog,
  compactAuditCheckCheckpoint,
  encodePerformanceAuditEvent,
  omitNullishDeep,
} from '../lib/performanceAuditLog';
import { yieldToPaintFrames, yieldToUi } from '../lib/yieldToUi';
import { appendAuditReturnDiagnostic, captureAuditDiagnostic, scoreAuditTargetProbeEvidence, type AuditDiagnosticStage } from '../lib/performanceAuditDiagnostic';
import { setPassiveAuditPaused } from '../lib/passiveAudit';
import { publishPerformanceAuditAfterFinalization } from '../lib/performanceAuditFinalization';
import { awaitPerformanceAuditWork } from '../lib/performanceAuditWork';
import { buildPerformanceAuditSetupPlans, measurePerformanceAuditSetupStage, PERFORMANCE_AUDIT_SETUP_STAGES, PERFORMANCE_AUDIT_SETUP_CHECK_IDS } from '../lib/performanceAuditSetup';
import { AUDIT_ENTRY_CHECK_IDS, takeAuditEntryChecks } from '../lib/auditEntryTrace';
import { captureAuditRunTiming, PERFORMANCE_AUDIT_STEP_LIMIT_MS, PerformanceAuditPendingMutationError, PerformanceAuditMutationBarrier, PerformanceAuditStepTimeoutError, estimatePerformanceAuditTime, scoreUserVisibleJourney, userVisibleForwardMs } from '../lib/performanceAuditTiming';
import {
  buildIntegratedAppHealthReport, buildPartialAppHealthReport,
  captureAppHealthDataEvidence, combineAppHealthPerformanceSummary,
  type CapturedAppHealthDataEvidence,
} from '../lib/performanceAuditHealth';
import { PerformanceAuditOverlay } from './PerformanceAuditOverlay';
import { startAuditNativeFrameMetrics, stopAuditNativeFrameMetrics } from '../../modules/audit-frame-metrics';
import { createAuditNativeFrameCapture } from '../lib/auditNativeFrameCapture';
import { getAuditTargetCapture, startAuditTargetCollection, stopAuditTargetCollection } from '../lib/auditTargetRegistry';

const AUDIT_HOME_PATH = '/performance-audit';
const ROUTE_TIMEOUT_MS = 8_000;
/** Readiness shares the complete check budget; sub-waits never extend it. */
const DATA_SETTLE_TIMEOUT_MS = PERFORMANCE_AUDIT_STEP_LIMIT_MS;
const READINESS_QUIET_WINDOW_MS = 650;
const USER_VISIBLE_PROBE_KINDS = new Set<PerformanceAuditReadinessKind>(['data', 'layout']);
const RUNTIME_SAMPLE_MS = 1_250;
// Maximum-profile preparation, runtime, storage, filesystem, log I/O, payload,
// network, and durable audit-state restoration. Dedicated owners add their own checks.
// The audit's own entry path (screen open, settings open, start response) is
// measured from the interaction that started this run.
const FIXED_BENCHMARK_CHECKS = 9 + AUDIT_ENTRY_CHECK_IDS.length;
const STORAGE_KEY_PREFIX = '@ar/performance-audit/';
const FILE_PAYLOAD_BYTES = 128 * 1024;
const STORAGE_PAYLOAD_BYTES = 64 * 1024;
const AUDIT_KEEP_AWAKE_TAG = 'performance-audit';
/** Teardown may read/write a full 2MB log and compact a large report off the JS thread budget. */
const FINALIZATION_STORE_TIMEOUT_MS = PERFORMANCE_AUDIT_STEP_LIMIT_MS;
const FINALIZATION_FLUSH_TIMEOUT_MS = PERFORMANCE_AUDIT_STEP_LIMIT_MS;
type JourneyIteration = 'cold' | 'warm';
const mountedMutationBarrier = new PerformanceAuditMutationBarrier();

class AuditCancelledError extends Error {
  constructor() {
    super('Performance audit cancelled');
    this.name = 'AuditCancelledError';
  }
}

class AuditInactivityError extends Error {
  constructor(watchdog: PerformanceAuditInactivityWatchdog) {
    super(
      `Performance audit stored no completed check for ${watchdog.hangTimeoutMs}ms ` +
        `(stored checks: ${watchdog.storedCheckCount})`,
    );
    this.name = 'AuditInactivityError';
  }
}

interface AuditDatasetRevision {
  runDate: string | null;
  manifestRunDate: string | null;
  coreSha: string | null;
  detailsSha: string | null;
  publicCatalogue: PublicCatalogueView | null;
}

function now(): number {
  return globalThis.performance?.now?.() ?? Date.now();
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function assertAuditActive(): void {
  if (getPerformanceAuditState().cancelRequested) throw new AuditCancelledError();
}

function assertSessionActive(watchdog: PerformanceAuditInactivityWatchdog): void {
  assertAuditActive();
  if (watchdog instanceof PerformanceAuditStepWatchdog) watchdog.assertWithinBudget();
  if (watchdog.isExpired()) throw new AuditInactivityError(watchdog);
}

/**
 * Block at a step boundary while the app is backgrounded, and keep the hang
 * watchdog suspended for that whole time. Cancelling still works from the
 * paused state, so this can never trap a run.
 */
/**
 * Drop the readings that feed the report-wide maxima.
 *
 * summarizePerformanceAudit excludes skipped checks from the slowest-check
 * calculation but takes maxEventLoopLagMs and maxFrameGapMs across every check,
 * so an animation gap that merely spans a background pause — minutes, not
 * milliseconds — would otherwise be published as the app's worst frame gap.
 */
/**
 * Drop every elapsed-time metric from a check whose measurement spanned a
 * background pause.
 *
 * The rule is the `Ms` suffix rather than a list, because the report and the
 * local diagnostic log shows far more timings than the summary reads —
 * `backgroundSettleMs` and `actionMs` are rendered on the results screen, and a
 * check that says its timings are not reported must not still carry them.
 * AUDIT_LATENCY_METRIC_KEYS names the subset the summary consumes; a test
 * asserts this rule covers all of it.
 */
function contaminatedTimingsRemoved(
  metrics: Record<string, AuditMetricValue>,
): Record<string, AuditMetricValue> {
  const out = { ...metrics };
  for (const key of Object.keys(out)) {
    if (key.endsWith('Ms')) delete out[key];
  }
  return out;
}

async function waitWhilePaused(watchdog: PerformanceAuditInactivityWatchdog): Promise<void> {
  if (!getPerformanceAuditState().paused) return;
  while (getPerformanceAuditState().paused) {
    // Cancel must still escape a paused run.
    assertAuditActive();
    await delay(120);
  }
  assertSessionActive(watchdog);
}

function rethrowAuditControl(error: unknown): void {
  if (error instanceof AuditEvidenceCapacityError) throw error;
  if (error instanceof PerformanceAuditPendingMutationError) throw error;
  if (error instanceof AuditCancelledError || getPerformanceAuditState().cancelRequested) {
    throw error instanceof AuditCancelledError ? error : new AuditCancelledError();
  }
  if (error instanceof AuditInactivityError) throw error;
  if (error instanceof AuditDatasetChangedError) throw error;
}

function timeoutAfter<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} timed out after ${timeoutMs}ms`)), timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

async function nextFrame(): Promise<void> {
  if (typeof requestAnimationFrame !== 'function') {
    await delay(17);
    return;
  }
  await timeoutAfter(
    new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
    1_000,
    'Animation frame',
  );
}

async function awaitAuditWork<T>(
  promise: Promise<T>,
  watchdog: PerformanceAuditInactivityWatchdog,
  label: string,
): Promise<T> {
  assertSessionActive(watchdog);
  let timer: ReturnType<typeof setInterval> | null = null;
  const control = new Promise<never>((_resolve, reject) => {
    timer = setInterval(() => {
      try {
        assertSessionActive(watchdog);
      } catch (error) {
        if (timer) clearInterval(timer);
        timer = null;
        reject(error);
      }
    }, 50);
  });
  try {
    const result = await Promise.race([promise, control]);
    // A blocked JS thread may resolve before its timeout callback can run.
    assertSessionActive(watchdog);
    watchdog.touchProgress();
    return result;
  } catch (error) {
    rethrowAuditControl(error);
    throw new Error(`${label} failed: ${formatAuditError(error)}`);
  } finally {
    if (timer) clearInterval(timer);
  }
}

/** Keep a losing cancellation/deadline race responsible for its actual workers. */
export async function awaitAuditCatalogueLoad(load: ReturnType<typeof preparePublicRateCatalogueForAudit>,
  watchdog: PerformanceAuditInactivityWatchdog) {
  try { return await awaitAuditWork(load.ready, watchdog, 'Public pricing catalogue preparation'); }
  catch (error) { await load.cancelAndDrain(); throw error; }
}

async function awaitAuditWorkWithTimeout<T>(
  work: Promise<T> | (() => Promise<T>),
  watchdog: PerformanceAuditInactivityWatchdog,
  label: string,
  timeoutMs: number,
): Promise<T> {
  try {
    return await awaitPerformanceAuditWork(work, {
      assertActive: () => assertSessionActive(watchdog), label, timeoutMs,
    });
  } catch (error) {
    rethrowAuditControl(error);
    if (error instanceof Error && error.message.includes('timed out after')) throw error;
    throw new Error(`${label} failed: ${formatAuditError(error)}`);
  }
}

const JOURNEY_UNMOUNT_GRACE_MS = 400;
const JOURNEY_UNMOUNT_GRACE_FRAMES = 4;

async function settleUiUnchecked(): Promise<void> {
  // Navigation commits and the readiness registry validate the destination.
  // Unrelated animations can hold InteractionManager after that work is done.
  await yieldToUi();
  await nextFrame();
  await nextFrame();
}

async function settleUi(): Promise<void> {
  await settleUiUnchecked();
  assertAuditActive();
}

function captureDatasetRevision(): AuditDatasetRevision {
  const state = useStore.getState();
  return {
    runDate: state.core?.run_date ?? null,
    manifestRunDate: state.manifest?.run_date ?? null,
    coreSha: state.manifest?.files.core.sha256 ?? null,
    detailsSha: state.manifest?.files.details.sha256 ?? null,
    publicCatalogue: state.manifest ? getPublicRateCatalogueSnapshot(state.manifest) : null,
  };
}

function datasetRevisionLabel(revision: Pick<AuditDatasetRevision, 'runDate' | 'manifestRunDate' | 'coreSha' | 'detailsSha'>): string {
  return [
    revision.runDate ?? 'no-core',
    revision.manifestRunDate ?? 'no-manifest',
    revision.coreSha ?? 'no-core-sha',
    revision.detailsSha ?? 'no-details-sha',
  ].join('|');
}

function assertDatasetRevision(expected: AuditDatasetRevision): void {
  const state = useStore.getState();
  if (state.refreshing || state.postRefreshWarming || state.bankRateHistoryLoading) {
    throw new AuditDatasetChangedError('Dataset refresh started during the performance audit', { datasetRefreshStarted: true });
  }
  const actual = captureDatasetRevision();
  assertAuditPublicCataloguePinned(expected.publicCatalogue, actual.publicCatalogue);
  if (datasetRevisionLabel(actual) !== datasetRevisionLabel(expected)) {
    throw new AuditDatasetChangedError(
      `Dataset revision changed during the performance audit: expected ${datasetRevisionLabel(expected)}, received ${datasetRevisionLabel(actual)}`,
    );
  }
}

async function waitForRefreshWork(watchdog: PerformanceAuditInactivityWatchdog,
  observe: (wait: AuditBackgroundWorkWait) => void): Promise<void> {
  await waitForAuditBackgroundWork({ getState: useStore.getState,
    assertActive: () => assertSessionActive(watchdog), observe, delay });
}

class PerformanceAuditRouteTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PerformanceAuditRouteTimeoutError';
  }
}

async function waitForPath(
  currentPath: () => string,
  expected: string,
  label: string,
  options: {
    watchdog?: PerformanceAuditInactivityWatchdog;
    checkAuditState?: boolean;
  } = {},
): Promise<void> {
  const routeDeadlineMs = now() + ROUTE_TIMEOUT_MS;
  while (!pathMatches(currentPath(), expected)) {
    if (options.checkAuditState !== false) {
      if (options.watchdog) {
        assertSessionActive(options.watchdog);
      } else {
        assertAuditActive();
      }
    }
    if (now() >= routeDeadlineMs) {
      throw new PerformanceAuditRouteTimeoutError(`${label} did not reach ${expected}; current path is ${currentPath()}`);
    }
    await delay(25);
  }
}

async function recoverAuditRoute(
  currentPath: () => string,
  anchor?: PerformanceAuditNavigationAnchor,
): Promise<void> {
  if (mountedMutationBarrier.hasPending) throw new PerformanceAuditPendingMutationError('Audit route recovery');
  if (anchor) {
    anchor.restore(false);
    const deadline = now() + ROUTE_TIMEOUT_MS;
    while (!anchor.isRestored() || !pathMatches(currentPath(), AUDIT_HOME_PATH)) {
      if (now() >= deadline) throw new Error('The saved audit navigation stack did not restore.');
      await delay(25);
    }
  } else {
    if (pathMatches(currentPath(), AUDIT_HOME_PATH)) return;
    router.replace(AUDIT_HOME_PATH as Href);
  }
  await waitForPath(currentPath, AUDIT_HOME_PATH, 'Performance audit route recovery', {
    checkAuditState: false,
  });
  await settleUiUnchecked();
}

function stringParameter(step: DeepAuditStep, name: string): string | null {
  const value = step.parameters[name];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function numberParameter(step: DeepAuditStep, name: string): number | null {
  const value = step.parameters[name];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function stringArrayParameter(step: DeepAuditStep, name: string): string[] {
  const value = step.parameters[name];
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

/** Resolve only route-entry and compatibility actions here. Every in-page
 * action must be registered by the mounted UI so the audit exercises the same
 * callback as a real press, selection, search, scroll, or chart gesture. */
export function routeEntryHref(step: DeepAuditStep): Href | null {
  const section = stringParameter(step, 'section');
  const productKey = stringParameter(step, 'productKey');
  const rateIndex = numberParameter(step, 'rateIndex');
  const programmeId = stringParameter(step, 'programmeId');
  const selectionTokens = stringArrayParameter(step, 'selectionTokens');
  switch (step.semanticActionId) {
    case 'rates.open': return '/browse' as Href;
    case 'market.open': return '/market' as Href;
    case 'bank-rates.open': return '/bank-rates' as Href;
    case 'search.open':
      return {
        pathname: '/browse',
        params: auditSearchEntryParams(section, step.id),
      } as unknown as Href;
    case 'changes.open': return '/market' as Href;
    case 'compare.open':
      return {
        pathname: '/compare',
        params: { keys: JSON.stringify(selectionTokens) },
      } as unknown as Href;
    case 'product.open':
      return productKey
        ? ({
            pathname: '/product/[key]',
            params: {
              key: productKey,
              ...(programmeId ? { programme: programmeId } : rateIndex == null ? {} : { ri: String(rateIndex) }),
            },
          } as unknown as Href)
        : null;
    case 'receipt.open':
      return productKey
        ? ({
            pathname: '/rate-receipt',
            params: {
              key: productKey,
              ...(stringParameter(step, 'origin') === 'rates-comparison' ? { origin: 'rates-comparison' } : {}),
              ...(programmeId ? { programme: programmeId } : rateIndex == null ? {} : { ri: String(rateIndex) }),
            },
          } as unknown as Href)
        : null;
    case 'calculator.open':
      return {
        pathname: '/calculator',
        params: { mode: 'check', ...(section ? { section } : {}) },
      } as unknown as Href;
    case 'projections.open':
      return {
        pathname: '/calculator',
        params: { mode: 'project', ...(section ? { section } : {}) },
      } as unknown as Href;
    case 'moves.open': return '/rba-response' as Href;
    case 'rba.open': return '/rba' as Href;
    case 'outlook.open': return '/research' as Href;
    case 'saved.open': return '/watchlist' as Href;
    case 'profile.open': return '/profile' as Href;
    case 'settings.open': return '/settings' as Href;
    case 'about.open': return '/about' as Href;
    case 'notices.open': return '/third-party-notices' as Href;
    case 'calculation-receipt.open': return '/calculation-receipt' as Href;
    case 'terms.open': return '/terms' as Href;
    case 'debug-log.open': return '/debug-log' as Href;
    case 'not-found.open': return '/__audit-not-found__' as Href;
    case 'audit.pass.complete': return AUDIT_HOME_PATH as Href;
    case 'redirect.trends.verify': return '/trends' as Href;
    case 'redirect.tab-trends.verify': return '/(tabs)/trends' as Href;
    case 'redirect.root.verify': return '/' as Href;
    case 'redirect.tab-index.verify': return '/(tabs)' as Href;
    case 'redirect.onboarding.verify': return '/onboarding' as Href;
    case 'redirect.tools.verify': return '/tools' as Href;
    case 'redirect.matches.verify': return '/matches' as Href;
    case 'redirect.banks.verify': return '/banks' as Href;
    case 'redirect.catalogue.verify': return '/catalogue' as Href;
    case 'redirect.changes.verify': return '/passthrough' as Href;
    case 'redirect.search.verify':
    case 'redirect.categories.verify':
    case 'redirect.projections.verify': {
      const pathname = step.semanticActionId === 'redirect.search.verify' ? '/search'
        : step.semanticActionId === 'redirect.categories.verify' ? '/categories' : '/projections';
      return { pathname, params: section ? { section } : {} } as unknown as Href;
    }
    case 'redirect.node.verify': {
      const taxonomyPath = stringArrayParameter(step, 'taxonomyPath');
      return {
        pathname: '/node',
        params: {
          ...(section ? { section } : {}),
          ...(taxonomyPath.length ? { path: taxonomyPath.join('.') } : {}),
        },
      } as unknown as Href;
    }
  }
  return null;
}

function readinessMetrics(snapshot: PerformanceAuditReadinessSnapshot): Record<string, string | number> {
  return {
    readinessSurfaces: snapshot.surfaces.map((surface) => surface.id).join(', '),
    readinessProbeCount: snapshot.totalProbes,
    readinessRequiredProbeCount: snapshot.requiredProbes,
    readinessPendingRequiredProbeCount: snapshot.pendingRequiredProbes,
    readinessEvidence: compactPerformanceAuditReadinessEvidence(snapshot),
    graphicEvidence: compactPerformanceAuditReadinessEvidence({
      ...snapshot,
      surfaces: snapshot.surfaces.map((surface) => ({
        ...surface, probes: surface.probes.filter((probe) => probe.kind === 'graphic'),
      })),
    }),
    readinessActionEvidence: snapshot.surfaces
      .map((surface) => `${surface.id}:${surface.lastCompletedAction ?? 'none'}:${surface.actionRevision}`)
      .join(' | '),
  };
}

function requiredProbeKinds(step: DeepAuditStep): PerformanceAuditReadinessKind[] {
  const kinds = new Set<PerformanceAuditReadinessKind>();
  for (const category of step.readiness) {
    if (category === 'graphics') kinds.add('graphic');
    else if (category === 'logos') kinds.add('logo');
    else if (category === 'list') kinds.add('list');
    else if (category === 'local-state') kinds.add('layout');
  }
  return [...kinds];
}

function inferMountedActionEntryRoute(semanticActionId: string): string | null {
  const root = semanticActionId.split('.')[0];
  switch (root) {
    case 'calculator': return '/calculator';
    case 'search': return '/browse';
    case 'rates': return '/browse';
    case 'market': return '/market';
    case 'bank-rates': return '/bank-rates';
    case 'projections': return '/calculator';
    case 'saved': return '/watchlist';
    case 'settings': return '/settings';
    case 'changes': return '/market';
    case 'moves': return '/rba-response';
    case 'rba': return '/rba';
    case 'outlook': return '/research';
    default: return null;
  }
}

/** A new readiness wait receives only the remainder of the same step. */
function readinessTimeoutMs(watchdog: PerformanceAuditInactivityWatchdog): number {
  return Math.max(1, Math.min(DATA_SETTLE_TIMEOUT_MS, watchdog.remainingMs()));
}

function isPendingReadiness(error: unknown): boolean {
  return error instanceof PerformanceAuditReadinessError
    && !(error instanceof PerformanceAuditReadinessProbeError);
}

/** Background settle and quiet-window padding stay off the user-visible step budget. */
async function outsideStepBudget<T>(
  watchdog: PerformanceAuditInactivityWatchdog,
  work: () => Promise<T>,
): Promise<T> {
  const step = watchdog instanceof PerformanceAuditStepWatchdog ? watchdog : null;
  step?.suspendBudget();
  try {
    return await work();
  } finally {
    step?.resumeBudget();
  }
}

function userVisibleProbeKinds(step: DeepAuditStep): PerformanceAuditReadinessKind[] {
  const visible = requiredProbeKinds(step).filter((kind) => USER_VISIBLE_PROBE_KINDS.has(kind));
  return visible.length ? visible : ['data', 'layout'];
}

interface UserVisibleReady {
  snapshot: PerformanceAuditReadinessSnapshot;
  elapsedMs: number;
  settled: boolean;
  stepExpired: boolean;
}

async function waitForUserVisibleReady(
  watchdog: PerformanceAuditInactivityWatchdog,
  options: {
    surfaceIds: string[];
    requiredKinds?: PerformanceAuditReadinessKind[];
    onlyKinds?: PerformanceAuditReadinessKind[];
    changedRender?: { surfaceId: string; previousRevision: string | null };
    signal?: AbortSignal;
  },
): Promise<UserVisibleReady> {
  const started = now();
  const timeoutMs = readinessTimeoutMs(watchdog);
  const previewOf = () => performanceAuditReadinessRegistry.snapshot(
    options.surfaceIds,
    options.requiredKinds,
    options.onlyKinds,
  );
  if (watchdog.isExpired()) {
    return { snapshot: previewOf(), elapsedMs: now() - started, settled: false, stepExpired: true };
  }
  try {
    const snapshot = await performanceAuditReadinessRegistry.waitForReady({
      pauseState: { getPaused: () => getPerformanceAuditState().paused, subscribe: subscribePerformanceAudit },
      surfaceIds: options.surfaceIds,
      requiredKinds: options.requiredKinds,
      onlyKinds: options.onlyKinds,
      changedRender: options.changedRender,
      quietWindowMs: 0,
      creditExistingStableTime: false,
      waitForProbeRegistration: true,
      timeoutMs,
      signal: options.signal,
    });
    return { snapshot, elapsedMs: now() - started, settled: true, stepExpired: watchdog.isExpired() };
  } catch (caught) {
    const snapshot = caught instanceof PerformanceAuditReadinessError ? caught.snapshot : previewOf();
    if (caught instanceof PerformanceAuditReadinessProbeError) throw caught;
    if (isPendingReadiness(caught) || caught instanceof PerformanceAuditStepTimeoutError || watchdog.isExpired()) {
      return {
        snapshot,
        elapsedMs: now() - started,
        settled: false,
        stepExpired: watchdog.isExpired() || caught instanceof PerformanceAuditStepTimeoutError
          || caught instanceof PerformanceAuditReadinessTimeoutError,
      };
    }
    throw caught;
  }
}

/** Quiet window and decorative probes are recorded. They do not fail the step. */
async function observeBackgroundReadiness(
  surfaceIds: string[],
  requiredKinds: PerformanceAuditReadinessKind[] | undefined,
  signal?: AbortSignal,
): Promise<{ durationMs: number; settled: boolean }> {
  const started = now();
  try {
    await performanceAuditReadinessRegistry.waitForReady({
      pauseState: { getPaused: () => getPerformanceAuditState().paused, subscribe: subscribePerformanceAudit },
      surfaceIds,
      requiredKinds,
      quietWindowMs: READINESS_QUIET_WINDOW_MS,
      creditExistingStableTime: true,
      timeoutMs: DATA_SETTLE_TIMEOUT_MS,
      signal,
    });
    return { durationMs: now() - started, settled: true };
  } catch (caught) {
    if (caught instanceof PerformanceAuditReadinessProbeError) throw caught;
    if (isPendingReadiness(caught)) return { durationMs: now() - started, settled: false };
    throw caught;
  }
}

async function runDeepAuditStep(
  step: DeepAuditStep,
  currentPath: () => string,
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  datasetRevision: AuditDatasetRevision,
): Promise<AuditCheck> {
  const started = now();
  const execution = { attempted: false, invoked: false, stage: 'start' as AuditDiagnosticStage };
  const iteration: JourneyIteration = step.passId === 'first-pass' ? 'cold' : 'warm';
  const label = `${step.scenarioId}: ${step.semanticActionId} (${step.passId})`;
  if (step.skipReason) {
    return {
      id: `deep-${step.id}`,
      label,
      kind: 'journey',
      status: 'skipped',
      durationMs: null,
      metrics: {
        journeyId: `${step.scenarioId}.${step.semanticActionId}`,
        journeyLabel: `${step.scenarioId}: ${step.semanticActionId}`,
        iteration,
        passId: step.passId,
        depth: step.depth,
        reason: step.skipReason,
        skipSafety: step.skipSafety.reason,
        skipClassification: 'terminal-availability',
        availabilityEvidence: 'the planned action had no reachable safe target in the pinned dataset',
        executionAttempted: false,
        availabilityFailure: true,
      },
      error: `Planned audit facet could not run: ${step.skipReason}`,
      trace: captureAuditTrace(`deep step ${step.id} was unavailable before execution`),
    };
  }

  const stepLogCursor = debugLog.getCursor();
  const stepResponsivenessAt = monitor.snapshot();
  try {
    return await runDeepAuditStepBody(
      step,
      currentPath,
      monitor,
      watchdog,
      datasetRevision,
      started,
      iteration,
      label,
      execution,
      stepLogCursor,
    );
  } catch (caught) {
    // Cancel / hang / dataset-revision changes remain unrecoverable. Every other
    // step failure is recorded so the remaining plan can still run.
    rethrowAuditControl(caught);
    const readiness = caught instanceof PerformanceAuditReadinessTimeoutError ||
      caught instanceof PerformanceAuditReadinessProbeError
      ? caught.snapshot
      : performanceAuditReadinessRegistry.snapshot(
        [step.expectedSurface],
        requiredProbeKinds(step),
      );
    if (
      step.optional &&
      step.skipSafety.maySkip &&
      caught instanceof PerformanceAuditReadinessProbeError
    ) {
      const reason = readiness.blockers
        .map((blocker) => blocker.message)
        .filter(Boolean)
        .join('; ') || 'The optional surface reported a terminal readiness error';
      return {
        id: `deep-${step.id}`,
        label,
        kind: 'journey',
        status: 'skipped',
        durationMs: null,
        metrics: {
          journeyId: `${step.scenarioId}.${step.semanticActionId}`,
          journeyLabel: `${step.scenarioId}: ${step.semanticActionId}`,
          iteration,
          passId: step.passId,
          scenarioId: step.scenarioId,
          semanticActionId: step.semanticActionId,
          depth: step.depth,
          plannedExpectedPath: step.expectedPath,
          expectedPath: step.expectedPath,
          expectedSurface: step.expectedSurface,
          reason,
          skipSafety: step.skipSafety.reason,
          skipClassification: 'terminal-availability',
          availabilityEvidence: 'an optional required probe reported a terminal error',
          availabilityFailure: true,
          routeStateInvalidated: false,
          executionAttempted: execution.attempted,
          actionInvoked: execution.invoked,
          actionCompleted: false,
          optional: true,
          optionalReadinessError: true,
          ...readinessMetrics(readiness),
        },
        error: `Optional audit surface was unavailable: ${reason}`,
        trace: captureAuditTrace(`deep step ${step.id} reached terminal unavailability`),
      };
    }
    const elapsedMs = roundMetric(now() - started);
    const stepResponsiveness = monitor.metricsSince(stepResponsivenessAt, monitor.snapshot());
    const stepErrors = routeErrorMessages(stepLogCursor);
    const isTimeoutFailure = caught instanceof PerformanceAuditReadinessTimeoutError ||
      caught instanceof PerformanceAuditStepTimeoutError ||
      caught instanceof PerformanceAuditRouteTimeoutError;
    return {
      id: `deep-${step.id}`,
      label,
      kind: 'journey',
      status: 'fail',
      durationMs: elapsedMs,
      metrics: {
        journeyId: `${step.scenarioId}.${step.semanticActionId}`,
        journeyLabel: `${step.scenarioId}: ${step.semanticActionId}`,
        iteration,
        passId: step.passId,
        scenarioId: step.scenarioId,
        semanticActionId: step.semanticActionId,
        depth: step.depth,
        plannedExpectedPath: step.expectedPath,
        expectedPath: step.expectedPath,
        expectedSurface: step.expectedSurface,
        continuedAfterFailure: true,
        routeStateInvalidated: !(isPendingReadiness(caught) || caught instanceof PerformanceAuditStepTimeoutError),
        executionAttempted: execution.attempted,
        actionInvoked: execution.invoked,
        actionCompleted: false,
        forwardMs: null,
        forwardWorkMs: null,
        firstReadyFrameObserved: false,
        firstReadyFrameMs: null,
        minimumJustifiedActions: 1,
        observedActions: execution.invoked ? 1 : 0,
        retries: 0,
        validationFailures: 0,
        backtracks: 0,
        repeatedFields: 0,
        scrollDetours: 0,
        modalInterruptions: 0,
        avoidableWaitMs: 0,
        runtimeErrors: stepErrors.journey.length,
        runtimeErrorMessages: stepErrors.journey.join(' | ') || null,
        incidentalRuntimeErrors: stepErrors.incidental.length,
        incidentalRuntimeErrorMessages: stepErrors.incidental.join(' | ') || null,
        nonTimingFailure: !isTimeoutFailure || stepErrors.journey.length > 0,
        optional: step.optional,
        optionalReadinessTimeout:
          step.optional && caught instanceof PerformanceAuditReadinessTimeoutError,
        skipSafety: step.skipSafety.reason,
        ...readinessMetrics(readiness),
        ...responsivenessRecord(stepResponsiveness),
      },
      error: formatAuditError(caught),
      trace: captureAuditTrace(`deep step ${step.id} failed; audit continues`),
      diagnostic: captureAuditDiagnostic(readiness, execution.stage),
    };
  }
}

async function runDeepAuditStepBody(
  step: DeepAuditStep,
  currentPath: () => string,
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  datasetRevision: AuditDatasetRevision,
  started: number,
  iteration: JourneyIteration,
  label: string,
  execution: { attempted: boolean; invoked: boolean; stage: AuditDiagnosticStage },
  logCursor: ReturnType<typeof debugLog.getCursor>,
): Promise<AuditCheck> {
  assertSessionActive(watchdog);
  assertDatasetRevision(datasetRevision);
  let actionSource = 'router';
  let actionRevisionBefore: number | null = null;
  let actionRevisionAfter: number | null = null;
  let renderRevisionBefore: string | null = null;
  let renderRevisionAfter: string | null = null;
  let completedActionName: string | null = null;
  const pathBeforeAction = currentPath();
  let expectedPath = step.expectedPath;
  let preActionWaitMs = 0;
  let preActionQuietWindowReused = false;
  let verifiedIdempotentFixture = false;
  let measuredAction: {
    result: unknown;
    startedAt: number;
    durationMs: number;
    responsivenessAt: ReturnType<ResponsivenessMonitor['snapshot']>;
  };
  const href = routeEntryHref(step);
  if (href) {
    execution.stage = 'route';
    execution.attempted = true;
    measuredAction = await measureAuditAction(
      () => {
        execution.invoked = true;
        // The caller restored the saved origin before starting measurement.
        // Keep that anchor underneath this scenario and its genuine back steps.
        router.push(href);
      },
      () => monitor.snapshot(),
      now,
    );
  } else {
    execution.stage = 'pre-action';
    const preActionStarted = now();
    await ensureMountedActionRoute(
      step.semanticActionId,
      currentPath,
      watchdog,
      label,
    );
    const source = resolveMountedActionSurface(
      step.semanticActionId,
      step.expectedSurface,
      currentPath(),
    );
    if (!source) throw new Error(
      `${step.optional ? 'Optional' : 'Required'} mounted action is unavailable without ` +
      `terminal availability evidence: ${step.semanticActionId}`,
    );
    actionSource = source.id;
    // The control is already registered. Layout may settle off the step budget.
    // Data, list and graphic probes are background work and must not block the tap.
    const preActionAbort = new AbortController();
    const preActionGuard = setInterval(() => {
      if (getPerformanceAuditState().cancelRequested) preActionAbort.abort();
    }, 50);
    try {
      await outsideStepBudget(watchdog, async () => {
        try {
          const preActionReadiness = await performanceAuditReadinessRegistry.waitForReady({
            pauseState: { getPaused: () => getPerformanceAuditState().paused, subscribe: subscribePerformanceAudit },
            surfaceIds: [source.id],
            onlyKinds: ['layout'],
            quietWindowMs: 0,
            creditExistingStableTime: true,
            reuseSettledEvidence: true,
            timeoutMs: READINESS_QUIET_WINDOW_MS,
            signal: preActionAbort.signal,
          });
          preActionQuietWindowReused = preActionReadiness.quietWindowReused === true;
        } catch (caught) {
          if (caught instanceof PerformanceAuditReadinessProbeError) throw caught;
          if (!isPendingReadiness(caught)) throw caught;
        }
      });
    } finally {
      clearInterval(preActionGuard);
    }
    assertSessionActive(watchdog);
    preActionWaitMs = now() - preActionStarted;
    const sourceBefore = performanceAuditReadinessRegistry.snapshot([source.id]).surfaces
      .find((surface) => surface.id === source.id);
    actionRevisionBefore = sourceBefore?.actionRevision ?? null;
    renderRevisionBefore = sourceBefore?.renderRevision ?? null;
    execution.attempted = true;
    const actionAbort = new AbortController();
    const pendingAction = mountedMutationBarrier.track(measureAuditAction(
      () => {
        execution.stage = 'action';
        execution.invoked = true;
        assertSessionActive(watchdog);
        return performanceAuditReadinessRegistry.invokeAction(
          source.id,
          step.semanticActionId,
          step.parameters,
          { signal: actionAbort.signal },
        );
      },
      () => monitor.snapshot(),
      now,
    ));
    try {
      measuredAction = await awaitAuditWork(pendingAction, watchdog, `${label} mounted action`);
    } catch (error) {
      // Cancel unissued preparation, then distinguish it from issued native work.
      // This never resolves or races an outstanding native scroll promise.
      actionAbort.abort();
      if (mountedMutationBarrier.hasPending && !(await mountedMutationBarrier.drain(0))) {
        throw new PerformanceAuditPendingMutationError(label);
      }
      throw error;
    }
    const immediateCompletion = performanceAuditReadinessRegistry.snapshot([source.id]).surfaces
      .find((surface) => surface.id === source.id);
    const durableImmediateCompletion = performanceAuditReadinessRegistry.actionCompletion(source.id);
    const authoritativeImmediateCompletion = durableImmediateCompletion ?? (
      immediateCompletion?.lastCompletedAction
        ? {
            actionRevision: immediateCompletion.actionRevision,
            actionName: immediateCompletion.lastCompletedAction,
          }
        : null
    );
    actionRevisionAfter = authoritativeImmediateCompletion?.actionRevision ?? null;
    renderRevisionAfter = immediateCompletion?.renderRevision ?? null;
    completedActionName = authoritativeImmediateCompletion?.actionName ?? null;
    const actionResult = measuredAction.result;
    if (step.semanticActionId === 'saved.fixture.ensure-exact-pair' &&
      actionResult != null && typeof actionResult === 'object' &&
      'fixtureReady' in actionResult && actionResult.fixtureReady === true &&
      'selectionTokens' in actionResult && Array.isArray(actionResult.selectionTokens)) {
      const expectedTokens = stringArrayParameter(step, 'selectionTokens');
      const actualTokens = actionResult.selectionTokens;
      verifiedIdempotentFixture = expectedTokens.length === 2 && new Set(expectedTokens).size === 2 &&
        actualTokens.length === 2 && expectedTokens.every(token => actualTokens.includes(token));
    }
    verifiedIdempotentFixture ||= isVerifiedCalculatorSectionSelection(
      step.semanticActionId, step.parameters?.section, actionResult,
    );
    verifiedIdempotentFixture ||= isVerifiedRatesPagePreparation(
      step.semanticActionId, step.parameters?.selectionToken, actionResult,
    );
    if (
      actionResult != null &&
      typeof actionResult === 'object' &&
      'expectedPath' in actionResult &&
      typeof actionResult.expectedPath === 'string' &&
      actionResult.expectedPath.startsWith('/')
    ) {
      expectedPath = actionResult.expectedPath;
    }
    if (
      actionResult != null &&
      typeof actionResult === 'object' &&
      'unavailableReason' in actionResult &&
      typeof actionResult.unavailableReason === 'string' &&
      actionResult.unavailableReason.trim()
    ) {
      if (!step.optional || !step.skipSafety.maySkip) {
        throw new Error(
          `Required action reported unavailable: ${step.semanticActionId}: ${actionResult.unavailableReason}`,
        );
      }
      return {
        id: `deep-${step.id}`,
        label,
        kind: 'journey',
        status: 'skipped',
        durationMs: null,
        metrics: {
          journeyId: `${step.scenarioId}.${step.semanticActionId}`,
          journeyLabel: `${step.scenarioId}: ${step.semanticActionId}`,
          iteration,
          passId: step.passId,
          depth: step.depth,
          reason: actionResult.unavailableReason,
          skipSafety: step.skipSafety.reason,
          availabilityEvidence: 'mounted action terminal-unavailable result',
          skipClassification: 'terminal-availability',
          executionAttempted: true,
          actionInvoked: true,
          actionCompleted: false,
          actionMs: roundMetric(measuredAction.durationMs),
          preActionWaitMs: roundMetric(preActionWaitMs),
          preActionQuietWindowReused,
          preActionQuietWindowAvoidedMs: preActionQuietWindowReused ? READINESS_QUIET_WINDOW_MS : 0,
          availabilityFailure: true,
          routeStateInvalidated: false,
        },
        error: `Planned audit action was unavailable: ${actionResult.unavailableReason}`,
        trace: captureAuditTrace(`deep step ${step.id} returned unavailable`),
      };
    }
  }
  const actionMs = measuredAction.durationMs;
  const responsivenessAt = measuredAction.responsivenessAt;

  execution.stage = 'path';
  const pathStarted = now();
  await waitForPath(currentPath, expectedPath, label, { watchdog });
  const navigationCommitMs = now() - pathStarted;
  assertDatasetRevision(datasetRevision);
  const readinessAbort = new AbortController();
  const readinessGuard = setInterval(() => {
    if (getPerformanceAuditState().cancelRequested || watchdog.isExpired()) {
      readinessAbort.abort();
    }
  }, 250);
  let visibleReady: UserVisibleReady;
  try {
    execution.stage = 'readiness';
    visibleReady = await waitForUserVisibleReady(watchdog, {
      surfaceIds: [step.expectedSurface],
      requiredKinds: userVisibleProbeKinds(step),
      ...(actionSource === step.expectedSurface &&
        pathMatches(currentPath(), pathBeforeAction, 'pathname') &&
        step.safety.stateImpact !== 'none' &&
        !verifiedIdempotentFixture &&
        !step.semanticActionId.includes('.scroll.')
        ? { changedRender: { surfaceId: actionSource, previousRevision: renderRevisionBefore } }
        : {}),
      signal: readinessAbort.signal,
    });
  } finally {
    clearInterval(readinessGuard);
  }
  const readiness = visibleReady.snapshot;
  const firstReadyFrameMs = visibleReady.settled ? visibleReady.elapsedMs : null;
  if (actionSource === step.expectedSurface) {
    const completedAction = readiness.surfaces.find((surface) => surface.id === actionSource)
      ?.lastCompletedAction;
    if (completedAction !== step.semanticActionId) {
      throw new Error(
        `Mounted action completion was not observed for ${step.semanticActionId}; ` +
        `last completed action was ${completedAction ?? 'none'}`,
      );
    }
  }
  if (actionSource !== 'router') {
    const completedSurface = performanceAuditReadinessRegistry.snapshot([actionSource]).surfaces
      .find((surface) => surface.id === actionSource);
    const durableCompletion = performanceAuditReadinessRegistry.actionCompletion(actionSource);
    const authoritativeCompletion = durableCompletion ?? (
      completedSurface?.lastCompletedAction
        ? {
            actionRevision: completedSurface.actionRevision,
            actionName: completedSurface.lastCompletedAction,
          }
        : null
    );
    actionRevisionAfter = authoritativeCompletion?.actionRevision ?? actionRevisionAfter;
    renderRevisionAfter = completedSurface?.renderRevision ?? renderRevisionAfter;
    completedActionName = authoritativeCompletion?.actionName ?? completedActionName;
    if (
      actionRevisionBefore == null ||
      actionRevisionAfter == null ||
      actionRevisionAfter <= actionRevisionBefore ||
      completedActionName !== step.semanticActionId
    ) {
      throw new Error(
        `Mounted action execution was not proven for ${step.semanticActionId}; ` +
        `revision ${actionRevisionBefore ?? 'missing'} -> ${actionRevisionAfter ?? 'missing'}, ` +
        `last action ${completedActionName ?? 'none'}`,
      );
    }
    assertObservableAuditActionEffect({
      semanticActionId: step.semanticActionId,
      stateImpact: step.safety.stateImpact,
      verifiedIdempotentFixture,
      pathChanged: !pathMatches(currentPath(), pathBeforeAction, 'pathname'),
      renderRevisionBefore,
      renderRevisionAfter,
    });
  }
  // A synchronous action can finish before its delayed timer/RAF callbacks
  // have run. Close the visible window now, then collect those observations
  // after the existing settle; clipping excludes the background work.
  const responsivenessUntil = monitor.snapshot();
  let backgroundSettleMs = 0;
  if (!visibleReady.stepExpired) {
    execution.stage = 'settle';
    backgroundSettleMs = await outsideStepBudget(watchdog, async () => {
      const decorative = requiredProbeKinds(step).filter((kind) => !USER_VISIBLE_PROBE_KINDS.has(kind));
      const settleStarted = now();
      // Settle mounted effects first; the quiet wait credits this already
      // observed stable time instead of appending two frames to every step.
      await settleUi();
      if (decorative.length) {
        await observeBackgroundReadiness([step.expectedSurface], decorative);
      } else {
        await observeBackgroundReadiness([step.expectedSurface], userVisibleProbeKinds(step));
      }
      return now() - settleStarted;
    });
    assertDatasetRevision(datasetRevision);
  }
  const responsiveness = monitor.metricsSince(responsivenessAt, responsivenessUntil);
  const errors = routeErrorMessages(logCursor);
  const forwardMs = visibleReady.settled
    ? userVisibleForwardMs({
      navigationCommitMs,
      firstReadyFrameMs,
    })
    : null;
  const latency = scoreUserVisibleJourney({
    actionMs,
    navigationCommitMs,
    firstReadyFrameMs,
    maxEventLoopLagMs: responsiveness.maxEventLoopLagMs,
    maxFrameGapMs: responsiveness.maxFrameGapMs,
  });
  const diagnostic = visibleReady.stepExpired
    ? captureAuditDiagnostic(readiness, 'readiness')
    : captureAuditDiagnostic(performanceAuditReadinessRegistry.snapshot(), 'complete');
  const status = visibleReady.stepExpired || errors.journey.length ? 'fail'
    : worstStatus(latency, scoreAuditTargetProbeEvidence(diagnostic, step.expectedSurface));
  return {
    id: `deep-${step.id}`,
    label,
    kind: 'journey',
    status,
    diagnostic,
    durationMs: roundMetric(now() - started),
    metrics: {
      journeyId: `${step.scenarioId}.${step.semanticActionId}`,
      journeyLabel: `${step.scenarioId}: ${step.semanticActionId}`,
      iteration,
      passId: step.passId,
      scenarioId: step.scenarioId,
      semanticActionId: step.semanticActionId,
      depth: step.depth,
      plannedExpectedPath: step.expectedPath,
      expectedPath,
      expectedSurface: step.expectedSurface,
      actionSource,
      measurementMode: 'semantic-action',
      executionAttempted: true,
      actionInvoked: true,
      actionCompleted: true,
      actionRevisionBefore,
      actionRevisionAfter,
      renderRevisionBefore,
      renderRevisionAfter,
      actionResultEvidence: auditActionResultEvidence(measuredAction.result),
      actionMs: roundMetric(actionMs),
      ...(actionSource === 'router' ? { avoidableWaitMs: 0 } : {
        preActionWaitMs: roundMetric(preActionWaitMs),
        preActionQuietWindowReused,
        preActionQuietWindowAvoidedMs: preActionQuietWindowReused ? READINESS_QUIET_WINDOW_MS : 0,
      }),
      minimumJustifiedActions: 1,
      observedActions: 1,
      retries: 0,
      validationFailures: 0,
      backtracks: 0,
      repeatedFields: 0,
      scrollDetours: 0,
      modalInterruptions: 0,
      forwardMs: forwardMs == null ? null : roundMetric(forwardMs),
      forwardWorkMs: forwardMs == null ? null : roundMetric(forwardMs),
      navigationCommitMs: roundMetric(navigationCommitMs),
      firstReadyFrameMs: firstReadyFrameMs == null ? null : roundMetric(firstReadyFrameMs),
      firstReadyFrameObserved: visibleReady.settled,
      readinessMs: roundMetric(visibleReady.elapsedMs),
      backgroundSettleMs: roundMetric(backgroundSettleMs),
      backgroundUnsettled: visibleReady.settled ? null : true,
      ...(visibleReady.stepExpired ? { stepLimitExceeded: true, stepLimitMs: PERFORMANCE_AUDIT_STEP_LIMIT_MS } : {}),
      readinessQuietWindowMs: READINESS_QUIET_WINDOW_MS,
      stepBudgetOmittedMs: roundMetric(backgroundSettleMs + preActionWaitMs),
      runtimeErrors: errors.journey.length,
      runtimeErrorMessages: errors.journey.join(' | ') || null,
      incidentalRuntimeErrors: errors.incidental.length,
      incidentalRuntimeErrorMessages: errors.incidental.join(' | ') || null,
      // Errors the app itself logged. Unlike a latency score or a timeout,
      // these cannot be produced by the clock, so they survive an interruption.
      nonTimingFailure: errors.journey.length > 0,
      ...readinessMetrics(readiness),
      ...responsivenessRecord(responsiveness),
    },
    ...(errors.journey.length
      ? {
          error: errors.journey.join('\n'),
          trace: captureAuditTrace(`deep audit step ${step.id} emitted runtime errors`),
        }
      : {}),
  };
}

function installedAuditIdentity(): AuditAppIdentity {
  return {
    appVersion: Application.nativeApplicationVersion ?? 'unknown',
    buildVersion: Application.nativeBuildVersion ?? 'unknown',
  };
}

function fallbackEnvironment(
  app: AuditAppIdentity,
  width: number,
  height: number,
  fontScale: number,
): AuditEnvironment {
  const store = useStore.getState();
  return {
    appVersion: app.appVersion,
    buildVersion: app.buildVersion,
    platform: Platform.OS,
    platformVersion: String(Platform.Version),
    manufacturer: Device.manufacturer ?? null,
    brand: Device.brand ?? null,
    model: Device.modelName ?? null,
    osName: Device.osName ?? null,
    osVersion: Device.osVersion ?? null,
    totalMemoryBytes: Device.totalMemory ?? null,
    jsEngine: jsEngineName(),
    developmentBuild: __DEV__,
    viewportWidth: roundMetric(width),
    viewportHeight: roundMetric(height),
    fontScale: roundMetric(fontScale),
    payloadSource: store.source,
    payloadRunDate: store.core?.run_date ?? null,
    payloadProducts: loadedProductCount(store.core),
    payloadProviders: Object.keys(store.core?.brands ?? {}).length,
    detailsLoaded: store.details != null,
    historyLoaded: store.historyBanks != null,
    productHistoryLoaded: store.productHistory != null,
    diagnosticsUploadEnabled: false,
    networkType: null,
    networkConnected: null,
    networkInternetReachable: null,
  };
}

function logAuditEvent(
  app: AuditAppIdentity,
  event: Record<string, unknown>,
  level: 'info' | 'warn' | 'error' = 'info',
  options: { includeApp?: boolean } = {},
): void {
  const line = encodePerformanceAuditEvent(app, {
    platform: Platform.OS,
    platformVersion: String(Platform.Version),
    manufacturer: Device.manufacturer ?? null,
    brand: Device.brand ?? null,
    model: Device.modelName ?? null,
    osName: Device.osName ?? null,
    osVersion: Device.osVersion ?? null,
  }, event, options.includeApp);
  if (level === 'error') debugLog.error(PERFORMANCE_AUDIT_LOG_TAG, line);
  else if (level === 'warn') debugLog.warn(PERFORMANCE_AUDIT_LOG_TAG, line);
  else debugLog.info(PERFORMANCE_AUDIT_LOG_TAG, line);
}

function logAuditCheck(app: AuditAppIdentity, sessionId: string, check: AuditCheck): void {
  const level = check.status === 'fail' ? 'error' : check.status === 'warn' ? 'warn' : 'info';
  const payload = level === 'info'
    ? compactAuditCheckCheckpoint(check)
    : compactAuditCheckCheckpoint({
      ...check,
      error: check.error ? flattenAuditLogText(check.error) : null,
      trace: check.trace ? flattenAuditLogText(check.trace) : null,
    });
  logAuditEvent(app, { kind: 'check', sessionId, check: payload }, level);
}

function resolveMountedActionSurface(
  semanticActionId: string,
  expectedSurface: string,
  currentPath: string,
): { id: string } | null {
  const matches = performanceAuditReadinessRegistry.snapshot().surfaces
    .filter((surface) => surface.actions.includes(semanticActionId));
  if (!matches.length) return null;
  const onRoute = matches.filter((surface) => {
    const routeKey = surface.routeKey;
    if (!routeKey) return false;
    if (!routeKey.includes('[')) return pathMatches(currentPath, routeKey);
    const root = `/${routeKey.split('/').filter(Boolean)[0] ?? ''}`;
    return currentPath === root || currentPath.startsWith(`${root}/`);
  });
  return onRoute.find((s) => s.id === expectedSurface)
    ?? onRoute[0]
    ?? null;
}

async function ensureMountedActionRoute(
  semanticActionId: string,
  currentPath: () => string,
  watchdog: PerformanceAuditInactivityWatchdog,
  label: string,
): Promise<void> {
  if (resolveMountedActionSurface(semanticActionId, '', currentPath())) return;
  const entryRoute = inferMountedActionEntryRoute(semanticActionId);
  if (entryRoute === '/calculator') {
    const mode = semanticActionId.startsWith('projections.') ? 'project' : 'check';
    if (pathMatches(currentPath(), entryRoute)) router.setParams({ mode });
    else router.push({ pathname: '/calculator', params: { mode } });
    await waitForPath(currentPath, entryRoute, label, { watchdog });
    while (!resolveMountedActionSurface(semanticActionId, '', currentPath())) {
      assertSessionActive(watchdog);
      await delay(25);
    }
    return;
  }
  if (!entryRoute || pathMatches(currentPath(), entryRoute)) return;
  router.push(entryRoute as Href);
  await waitForPath(currentPath, entryRoute, label, { watchdog });
}

function responsivenessRecord(
  metrics: ResponsivenessMetrics,
  prefix = '',
): Record<string, AuditMetricValue> {
  const key = (name: string) => prefix ? `${prefix}${name[0].toUpperCase()}${name.slice(1)}` : name;
  return {
    [key('eventLoopSamples')]: metrics.eventLoopSamples,
    [key('eventLoopMeasurementAvailable')]: metrics.eventLoopSamples > 0,
    [key('eventLoopP95Ms')]: metrics.eventLoopP95Ms,
    [key('maxEventLoopLagMs')]: metrics.maxEventLoopLagMs,
    [key('stallsOver100Ms')]: metrics.stallsOver100Ms,
    [key('frameSamples')]: metrics.frameSamples,
    [key('frameMeasurementAvailable')]: metrics.frameSamples > 0,
    [key('frameP95Ms')]: metrics.frameP95Ms,
    [key('maxFrameGapMs')]: metrics.maxFrameGapMs,
    [key('framesOver50Ms')]: metrics.framesOver50Ms,
  };
}

const EMPTY_RESPONSIVENESS: ResponsivenessMetrics = {
  eventLoopSamples: 0,
  eventLoopP95Ms: null,
  maxEventLoopLagMs: null,
  stallsOver100Ms: null,
  frameSamples: 0,
  frameP95Ms: null,
  maxFrameGapMs: null,
  framesOver50Ms: null,
};

function responsivenessStatus(metrics: ResponsivenessMetrics): AuditCheckStatus {
  const statuses: AuditCheckStatus[] = [];
  if (metrics.maxEventLoopLagMs != null) {
    statuses.push(scoreLatency(metrics.maxEventLoopLagMs, 100, 300));
  }
  if (metrics.maxFrameGapMs != null) {
    statuses.push(scoreLatency(metrics.maxFrameGapMs, 80, 250));
  }
  return statuses.length ? worstStatus(...statuses) : 'skipped';
}

function loadedProductCount(core: ReturnType<typeof useStore.getState>['core']): number {
  if (!core) return 0;
  const keys = new Set<string>();
  for (const section of Object.values(core.sections)) {
    for (const row of section.rates ?? []) keys.add(row.product_key);
  }
  return keys.size;
}

function jsEngineName(): string {
  const target = global as typeof global & {
    HermesInternal?: unknown;
    navigator?: { userAgent?: string };
  };
  if (target.HermesInternal) return 'Hermes';
  const userAgent = target.navigator?.userAgent ?? '';
  if (/firefox/i.test(userAgent)) return 'SpiderMonkey';
  if (/(chrome|chromium|crios|edg)/i.test(userAgent)) return 'V8';
  if (/safari/i.test(userAgent)) return 'JavaScriptCore';
  return Platform.OS === 'ios' ? 'JavaScriptCore' : 'unknown';
}

async function collectEnvironment(
  app: AuditAppIdentity,
  width: number,
  height: number,
  fontScale: number,
): Promise<AuditEnvironment> {
  const store = useStore.getState();
  const network = await timeoutAfter(
    Network.getNetworkStateAsync(),
    3_000,
    'Network state',
  ).catch(() => null);
  return {
    appVersion: app.appVersion,
    buildVersion: app.buildVersion,
    platform: Platform.OS,
    platformVersion: String(Platform.Version),
    manufacturer: Device.manufacturer ?? null,
    brand: Device.brand ?? null,
    model: Device.modelName ?? null,
    osName: Device.osName ?? null,
    osVersion: Device.osVersion ?? null,
    totalMemoryBytes: Device.totalMemory ?? null,
    jsEngine: jsEngineName(),
    developmentBuild: __DEV__,
    viewportWidth: roundMetric(width),
    viewportHeight: roundMetric(height),
    fontScale: roundMetric(fontScale),
    payloadSource: store.source,
    payloadRunDate: store.core?.run_date ?? null,
    payloadProducts: loadedProductCount(store.core),
    payloadProviders: Object.keys(store.core?.brands ?? {}).length,
    detailsLoaded: store.details != null,
    historyLoaded: store.historyBanks != null,
    productHistoryLoaded: store.productHistory != null,
    diagnosticsUploadEnabled: false,
    networkType: network?.type != null ? String(network.type) : null,
    networkConnected: network?.isConnected ?? null,
    networkInternetReachable: network?.isInternetReachable ?? null,
  };
}

async function runRuntimeCheck(
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const started = now();
  const snapshot = monitor.snapshot();
  await delay(RUNTIME_SAMPLE_MS);
  assertSessionActive(watchdog);
  const metrics = monitor.metricsSince(snapshot);
  const measurementAvailable = metrics.eventLoopSamples > 0 && metrics.frameSamples > 0;
  return {
    id: 'runtime-responsiveness',
    label: 'Idle responsiveness baseline',
    kind: 'runtime',
    status: measurementAvailable ? responsivenessStatus(metrics) : 'skipped',
    durationMs: measurementAvailable ? roundMetric(now() - started) : null,
    metrics: {
      ...responsivenessRecord(metrics),
      executionAttempted: true,
      measurementAvailable,
      ...(measurementAvailable ? {} : {
        skipClassification: 'terminal-availability',
        availabilityFailure: true,
        availabilityEvidence: 'timer and animation callback samples were not both captured',
        reason: 'Responsiveness samples unavailable',
      }),
    },
  };
}

async function runMaximumCoverageProfileCheck(
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  auditMode: AppHealthAuditMode,
  liveSnapshot: AppHealthDataSnapshot | null,
): Promise<AuditCheck> {
  const started = now();
  const responsiveAt = monitor.snapshot();
  const original = useStore.getState();
  const prefs = maximumPerformanceAuditPrefs(original.prefs);
  useStore.setState({ prefs, activeSection: prefs.defaultSection });
  await yieldToUi();

  // Only prepare the pinned edition after its descriptor was authenticated in
  // this live session. Local runs remain cache-only; newer publications cannot
  // silently change the rates being exercised by the route checks.
  if (auditMode === 'local' || canPrepareAuditSearchIndex(auditMode, original.manifest, liveSnapshot?.manifest)) {
    await awaitAuditWork(useStore.getState().ensureSearchIndex(), watchdog, 'Preparing authenticated search index');
    const prepared = useStore.getState();
    if (liveSnapshot) {
      liveSnapshot.assets ??= {};
      liveSnapshot.assets.search_index = {
        state: prepared.searchIndexStatus === 'ready' && prepared.searchIndex ? 'ready'
          : prepared.searchIndexStatus === 'error' ? 'failed' : 'not-requested',
        runDate: prepared.searchIndex?.run_date ?? null,
        itemCount: prepared.searchIndex ? Object.keys(prepared.searchIndex.products).length : null,
      };
    }
  }
  const bankInsightsCacheOnly = auditMode === 'local';
  const bankInsightsPreparationAttempted = bankInsightsCacheOnly ||
    canPrepareAuditBankInsights(auditMode, original.manifest, liveSnapshot?.manifest);
  if (bankInsightsPreparationAttempted) {
    await awaitAuditWork(useStore.getState().ensureBankInsights({ cacheOnly: bankInsightsCacheOnly }),
      watchdog, 'Preparing authenticated bank intelligence');
    const prepared = useStore.getState();
    if (liveSnapshot) {
      liveSnapshot.assets ??= {};
      liveSnapshot.assets.bank_history = {
        state: prepared.bankInsights ? 'ready' : prepared.bankInsightsError ? 'failed' : 'not-requested',
        runDate: prepared.bankInsights?.run_date ?? null,
        itemCount: prepared.bankInsights ? Object.keys(prepared.bankInsights.banks).length : null,
      };
    }
  }
  await awaitAuditWork(useStore.getState().ensureBankSpreadHistory({ cacheOnly: true }),
    watchdog, 'Preparing authenticated cached bank spread history');
  if (liveSnapshot) {
    const prepared = useStore.getState();
    liveSnapshot.assets ??= {};
    liveSnapshot.assets.bank_spread_history = {
      state: prepared.bankSpreadHistory ? 'ready' : prepared.bankSpreadHistoryError ? 'failed' : 'not-requested',
      runDate: prepared.bankSpreadHistory?.run_date ?? null,
      itemCount: prepared.bankSpreadHistory ? Object.keys(prepared.bankSpreadHistory.banks).length : null,
    };
  }
  assertSessionActive(watchdog);

  const state = useStore.getState();
  const requiredAssets = {
    core: state.core != null,
    details: state.details != null,
    searchIndex: state.searchIndex != null,
    bankHistory: state.historyBanks != null,
    bankInsights: state.bankInsights != null,
    bankSpreadHistory: state.bankSpreadHistory != null,
    rbaCalendar: state.rbaCalendar != null,
    productHistory: state.productHistory != null,
  };
  const missingAssets = MAXIMUM_AUDIT_ASSETS.filter(name => !requiredAssets[name]);
  const dataErrors = [
    state.historyBanksError,
    state.bankInsightsError,
    state.bankSpreadHistoryError,
    state.rbaCalendarError,
    state.productHistoryError,
  ].filter((value): value is string => Boolean(value));
  const errors = [...dataErrors];
  const maximumSafeFeaturesEnabled =
    state.prefs.interests.length === SECTION_ORDER.length &&
    SECTION_ORDER.every((section) => state.prefs.interests.includes(section)) &&
    state.prefs.includeNonStandard &&
    state.prefs.enableDeepSearch &&
    state.prefs.showHistoryRibbon &&
    state.prefs.rateIntelligencePro &&
    state.prefs.depositRankMetric === 'max' &&
    state.prefs.mortgageRateMetric === 'comparison';
  const assetsUnavailableWithoutPreparation = maximumSafeFeaturesEnabled && requiredAssets.core
    && missingAssets.length > 0 && errors.length === 0;
  const ok = maximumSafeFeaturesEnabled && missingAssets.length === 0 && errors.length === 0;
  const responsiveness = monitor.metricsSince(responsiveAt);
  return {
    id: 'maximum-coverage-profile',
    label: 'Maximum safe audit coverage preparation',
    kind: 'data',
    status: assetsUnavailableWithoutPreparation
      ? 'skipped'
      : ok
      ? worstStatus('pass', responsivenessStatus(responsiveness))
      : 'fail',
    durationMs: roundMetric(now() - started),
    metrics: {
      profile: MAXIMUM_PERFORMANCE_AUDIT_PROFILE_ID,
      maximumSafeFeaturesEnabled,
      enabledSections: state.prefs.interests.join(','),
      includeNonStandard: state.prefs.includeNonStandard,
      deepSearchEnabled: state.prefs.enableDeepSearch,
      historyExplorerEnabled: state.prefs.showHistoryRibbon,
      depositRankMetric: state.prefs.depositRankMetric,
      mortgageRateMetric: state.prefs.mortgageRateMetric,
      requiredAssets: Object.keys(requiredAssets).length,
      availableAssets: Object.values(requiredAssets).filter(Boolean).length,
      missingAssets: missingAssets.join(',') || null,
      localCacheOnly: auditMode === 'local',
      bankInsightsPreparationAttempted,
      bankInsightsCacheOnly,
      executionAttempted: true,
      measurementAvailable: !assetsUnavailableWithoutPreparation,
      ...(assetsUnavailableWithoutPreparation ? {
        skipClassification: 'terminal-availability',
        availabilityFailure: true,
        availabilityEvidence: `Optional audit assets unavailable: ${missingAssets.join(', ')}`,
        reason: 'Maximum coverage assets unavailable',
      } : {}),
      nonTimingFailure: !ok && !assetsUnavailableWithoutPreparation,
      ...responsivenessRecord(responsiveness),
    },
    ...(ok || assetsUnavailableWithoutPreparation ? {} : {
      error: errors.join(' | ') || `Missing maximum-coverage assets: ${missingAssets.join(', ')}`,
      trace: captureAuditTrace('maximum audit coverage preparation failed'),
    }),
  };
}

export async function runStorageCheck(
  sessionId: string,
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const key = `${STORAGE_KEY_PREFIX}${sessionId}`;
  const payload = JSON.stringify({
    schema: 1,
    sessionId,
    body: 's'.repeat(STORAGE_PAYLOAD_BYTES),
  });
  const started = now();
  const responsiveAt = monitor.snapshot();
  const writeTimes: number[] = [];
  const readTimes: number[] = [];
  let error: string | undefined;
  let temporaryKeyDeleted = false;
  try {
    for (let index = 0; index < 3; index += 1) {
      assertSessionActive(watchdog);
      let at = now();
      await awaitAuditWork(AsyncStorage.setItem(key, payload), watchdog, 'AsyncStorage write');
      assertSessionActive(watchdog);
      writeTimes.push(now() - at);
      at = now();
      const restored = await awaitAuditWork(AsyncStorage.getItem(key), watchdog, 'AsyncStorage read');
      assertSessionActive(watchdog);
      readTimes.push(now() - at);
      if (restored !== payload) throw new Error('AsyncStorage readback did not match the test payload');
    }
    assertSessionActive(watchdog);
  } catch (caught) {
    rethrowAuditControl(caught);
    error = formatAuditError(caught);
  } finally {
    try {
      await awaitAuditWork(AsyncStorage.removeItem(key), watchdog, 'AsyncStorage cleanup');
      temporaryKeyDeleted = true;
    } catch (caught) {
      error ??= formatAuditError(caught);
    }
  }
  const maxWriteMs = writeTimes.length
    ? Math.max(...writeTimes)
    : null;
  const maxReadMs = readTimes.length
    ? Math.max(...readTimes)
    : null;
  const responsiveness = monitor.metricsSince(responsiveAt);
  return {
    id: 'async-storage',
    label: 'Preferences storage round-trip',
    kind: 'storage',
    status: error
      ? 'fail'
      : worstStatus(
          scoreLatency(maxWriteMs ?? 0, 50, 200),
          scoreLatency(maxReadMs ?? 0, 50, 200),
          responsivenessStatus(responsiveness),
        ),
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementAvailable: error == null,
      nonTimingFailure: error != null,
      payloadBytes: payload.length,
      iterations: writeTimes.length,
      maxWriteMs: maxWriteMs == null ? null : roundMetric(maxWriteMs),
      maxReadMs: maxReadMs == null ? null : roundMetric(maxReadMs),
      averageWriteMs: writeTimes.length
        ? roundMetric(writeTimes.reduce((sum, value) => sum + value, 0) / writeTimes.length)
        : null,
      averageReadMs: readTimes.length
        ? roundMetric(readTimes.reduce((sum, value) => sum + value, 0) / readTimes.length)
        : null,
      temporaryKeyDeleted,
      ...responsivenessRecord(responsiveness),
    },
    ...(error ? { error, trace: captureAuditTrace('AsyncStorage write read remove failed') } : {}),
  };
}

export async function runFileSystemCheck(
  sessionId: string,
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const started = now();
  const responsiveAt = monitor.snapshot();
  if (!FileSystem.documentDirectory) {
    const responsiveness = monitor.metricsSince(responsiveAt);
    return {
      id: 'file-system',
      label: 'Log filesystem round-trip',
      kind: 'storage',
      status: 'skipped',
      durationMs: null,
      metrics: {
        reason: 'documentDirectory unavailable',
        skipClassification: 'terminal-availability',
        availabilityEvidence: 'the runtime did not expose a writable app document directory',
        executionAttempted: false,
        availabilityFailure: true,
        ...responsivenessRecord(responsiveness),
      },
      error: 'Planned filesystem round trip could not run because documentDirectory is unavailable',
    };
  }
  const uri = `${FileSystem.documentDirectory}performance-audit-${sessionId}.tmp`;
  const payload = 'f'.repeat(FILE_PAYLOAD_BYTES);
  let writeMs: number | null = null;
  let readMs: number | null = null;
  let error: string | undefined;
  let temporaryFileDeleted = false;
  try {
    assertSessionActive(watchdog);
    let at = now();
    await awaitAuditWork(FileSystem.writeAsStringAsync(uri, payload), watchdog, 'Filesystem write');
    assertSessionActive(watchdog);
    writeMs = now() - at;
    at = now();
    const restored = await awaitAuditWork(FileSystem.readAsStringAsync(uri), watchdog, 'Filesystem read');
    assertSessionActive(watchdog);
    readMs = now() - at;
    if (restored.length !== payload.length) {
      throw new Error(`Filesystem readback length ${restored.length} did not match ${payload.length}`);
    }
    assertSessionActive(watchdog);
  } catch (caught) {
    rethrowAuditControl(caught);
    error = formatAuditError(caught);
  } finally {
    try {
      await awaitAuditWork(
        FileSystem.deleteAsync(uri, { idempotent: true }),
        watchdog,
        'Filesystem cleanup',
      );
      temporaryFileDeleted = true;
    } catch (caught) {
      error ??= formatAuditError(caught);
    }
  }
  const responsiveness = monitor.metricsSince(responsiveAt);
  return {
    id: 'file-system',
    label: 'Log filesystem round-trip',
    kind: 'storage',
    status: error
      ? 'fail'
      : worstStatus(
          scoreLatency(writeMs ?? 0, 80, 300),
          scoreLatency(readMs ?? 0, 80, 300),
          responsivenessStatus(responsiveness),
        ),
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementAvailable: error == null,
      nonTimingFailure: error != null,
      payloadBytes: payload.length,
      writeMs: writeMs == null ? null : roundMetric(writeMs),
      readMs: readMs == null ? null : roundMetric(readMs),
      temporaryFileDeleted,
      ...responsivenessRecord(responsiveness),
    },
    ...(error ? { error, trace: captureAuditTrace('filesystem write read remove failed') } : {}),
  };
}

async function runDataCheck(
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const core = useStore.getState().core;
  const started = now();
  if (!core) {
    return {
      id: 'active-data',
      label: 'Active payload processing',
      kind: 'data',
      status: 'skipped',
      durationMs: null,
      metrics: {
        reason: 'No active payload is loaded',
        skipClassification: 'terminal-availability',
        availabilityEvidence: 'the pinned store had no active payload',
        availabilityFailure: true,
        executionAttempted: false,
      },
      error: 'Planned active-payload processing could not run because no payload is loaded',
    };
  }

  const responsiveAt = monitor.snapshot();
  let stringifyMs: number | null = null;
  let parseMs: number | null = null;
  let traversalMs: number | null = null;
  let payloadChars: number | null = null;
  let rateRows: number | null = null;
  let capacityMetrics: Record<string, string | number> = {};
  let error: string | undefined;
  try {
    assertSessionActive(watchdog);
    const result = await benchmarkPayloadCapacity(core, {
      assertActive: () => assertSessionActive(watchdog),
      now,
    });
    ({ stringifyMs, parseMs, traversalMs, payloadChars, rateRows } = result.metrics);
    capacityMetrics = result.metrics;
    assertSessionActive(watchdog);
  } catch (caught) {
    rethrowAuditControl(caught);
    error = formatAuditError(caught);
  }
  const responsiveness = monitor.metricsSince(responsiveAt);
  const processingStatus = worstStatus(
    scoreLatency(stringifyMs ?? 0, 250, 1_000),
    scoreLatency(parseMs ?? 0, 350, 1_500),
    responsivenessStatus(responsiveness),
  );
  return {
    id: 'active-data',
    label: 'Active payload processing',
    kind: 'data',
    status: error ? 'fail' : processingStatus,
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementAvailable: error == null,
      nonTimingFailure: error != null,
      ...capacityMetrics,
      payloadChars,
      rateRows,
      stringifyMs: stringifyMs == null ? null : roundMetric(stringifyMs),
      parseMs: parseMs == null ? null : roundMetric(parseMs),
      traversalMs: traversalMs == null ? null : roundMetric(traversalMs),
      ...responsivenessRecord(responsiveness),
    },
    ...(error ? { error, trace: captureAuditTrace('active payload processing failed') } : {}),
  };
}

async function runNetworkCheck(
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  mode: 'local' | 'live-source',
  guard: AppHealthTransportGuard,
  onSnapshot: (snapshot: AppHealthDataSnapshot) => void,
): Promise<AuditCheck> {
  assertSessionActive(watchdog);
  if (mode === 'live-source') {
    const started = now();
    const responsivenessAt = monitor.snapshot();
    const controller = new AbortController();
    const stageDurations: Record<string, number> = {};
    let lastProgressAt = started;
    try {
      const snapshot = await awaitAuditWork(
        readLiveAppHealthSnapshot({
          guard,
          contract: CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
          appVersion: Application.nativeApplicationVersion ?? '0.0.0',
          signal: controller.signal,
          onProgress: (stage) => {
            const at = now();
            // These are observed intervals, including yields/transport, not CPU-only timings.
            stageDurations[`liveStage:${stage}:ms`] = roundMetric(at - lastProgressAt);
            lastProgressAt = at;
            assertSessionActive(watchdog);
            watchdog.touchProgress();
          },
        }),
        watchdog,
        'Live-source publication validation',
      );
      onSnapshot(snapshot);
      stageDurations['liveStage:snapshot-built:ms'] = roundMetric(now() - lastProgressAt);
      const responsiveness = monitor.metricsSince(responsivenessAt);
      return {
        id: 'manifest-network',
        label: 'Live-source publication validation',
        kind: 'network',
        status: responsivenessStatus(responsiveness),
        durationMs: roundMetric(now() - started),
        metrics: {
          executionAttempted: true,
          allowlistedSource: true,
          validationStatus: 'pass',
          performanceStatus: responsivenessStatus(responsiveness),
          manifestValidated: true,
          datesIndexValidated: true,
          coreHashValidated: true,
          detailsHashValidated: true,
          nonTimingFailure: false,
          ...stageDurations,
          ...responsivenessRecord(responsiveness),
        },
      };
    } catch (error) {
      rethrowAuditControl(error);
      return {
        id: 'manifest-network',
        label: 'Live-source manifest transport',
        kind: 'network',
        status: 'fail',
        durationMs: roundMetric(now() - started),
        metrics: { executionAttempted: true, allowlistedSource: true, ...stageDurations },
        error: formatAuditError(error),
        trace: captureAuditTrace('live-source manifest transport failed'),
      };
    } finally {
      controller.abort();
    }
  }
  return {
    id: 'manifest-network',
    label: 'Network transport',
    kind: 'network',
    status: 'skipped',
    durationMs: null,
    metrics: {
      executionAttempted: false,
      skipClassification: 'terminal-availability',
      availabilityEvidence: 'local app-health mode blocks fetch and XMLHttpRequest before transport',
      reason: 'Not run: local mode has a zero-network contract',
    },
  };
}

async function runSectionModelCheck(
  section: (typeof SECTION_ORDER)[number],
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const state = useStore.getState();
  const sectionData = state.core?.sections[section];
  const rows = sectionData?.rates;
  const started = now();
  if (!sectionData || !rows) {
    return {
      id: `section-model-${section.toLowerCase()}`,
      label: `${section} section model`,
      kind: 'data',
      status: 'skipped',
      durationMs: null,
      metrics: {
        reason: 'Section data is unavailable',
        section,
        skipClassification: 'terminal-availability',
        availabilityEvidence: 'the pinned payload did not contain this section model',
        availabilityFailure: true,
        executionAttempted: false,
      },
      error: `Planned ${section} section benchmark could not run because its data is unavailable`,
    };
  }

  const responsivenessAt = monitor.snapshot();
  const details = state.details?.products ?? null;
  const { includeNonStandard, depositRankMetric, mortgageRateMetric } = state.prefs;
  const runModel = async () => {
    const control = { cancelled: () => { assertSessionActive(watchdog); return false; } };
    const required = <T,>(value: T | null): T => {
      if (value === null) throw new Error('Section model admission changed during preparation');
      return value;
    };
    let at = now();
    const scoped = required(await rowsUnderCooperatively(rows, section, [], control));
    const scopeMs = now() - at;
    at = now();
    const visible = required(await filterRowsCooperatively(scoped, { ...EMPTY_FILTERS, includeNonStandard }, details, null, section, control));
    const filterMs = now() - at;
    const fractionOf = (row: (typeof visible)[number]) =>
      rankFraction(row, section, depositRankMetric, mortgageRateMetric);
    at = now();
    const children = required(await childrenFromScopedCooperatively(visible, section, [], fractionOf, control));
    const hierarchyMs = now() - at;
    at = now();
    const stats = required(await resolveSectionRibbonStatsCooperatively(
      sectionData,
      scoped,
      includeNonStandard,
      section,
      details,
      depositRankMetric,
      mortgageRateMetric,
      control,
    ));
    const statsMs = now() - at;
    at = now();
    const ranked = required(await sortRowsCooperatively(
      visible,
      'rate',
      section,
      depositRankMetric,
      mortgageRateMetric,
      control,
    )).slice(0, 25);
    const rankMs = now() - at;
    return {
      scopeMs,
      filterMs,
      hierarchyMs,
      statsMs,
      rankMs,
      rows: rows.length,
      visibleRows: visible.length,
      childNodes: children.length,
      rankedRows: ranked.length,
      statsCount: stats.count,
    };
  };

  let error: string | undefined;
  let first: Awaited<ReturnType<typeof runModel>> | null = null;
  let repeat: Awaited<ReturnType<typeof runModel>> | null = null;
  try {
    assertSessionActive(watchdog);
    first = await runModel();
    await nextFrame();
    assertSessionActive(watchdog);
    repeat = await runModel();
    await nextFrame();
  } catch (caught) {
    rethrowAuditControl(caught);
    error = formatAuditError(caught);
  }
  const responsiveness = monitor.metricsSince(responsivenessAt);
  const phaseMaximum = Math.max(
    0,
    ...[first, repeat].flatMap((sample) => sample
      ? [sample.scopeMs, sample.filterMs, sample.hierarchyMs, sample.statsMs, sample.rankMs]
      : []),
  );
  return {
    id: `section-model-${section.toLowerCase()}`,
    label: `${section} selector and hierarchy model`,
    kind: 'data',
    status: error
      ? 'fail'
      : scoreLatency(phaseMaximum, 100, 500),
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementAvailable: error == null,
      nonTimingFailure: error != null,
      section,
      rows: first?.rows ?? null,
      visibleRows: first?.visibleRows ?? null,
      childNodes: first?.childNodes ?? null,
      rankedRows: first?.rankedRows ?? null,
      statsCount: first?.statsCount ?? null,
      firstScopeMs: first == null ? null : roundMetric(first.scopeMs),
      firstFilterMs: first == null ? null : roundMetric(first.filterMs),
      firstHierarchyMs: first == null ? null : roundMetric(first.hierarchyMs),
      firstStatsMs: first == null ? null : roundMetric(first.statsMs),
      firstRankMs: first == null ? null : roundMetric(first.rankMs),
      repeatScopeMs: repeat == null ? null : roundMetric(repeat.scopeMs),
      repeatFilterMs: repeat == null ? null : roundMetric(repeat.filterMs),
      repeatHierarchyMs: repeat == null ? null : roundMetric(repeat.hierarchyMs),
      repeatStatsMs: repeat == null ? null : roundMetric(repeat.statsMs),
      repeatRankMs: repeat == null ? null : roundMetric(repeat.rankMs),
      responsivenessClassification: 'recorded-not-scored-benchmark-self-work',
      ...responsivenessRecord(responsiveness),
    },
    ...(error ? { error, trace: captureAuditTrace(`${section} section model failed`) } : {}),
  };
}

export async function runLogIoCheck(
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<AuditCheck> {
  const started = now();
  const responsivenessAt = monitor.snapshot();
  let flushMs: number | null = null;
  let readMs: number | null = null;
  let bytes: number | null = null;
  let error: string | undefined;
  try {
    assertSessionActive(watchdog);
    let at = now();
    debugLog.info('perf-audit', 'Debug-log I/O probe');
    await awaitAuditWork(debugLog.flushToFile(Platform.OS !== 'web'), watchdog, 'Debug-log benchmark flush');
    flushMs = now() - at;
    assertSessionActive(watchdog);
    at = now();
    const uri = debugLog.getLogFileUri();
    const info = await awaitAuditWork(FileSystem.getInfoAsync(uri), watchdog, 'Debug-log file metadata');
    if (!info.exists || info.isDirectory) throw new Error('The persisted debug-log file is unavailable');
    bytes = info.size;
    // Read a bounded 16 KiB prefix. Full exports combine and redact multi-MB
    // sidecars, which is a different operation and distorted this I/O check.
    const sample = await awaitAuditWork(FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64, position: 0, length: Math.min(bytes, 16 * 1024),
    }), watchdog, 'Debug-log bounded read');
    if (bytes > 0 && sample.length === 0) throw new Error('Persisted debug-log sample was empty');
    readMs = now() - at;
  } catch (caught) {
    rethrowAuditControl(caught);
    error = formatAuditError(caught);
  }
  const responsiveness = monitor.metricsSince(responsivenessAt);
  return {
    id: 'debug-log-io',
    label: 'Debug-log persistence and bounded read',
    kind: 'storage',
    status: error
      ? 'fail'
      : worstStatus(
          scoreLatency(flushMs ?? 0, 100, 500),
          scoreLatency(readMs ?? 0, 100, 500),
          responsivenessStatus(responsiveness),
        ),
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementAvailable: error == null,
      nonTimingFailure: error != null,
      bytes,
      sampledBytes: bytes == null ? null : Math.min(bytes, 16 * 1024),
      fullExportMeasured: false,
      flushMs: flushMs == null ? null : roundMetric(flushMs),
      readMs: readMs == null ? null : roundMetric(readMs),
      ...responsivenessRecord(responsiveness),
    },
    ...(error ? { error, trace: captureAuditTrace('debug log persistence failed') } : {}),
  };
}

async function runUpdateReadinessCheck(
  app: AuditAppIdentity,
  _monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  download: ApkDownloadSnapshot,
  mode: AppHealthAuditMode,
  transport: AppHealthTransportGuard,
  currentPath: () => string,
): Promise<AuditCheck> {
  if (mode === ANDROID_UPDATE_READINESS_AUDIT.executionMode) {
    const started = now();
    try {
      return await runLiveUpdateReadiness({
        app, getDownload: getApkDownloadSnapshot, watchdog, transport,
        assertActive: () => assertSessionActive(watchdog),
        openSettings: async () => {
          router.push(ANDROID_UPDATE_READINESS_AUDIT.expectedPath);
          await waitForPath(currentPath, ANDROID_UPDATE_READINESS_AUDIT.expectedPath, 'Android update readiness', { watchdog });
        },
      });
    } catch (caught) {
      rethrowAuditControl(caught);
      assertAuditActive();
      return {
        id: ANDROID_UPDATE_READINESS_AUDIT.checkId, label: 'Android update manifest and rendered readiness', kind: ANDROID_UPDATE_READINESS_AUDIT.kind,
        status: 'fail', durationMs: roundMetric(now() - started),
        metrics: { executionAttempted: true, durationMayUseTtlCache: false,
          ...readinessMetrics(performanceAuditReadinessRegistry.snapshot([APP_UPDATE_AUDIT_SURFACE])) },
        error: formatAuditError(caught), trace: captureAuditTrace('Live update readiness failed'),
      };
    }
  }
  const installed = { version: app.appVersion, buildNumber: app.buildVersion };
  assertSessionActive(watchdog);
  return {
    id: ANDROID_UPDATE_READINESS_AUDIT.checkId,
    label: 'Android update state (local snapshot)',
    kind: 'update',
    status: 'skipped',
    durationMs: null,
    metrics: {
      executionAttempted: false,
      skipClassification: 'terminal-availability',
      availabilityEvidence: Platform.OS === 'android'
        ? 'the local download state was observed without checking the remote manifest'
        : 'the update mechanism is Android-only',
      reason: Platform.OS === 'android'
        ? 'Not run: remote update checks are outside the local audit contract'
        : 'Not run: Android-only',
      installedVersion: installed.version,
      installedBuild: installed.buildNumber,
      installedApplicationId: Application.applicationId ?? null,
      downloadPhase: download.phase,
      downloadedBytes: download.bytesWritten,
      downloadTotalBytes: download.totalBytes,
      cachedBuild: download.buildNumber,
      cachedReady: download.phase === 'ready' && !!download.localUri,
    },
  };
}

const JOURNEY_ERROR_TAGS = new Set([
  'app',
  'global',
  'store',
  'payload',
  'bankInsights',
  'historySelectors',
  'historyPayload',
  'BankTrendChart',
  'ProductHistoryChart',
  'RateHeatCalendar',
  'LenderRaceChart',
  'SwitcherEdgeChart',
  'MarketSeismograph',
]);

function routeErrorMessages(logCursor: number): {
  journey: string[];
  incidental: string[];
} {
  const messages = debugLog
    .getEntriesAfter(logCursor)
    .filter((entry) => entry.level === 'error' && entry.tag !== PERFORMANCE_AUDIT_LOG_TAG)
    .map((entry) => ({
      tag: entry.tag,
      message: `${entry.tag}: ${entry.message}`,
    }));
  return {
    journey: messages
      .filter(({ tag }) => JOURNEY_ERROR_TAGS.has(tag))
      .map(({ message }) => message),
    incidental: messages
      .filter(({ tag }) => !JOURNEY_ERROR_TAGS.has(tag))
      .map(({ message }) => message),
  };
}

type JourneyDataState = 'pending' | 'ready' | 'failed';

interface JourneyDataRequirement {
  label: string;
  state: () => JourneyDataState;
  error: () => string | null;
  claimed?: () => boolean;
}

function detailsPayloadMatches(state: ReturnType<typeof useStore.getState>): boolean {
  return !!state.core && state.details?.run_date === state.core.run_date;
}

function journeyDataRequirements(
  journey: AuditJourney,
  logCursor: number,
): JourneyDataRequirement[] {
  const initial = useStore.getState();
  const { prefs, manifest, source } = initial;
  const optionalData = resolveAuditJourneyOptionalData(
    journey.id,
    prefs,
    !!manifest?.files.search_index,
    auditOptionalAssetAvailability(source, manifest?.files),
  );
  const requirements: JourneyDataRequirement[] = [];
  const add = (
    label: string,
    ready: (state: ReturnType<typeof useStore.getState>) => boolean,
    failed: (state: ReturnType<typeof useStore.getState>) => string | null,
  ) => {
    requirements.push({
      label,
      state: () => {
        const state = useStore.getState();
        if (ready(state)) return 'ready';
        return failed(state) ? 'failed' : 'pending';
      },
      error: () => failed(useStore.getState()),
    });
  };

  // Absence before the screen claims the load is pending, not a data-stage error.
  let detailsClaimed = initial.detailsLoading;
  const detailsRequirementState = () => {
    const state = useStore.getState();
    if (state.detailsLoading) detailsClaimed = true;
    return journeyDetailsRequirementState({
      loading: state.detailsLoading,
      matches: detailsPayloadMatches(state),
      claimed: detailsClaimed,
    });
  };
  const addDetails = (label: string) => {
    requirements.push({
      label,
      state: detailsRequirementState,
      claimed: () => detailsClaimed,
      error: () => detailsRequirementState() === 'failed'
        ? 'Product details finished without a payload matching the active rates date'
        : null,
    });
  };

  // A destination that starts details processing must finish it before the
  // runner leaves, even if that destination did not require details up front.
  if (initial.detailsLoading) addDetails('Product details');

  if (journey.expectedSurface === 'rates.results') {
    addDetails('Product details');
    if (optionalData.deepSearch) {
      add(
        'Search index availability',
        (state) => (state.searchIndexStatus === 'ready' && !!state.searchIndex) ||
          auditSearchUsesBasicFallback(isLocalAppHealthAudit(), state.searchIndexStatus, !!state.searchIndex),
        () => {
          const failure = [...debugLog.getEntriesAfter(logCursor)]
            .reverse()
            .find(
              (entry) =>
                entry.tag === 'store' &&
                entry.message.startsWith('ensureSearchIndex failed:'),
            );
          return failure?.message ?? null;
        },
      );
    }
  }

  const needsRbaCalendar =
    source === 'remote' &&
    !!manifest?.files.rba_calendar &&
    ['market', 'response', 'outlook', 'rba'].includes(journey.id);
  if (needsRbaCalendar) {
    add(
      'RBA calendar',
      (state) => !!state.rbaCalendar,
      (state) => state.rbaCalendarError,
    );
  }

  if (optionalData.bankInsights) {
    add(
      'Bank response analysis',
      (state) => !!state.bankInsights,
      (state) => state.bankInsightsError,
    );
  }

  if (optionalData.bankHistory) {
    add(
      'Bank history',
      (state) => !!state.historyBanks,
      (state) => state.historyBanksError,
    );
  }
  if (optionalData.productHistory) {
    add(
      'Product history',
      (state) => !!state.productHistory,
      (state) => state.productHistoryError,
    );
  }

  return requirements;
}

async function waitForJourneyData(
  journey: AuditJourney,
  logCursor: number,
  watchdog: PerformanceAuditInactivityWatchdog,
): Promise<{
  labels: string[];
  durationMs: number | null;
  unsettled: boolean;
}> {
  // Give mounted effects a chance to claim their store work before inspecting
  // loading state. The subsequent poll keeps that cold work inside this
  // journey instead of letting it spill into later checks.
  await delay(100);
  assertSessionActive(watchdog);
  const requirements = journeyDataRequirements(journey, logCursor);
  const labels = [...new Set(requirements.map(({ label }) => label))];
  if (requirements.length === 0) return { labels, durationMs: null, unsettled: false };

  const started = now();
  while (true) {
    assertSessionActive(watchdog);
    const states = requirements.map((requirement) => requirement.state());
    const pending = requirements.filter((requirement, index) => states[index] === 'pending');
    const decision = classifyJourneyBackgroundObservation({
      states,
      elapsedMs: now() - started,
      deadlineMs: DATA_SETTLE_TIMEOUT_MS,
      unclaimedPending: pending.length > 0 && pending.every((requirement) =>
        requirement.claimed != null && !requirement.claimed()),
    });
    if (decision === 'failed') {
      const failed = requirements.find((requirement) => requirement.state() === 'failed');
      throw new JourneyBackgroundDataError(
        `${failed?.label ?? 'Background work'} failed to settle: ${failed?.error() ?? 'unknown error'}`,
      );
    }
    if (decision === 'settled') return { labels, durationMs: now() - started, unsettled: false };
    if (decision === 'unsettled') return { labels, durationMs: now() - started, unsettled: true };
    await delay(50);
  }
}

/** Measure a real route round trip independently from the stateful semantic
 * action plan. Every published back timing corresponds to router.back(). */
export async function runJourney(
  journey: AuditJourney,
  iteration: JourneyIteration,
  currentPath: () => string,
  monitor: ResponsivenessMonitor,
  watchdog: PerformanceAuditInactivityWatchdog,
  datasetRevision: AuditDatasetRevision,
  navigationAnchor?: PerformanceAuditNavigationAnchor,
): Promise<AuditCheck> {
  const started = now();
  if (!journey.href) {
    return {
      id: `journey-${journey.id}-${iteration}`,
      label: `${journey.label} (${iteration})`,
      kind: 'journey',
      status: 'skipped',
      durationMs: null,
      metrics: {
        measurementMode: 'route-round-trip',
        reason: journey.skipReason ?? 'Route unavailable',
        skipClassification: 'terminal-availability',
        availabilityEvidence: 'the pinned payload did not provide a safe target for this route',
        executionAttempted: false,
        availabilityFailure: true,
        journeyId: journey.id,
        journeyLabel: journey.label,
        iteration,
      },
      error: `Planned route round trip could not run: ${journey.skipReason ?? 'Route unavailable'}`,
    };
  }

  const logCursor = debugLog.getCursor();
  let forwardMs: number | null = null;
  let backgroundSettleMs: number | null = null;
  let readinessStepExpired = false;
  let backgroundUnsettled = false;
  let destinationReadinessMs: number | null = null;
  let firstReadyFrameObserved = false;
  let backgroundTasks: string[] = [];
  let backMs: number | null = null;
  let firstBackMs: number | null = null;
  let firstBackDestination: string | null = null;
  let returnFallbackMs: number | null = null;
  let backDestination: string | null = null;
  let backReturnedToAudit = false;
  let backChangedPath = false;
  let returnNavigationKind:
    | 'none'
    | 'second-back'
    | 'replace-recovery'
    | 'second-back+replace-recovery'
    | 'anchor-reset'
    | 'second-back+anchor-reset' = 'none';
  let secondBackMs: number | null = null;
  let replaceRecoveryMs: number | null = null;
  let anchorResetMs: number | null = null;
  let originReadinessMs: number | null = null;
  type ResponseWindow = { start: ReturnType<ResponsivenessMonitor['snapshot']>; end: ReturnType<ResponsivenessMonitor['snapshot']> };
  let forwardWindow: ResponseWindow | null = null;
  const backWindows: ResponseWindow[] = [];
  const backgroundWindows: ResponseWindow[] = [];
  let backWindowStart: ReturnType<ResponsivenessMonitor['snapshot']> | null = null;
  let backSettleStart: ReturnType<ResponsivenessMonitor['snapshot']> | null = null;
  let forwardResponsiveness = EMPTY_RESPONSIVENESS;
  let backgroundResponsiveness = EMPTY_RESPONSIVENESS;
  let backResponsiveness = EMPTY_RESPONSIVENESS;
  let routeError: string | undefined;
  let productDataFailure = false;
  let destinationDiagnostic: AuditCheck['diagnostic'];
  let journeyStage: AuditDiagnosticStage = 'route';
  const forwardResponsivenessAt = monitor.snapshot();

  try {
    assertSessionActive(watchdog);
    assertDatasetRevision(datasetRevision);
    let at = now();
    router.push(journey.href);
    journeyStage = 'path';
    await waitForPath(
      currentPath,
      journey.expectedPath,
      `${journey.label} forward navigation`,
      { watchdog },
    );
    const navigationCommitMs = now() - at;
    assertSessionActive(watchdog);
    assertDatasetRevision(datasetRevision);
    if (
      journey.expectedSection &&
      useStore.getState().activeSection !== journey.expectedSection
    ) {
      throw new Error(
        `${journey.label} rendered ${useStore.getState().activeSection} instead of ${journey.expectedSection}`,
      );
    }
    const destinationReadinessAbort = new AbortController();
    const destinationReadinessGuard = setInterval(() => {
      if (getPerformanceAuditState().cancelRequested || watchdog.isExpired()) {
        destinationReadinessAbort.abort();
      }
    }, 50);
    let visibleReady: UserVisibleReady;
    try {
      journeyStage = 'readiness';
      visibleReady = await waitForUserVisibleReady(watchdog, {
        surfaceIds: [journey.expectedSurface],
        signal: destinationReadinessAbort.signal,
      });
      forwardWindow = { start: forwardResponsivenessAt, end: monitor.snapshot() };
      destinationDiagnostic = captureAuditDiagnostic(visibleReady.snapshot, visibleReady.stepExpired ? 'readiness' : 'complete');
      readinessStepExpired = visibleReady.stepExpired;
      backgroundUnsettled = visibleReady.settled === false;
    } finally {
      clearInterval(destinationReadinessGuard);
    }
    destinationReadinessMs = visibleReady.elapsedMs;
    firstReadyFrameObserved = visibleReady.settled;
    forwardMs = visibleReady.settled ? userVisibleForwardMs({
      navigationCommitMs,
      firstReadyFrameMs: visibleReady.elapsedMs,
    }) : null;
    // Read after settle so delayed timer/RAF observations can be clipped to the ready endpoint.
    const backgroundResponsivenessAt = monitor.snapshot();
    if (!visibleReady.stepExpired) {
      await outsideStepBudget(watchdog, () => settleUi());
      journeyStage = 'data';
      const background = await outsideStepBudget(watchdog, () => waitForJourneyData(
        journey,
        logCursor,
        watchdog,
      ));
      backgroundSettleMs = background.durationMs;
      backgroundTasks = background.labels;
      journeyStage = 'settle';
      const quiet = await outsideStepBudget(watchdog, () => observeBackgroundReadiness(
        [journey.expectedSurface],
        undefined,
      ));
      backgroundSettleMs = (backgroundSettleMs ?? 0) + quiet.durationMs;
      // The measured 650ms stable window already includes route dwell.
      assertDatasetRevision(datasetRevision);
    }
    if (!visibleReady.stepExpired) {
      // First-ready timing stays fixed; terminal evidence includes work that
      // completed (or failed) during the separately measured background settle.
      destinationDiagnostic = captureAuditDiagnostic(performanceAuditReadinessRegistry.snapshot(), 'complete');
    }
    backgroundWindows.push({ start: backgroundResponsivenessAt, end: monitor.snapshot() });

    journeyStage = 'back';
    // Tab history returns through Rates before the root-stack audit origin.
    // Keep both real dispatches measured; an anchor reset is recovery, not Back.
    const measuredBack = await measureAuditBackNavigation({
      currentPath, back: () => router.back(), now, matchesPath: pathMatches,
      measureWindow: phase => {
        if (phase === 'start') backWindowStart = monitor.snapshot();
        else if (phase === 'end' && backWindowStart) {
          backSettleStart = monitor.snapshot();
          backWindows.push({ start: backWindowStart, end: backSettleStart });
          backWindowStart = null;
        } else if (phase === 'settled' && backSettleStart) {
          backgroundWindows.push({ start: backSettleStart, end: monitor.snapshot() });
          backSettleStart = null;
        }
      },
      tabJourney: journey.navigationKind === 'tab',
      awaitCommit: async (before) => {
        const deadline = now() + ROUTE_TIMEOUT_MS;
        while (pathMatches(currentPath(), before, 'pathname')) {
          assertSessionActive(watchdog);
          if (now() >= deadline) break;
          await delay(25);
        }
      },
      settle: async () => {
        await outsideStepBudget(watchdog, async () => {
          await settleUi();
        });
        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);
      },
      recordFirst: first => {
        firstBackMs = first.durationMs;
        firstBackDestination = first.destination;
        backMs = first.durationMs;
        backDestination = first.destination;
        backReturnedToAudit = first.returnedToAudit;
        backChangedPath = first.changedPath;
      },
      recordSecondStart: () => { returnNavigationKind = 'second-back'; },
    });
    backMs = measuredBack.durationMs;
    backgroundSettleMs = (backgroundSettleMs ?? 0) + measuredBack.settleMs;
    backDestination = measuredBack.destination;
    backReturnedToAudit = measuredBack.returnedToAudit;
    backChangedPath = measuredBack.changedPath;
    secondBackMs = measuredBack.secondBackMs;
    if (secondBackMs != null) {
      returnNavigationKind = 'second-back';
      returnFallbackMs = secondBackMs;
    }

    if (!backReturnedToAudit) {
      returnNavigationKind =
        returnNavigationKind === 'second-back'
          ? navigationAnchor ? 'second-back+anchor-reset' : 'second-back+replace-recovery'
          : navigationAnchor ? 'anchor-reset' : 'replace-recovery';
      const fallbackStarted = now();
      journeyStage = 'recovery';
      await recoverAuditRoute(currentPath, navigationAnchor);
      assertSessionActive(watchdog);
      const recoveryMs = now() - fallbackStarted;
      if (navigationAnchor) anchorResetMs = recoveryMs;
      else replaceRecoveryMs = recoveryMs;
      returnFallbackMs = (returnFallbackMs ?? 0) + recoveryMs;
    }
  } catch (caught) {
    if (!forwardWindow) {
      forwardWindow = { start: forwardResponsivenessAt, end: monitor.snapshot() };
    }
    if (forwardMs == null && destinationReadinessMs != null) {
      forwardMs = destinationReadinessMs;
    }
    if (backWindowStart) {
      backWindows.push({ start: backWindowStart, end: monitor.snapshot() });
      backWindowStart = null;
    }
    if (backSettleStart) {
      backgroundWindows.push({ start: backSettleStart, end: monitor.snapshot() });
      backSettleStart = null;
    }
    rethrowAuditControl(caught);
    productDataFailure = caught instanceof JourneyBackgroundDataError;
    routeError = formatAuditError(caught);
    const failureSnapshot = caught instanceof PerformanceAuditReadinessTimeoutError || caught instanceof PerformanceAuditReadinessProbeError
      ? caught.snapshot : performanceAuditReadinessRegistry.snapshot();
    destinationDiagnostic = journeyStage === 'back' || journeyStage === 'recovery'
      ? appendAuditReturnDiagnostic(destinationDiagnostic, failureSnapshot, journeyStage)
      : captureAuditDiagnostic(failureSnapshot, journeyStage);
    if (!pathMatches(currentPath(), AUDIT_HOME_PATH)) {
      try {
        await recoverAuditRoute(currentPath, navigationAnchor);
      } catch (recoveryCaught) {
        throw new Error(
          `${routeError}\nRoute recovery failed: ${formatAuditError(recoveryCaught)}`,
        );
      }
    }
  }

  if (!routeError && backReturnedToAudit) {
    journeyStage = 'origin-readiness';
    const originReadinessStarted = now();
    try {
      await outsideStepBudget(watchdog, () => observeBackgroundReadiness(['audit.progress'], undefined));
      originReadinessMs = now() - originReadinessStarted;
    } catch (caught) {
      rethrowAuditControl(caught);
      if (caught instanceof PerformanceAuditReadinessProbeError) {
        routeError = `Audit origin did not become ready after back navigation: ${formatAuditError(caught)}`;
        destinationDiagnostic = appendAuditReturnDiagnostic(destinationDiagnostic, caught.snapshot, journeyStage);
      }
    }
  }

  forwardResponsiveness = forwardWindow ? monitor.metricsForWindows([forwardWindow]) : EMPTY_RESPONSIVENESS;
  backResponsiveness = monitor.metricsForWindows(backWindows);
  backgroundResponsiveness = monitor.metricsForWindows(backgroundWindows);
  const visibleResponsiveness = monitor.metricsForWindows([
    ...(forwardWindow ? [forwardWindow] : []), ...backWindows,
  ]);
  const errors = routeErrorMessages(logCursor);
  const backContractMet = backReturnedToAudit && backChangedPath && backMs != null && Number.isFinite(backMs) && backMs >= 0;
  const forwardWorkMs = forwardMs;
  const latency = scoreUserVisibleJourney({
    navigationCommitMs: forwardMs,
    backMs,
    maxEventLoopLagMs: visibleResponsiveness.maxEventLoopLagMs,
    maxFrameGapMs: visibleResponsiveness.maxFrameGapMs,
  });
  const status = routeError || errors.journey.length || !backContractMet || readinessStepExpired
    ? 'fail'
    : worstStatus(latency, scoreAuditTargetProbeEvidence(destinationDiagnostic, journey.expectedSurface));
  return {
    id: `journey-${journey.id}-${iteration}`,
    label: `${journey.label} (${iteration})`,
    kind: 'journey',
    status,
    diagnostic: destinationDiagnostic,
    durationMs: roundMetric(now() - started),
    metrics: {
      measurementMode: 'route-round-trip',
      // Retain wall-clock evidence while excluding the deliberate quiet wait from scoring.
      readinessQuietWindowMs: READINESS_QUIET_WINDOW_MS,
      forwardWorkMs: forwardWorkMs == null ? null : roundMetric(forwardWorkMs),
      minimumJustifiedActions: 2,
      observedActions: 1
        + (backMs != null ? 1 : 0)
        + (secondBackMs != null ? 1 : 0),
      retries: 0,
      validationFailures: 0,
      backtracks: secondBackMs != null ? 1 : 0,
      repeatedFields: 0,
      scrollDetours: 0,
      modalInterruptions: 0,
      avoidableWaitMs: backgroundUnsettled ? (backgroundSettleMs ?? 0) : 0,
      executionAttempted: true,
      actionInvoked: true,
      actionCompleted: routeError == null,
      ...(journey.expectedSurface === 'rates.results' ? {
        searchMode: useStore.getState().searchIndexStatus === 'ready' && useStore.getState().searchIndex ? 'deep' : 'basic',
        deepSearchAvailable: useStore.getState().searchIndexStatus === 'ready' && !!useStore.getState().searchIndex,
      } : {}),
      journeyId: journey.id,
      journeyLabel: journey.label,
      iteration,
      expectedPath: journey.expectedPath,
      expectedSurface: journey.expectedSurface,
      navigationKind: journey.navigationKind,
      forwardMs: forwardMs == null ? null : roundMetric(forwardMs),
      firstReadyFrameObserved,
      firstReadyFrameMs: firstReadyFrameObserved ? destinationReadinessMs : null,
      backgroundSettleMs: backgroundSettleMs == null ? null : roundMetric(backgroundSettleMs),
      backgroundUnsettled: backgroundUnsettled ? true : null,
      ...(readinessStepExpired ? { stepLimitExceeded: true, stepLimitMs: PERFORMANCE_AUDIT_STEP_LIMIT_MS } : {}),
      destinationReadinessMs:
        destinationReadinessMs == null ? null : roundMetric(destinationReadinessMs),
      backgroundTasks: backgroundTasks.join(', ') || null,
      backMs: backMs == null ? null : roundMetric(backMs),
      firstBackMs: firstBackMs == null ? null : roundMetric(firstBackMs),
      firstBackDestination,
      originReadinessMs: originReadinessMs == null ? null : roundMetric(originReadinessMs),
      backDestination,
      backChangedPath,
      backReturnedToAudit,
      returnNavigationKind,
      secondBackMs: secondBackMs == null ? null : roundMetric(secondBackMs),
      replaceRecoveryMs: replaceRecoveryMs == null ? null : roundMetric(replaceRecoveryMs),
      anchorResetMs: anchorResetMs == null ? null : roundMetric(anchorResetMs),
      returnFallbackMs: returnFallbackMs == null ? null : roundMetric(returnFallbackMs),
      runtimeErrors: errors.journey.length,
      runtimeErrorMessages: errors.journey.join(' | ') || null,
      incidentalRuntimeErrors: errors.incidental.length,
      incidentalRuntimeErrorMessages: errors.incidental.join(' | ') || null,
      // routeError covers navigation timeouts, which a pause can manufacture;
      // only the app's own logged errors count as clock-independent evidence.
      nonTimingFailure: errors.journey.length > 0 || productDataFailure || (!backContractMet && routeError == null),
      stepBudgetOmittedMs: roundMetric((backgroundSettleMs ?? 0) + (originReadinessMs ?? 0)),
      ...responsivenessRecord(visibleResponsiveness),
      ...responsivenessRecord(forwardResponsiveness, 'forward'),
      ...responsivenessRecord(backgroundResponsiveness, 'background'),
      ...responsivenessRecord(backResponsiveness, 'back'),
    },
    ...(routeError
      ? { error: routeError, trace: captureAuditTrace(`route journey ${journey.id} ${iteration} failed`) }
      : {}),
  };
}

export function usePerformanceAuditState() {
  return useSyncExternalStore(
    subscribePerformanceAudit,
    getPerformanceAuditState,
    getPerformanceAuditState,
  );
}

/** Root navigation only needs the primitive active flag. Returning a stable
 * boolean prevents every audit progress/check update from rerendering the
 * complete root navigator while measured pages are mounted. */
export function usePerformanceAuditActiveState(): boolean {
  return useSyncExternalStore(
    subscribePerformanceAudit,
    isPerformanceAuditActive,
    isPerformanceAuditActive,
  );
}

export function PerformanceAuditRunner() {
  const dimensions = useWindowDimensions();
  const pathname = usePathname();
  const navigation = useNavigationContainerRef();
  const state = usePerformanceAuditState();
  const uploadBusy = useSyncExternalStore(
    subscribeDebugLogUpload, isDebugLogUploadBusy, isDebugLogUploadBusy,
  );
  const runGate = usePerformanceAuditRunGate();
  const { claim: claimRun, release: releaseRun, releaseCount } = runGate;
  const cancelCataloguePreparation = useRef<(() => void) | null>(null);
  useEffect(() => () => { cancelCataloguePreparation.current?.(); }, []);
  const pathnameRef = useRef(pathname);
  pathnameRef.current = pathname;

  useEffect(() => {
    if (state.status !== 'queued' || !state.sessionId || !state.startedAt) return;
    // A run can be queued after the prior result publishes but before its
    // final flush starts sharing. Do not install a new measurement transport
    // guard until that sharing finishes; the subscription wakes this effect.
    if (isDebugLogUploadBusy()) return;
    // Teardown outlives the previous audit's terminal state; releaseCount
    // re-runs this effect once that run lets go of the gate.
    if (!claimRun(state.sessionId)) return;

    // Admission and reservation share one synchronous boundary with guard setup.
    // A normal request opened before this point cannot belong to this audit.
    let catalogueSession: ReturnType<typeof beginPublicRateCatalogueAudit>;
    try { catalogueSession = beginPublicRateCatalogueAudit(); }
    catch (caught) {
      const error = formatAuditErrorForLog(caught);
      const app = installedAuditIdentity();
      const check: AuditCheck = {
        ...PERFORMANCE_AUDIT_SETUP_STAGES.inputs, status: 'fail', durationMs: null,
        metrics: { nonTimingFailure: true, measurementAvailable: false, completedBeforeFailure: 0,
          catalogueAdmissionRejected: true, executionAttempted: false }, error, trace: undefined,
      };
      logAuditCheck(app, state.sessionId, check);
      const finishedAt = new Date().toISOString();
        closeAuditApplicationJournal();
      const summaryMarker = `PERFORMANCE_AUDIT_SUMMARY schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION} session=${state.sessionId} partial=true admissionRejected=true`;
      const report: PerformanceAuditReport = {
        applicationJournal: auditApplicationJournal(state.startedAt, finishedAt),
        renderingEvidenceVersion: 2,
        schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION, auditEvidenceVersion: 2, sessionId: state.sessionId,
        startedAt: state.startedAt, finishedAt, durationMs: 0,
        app, watchdog: { hangTimeoutMs: state.hangTimeoutMs, storedCheckCount: 0, lastStoredCheckAt: null },
        environment: fallbackEnvironment(app, dimensions.width, dimensions.height, dimensions.fontScale),
        checks: [check], summary: summarizePerformanceAudit([check]), routeAggregates: [],
        limitations: ['Audit admission failed before setup or any foreground checks ran.'],
      };
      void (async () => {
        let storageError: string | null = null;
        try {
          await timeoutAfter(debugLog.storePerformanceAudit(
            summaryMarker, report,
          ), PERFORMANCE_AUDIT_STEP_LIMIT_MS, 'Admission failure persistence');
        } catch (caught) { storageError = formatAuditError(caught); }
        finally {
          failPerformanceAudit([error, ...(storageError ? [storageError] : [])].join('\n'), false, report);
          startPerformanceAuditLogUpload(state.uploadLog, { sessionId: report.sessionId,
            appVersion: app.appVersion, buildVersion: app.buildVersion, audit: { summaryMarker, report } });
          releaseRun();
        }
      })();
      return;
    }

    const execute = async () => {
      setPassiveAuditPaused(true);
      startAuditTargetCollection();
      const nativeFrameCapture = Platform.OS === 'android'
        ? createAuditNativeFrameCapture(startAuditNativeFrameMetrics, stopAuditNativeFrameMetrics)
        : null;
      let collectedUxTelemetry: PerformanceAuditReport['uxTelemetry'] | undefined;
      let uxTelemetryFinalized = false;
      const finalizeUxTelemetry = (): PerformanceAuditReport['uxTelemetry'] | undefined => {
        if (uxTelemetryFinalized) return collectedUxTelemetry;
        uxTelemetryFinalized = true;
        const targetSamples = stopAuditTargetCollection();
        const telemetry: NonNullable<PerformanceAuditReport['uxTelemetry']> = {
          targetCapture: getAuditTargetCapture(),
          ...(targetSamples.length > 0 ? { targetSamples } : {}),
          ...nativeFrameCapture?.finish(),
        };
        collectedUxTelemetry = Object.keys(telemetry).length > 0 ? telemetry : undefined;
        return collectedUxTelemetry;
      };
      const sessionId = state.sessionId!;
      const wakeLockTag = `${AUDIT_KEEP_AWAKE_TAG}:${sessionId}`;
      const wakeLock = createPerformanceAuditWakeLock(
        () => activateKeepAwakeAsync(wakeLockTag),
        () => deactivateKeepAwake(wakeLockTag),
      );
      const wakeLockSubscription: { current: ReturnType<typeof AppState.addEventListener> | null } = { current: null };
      const startedAt = state.startedAt!;
      const auditMode = state.auditMode;
      const uploadLog = state.uploadLog;
      // The report's duration is time the audit actually measured. A five-minute
      // pause is the user's, not the app's, and counting it would attribute the
      // wait to a run that was deliberately suspended for it.
      const runElapsed = new ForegroundElapsed();
      const unsubscribeRunElapsed = subscribePerformanceAudit(() => runElapsed.accrue());
      const activeDurationMs = () => {
        runElapsed.accrue();
        return roundMetric(runElapsed.foregroundMs);
      };
      const app = installedAuditIdentity();
      const watchdog = new PerformanceAuditInactivityWatchdog(state.hangTimeoutMs);
      // Mirror pauses onto the watchdog the instant they happen, not when the
      // loop next reaches a step boundary. A step already in flight when the
      // app backgrounds keeps polling isExpired() every 50ms, so a short hang
      // timeout plus a phone call would otherwise abort the run as hung.
      let readinessPaused = getPerformanceAuditState().paused;
      const mirrorPauseToWatchdog = () => {
        const paused = getPerformanceAuditState().paused;
        nativeFrameCapture?.setPaused(paused);
        if (paused !== readinessPaused) {
          performanceAuditReadinessRegistry.invalidateSettledReadiness();
          readinessPaused = paused;
        }
        watchdog.setPaused(paused);
      };
      // Seed from current state before subscribing: the run gate can hold a
      // queued audit until after it has already been paused, and a subscription
      // only sees later emissions. A watchdog that never learned it was paused
      // does not reset its deadline when the resume arrives.
      mirrorPauseToWatchdog();
      const unsubscribePause = subscribePerformanceAudit(mirrorPauseToWatchdog);
      // Cheap template counts keep setup ETA available. Select actual catalogue
      // rows only once, after payload work settles, and share that seeded input.
      const templates = buildPerformanceAuditSetupPlans(null, { seed: sessionId }, SECTION_ORDER);
      let plan = templates.plan;
      let navigationJourneys = templates.journeys;
      const dedicatedChecks = dedicatedPerformanceAuditChecks(Platform.OS);
      const platformBenchmarkChecks = FIXED_BENCHMARK_CHECKS + PERFORMANCE_AUDIT_SETUP_CHECK_IDS.length + dedicatedChecks.length;
      const collectExternalLinks = createExternalAuditLinkCollector();
      let externalLinks: TrustedExternalUrlRequest[] = [];
      // The full inventory is prepared after payload work settles, inside the
      // run's cancellation/deadline scope and with the ETA timer already alive.
      let reservedLinkChecks = FIXED_EXTERNAL_AUDIT_LINKS.length;
      let etaCompletedLinks = 0;
      let etaLinkElapsedMs = 0;
      let etaLastRecordedMs = 0;
      let total = platformBenchmarkChecks + SECTION_ORDER.length + reservedLinkChecks +
        navigationJourneys.length * 2 +
        plan.passes.reduce((sum, pass) => sum + pass.steps.length, 0);
      let backgroundWorkWait: AuditBackgroundWorkWait | undefined;
      let lastBackgroundLogMs = -Infinity;
      let lastBackgroundStage = '';
      const checks: AuditCheck[] = [];
      const evidenceBudget = new AuditEvidenceBudget();
      let finalizationStartedMs: number | null = null;
      const refreshEstimate = () => {
        const elapsedMs = activeDurationMs();
        updatePerformanceAuditEstimate(estimatePerformanceAuditTime({
          elapsedMs, completed, total,
          links: { total: reservedLinkChecks, completed: etaCompletedLinks, elapsedMs: etaLinkElapsedMs },
          finalizing: finalizationStartedMs != null,
          finalizationElapsedMs: finalizationStartedMs == null ? undefined : elapsedMs - finalizationStartedMs,
        }));
      };
      const estimateTimer = setInterval(refreshEstimate, 1_000);
      const linkCapture = beginExternalLinkCapture();
      const linkAbort = new AbortController();
      let liveSourceSnapshot: AppHealthDataSnapshot | null = null;
      let capturedHealthData: CapturedAppHealthDataEvidence | null = null;
      const captureInitialHealthData = (healthState: ReturnType<typeof useStore.getState>, dataSnapshot?: AppHealthDataSnapshot) => {
        const captureWatchdog = new PerformanceAuditStepWatchdog('Capturing initial data and catalogue evidence');
        try {
          capturedHealthData = captureAppHealthDataEvidence({ state: healthState, appVersion: app.appVersion, dataSnapshot });
          captureWatchdog.assertWithinBudget();
        } finally {
          captureWatchdog.close();
        }
      };
      const monitor = new ResponsivenessMonitor();
      let completed = 0;
      let lastStoredCheckAt: string | null = null;
      let rollbackSnapshot: Awaited<ReturnType<typeof beginPerformanceAuditRollback>> | null = null;
      let ratesSessionSnapshot: ReturnType<typeof captureRatesSession> | null = null;
      // These exploratory amounts never enter the durable rollback journal or report.
      const mortgageComparisonSnapshot = { ...useMortgageComparison.getState() };
      let quiesceAuditCatalogue: (() => void) | undefined = catalogueSession.quiesce;
      let ratesSessionRestored = false;
      const restoreRatesUi = () => {
        if (ratesSessionSnapshot && !ratesSessionRestored) {
          // Restore baseline catalogue data before legacy tokens, but keep UI
          // loads reserved and the policy guard active through measured rollback.
          quiesceAuditCatalogue?.();
          setMortgageComparisonInputs(mortgageComparisonSnapshot);
          restoreRatesSession(ratesSessionSnapshot);
          ratesSessionRestored = true;
        }
      };
      const rollbackOutcome = new PerformanceAuditRollbackOutcome();
      const restoreRollback = () => mountedMutationBarrier.track(rollbackOutcome.track(
        tryRestorePerformanceAuditRollback(useStore, rollbackSnapshot ?? undefined),
      ).then((result) => {
        if (result.restored) restoreRatesUi();
        return result;
      }));
      let mutationRecoveryRequired = false;
      let rollbackAttempts = 0;
      let readinessCapture: ReturnType<typeof performanceAuditReadinessRegistry.beginCapture> | null = null;
      let navigationAnchor: PerformanceAuditNavigationAnchor | undefined;
      const recoverToAudit = () => navigationAnchor
        ? recoverAuditRoute(() => pathnameRef.current, navigationAnchor)
        : Promise.resolve();
      let auditEnvironment: AuditEnvironment | null = null;
      let activeDatasetRevision: AuditDatasetRevision | null = null;
      let inventoryFailureEvidence: Record<string, string | number> = {};
      const setupFailure: { check: AuditCheck | null } = { check: null };
      let auditApkDownloadSnapshot = getApkDownloadSnapshot();
      const transportGuard = installAppHealthTransportGuard({
        target: globalThis as unknown as AuditTransportTarget,
        mode: auditMode,
        contract: CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT,
      });
      let drainAuditCatalogue: (() => Promise<void>) | undefined;
      let releaseAuditCatalogue: (() => void) | undefined = catalogueSession.release;
      let transportGuardRestored = false;
      const restoreTransportGuard = () => {
        if (transportGuardRestored) return;
        transportGuard.restore();
        transportGuardRestored = true;
        releaseAuditCatalogue?.();
      };

      const awaitStoredCheckFlush = async (): Promise<void> => {
        await awaitAuditWorkWithTimeout(
          () => debugLog.flushToFile(Platform.OS !== 'web'),
          watchdog,
          'Completed check log persistence',
          PERFORMANCE_AUDIT_STEP_LIMIT_MS,
        );
      };

      const pendingStoredChecks: AuditCheck[] = [];
      const flushRecordedChecks = async () => {
        if (!pendingStoredChecks.length) return;
        // One physical write can durably store the small completed link batch.
        // Progress advances only after that write succeeds for every member.
        await awaitStoredCheckFlush();
        for (const check of pendingStoredChecks) {
          watchdog.recordStoredCheck();
          lastStoredCheckAt = new Date().toISOString();
          completed += 1;
          const recordedMs = activeDurationMs();
          if (/^external-link-\d+$/.test(check.id)) {
            etaCompletedLinks += 1;
            etaLinkElapsedMs += Math.max(0, recordedMs - etaLastRecordedMs);
          }
          etaLastRecordedMs = recordedMs;
        }
        // All members are durable now. One notification publishes the exact
        // final count without rerendering the audit screen for every link.
        const lastCheck = pendingStoredChecks[pendingStoredChecks.length - 1];
        markPerformanceAuditCheckStored(completed, total, lastCheck.label, lastStoredCheckAt!);
        pendingStoredChecks.length = 0;
      };

      const record = async (rawCheck: AuditCheck, deferDurability = false, measuredForeground = false) => {
        assertSessionActive(watchdog);
        // Keep canonical evidence intact. Only the scrolling journal is bounded;
        // a shared diagnosis must never silently inherit its text limits.
        const diagnostic = rawCheck.diagnostic ?? (rawCheck.kind === 'journey'
          ? captureAuditDiagnostic(performanceAuditReadinessRegistry.snapshot(
            typeof rawCheck.metrics.expectedSurface === 'string' ? [rawCheck.metrics.expectedSurface] : undefined,
          ), 'check') : undefined);
        const outsideBudget = typeof rawCheck.metrics.stepBudgetOmittedMs === 'number'
          ? rawCheck.metrics.stepBudgetOmittedMs
          : typeof rawCheck.metrics.backgroundSettleMs === 'number' ? rawCheck.metrics.backgroundSettleMs : 0;
        const foregroundMs = typeof rawCheck.durationMs === 'number' ? Math.max(0, rawCheck.durationMs - outsideBudget) : rawCheck.durationMs;
        // runOnce already enforced its foreground watchdog. Reconstructing that
        // duration from wall time and settle estimates can add a second timeout.
        const check = measuredForeground
          ? { ...rawCheck, diagnostic }
          : enforcePerformanceAuditStepLimit({ ...rawCheck, diagnostic }, foregroundMs);
        evidenceBudget.retain(check);
        checks.push(check);
        logAuditCheck(app, sessionId, check);
        pendingStoredChecks.push(check);
        if (!deferDurability) await flushRecordedChecks();
      };

      const runSetupStage = async <T,>(
        stage: (typeof PERFORMANCE_AUDIT_SETUP_STAGES)[keyof typeof PERFORMANCE_AUDIT_SETUP_STAGES],
        run: (stageWatchdog: PerformanceAuditStepWatchdog) => Promise<T> | T,
        metrics?: (value: T) => Record<string, AuditMetricValue>,
      ): Promise<T> => {
        await waitWhilePaused(watchdog);
        updatePerformanceAuditProgress(completed, total, stage.label);
        const measured = await measurePerformanceAuditSetupStage(stage, run, {
          assertActive: assertAuditActive, metrics,
          onFailure: check => { setupFailure.check = check; },
          // The measured wrapper also races its callback. Retain ownership at
          // this outer boundary after it records a genuine failed step.
          drainOnFailure: async () => { await drainAuditCatalogue?.(); },
        });
        // A real stage has now completed within its own deadline. Its physical
        // log write gets the separate bounded durability budget used by checks.
        watchdog.touchProgress();
        await record(measured.check);
        return measured.value;
      };

      const prepareExternalLinks = async (input: Parameters<typeof collectExternalLinks>[0],
        phase: 'setup' | 'final', activityWatchdog: PerformanceAuditInactivityWatchdog = watchdog) => {
        await waitWhilePaused(activityWatchdog);
        const inventoryWatchdog = new PerformanceAuditStepWatchdog('External link inventory preparation');
        let lastProgress = -Infinity;
        let lastProgressCount = -1;
        let yieldMs = 0;
        let maxYieldMs = 0;
        let inventoryMetrics = { inventorySlices: 0, inventoryRawCandidates: 0,
          inventoryPolicyValidations: 0, inventoryCpuMs: 0, inventoryMaxSliceMs: 0 };
        const progress = (count: number, finished = false) => {
          if (!finished && (count === lastProgressCount || now() - lastProgress < 1_000)) return;
          lastProgress = now();
          lastProgressCount = count;
          const reserved = finished ? count : Math.max(reservedLinkChecks, count);
          total += reserved - reservedLinkChecks;
          reservedLinkChecks = reserved;
          updatePerformanceAuditProgress(completed, total,
            `Preparing external link inventory (${count} unique destinations)`);
          refreshEstimate();
        };
        try {
          const links = await collectExternalLinks(input, async (count, evidence) => {
            inventoryMetrics = {
              inventorySlices: evidence.slices, inventoryRawCandidates: evidence.scannedCandidates,
              inventoryPolicyValidations: evidence.policyValidations,
              inventoryCpuMs: roundMetric(evidence.activeCpuMs), inventoryMaxSliceMs: roundMetric(evidence.maxSliceMs),
            };
            inventoryFailureEvidence = { ...inventoryMetrics, inventoryUniqueDestinations: count,
              inventoryPhase: phase, inventoryYieldMs: roundMetric(yieldMs),
              inventoryMaxYieldMs: roundMetric(maxYieldMs), inventoryElapsedMs: roundMetric(inventoryWatchdog.elapsedMs) };
            await waitWhilePaused(inventoryWatchdog);
            assertSessionActive(activityWatchdog);
            assertSessionActive(inventoryWatchdog);
            if (activeDatasetRevision) assertDatasetRevision(activeDatasetRevision);
            progress(count);
            const yieldStarted = inventoryWatchdog.elapsedMs;
            await yieldToUi(0);
            const waited = inventoryWatchdog.elapsedMs - yieldStarted;
            yieldMs += waited;
            maxYieldMs = Math.max(maxYieldMs, waited);
            inventoryFailureEvidence = { ...inventoryFailureEvidence, inventoryYieldMs: roundMetric(yieldMs),
              inventoryMaxYieldMs: roundMetric(maxYieldMs), inventoryElapsedMs: roundMetric(inventoryWatchdog.elapsedMs) };
            await waitWhilePaused(inventoryWatchdog);
            assertSessionActive(activityWatchdog);
            assertSessionActive(inventoryWatchdog);
            if (activeDatasetRevision) assertDatasetRevision(activeDatasetRevision);
          });
          assertSessionActive(inventoryWatchdog);
          progress(links.length, true);
          assertSessionActive(inventoryWatchdog);
          return { links, durationMs: roundMetric(inventoryWatchdog.elapsedMs), metrics: { ...inventoryMetrics,
            inventoryYieldMs: roundMetric(yieldMs), inventoryMaxYieldMs: roundMetric(maxYieldMs) } };
        } finally {
          inventoryWatchdog.close();
        }
      };

      try {
        await runSetupStage(PERFORMANCE_AUDIT_SETUP_STAGES.safety, async (stageWatchdog) => {
          ratesSessionSnapshot = captureRatesSession();
          navigationAnchor = new PerformanceAuditNavigationAnchor(navigation, pathnameRef.current);
          refreshEstimate();
          wakeLockSubscription.current = AppState.addEventListener('change', (nextState) => {
            if (nextState !== 'active') return;
            // Returning from lock/background may have released the platform wake lock.
            void wakeLock.acquire().catch((error: unknown) => {
              debugLog.error(PERFORMANCE_AUDIT_LOG_TAG,
                `Keep-awake refresh failed: ${formatAuditErrorForLog(error)}`);
            });
          });
          // Protect setup as well as measured checks from automatic screen timeout.
          // Wait for a foreground activity before asking the native module.
          await waitWhilePaused(stageWatchdog);
          await awaitAuditWork(wakeLock.acquire(), stageWatchdog, 'Keep-awake activation');
          logAuditEvent(app, {
            kind: 'start',
            phase: 'preflight',
            schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
            sessionId,
            startedAt,
            plannedChecks: total,
            hangTimeoutMs: watchdog.hangTimeoutMs,
            watchdogMode: 'stored-check-inactivity',
            storedCheckCount: watchdog.storedCheckCount,
            payloadWork: captureAuditPayloadWork(useStore.getState()),
          });
          // Persist the begin marker even when setup never reaches its first check.
          // Logging is not completed-check progress and does not reset the watchdog.
          await awaitAuditWork(debugLog.flushToFile(), stageWatchdog, 'Audit start log flush');
          if (Platform.OS === 'android') {
            auditApkDownloadSnapshot = await awaitAuditWork(
              getHydratedApkDownloadSnapshot(),
              stageWatchdog,
              'APK download state hydration',
            );
            if (blocksPerformanceAudit(auditApkDownloadSnapshot)) {
              throw new Error(
                `An app update is ${auditApkDownloadSnapshot.phase}. Wait for it to finish or cancel it, then run the app health audit again.`,
              );
            }
          }
          markPerformanceAuditRunning(total);
          monitor.start();
          await awaitAuditWork(
            mountedMutationBarrier.track(beginPerformanceAuditRollback(useStore).then(snapshot => {
              rollbackSnapshot = snapshot;
            })),
            stageWatchdog,
            'Rollback journal creation',
          );
          readinessCapture = performanceAuditReadinessRegistry.beginCapture(sessionId);
        }, () => ({ rollbackJournalCreated: rollbackSnapshot != null }));

        await runSetupStage(PERFORMANCE_AUDIT_SETUP_STAGES.payload, async (stageWatchdog) => {
          logAuditEvent(app, {
            kind: 'setup', phase: 'waiting-for-payload-work', sessionId,
            payloadWork: captureAuditPayloadWork(useStore.getState()),
          });
          await waitForRefreshWork(stageWatchdog, wait => {
            backgroundWorkWait = wait;
            updatePerformanceAuditProgress(completed, total, describeAuditBackgroundWork(wait));
            const signature = JSON.stringify([wait.status, wait.payloadWork.activeWork,
              wait.jobs.map(job => [job.id, job.stage, job.outcome])]);
            if (signature !== lastBackgroundStage || Date.now() - lastBackgroundLogMs >= 10_000) {
              logAuditEvent(app, { kind: 'setup', phase: 'background-work-progress', sessionId,
                status: wait.status, elapsedMs: wait.elapsedMs, payloadWork: wait.payloadWork,
                jobs: wait.jobs.map(({ stages: _stages, ...job }) => job),
              });
              lastBackgroundLogMs = Date.now();
              lastBackgroundStage = signature;
            }
            if (wait.status !== 'waiting') logAuditEvent(app, {
              kind: 'setup', phase: 'background-work-wait-finished', sessionId, backgroundWorkWait: wait,
            });
            // Setup observations never extend the watchdog or increase coverage.
          });
        }, () => ({ backgroundWorkWaitMs: backgroundWorkWait?.elapsedMs ?? null,
          backgroundWorkStatus: backgroundWorkWait?.status ?? null }));
        // Setup snapshots the store, plan and environment the whole run is
        // pinned to. Capturing that from a backgrounded process would pin the
        // report to state the user cannot see, so wait for the foreground here
        // too rather than only at the first measured check.
        const { initialStore, datasetRevision } = await runSetupStage(PERFORMANCE_AUDIT_SETUP_STAGES.inputs, async (stageWatchdog) => {
          const manifest = useStore.getState().manifest;
          if (manifest?.public_rate_catalogue) {
            const capability = validatePublicRateCapability(manifest);
            if (capability) transportGuard.allowManifestAssets([capability.index.url, ...capability.shards.map(asset => asset.url)]);
            const catalogueLoad = catalogueSession.prepare(manifest);
            drainAuditCatalogue = catalogueLoad.cancelAndDrain;
            releaseAuditCatalogue = catalogueLoad.release;
            quiesceAuditCatalogue = catalogueLoad.quiesce;
            const cancelPreparation = () => { cancelPerformanceAudit(); void catalogueLoad.cancelAndDrain(); };
            cancelCataloguePreparation.current = cancelPreparation;
            try {
              await awaitAuditCatalogueLoad(catalogueLoad, stageWatchdog);
            } finally {
              if (cancelCataloguePreparation.current === cancelPreparation) cancelCataloguePreparation.current = null;
            }
          }
          const initialStore = useStore.getState();
          if (initialStore.manifest !== manifest) throw new AuditDatasetChangedError('Dataset manifest changed during public catalogue preparation', { datasetManifestChanged: true });
          if (auditMode === 'local') captureInitialHealthData(initialStore);
          const datasetRevision = captureDatasetRevision();
          activeDatasetRevision = datasetRevision;
          assertDatasetRevision(datasetRevision);
          const auditPrefs = maximumPerformanceAuditPrefs(initialStore.prefs);
          const publicCatalogue = datasetRevision.publicCatalogue;
          const publicScenario = captureUserRateScenarioForAudit() ?? normalizeUserRateScenario(undefined);
          const auditCore = prepareAuditPublicCore(initialStore.core, publicCatalogue, publicScenario, initialStore.prefs.profileFilters);
          const prepared = buildPerformanceAuditSetupPlans(auditCore,
            { seed: sessionId, includeNonStandard: true, detailsProducts: initialStore.details?.products,
              sourceConditionContext: { core: initialStore.core, details: initialStore.details,
                manifest: initialStore.manifest, coreIntegrity: initialStore.coreIntegrity },
              depositBalances: {
                savings: calculatorAmount(publicScenario.savings.balance, MAX_CALCULATOR_DEPOSIT_AMOUNT),
                termDeposit: calculatorAmount(publicScenario.termDeposit.balance, MAX_CALCULATOR_DEPOSIT_AMOUNT),
              },
              depositRankMetric: auditPrefs.depositRankMetric,
              mortgageRateMetric: auditPrefs.mortgageRateMetric }, SECTION_ORDER);
          plan = prepared.plan;
          navigationJourneys = prepared.journeys;
          total = platformBenchmarkChecks + SECTION_ORDER.length + reservedLinkChecks +
            navigationJourneys.length * 2 + plan.passes.reduce((sum, pass) => sum + pass.steps.length, 0);
          return { initialStore, datasetRevision };
        }, ({ datasetRevision }) => ({ datasetRevision: datasetRevisionLabel(datasetRevision),
          ...(datasetRevision.publicCatalogue?.auditUnavailableReason === 'cache-miss' ? {
            availabilityFailure: true, publicCatalogueCacheMiss: true,
            skipClassification: 'terminal-availability',
          } : {}),
          samplingSeed: plan.inputs.sampling.seed, sampledProducts: plan.inputs.sampling.sampledProducts,
          sampledProviders: plan.inputs.sampling.sampledProviders, foregroundCatalogueRendered: false }));

        const initialInventory = await runSetupStage(PERFORMANCE_AUDIT_SETUP_STAGES.inventory,
          stageWatchdog => prepareExternalLinks({ details: initialStore.details }, 'setup', stageWatchdog),
          result => ({ ...result.metrics, inventoryPhase: 'setup', uniqueDestinations: result.links.length,
            lenderDetailsLoaded: initialStore.details != null, foregroundCatalogueRendered: false,
            reason: 'Enumerates all loaded source destinations; it does not certify OS handlers or HTTP reachability.' }));
        externalLinks = initialInventory.links;
        inventoryFailureEvidence = {};
        assertDatasetRevision(datasetRevision);

        let environment = await runSetupStage(PERFORMANCE_AUDIT_SETUP_STAGES.environment, async (stageWatchdog) => {
          logAuditEvent(app, {
            kind: 'setup',
            phase: 'payload-work-settled',
            schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
            sessionId,
            startedAt,
            plannedChecks: total,
            hangTimeoutMs: watchdog.hangTimeoutMs,
            watchdogMode: 'stored-check-inactivity',
            storedCheckCount: watchdog.storedCheckCount,
            lastStoredCheckAt,
            datasetRevision: datasetRevisionLabel(datasetRevision),
            payloadWork: captureAuditPayloadWork(useStore.getState()),
          });
          // Include the setup marker write in this bounded environment stage.
          await awaitAuditWork(debugLog.flushToFile(), stageWatchdog, 'Audit setup log flush');

          const environment = await awaitAuditWork(collectEnvironment(
            app,
            dimensions.width,
            dimensions.height,
            dimensions.fontScale,
          ), stageWatchdog, 'Audit environment capture');
          auditEnvironment = environment;
          assertSessionActive(stageWatchdog);
          assertDatasetRevision(datasetRevision);
          return environment;
        }, value => ({ platform: value.platform, jsEngine: value.jsEngine }));

        // Resolves true when route recovery ran, so a caller can tell that the
        // screen was replaced under it.
        const recordContinuable = async (
          label: string,
          run: (stepWatchdog: PerformanceAuditInactivityWatchdog) => Promise<AuditCheck>,
          deferDurability = false,
        ): Promise<boolean> => {
          const recoverAfterFailure = async () => {
            try {
              await recoverToAudit();
              watchdog.touchProgress();
            } catch (recoveryCaught) {
              debugLog.warn(
                PERFORMANCE_AUDIT_LOG_TAG,
                `post-failure route recovery failed after ${label}: ${formatAuditErrorForLog(recoveryCaught)}`,
              );
            }
          };
          const checkStarted = now();
          const continuedFailureCheck = (caught: unknown): AuditCheck => ({
            id: `continued-failure-${completed + 1}`,
            label,
            kind: 'runtime',
            status: 'fail',
            durationMs: roundMetric(now() - checkStarted),
            diagnostic: captureAuditDiagnostic(performanceAuditReadinessRegistry.snapshot(), 'check'),
            metrics: {
              continuedAfterFailure: true,
              routeStateInvalidated: true,
              currentPath: pathnameRef.current,
              datasetRevision: datasetRevisionLabel(datasetRevision),
            },
            error: formatAuditError(caught),
            trace: captureAuditTrace(`${label} failed; audit continues`),
          });
          // Start only in the foreground, and retake once if the app left it
          // mid-step: a measurement spanning a pause times a process Android
          // stopped drawing, not the app.
          await waitWhilePaused(watchdog);
          let check: AuditCheck;
          const runOnce = async (): Promise<AuditCheck> => {
            const stepWatchdog = new PerformanceAuditStepWatchdog(label);
            try {
              const result = await run(stepWatchdog);
              return enforcePerformanceAuditStepLimit(result, stepWatchdog.elapsedMs);
            } catch (caught) {
              rethrowAuditControl(caught);
              return enforcePerformanceAuditStepLimit(continuedFailureCheck(caught), stepWatchdog.elapsedMs);
            } finally {
              // Latch this scope closed: late native work cannot resume a later step.
              stepWatchdog.close();
              // Step timing is separate from durable storage stall prevention.
              watchdog.touchProgress();
            }
          };
          const startedPaused = getPerformanceAuditPauseCount();
          check = await runOnce();
          if (getPerformanceAuditPauseCount() !== startedPaused) {
            // Contaminated: the app left the foreground mid-measurement. Do not
            // replay the step. Most plan actions advance from current state —
            // the `*.next` cyclers and the `*.toggle` family — so a second
            // invocation would move the app twice, corrupting both this reading
            // and the state later steps expect. A replay would also record a
            // warmed attempt under the cold-pass label. Skipping keeps the
            // report honest, and aggregateRepeatedJourneys already ignores
            // skipped cold/warm pairs.
            //
            // A failure the check already observed is real and survives. Only
            // the timings are unusable; downgrading the status would hide a
            // genuine fault behind an interruption and could report the run
            // healthy.
            // Only a failure the check positively identified as clock-
            // independent survives. Latency scores are the obvious hazard, but
            // a recorded `error` is not evidence either: readiness waits, route
            // navigation and the manifest fetch all raise errors on wall-clock
            // timeouts a pause can trigger by itself. Anything short of an
            // explicit signal is recorded as skipped — with its error text
            // intact, so the evidence stays in the report even when it does not
            // count toward the diagnosis.
            const observedFailure = hasExplicitNonTimingFailure(check);
            debugLog.info(
              PERFORMANCE_AUDIT_LOG_TAG,
              `${label} was interrupted by the app leaving the foreground; recorded as ` +
              `${observedFailure ? 'a failure without timings' : 'skipped'}`,
            );
            check = {
              ...check,
              status: observedFailure ? 'fail' : 'skipped',
              // A duration spanning a pause must not become the slowest check.
              durationMs: null,
              metrics: {
                ...contaminatedTimingsRemoved(check.metrics),
                interruptedByBackground: true,
                reason: observedFailure
                  ? 'The app left the foreground during this check; the failure was observed before the interruption and timings are not reported'
                  : 'The app left the foreground during this check',
              },
            };
            await waitWhilePaused(watchdog);
          }
          try {
            // Durable check storage/logging failures remain fatal — only the step
            // body itself is continuable after a recorded fail.
            await record(check, deferDurability, true);
          } catch (caught) {
            rethrowAuditControl(caught);
            throw caught;
          }
          // An interrupted step may have left the app mid-navigation.
          if (requiresPerformanceAuditRouteRecovery(check)) {
            await recoverAfterFailure();
            return true;
          }
          return false;
        };

        // Measure each phase in its own scope while the audit screen is the
        // mounted origin. A slow disclosure cannot become a screen-open failure.
        for (const measureEntry of takeAuditEntryChecks()) {
          updatePerformanceAuditProgress(completed, total, 'Measuring audit start path');
          await recordContinuable('Measuring audit start path', async () => enforcePerformanceAuditStepLimit(await measureEntry()));
        }

        updatePerformanceAuditProgress(
          completed,
          total,
          auditMode === 'live-source'
            ? 'Validating the current public publication'
            : 'Recording the local zero-network boundary',
        );
        await recordContinuable(
          auditMode === 'live-source'
            ? 'Validating the current public publication'
            : 'Recording the local-only network exclusion',
          (watchdog) => runNetworkCheck(
            monitor,
            watchdog,
            auditMode,
            transportGuard,
            (snapshot) => {
              liveSourceSnapshot = snapshot;
              captureInitialHealthData(initialStore, snapshot);
            },
          ),
        );
        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);

        updatePerformanceAuditProgress(completed, total, 'Preparing maximum safe feature coverage');
        const maximumProfileResult: { check: AuditCheck | null } = { check: null };
        await recordContinuable(
          'Preparing maximum safe feature coverage',
          async (watchdog) => {
            maximumProfileResult.check = await runMaximumCoverageProfileCheck(
              monitor,
              watchdog,
              auditMode,
              liveSourceSnapshot,
            );
            return maximumProfileResult.check;
          },
        );
        const maximumProfileState = useStore.getState();
        environment = {
          ...environment,
          detailsLoaded: maximumProfileState.details != null,
          historyLoaded: maximumProfileState.historyBanks != null,
          productHistoryLoaded: maximumProfileState.productHistory != null,
          auditCoverageProfile: MAXIMUM_PERFORMANCE_AUDIT_PROFILE_ID,
          maximumSafeFeaturesEnabled: maximumPerformanceAuditProfileWasEnabled(
            maximumProfileResult.check?.metrics,
          ),
        };

        updatePerformanceAuditProgress(completed, total, 'Sampling idle responsiveness');
        // Routed through recordContinuable so the responsiveness sample gets the
        // same foreground gate as every other check: it measures event-loop lag and
        // animation callback gaps, which are the readings least meaningful when
        // Android has stopped drawing.
        await recordContinuable(
          'Sampling idle responsiveness',
          (watchdog) => runRuntimeCheck(monitor, watchdog),
        );

        // Deep semantic callbacks deliberately keep their screen mounted so a
        // scenario can continue. They cannot also be honest forward/back route
        // measurements. Run every steady-state destination as its own cold/warm
        // push -> readiness/data settle -> hardware-equivalent back round trip.
        for (const iteration of ['cold', 'warm'] as const) {
          for (const journey of navigationJourneys) {
            await yieldToUi();
            const label = `${journey.label} route round trip (${iteration})`;
            updatePerformanceAuditProgress(completed, total, label);
            if (journey.href) {
              await waitWhilePaused(watchdog);
              assertSessionActive(watchdog);
              await recoverToAudit();
            }
            let previousProjectionScenario: UserRateScenario | null = null;
            if (journey.id === 'projections') {
              await ensureUserRateScenarioLoaded();
              const current = captureUserRateScenarioForAudit();
              if (current && !buildLifecycleProjection('Mortgage', current).ready) {
                await restoreUserRateScenarioForAudit(buildProjectionAuditJourneyScenario(current));
                previousProjectionScenario = current;
              }
            }
            try {
              await recordContinuable(
                label,
                (watchdog) => runJourney(
                  journey,
                  iteration,
                  () => pathnameRef.current,
                  monitor,
                  watchdog,
                  datasetRevision,
                  navigationAnchor,
                ),
              );
            } finally {
              if (previousProjectionScenario) {
                try {
                  await restoreUserRateScenarioForAudit(previousProjectionScenario);
                } catch (restoreError) {
                  // Rollback journal at audit end will also attempt restoration.
                  debugLog.warn(
                    PERFORMANCE_AUDIT_LOG_TAG,
                    `Failed to restore projection journey scenario: ${restoreError instanceof Error ? restoreError.message : String(restoreError)}`,
                  );
                }
              }
            }
            // Let Fabric finish unmounting the left screen before the next route mounts.
            await yieldToPaintFrames(JOURNEY_UNMOUNT_GRACE_FRAMES);
            await delay(JOURNEY_UNMOUNT_GRACE_MS);
            assertSessionActive(watchdog);
          }
        }

        for (const pass of plan.passes) {
          const reentryGate = new ScenarioReentryGate();
          let scenarioSnapshotForPass: UserRateScenario | null = null;
          let scenarioSnapshotScenarioId: string | null = null;
          const restorePassScenarioIfNeeded = async () => {
            if (!scenarioSnapshotForPass) return;
            const snapshot = scenarioSnapshotForPass;
            scenarioSnapshotForPass = null;
            scenarioSnapshotScenarioId = null;
            try {
              await restoreUserRateScenarioForAudit(snapshot);
            } catch (restoreError) {
              const message = restoreError instanceof Error ? restoreError.message : String(restoreError);
              debugLog.warn(
                PERFORMANCE_AUDIT_LOG_TAG,
                `Failed to restore deep scenario: ${message}`,
              );
              throw new Error(`Failed to restore deep scenario: ${message}`);
            }
          };
          try {
          for (const step of pass.steps) {
            if (scenarioSnapshotScenarioId && step.scenarioId !== scenarioSnapshotScenarioId) {
              await restorePassScenarioIfNeeded();
            }
            if (!scenarioSnapshotForPass && (step.scenarioId === 'route.calculator' || step.scenarioId === 'route.projections')) {
              scenarioSnapshotScenarioId = step.scenarioId;
              scenarioSnapshotForPass = captureUserRateScenarioForAudit();
            }
            await yieldToUi();
            assertSessionActive(watchdog);
            assertDatasetRevision(datasetRevision);
            const label = `${pass.label}: depth ${step.depth} - ${step.semanticActionId}`;
            updatePerformanceAuditProgress(completed, total, label);
            logAuditEvent(app, {
              kind: 'deep-step-start',
              sessionId,
              stepId: step.id,
              passId: step.passId,
              scenarioId: step.scenarioId,
              semanticActionId: step.semanticActionId,
              depth: step.depth,
              expectedPath: step.expectedPath,
              expectedSurface: step.expectedSurface,
            });
            await yieldToUi();
            await awaitAuditWork(debugLog.flushToFile(), watchdog, 'Deep-step marker flush');
            await yieldToUi();
            const entersRouteDirectly = routeEntryHref(step) != null;
            // After scenario recovery, remount the expected surface before
            // dependent mounted actions (do not silently skip the remainder).
            if (reentryGate.takeRestore(step, entersRouteDirectly)) {
              await waitWhilePaused(watchdog);
              assertSessionActive(watchdog);
              await ensureMountedActionRoute(
                step.semanticActionId,
                () => pathnameRef.current,
                watchdog,
                label,
              );
              assertSessionActive(watchdog);
            }
            if (!step.skipReason && entersRouteDirectly) {
              // Independent entries must not retain the prior scenario's
              // product/bank drill stack. Preparation is outside step timings.
              await waitWhilePaused(watchdog);
              assertSessionActive(watchdog);
              await recoverToAudit();
              assertSessionActive(watchdog);
            }
            const recovered = await recordContinuable(
              label,
              (watchdog) => runDeepAuditStep(
                step,
                () => pathnameRef.current,
                monitor,
                watchdog,
                datasetRevision,
              ),
            );
            if (recovered) {
              reentryGate.markRecovered(step);
            } else if (entersRouteDirectly && !step.skipReason && pathMatches(pathnameRef.current, step.expectedPath)) {
              reentryGate.markRouteMounted();
            }
          }
          } finally {
            await restorePassScenarioIfNeeded();
          }
          await recoverToAudit();
        }

        // Collect the exact links encountered during the journeys, plus all
        // available lender detail destinations. Do not silently certify a sample.
        const externalInventory = await prepareExternalLinks({
          details: useStore.getState().details,
          observed: getCapturedExternalAuditLinks(),
        }, 'final');
        externalLinks = externalInventory.links;
        await record({
          id: 'external-link-inventory', label: 'External link coverage', kind: 'data',
          status: useStore.getState().details ? 'pass' : 'warn', durationMs: externalInventory.durationMs,
          metrics: {
            ...externalInventory.metrics,
            executionAttempted: true, uniqueDestinations: externalLinks.length,
            lenderDetailsLoaded: useStore.getState().details != null,
            observedDestinations: getCapturedExternalAuditLinks().length,
            reason: 'Covers official sources, loaded lender details and links rendered during this run. Unloaded lazy sources remain outside this inventory.',
          },
        });
        inventoryFailureEvidence = {};
        const plannedLinkCheckIds = externalLinks.map((_, index) => externalLinkAuditCheckId(index));
        const liveLinks = auditMode === 'live-source';
        const linkTimeoutMs = Math.min(2_500, Math.floor(watchdog.hangTimeoutMs / 3));
        let nextLinkIndex = 0;
        const batchAbort = new AbortController();
        const onLinkAbort = () => batchAbort.abort();
        if (linkAbort.signal.aborted) batchAbort.abort();
        else linkAbort.signal.addEventListener('abort', onLinkAbort, { once: true });
        let workerError: unknown = null;
        let recordChain = Promise.resolve();
        const enqueueLinkRecord = (check: AuditCheck) => {
          // This result finished before cancellation. Drain admitted records even after another worker fails.
          const step = recordChain.then(async () => {
            await record(check, true);
            // Slow native/HTTP checks can consume the watchdog's budget before
            // a full batch accumulates. Flush before admitting another batch.
            if (pendingStoredChecks.length >= 24 || watchdog.remainingMs() <= 2 * linkTimeoutMs) {
              await flushRecordedChecks();
              await yieldToUi();
            }
          });
          recordChain = step.catch(() => {});
          return step;
        };
        updatePerformanceAuditProgress(completed, total, 'Checking external destinations');
        const workerCount = Math.min(liveLinks ? 10 : 1, externalLinks.length);
        const workers = Array.from({ length: workerCount }, async () => {
          try {
            while (!workerError && !batchAbort.signal.aborted && nextLinkIndex < externalLinks.length) {
              await waitWhilePaused(watchdog);
              assertSessionActive(watchdog);
              if (workerError || batchAbort.signal.aborted || nextLinkIndex >= externalLinks.length) break;
              const index = nextLinkIndex++;
              const request = externalLinks[index];
              if (liveLinks) transportGuard.allowExternalUrls([request]);
              const check = await runExternalLinkAuditCheck(request, index, {
                platform: Platform.OS,
                reachability: liveLinks,
                handler: liveLinks || index < FIXED_EXTERNAL_AUDIT_LINKS.length,
                timeoutMs: linkTimeoutMs,
                signal: batchAbort.signal,
              });
              if (!batchAbort.signal.aborted) await enqueueLinkRecord(check);
            }
          } catch (error) {
            workerError ??= error;
            batchAbort.abort();
          }
        });
        try {
          await Promise.allSettled(workers);
          if (workerError) {
            // Preserve the completed portion before propagating a controlled worker failure.
            await flushRecordedChecks();
            throw workerError;
          }
          assertSessionActive(watchdog);
          await flushRecordedChecks();
        } finally {
          linkAbort.signal.removeEventListener('abort', onLinkAbort);
        }

        for (const section of SECTION_ORDER) {
          assertSessionActive(watchdog);
          assertDatasetRevision(datasetRevision);
          updatePerformanceAuditProgress(completed, total, `Benchmarking ${section} data models`);
          await recordContinuable(
            `Benchmarking ${section} data models`,
            (watchdog) => runSectionModelCheck(section, monitor, watchdog),
          );
        }

        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);
        updatePerformanceAuditProgress(completed, total, 'Testing preferences storage');
        await recordContinuable(
          'Testing preferences storage',
          (watchdog) => runStorageCheck(sessionId, monitor, watchdog),
        );

        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);
        updatePerformanceAuditProgress(completed, total, 'Testing log file storage');
        await recordContinuable(
          'Testing log file storage',
          (watchdog) => runFileSystemCheck(sessionId, monitor, watchdog),
        );

        assertSessionActive(watchdog);
        updatePerformanceAuditProgress(completed, total, 'Checking diagnostic log persistence');
        await recordContinuable(
          'Checking diagnostic log persistence',
          (watchdog) => runLogIoCheck(monitor, watchdog),
        );

        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);
        updatePerformanceAuditProgress(completed, total, 'Processing the active rates payload');
        await nextFrame();
        await recordContinuable(
          'Processing the active rates payload',
          (watchdog) => runDataCheck(monitor, watchdog),
        );

        assertSessionActive(watchdog);
        assertDatasetRevision(datasetRevision);
        const dedicatedHandlers: Record<DedicatedPerformanceAuditCheck['checkId'],
          (stepWatchdog: PerformanceAuditInactivityWatchdog) => Promise<AuditCheck>> = {
          [ANDROID_UPDATE_READINESS_AUDIT.checkId]: stepWatchdog => runUpdateReadinessCheck(
            app, monitor, stepWatchdog, auditApkDownloadSnapshot, auditMode, transportGuard, () => pathnameRef.current,
          ),
        };
        for (const owner of dedicatedChecks) {
          updatePerformanceAuditProgress(completed, total, 'Inspecting Android update readiness');
          await recordContinuable(
            'Inspecting Android update readiness',
            dedicatedHandlers[owner.checkId],
          );
          assertSessionActive(watchdog);
          assertDatasetRevision(datasetRevision);
        }

        watchdog.beginFinalization();
        finalizationStartedMs = activeDurationMs();
        refreshEstimate();
        updatePerformanceAuditProgress(completed, total, 'Restoring settings and saved data exactly');
        // The last measured step, and the only one not routed through
        // recordContinuable. Start it in the foreground like the rest.
        await waitWhilePaused(watchdog);
        const restoreStarted = now();
        const restoreStartedPaused = getPerformanceAuditPauseCount();
        const rollbackResult = await retryPerformanceAuditRollback(
          async (attemptNumber) => {
            rollbackAttempts = attemptNumber;
            return await awaitAuditWorkWithTimeout(
              restoreRollback(),
              watchdog,
              attemptNumber === 1
                ? 'Audit state restoration'
                : `Audit state restoration attempt ${attemptNumber}`,
              FINALIZATION_STORE_TIMEOUT_MS,
            );
          },
          3,
          async (attemptNumber) => {
            updatePerformanceAuditProgress(
              completed,
              total,
              attemptNumber === 2
                ? 'Retrying settings and saved data restoration'
                : 'Making a final settings and saved data restoration attempt',
            );
            await waitWhilePaused(watchdog);
            await yieldToUi();
          },
          (cause) => {
            rethrowAuditControl(cause);
            // A deadline can reject before its native storage writes settle.
            // The outer recovery path drains the barrier before restoring again.
            if (mountedMutationBarrier.hasPending) {
              throw cause ?? new PerformanceAuditPendingMutationError('Audit state restoration');
            }
          },
        );
        rollbackAttempts = rollbackResult.attempts;
        // The outcome is reported either way — the state either was restored or
        // was not — but a duration spanning a pause must not become the
        // report's slowest check.
        const restoreInterrupted = getPerformanceAuditPauseCount() !== restoreStartedPaused;
        await record({
          id: 'audit-state-restoration',
          label: 'Audit state rollback and durable verification',
          kind: 'storage',
          status: rollbackResult.restored ? 'pass' : 'fail',
          durationMs: restoreInterrupted ? null : roundMetric(now() - restoreStarted),
          metrics: {
            restored: rollbackResult.restored,
            ...(rollbackResult.recoveredErrors ? { recoveredErrors: rollbackResult.recoveredErrors } : {}),
            ratesSessionRestored,
            attempts: rollbackAttempts,
            ...(restoreInterrupted
              ? {
                interruptedByBackground: true,
                reason: 'The app left the foreground during restoration; timing not reported',
              }
              : {}),
          },
          ...(rollbackResult.error ? {
            error: rollbackResult.error,
            trace: captureAuditTrace('audit state restoration failed'),
          } : {}),
        });
        if (!rollbackOutcome.restored) {
          throw rollbackResult.cause instanceof Error
            ? rollbackResult.cause
            : new Error(
              rollbackResult.error ||
              'Performance audit state was not durably restored after three attempts',
            );
        }
        // Publish the terminal state in the foreground. A terminal run cannot be
        // resumed, so completing while paused would leave the pause set with no
        // AppState listener left to clear it.
        await waitWhilePaused(watchdog);

        environment = {
          ...environment,
          detailsLoaded: useStore.getState().details != null,
          historyLoaded: useStore.getState().historyBanks != null,
          productHistoryLoaded: useStore.getState().productHistory != null,
        };
        auditEnvironment = environment;

        const runTiming = captureAuditRunTiming(startedAt, activeDurationMs);
        const { finishedAt } = runTiming;
        closeAuditApplicationJournal();
        const performanceSummary = summarizePerformanceAudit(checks);
        const journeyChecks = checks.filter((check) => check.kind === 'journey');
        const justifiedSkippedJourneyChecks = journeyChecks.filter((check) =>
          check.status === 'skipped' &&
          (check.metrics.skipClassification === 'terminal-availability' ||
            check.metrics.availabilityEvidence != null)).length;
        const unexpectedSkippedJourneyChecks = journeyChecks.filter((check) =>
          check.status === 'skipped' &&
          check.metrics.skipClassification !== 'terminal-availability' &&
          check.metrics.availabilityEvidence == null).length;
        const unavailableJourneyChecks = journeyChecks.filter(
          (check) => check.metrics.availabilityFailure === true ||
            check.metrics.executionAttempted === false,
        ).length;
        const plannedJourneyChecks = navigationJourneys.length * 2 + plan.passes.reduce(
          (sum, pass) => sum + pass.steps.length,
          0,
        );
        const executedJourneyChecks = journeyChecks.filter(
          (check) => check.status !== 'skipped' &&
            check.metrics.availabilityFailure !== true &&
            check.metrics.executionAttempted === true &&
            check.metrics.actionInvoked === true &&
            check.metrics.actionCompleted === true,
        ).length;
        const plannedCheckIds = [
          ...PERFORMANCE_AUDIT_SETUP_CHECK_IDS,
          'maximum-coverage-profile',
          'external-link-inventory',
          ...plannedLinkCheckIds,
          'runtime-responsiveness',
          ...AUDIT_ENTRY_CHECK_IDS,
          ...navigationJourneys.flatMap((journey) => [
            `journey-${journey.id}-cold`,
            `journey-${journey.id}-warm`,
          ]),
          ...plan.passes.flatMap((pass) => pass.steps.map((step) => `deep-${step.id}`)),
          ...SECTION_ORDER.map((section) => `section-model-${section.toLowerCase()}`),
          'async-storage',
          'file-system',
          'debug-log-io',
          'active-data',
          'manifest-network',
          ...dedicatedChecks.map(owner => owner.checkId),
          'audit-state-restoration',
        ];
        const plannedIdSet = new Set(plannedCheckIds);
        const storedIdCounts = new Map<string, number>();
        for (const check of checks) {
          storedIdCounts.set(check.id, (storedIdCounts.get(check.id) ?? 0) + 1);
        }
        const missingPlannedCheckIds = plannedCheckIds.filter((id) => !storedIdCounts.has(id));
        const duplicateStoredCheckIds = [...storedIdCounts]
          .filter(([, count]) => count > 1)
          .map(([id]) => id);
        const unexpectedStoredCheckIds = [...storedIdCounts.keys()]
          .filter((id) => !plannedIdSet.has(id));
        const appHealth = buildIntegratedAppHealthReport({
          sessionId,
          mode: auditMode,
          startedAt,
          finishedAt,
          state: useStore.getState(),
          appVersion: app.appVersion,
          performanceChecks: checks,
          journeys: navigationJourneys,
          plan,
          network: transportGuard.snapshot(),
          dataSnapshot: auditMode === 'live-source'
            ? liveSourceSnapshot ?? {
              source: 'unavailable',
              core: null,
              manifest: null,
              appVersion: app.appVersion,
              datesIndex: null,
              details: null,
              assets: {},
              quarantine: null,
            }
            : undefined,
        });
        const summary = combineAppHealthPerformanceSummary(performanceSummary, appHealth, checks.length);
        const uxTelemetry = finalizeUxTelemetry();
        const report: PerformanceAuditReport = {
          applicationJournal: auditApplicationJournal(startedAt, finishedAt),
          ...(uxTelemetry ? { uxTelemetry } : {}),
          renderingEvidenceVersion: 2,
          auditEvidenceVersion: 2,
          schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
          sessionId,
          startedAt,
          finishedAt,
          durationMs: runTiming.durationMs,
          wallClockMs: runTiming.wallClockMs,
          app,
          watchdog: {
            hangTimeoutMs: watchdog.hangTimeoutMs,
            storedCheckCount: watchdog.storedCheckCount,
            lastStoredCheckAt,
          },
          environment,
          backgroundWorkWait,
          plan,
          coverage: {
            plannedChecks: total,
            storedChecks: checks.length,
            plannedJourneyChecks,
            executedJourneyChecks,
            justifiedSkippedJourneyChecks,
            unexpectedSkippedJourneyChecks,
            unavailableJourneyChecks,
            coveragePercent: plannedJourneyChecks
              ? roundMetric(
                  (executedJourneyChecks / plannedJourneyChecks) * 100,
                )
              : null,
            attemptedPercent: total
              ? roundMetric(
                  (plannedCheckIds.filter((id) => storedIdCounts.has(id)).length / total) * 100,
                )
              : null,
            missingPlannedCheckIds,
            duplicateStoredCheckIds,
            unexpectedStoredCheckIds,
            excludedUnsafeFacetCount: plan.excludedUnsafeActions.length,
            complete:
              checks.length === total &&
              checks.every((check) => check.status !== 'skipped') &&
              checks.every((check) => check.metrics.availabilityFailure !== true && check.metrics.executionAttempted !== false) &&
              journeyChecks.every((check) =>
                check.metrics.executionAttempted === true &&
                check.metrics.actionInvoked === true &&
                check.metrics.actionCompleted === true,
              ) &&
              missingPlannedCheckIds.length === 0 &&
              duplicateStoredCheckIds.length === 0 &&
              unexpectedStoredCheckIds.length === 0 &&
              maximumProfileResult.check != null &&
              maximumProfileResult.check.status !== 'fail',
          },
          summary,
          checks,
          routeAggregates: aggregateRepeatedJourneys(checks),
          appHealth,
          limitations: [
            `This report applies exactly to app version ${app.appVersion}, build ${app.buildVersion}.`,
            'JavaScript can record its scheduling stack and errors, but a native CPU/GPU sampling profiler is still required for native-thread instruction stacks.',
            'Animation callback gaps are JavaScript requestAnimationFrame timing, not proof of native GPU frame drops.',
            'The first and repeat whole-app scenarios run linearly after maximum-profile asset preparation; they are not process-level or empty-cache cold starts. Every step waits for its exact mounted surface, all required data/list/logo/graphic/layout probes, and a 650ms stable quiet window before advancing.',
            'Every steady-state route also runs a separate push, exact destination settle, router back, and exact audit-origin recovery measurement in both passes. Semantic action checks never publish a synthetic back timing.',
            `The default ${MAXIMUM_PERFORMANCE_AUDIT_PROFILE_ID} profile temporarily enables every safe local feature and all three sections, evaluates already-cached assets, and is covered by the same durable rollback journal as saved data and scenarios. Missing optional assets are reported unavailable without downloading them. Privacy consent, permissions, authentication, app lock and destructive/external actions are not changed.`,
            'Failed journey or benchmark steps are recorded with error evidence; the runner recovers route/state when needed and continues the remaining plan. Cancel requests, hang-watchdog expiry, and mid-run dataset revision changes remain unrecoverable stops.',
            'In-page actions invoke the same registered callbacks as product searches, filters, calculator/projection field updates, optional disclosures, saved comparisons, settings, nested product/lender destinations and chart controls. Android installer, permissions, account, destructive cache, external link and financial-input.edit actions remain explicitly excluded for safety.',
            'Calculator and projection scenarios apply restorable canned parameter sets through registered UI callbacks; encrypted scenario values are restored with the audit rollback journal.',
            'Virtualized product lists prove the complete pinned source/model count and each deterministic viewport they visit; they do not mount every off-screen cell simultaneously.',
            'Section benchmarks time named selector, filter, hierarchy, statistics and ranking phases. Their deliberately synchronous work is recorded but excluded from responsiveness scoring; they do not provide native CPU instruction sampling or React component commit attribution.',
            auditMode === 'local'
              ? 'Local mode validates every inventoried address, checks the native handler for fixed official destinations, and reuses local handler evidence for other destinations when available. HTTP reachability requires Live audit. It records the existing Android download snapshot without contacting a host or launching the installer.'
              : 'Live-source mode permits public payload files, eight exact compiled official CSV destinations for credential-free GETs, and exact approved external destinations for credential-free HEAD checks. Each destination has a 2.5-second check budget. No browser or installer is launched.',
            `The run is pinned to dataset revision ${datasetRevisionLabel(datasetRevision)} and stops only after ${watchdog.hangTimeoutMs}ms without storing another completed check.`,
            auditMode === 'local'
              ? 'Local audit measurements perform no network or clipboard action.'
              : 'The live-source audit may read allowlisted public payload files, the eight compiled official CSV destinations, and the approved link inventory during measurement.',
            uploadLog
              ? 'Public log upload requested after local finalization.'
              : 'Public log upload disabled.',
            'Full retained logs and the complete saved report remain on this device through Debug log → Share full evidence.',
          ],
        };
        const summaryMarker = [
          'PERFORMANCE_AUDIT_SUMMARY',
          `schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION}`,
          `session=${sessionId}`,
          `app_version=${app.appVersion}`,
          `build_version=${app.buildVersion}`,
          `overall=${summary.overall}`,
          `checks=${checks.length + appHealth.summary.total}`,
          `performance_checks=${checks.length}`,
          `health_checks=${appHealth.summary.total}`,
          `pass=${summary.pass}`,
          `warn=${summary.warn}`,
          `fail=${summary.fail}`,
          `executed=${summary.executed}`,
          `justified_skipped=${summary.justifiedSkipped}`,
          `unexpected_skipped=${summary.unexpectedSkipped}`,
          `unavailable=${summary.unavailable}`,
          `coverage_percent=${summary.coveragePercent}`,
          `slowest=${summary.slowestCheckId ?? 'none'}`,
          `slowest_ms=${summary.slowestCheckMs}`,
        ].join(' ');
        let completeReportStored = false;
        try {
          await awaitAuditWorkWithTimeout(
            // Surface each persistence stage and yield the JS thread between
            // them. Serializing and writing a report this size is several
            // hundred milliseconds of synchronous work per step; running them
            // back to back left the progress bar frozen at 100% with no way to
            // tell which step was responsible.
            debugLog.storePerformanceAudit(summaryMarker, report, async (stage) => {
              updatePerformanceAuditProgress(completed, total, stage);
              await yieldToUi();
            }),
            watchdog,
            'Performance report persistence',
            FINALIZATION_STORE_TIMEOUT_MS,
          );
          completeReportStored = true;
        } catch (storeError) {
          const message = formatAuditErrorForLog(storeError);
          debugLog.warn(
            PERFORMANCE_AUDIT_LOG_TAG,
            `complete report persistence verification failed: ${message}`,
          );
          logAuditEvent(app, {
            kind: 'report-fallback',
            schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
            sessionId,
            report,
            storeError: message,
          }, 'warn');
          // A failed or over-budget finalization stage is a failed audit step;
          // publish the partial failure report through the normal fatal path.
          throw storeError;
        }
        updatePerformanceAuditProgress(completed, total, 'Returning to the audit screen');
        try {
          await timeoutAfter(
            recoverToAudit(),
            ROUTE_TIMEOUT_MS,
            'Audit home route recovery',
          );
        } catch (recoveryCaught) {
          debugLog.warn(
            PERFORMANCE_AUDIT_LOG_TAG,
            `post-complete route recovery failed: ${formatAuditErrorForLog(recoveryCaught)}`,
          );
        }
        assertSessionActive(watchdog);
        // Persistence and route recovery above are both slow enough for the
        // user to leave, so re-check here rather than trusting the gate taken
        // before them.
        await waitWhilePaused(watchdog);
        await publishPerformanceAuditAfterFinalization(report, async () => {
          await awaitAuditWorkWithTimeout(
            async () => {
              logAuditEvent(app, {
                kind: 'report',
                schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
                sessionId,
                summary,
                performanceSummary,
                appHealth: toPublicAppHealthReport(appHealth),
                routeAggregates: report.routeAggregates,
                completeReportStored,
              });
              debugLog.info(PERFORMANCE_AUDIT_LOG_TAG, summaryMarker);
              await debugLog.flushToFile();
            },
            watchdog,
            'Final audit log flush',
            FINALIZATION_FLUSH_TIMEOUT_MS,
          );
          await waitWhilePaused(watchdog);
          assertSessionActive(watchdog);
        }, restoreTransportGuard);
        await yieldToUi();

        // All checks, rollback, report storage and final log writes precede
        // sharing. The transport guard is already restored and results remain
        // complete even if upload or clipboard access fails.
        // Reserve sharing's busy state before finally releases the run gate,
        // but let finally release audit resources without awaiting the network.
        startPerformanceAuditLogUpload(uploadLog, {
          sessionId,
          appVersion: app.appVersion,
          buildVersion: app.buildVersion,
          audit: { summaryMarker, report },
        });

      } catch (caught) {
        await drainAuditCatalogue?.();
        // Route recovery/rollback can change loading flags. Preserve failure-time
        // evidence before either starts, including preflight failures with no pin.
        const failedPayloadWork = captureAuditPayloadWork(useStore.getState());
        const failedLogFlush = getDebugLogFlushDiagnostics();
        let recoveryError: string | null = null;
        if (mountedMutationBarrier.hasPending) {
          watchdog.beginFinalization();
          updatePerformanceAuditProgress(completed, total, 'Waiting for the interrupted action before restoring settings');
          mutationRecoveryRequired = !(await mountedMutationBarrier.drain());
        }
        try {
          await recoverToAudit();
        } catch (recoveryCaught) {
          recoveryError = formatAuditError(recoveryCaught);
        }
        // Finish the last rollback attempt before publishing any terminal UI
        // state. A retry from finally could otherwise overwrite edits made
        // after the audit overlay disappears.
        if (!mutationRecoveryRequired && !rollbackOutcome.restored && rollbackSnapshot && rollbackAttempts < 3) {
          try {
            rollbackAttempts += 1;
            const rollbackRetry = await timeoutAfter(
              restoreRollback(),
              5_000,
              'Pre-terminal audit rollback',
            );
            if (rollbackRetry.error) {
              debugLog.error(
                PERFORMANCE_AUDIT_LOG_TAG,
                `audit rollback retained for launch recovery: ${flattenAuditLogText(rollbackRetry.error)}`,
              );
              await timeoutAfter(debugLog.flushToFile(), 5_000, 'Rollback error log flush').catch(() => {});
            }
          } catch (rollbackError) {
            debugLog.error(
              PERFORMANCE_AUDIT_LOG_TAG,
              `audit rollback outcome not yet confirmed: ${formatAuditErrorForLog(rollbackError)}`,
            );
            await timeoutAfter(debugLog.flushToFile(), 5_000, 'Rollback error log flush').catch(() => {});
          }
        }
        // A timed-out native restoration also must finish before terminal UI.
        // Never start another restoration or expose a new run while it can write.
        if (mountedMutationBarrier.hasPending) mutationRecoveryRequired = !(await mountedMutationBarrier.drain());
        if (!mutationRecoveryRequired) restoreRatesUi();
        if (!mutationRecoveryRequired && (caught instanceof AuditCancelledError || getPerformanceAuditState().cancelRequested)) {
          logAuditEvent(app, {
            kind: 'cancelled',
            sessionId,
            completed,
            total,
            hangTimeoutMs: watchdog.hangTimeoutMs,
            storedCheckCount: watchdog.storedCheckCount,
            lastStoredCheckAt,
            trace: formatAuditErrorForLog(caught),
            recoveryError: recoveryError ? flattenAuditLogText(recoveryError) : null,
            rollbackRestored: rollbackOutcome.restored,
            rollbackStatus: rollbackOutcome.status,
            rollbackError: rollbackOutcome.result?.error ?? null,
            payloadWork: failedPayloadWork,
          }, 'warn');
          await timeoutAfter(debugLog.flushToFile(), 5_000, 'Cancellation log flush').catch(() => {});
          restoreTransportGuard();
          markPerformanceAuditCancelled();
        } else {
          const error = [
            formatAuditError(caught),
            ...(mutationRecoveryRequired ? ['An interrupted action is still pending. The restoration journal has been retained. Close and reopen the app to recover before starting another audit.'] : []),
            ...(recoveryError ? [`Route recovery failed: ${recoveryError}`] : []),
            ...(rollbackOutcome.result?.error ? [`Rollback failed: ${rollbackOutcome.result.error}`] : []),
          ].join('\n');
          const readinessSnapshot = performanceAuditReadinessRegistry.snapshot();
          const failedCheck: AuditCheck = {
            id: setupFailure.check?.id ?? `fatal-${completed + 1}`,
            label: setupFailure.check?.label ?? (getPerformanceAuditState().progress.label || 'Performance audit fatal error'),
            kind: setupFailure.check?.kind ?? 'runtime',
            status: 'fail',
            durationMs: setupFailure.check?.durationMs ?? null,
            metrics: {
              backgroundWorkWaitMs: backgroundWorkWait?.elapsedMs ?? null,
              backgroundWorkDetail: backgroundWorkWait ? describeAuditBackgroundWork(backgroundWorkWait) : null,
              ...inventoryFailureEvidence,
              ...setupFailure.check?.metrics,
              ...auditDatasetFailureMetrics(caught),
              completedBeforeFailure: completed,
              ...(caught instanceof AuditEvidenceCapacityError ? {
                evidenceCapacityExceeded: true, evidenceCapacityLimitBytes: caught.limitBytes,
              } : {}),
              recoveryRequired: mutationRecoveryRequired,
              rollbackRestored: rollbackOutcome.restored,
              rollbackStatus: rollbackOutcome.status,
              logFlushStage: failedLogFlush.stage,
              logFlushStageMs: roundMetric(failedLogFlush.stageMs),
              logFlushActiveMs: roundMetric(failedLogFlush.activeMs),
              logFlushLastMs: roundMetric(failedLogFlush.lastFlushMs),
              logFlushLastFailedStage: failedLogFlush.lastFailedStage,
              logNativeAppendAvailable: failedLogFlush.nativeAppendAvailable,
              logAppendAttempts: failedLogFlush.appendAttempts,
              logAppendBytes: failedLogFlush.appendBytes,
              logRewriteAttempts: failedLogFlush.rewriteAttempts,
              logRewriteBytes: failedLogFlush.rewriteBytes,
              logFileBytes: failedLogFlush.fileBytes,
              logQueuedLines: failedLogFlush.queuedLines,
              plannedChecks: total,
              executionAttempted: setupFailure.check?.metrics.executionAttempted ?? false,
              currentPath: pathnameRef.current,
              payloadWorkCapturedAt: failedPayloadWork.capturedAt,
              payloadWorkActive: failedPayloadWork.activeWork.join(' | ') || null,
              refreshing: failedPayloadWork.refreshing,
              postRefreshWarming: failedPayloadWork.postRefreshWarming,
              bankRateHistoryLoading: failedPayloadWork.bankRateHistoryLoading,
              detailsLoading: failedPayloadWork.detailsLoading,
              currentDatasetRevision: datasetRevisionLabel(failedPayloadWork.revision),
              currentPayloadRevision: failedPayloadWork.revision.payloadRevision,
              currentBundleSha: failedPayloadWork.revision.bundleSha,
              datasetRevision: activeDatasetRevision
                ? datasetRevisionLabel(activeDatasetRevision)
                : null,
              readinessBlockers: readinessSnapshot.blockers
                .map((blocker) => blocker.message)
                .join(' | ') || null,
            },
            error,
            trace: captureAuditTrace('performance audit stopped before later steps'),
            diagnostic: caught instanceof AuditEvidenceCapacityError ? undefined : captureAuditDiagnostic(readinessSnapshot, 'check'),
          };
          checks.push(failedCheck);
          logAuditCheck(app, sessionId, failedCheck);
          debugLog.error(
            PERFORMANCE_AUDIT_LOG_TAG,
            [
              'PERFORMANCE_AUDIT_FAILURE',
              `session=${sessionId}`,
              `completed=${completed}`,
              `planned=${total}`,
              `path=${flattenAuditLogText(pathnameRef.current)}`,
              `error=${formatAuditErrorForLog(caught)}`,
              `recoveryError=${recoveryError ? flattenAuditLogText(recoveryError) : ''}`,
              `captureTrace=${flattenAuditLogText(failedCheck.trace ?? '')}`,
            ].join(' '),
          );
          logAuditEvent(app, {
            kind: 'fatal',
            sessionId,
            hangTimeoutMs: watchdog.hangTimeoutMs,
            storedCheckCount: watchdog.storedCheckCount,
            lastStoredCheckAt,
            error: flattenAuditLogText(error),
            payloadWork: failedPayloadWork,
            failedCheck: compactAuditCheckForLog({
              ...failedCheck,
              error: failedCheck.error ? flattenAuditLogText(failedCheck.error) : null,
              trace: failedCheck.trace ? flattenAuditLogText(failedCheck.trace) : null,
            }),
            readiness: {
              ready: readinessSnapshot.ready,
              blockers: readinessSnapshot.blockers.map((blocker) => omitNullishDeep({
                code: blocker.code,
                surfaceId: blocker.surfaceId,
                probeId: blocker.probeId,
                message: blocker.message,
              })),
              surfaces: readinessSnapshot.surfaces.map((surface) => ({
                id: surface.id,
                routeKey: surface.routeKey,
                lastCompletedAction: surface.lastCompletedAction,
                actionRevision: surface.actionRevision,
                actions: surface.actions,
                pendingProbes: surface.probes
                  .filter((probe) => probe.status !== 'ready')
                  .map((probe) => `${probe.id}:${probe.status}`),
              })),
            },
            // Ids + timing only — full metrics already logged per check line.
            priorFailures: checks
              .filter((entry) => (
                entry !== failedCheck &&
                (entry.status === 'fail' || entry.status === 'warn')
              ))
              .map((entry) => ({
                id: entry.id,
                status: entry.status,
                durationMs: entry.durationMs,
                maxEventLoopLagMs: entry.metrics.maxEventLoopLagMs ?? undefined,
                maxFrameGapMs: entry.metrics.maxFrameGapMs ?? undefined,
              })),
          }, 'error');
          const runTiming = captureAuditRunTiming(startedAt, activeDurationMs);
          const { finishedAt } = runTiming;
          closeAuditApplicationJournal();
          const partialHealth = buildPartialAppHealthReport({
            sessionId, mode: auditMode, startedAt, finishedAt,
            capturedData: capturedHealthData,
            performanceChecks: checks.slice(0, completed), journeys: navigationJourneys, plan,
            network: transportGuard.snapshot(),
          });
          const partialSummary = combineAppHealthPerformanceSummary(
            summarizePartialPerformanceAudit(checks, total, completed), partialHealth, total,
          );
          const partialUxTelemetry = finalizeUxTelemetry();
          const partialReport: PerformanceAuditReport = {
            applicationJournal: auditApplicationJournal(startedAt, finishedAt),
            ...(partialUxTelemetry ? { uxTelemetry: partialUxTelemetry } : {}),
            renderingEvidenceVersion: 2,
            auditEvidenceVersion: 2,
            schemaVersion: PERFORMANCE_AUDIT_SCHEMA_VERSION,
            sessionId,
            startedAt,
            finishedAt,
            durationMs: runTiming.durationMs,
            wallClockMs: runTiming.wallClockMs,
            app,
            watchdog: {
              hangTimeoutMs: watchdog.hangTimeoutMs,
              storedCheckCount: watchdog.storedCheckCount,
              lastStoredCheckAt,
            },
            environment: auditEnvironment ?? fallbackEnvironment(
              app,
              dimensions.width,
              dimensions.height,
              dimensions.fontScale,
            ),
            plan,
            backgroundWorkWait,
            summary: partialSummary,
            checks,
            routeAggregates: aggregateRepeatedJourneys(checks),
            appHealth: partialHealth,
            limitations: [
              uploadLog ? 'Public log upload requested after local finalization.' : 'Public log upload disabled.',
              `This is a structured partial schema-v${PERFORMANCE_AUDIT_SCHEMA_VERSION} report for an unrecoverable stop (cancel, hang watchdog, dataset revision change, or setup/teardown failure). Per-step journey failures no longer abort the plan; those produce a complete report with aggregated fail/warn checks.`,
              `Unrecoverable failure occurred after ${completed} of ${total} planned durable checks.`,
              `The report applies to app version ${app.appVersion}, build ${app.buildVersion}.`,
            ],
          };
          const partialMarker = [
            'PERFORMANCE_AUDIT_SUMMARY',
            `schema=${PERFORMANCE_AUDIT_SCHEMA_VERSION}`,
            `session=${sessionId}`,
            `app_version=${app.appVersion}`,
            `build_version=${app.buildVersion}`,
            'partial=true',
            `overall=${partialSummary.overall}`,
            `checks=${checks.length + partialHealth.summary.total}`,
            `performance_checks=${checks.length}`,
            `health_checks=${partialHealth.summary.total}`,
            `pass=${partialSummary.pass}`,
            `warn=${partialSummary.warn}`,
            `fail=${partialSummary.fail}`,
            `executed=${partialSummary.executed}`,
            `stored=${completed}`,
            `planned=${total}`,
            `coverage_percent=${partialSummary.coveragePercent}`,
            `slowest=${partialSummary.slowestCheckId ?? 'none'}`,
            `slowest_ms=${partialSummary.slowestCheckMs}`,
          ].join(' ');
          let partialStoreError: string | null = null;
          try {
            await timeoutAfter(
              debugLog.storePerformanceAudit(partialMarker, partialReport),
              10_000,
              'Partial report persistence',
            );
          } catch (partialCaught) {
            partialStoreError = formatAuditError(partialCaught);
            debugLog.error(
              PERFORMANCE_AUDIT_LOG_TAG,
              `partial report persistence failed: ${formatAuditErrorForLog(partialCaught)}`,
            );
          }
          await timeoutAfter(debugLog.flushToFile(), 5_000, 'Fatal log flush').catch(() => {});
          restoreTransportGuard();
          failPerformanceAudit([
            error,
            ...(partialStoreError ? [`Partial report storage failed: ${partialStoreError}`] : []),
          ].join('\n'), mutationRecoveryRequired, partialReport);
          startPerformanceAuditLogUpload(uploadLog, {
            sessionId,
            appVersion: app.appVersion,
            buildVersion: app.buildVersion,
            audit: { summaryMarker: partialMarker, report: partialReport },
          });
        }
      } finally {
        finalizeUxTelemetry();
        await drainAuditCatalogue?.();
        if (!mutationRecoveryRequired) restoreRatesUi();
        setPassiveAuditPaused(mutationRecoveryRequired);
        wakeLockSubscription.current?.remove();
        restoreTransportGuard();
        unsubscribePause();
        clearInterval(estimateTimer);
        unsubscribeRunElapsed();
        if (readinessCapture) performanceAuditReadinessRegistry.endCapture(readinessCapture);
        linkAbort.abort();
        endExternalLinkCapture(linkCapture);
        try {
          monitor.stop();
        } catch {
          // Best effort; always continue to native keep-awake cleanup.
        }
        try {
          await timeoutAfter(
            wakeLock.release(),
            5_000,
            'Keep-awake release',
          );
        } catch {
          // Best effort; always release the JS running guard below.
        }
        releaseRun();
      }
    };

    void execute();
  }, [
    claimRun,
    dimensions.fontScale,
    dimensions.height,
    dimensions.width,
    navigation,
    releaseCount,
    releaseRun,
    state.hangTimeoutMs,
    state.sessionId,
    state.startedAt,
    state.auditMode,
    state.uploadLog,
    state.status,
    uploadBusy,
  ]);

  useEffect(() => {
    if (state.status !== 'queued' && state.status !== 'running') return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      cancelPerformanceAudit();
      return true;
    });
    return () => subscription.remove();
  }, [state.status]);

  useEffect(() => {
    const tracking = state.status === 'queued' || state.status === 'running';
    if (!tracking) return;
    // Leaving the app suspends the run rather than discarding it. Route timing,
    // mounted-surface readiness and animation callback gaps do not exist once
    // Android stops committing frames, so the audit waits for the foreground
    // instead of recording a backgrounded process.
    const applyAppState = (nextState: string) => {
      if (nextState === 'active') {
        if (getPerformanceAuditState().paused) {
          debugLog.info(PERFORMANCE_AUDIT_LOG_TAG, 'audit resumed on returning to the foreground');
        }
        resumePerformanceAudit('system');
        return;
      }
      if (!getPerformanceAuditState().paused) {
        debugLog.info(
          PERFORMANCE_AUDIT_LOG_TAG,
          `audit paused because app state changed to ${nextState}`,
        );
      }
      pausePerformanceAudit('system');
    };
    const subscription = AppState.addEventListener('change', (nextState) => {
      applyAppState(nextState);
    });
    // The app may already have backgrounded between the audit state update
    // and this effect subscribing, in which case no future transition fires.
    if (AppState.currentState != null) applyAppState(AppState.currentState);
    return () => {
      subscription.remove();
      // Never leave a pause set with no listener to clear it. A dependency
      // change re-subscribes immediately and re-applies the current state.
      resumePerformanceAudit();
    };
  }, [state.status]);

  return <PerformanceAuditOverlay state={state} />;
}
