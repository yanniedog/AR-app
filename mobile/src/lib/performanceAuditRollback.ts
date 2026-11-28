import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

import type { AppState } from '../data/storeTypes';
import { normalizeSavedRates } from '../data/savedRates';
import { normalizeProductSubscriptionIds } from '../data/subscriptions';
import {
  clearTrackedRatesAuditRollbackSecure,
  loadTrackedRatesAuditRollbackSecure,
  normalizeTrackedRates,
  queueTrackedRatesSecureSave,
  saveTrackedRatesAuditRollbackSecure,
} from '../data/trackedRates';
import {
  normalizeUserRateScenario,
  type UserRateScenario,
} from '../data/userRateScenario';
import {
  captureUserRateScenarioForAudit,
  ensureUserRateScenarioLoaded,
  restoreUserRateScenarioForAudit,
} from '../hooks/useUserRateScenario';
import { ForegroundElapsed, subscribePerformanceAudit } from './performanceAudit';
import { SECURE_STORE_KEYS } from './secureStoreKey';
import {
  deleteSecureStoreValue,
  readSecureStoreValue,
  writeSecureStoreValue,
} from './secureStoreValue';

export const PERFORMANCE_AUDIT_ROLLBACK_KEY = '@ar/performance-audit/rollback-v1';
/** Encrypted companion for calculator/projection inputs; never written to AsyncStorage. */
export const PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY =
  SECURE_STORE_KEYS.performanceAuditRollbackScenario;
const PERSISTED_STORE_KEY = 'ar-rates';
const ROLLBACK_SCHEMA_VERSION = 1 as const;
const PERSISTENCE_TIMEOUT_MS = 3_000;

export interface PerformanceAuditUserSnapshot {
  prefs: AppState['prefs'];
  savedRates: AppState['savedRates'];
  trackedRates: AppState['trackedRates'];
  favorites: AppState['favorites'];
  subscriptions: AppState['subscriptions'];
  activeSection: AppState['activeSection'];
  /** Calculator/projection scenario held in memory / SecureStore; never persisted in AsyncStorage. */
  userRateScenario: UserRateScenario | null;
}

interface PerformanceAuditRollbackJournal {
  schemaVersion: typeof ROLLBACK_SCHEMA_VERSION;
  startedAt: string;
  snapshot: PerformanceAuditUserSnapshot;
}

/** AsyncStorage shape: private scenario and tracked metadata are omitted. */
interface PersistedRollbackJournal {
  schemaVersion: typeof ROLLBACK_SCHEMA_VERSION;
  startedAt: string;
  snapshot: Omit<PerformanceAuditUserSnapshot, 'userRateScenario' | 'trackedRates'> & {
    userRateScenario: null;
    userRateScenarioCaptured: boolean;
    trackedRatesCaptured: boolean;
  };
}

export interface PerformanceAuditRollbackStore {
  getState: () => AppState;
  setState: (next: Partial<AppState>) => void;
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function capturePerformanceAuditUserSnapshot(
  state: Pick<AppState, 'prefs' | 'savedRates' | 'trackedRates' | 'favorites' | 'subscriptions' | 'activeSection'>,
  userRateScenario: UserRateScenario | null = captureUserRateScenarioForAudit(),
): PerformanceAuditUserSnapshot {
  return clone({
    prefs: state.prefs,
    savedRates: state.savedRates,
    trackedRates: state.trackedRates,
    favorites: state.favorites,
    subscriptions: state.subscriptions,
    activeSection: state.activeSection,
    userRateScenario,
  });
}

export function performanceAuditSnapshotFingerprint(
  snapshot: PerformanceAuditUserSnapshot,
): string {
  return JSON.stringify(snapshot);
}

function toPersistedJournal(journal: PerformanceAuditRollbackJournal): PersistedRollbackJournal {
  return {
    schemaVersion: journal.schemaVersion,
    startedAt: journal.startedAt,
    snapshot: {
      prefs: journal.snapshot.prefs,
      savedRates: journal.snapshot.savedRates,
      favorites: journal.snapshot.favorites,
      subscriptions: journal.snapshot.subscriptions,
      activeSection: journal.snapshot.activeSection,
      userRateScenario: null,
      userRateScenarioCaptured: journal.snapshot.userRateScenario != null,
      trackedRatesCaptured: journal.snapshot.trackedRates.some((item) => !!item.relevantDate),
    },
  };
}

async function persistRollbackScenario(scenario: UserRateScenario | null): Promise<void> {
  if (Platform.OS === 'web') return;
  if (!scenario) {
    try {
      await deleteSecureStoreValue(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY);
    } catch {
      // Missing key is fine during cleanup.
    }
    return;
  }
  try {
    await writeSecureStoreValue(
      PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY,
      JSON.stringify(normalizeUserRateScenario(scenario)),
    );
  } catch (error) {
    throw new Error(
      `Performance audit rollback scenario could not be stored securely: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

async function loadRollbackScenario(): Promise<UserRateScenario | null> {
  if (Platform.OS === 'web') return null;
  try {
    const raw = await readSecureStoreValue(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY);
    return raw ? normalizeUserRateScenario(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

async function clearRollbackArtifacts(): Promise<void> {
  await persistRollbackScenario(null);
  await clearTrackedRatesAuditRollbackSecure();
  await AsyncStorage.removeItem(PERFORMANCE_AUDIT_ROLLBACK_KEY);
}

function parseJournal(raw: string | null): {
  journal: PerformanceAuditRollbackJournal;
  legacyScenario: UserRateScenario | null;
  captured: boolean;
  trackedRatesCaptured: boolean;
} | null {
  if (!raw) return null;
  try {
    const journal = JSON.parse(raw) as Partial<PersistedRollbackJournal> & {
      snapshot?: Partial<PerformanceAuditUserSnapshot> & {
        userRateScenarioCaptured?: boolean;
        trackedRatesCaptured?: boolean;
      };
    };
    const snapshot = journal.snapshot;
    if (
      journal.schemaVersion !== ROLLBACK_SCHEMA_VERSION ||
      typeof journal.startedAt !== 'string' ||
      !snapshot ||
      !snapshot.prefs ||
      !Array.isArray(snapshot.savedRates) ||
      !Array.isArray(snapshot.favorites) ||
      !Array.isArray(snapshot.subscriptions) ||
      typeof snapshot.activeSection !== 'string'
    ) {
      return null;
    }
    const legacyScenario = snapshot.userRateScenario ?? null;
    const savedRates = normalizeSavedRates(snapshot.savedRates);
    return {
      journal: {
        schemaVersion: ROLLBACK_SCHEMA_VERSION,
        startedAt: journal.startedAt,
        snapshot: {
          prefs: snapshot.prefs,
          savedRates,
          // Loaded from the private companion after this public journal parses.
          trackedRates: normalizeTrackedRates(undefined, savedRates),
          favorites: snapshot.favorites,
          subscriptions: normalizeProductSubscriptionIds(snapshot.subscriptions),
          activeSection: snapshot.activeSection,
          userRateScenario: null,
        },
      },
      legacyScenario,
      captured: snapshot.userRateScenarioCaptured === true || legacyScenario != null,
      trackedRatesCaptured: snapshot.trackedRatesCaptured === true,
    };
  } catch {
    return null;
  }
}

async function readRollbackJournal(): Promise<PerformanceAuditRollbackJournal | null> {
  const parsed = parseJournal(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY));
  if (!parsed) return null;
  const secureScenario = await loadRollbackScenario();
  const trackedRates = await loadTrackedRatesAuditRollbackSecure(parsed.journal.snapshot.savedRates);
  const userRateScenario = secureScenario ?? parsed.legacyScenario ?? null;
  if (parsed.captured && !userRateScenario) {
    throw new Error(
      'Performance audit rollback scenario is missing from SecureStore; journal retained for recovery',
    );
  }
  if (parsed.trackedRatesCaptured && !trackedRates.some((item) => !!item.relevantDate)) {
    throw new Error(
      'Performance audit rollback tracked-rate metadata is missing from SecureStore; journal retained for recovery',
    );
  }
  return {
    ...parsed.journal,
    snapshot: {
      ...parsed.journal.snapshot,
      trackedRates,
      userRateScenario,
    },
  };
}

export async function beginPerformanceAuditRollback(
  store: PerformanceAuditRollbackStore,
): Promise<PerformanceAuditUserSnapshot> {
  const stale = await readRollbackJournal();
  if (stale) {
    await restoreSnapshot(store, stale.snapshot);
  }
  await ensureUserRateScenarioLoaded().catch(() => undefined);
  const snapshot = capturePerformanceAuditUserSnapshot(store.getState());
  const journal: PerformanceAuditRollbackJournal = {
    schemaVersion: ROLLBACK_SCHEMA_VERSION,
    startedAt: new Date().toISOString(),
    snapshot,
  };
  await saveTrackedRatesAuditRollbackSecure(snapshot.trackedRates);
  await persistRollbackScenario(snapshot.userRateScenario);
  await AsyncStorage.setItem(
    PERFORMANCE_AUDIT_ROLLBACK_KEY,
    JSON.stringify(toPersistedJournal(journal)),
  );
  return snapshot;
}

function persistedSnapshot(raw: string | null): PerformanceAuditUserSnapshot | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { state?: Partial<AppState> };
    const state = parsed.state;
    if (!state?.prefs) return null;
    return capturePerformanceAuditUserSnapshot({
      prefs: state.prefs as AppState['prefs'],
      savedRates: state.savedRates ?? [],
      // Private metadata is intentionally absent from Zustand's AsyncStorage record.
      trackedRates: normalizeTrackedRates(undefined, state.savedRates ?? []),
      favorites: state.favorites ?? [],
      subscriptions: state.subscriptions ?? [],
      activeSection: state.activeSection ?? state.prefs.defaultSection,
    }, null);
  } catch {
    return null;
  }
}

function persistedComparable(snapshot: PerformanceAuditUserSnapshot): unknown {
  const { calc: _calc, diagnosticsEnabled: _legacy, rateIntelligencePro: _pro, ...prefs } = snapshot.prefs;
  return {
    prefs,
    savedRates: snapshot.savedRates,
    favorites: snapshot.favorites,
    subscriptions: snapshot.subscriptions,
    activeSection: snapshot.activeSection,
  };
}

async function waitForPersistence(snapshot: PerformanceAuditUserSnapshot): Promise<void> {
  const expected = JSON.stringify(persistedComparable(snapshot));
  // Three seconds of the app actually running, not three seconds of wall clock.
  // Android suspends the JS thread when the app leaves the foreground, so a
  // wall-clock deadline could expire during a pause and fail a completed audit
  // before this loop ever got to re-check whether Zustand had persisted.
  const elapsed = new ForegroundElapsed();
  const unsubscribe = subscribePerformanceAudit(() => elapsed.accrue());
  try {
    for (;;) {
      const stored = persistedSnapshot(await AsyncStorage.getItem(PERSISTED_STORE_KEY));
      if (stored && JSON.stringify(persistedComparable(stored)) === expected) return;
      elapsed.accrue();
      if (elapsed.foregroundMs >= PERSISTENCE_TIMEOUT_MS) break;
      await new Promise((resolve) => setTimeout(resolve, 25));
      elapsed.accrue();
    }
  } finally {
    unsubscribe();
  }
  throw new Error('Performance audit state restoration was not durably persisted');
}

async function restoreSnapshot(
  store: PerformanceAuditRollbackStore,
  snapshot: PerformanceAuditUserSnapshot,
): Promise<void> {
  const restored = clone(snapshot);
  restored.savedRates = normalizeSavedRates(restored.savedRates);
  restored.subscriptions = normalizeProductSubscriptionIds(restored.subscriptions);
  restored.trackedRates = normalizeTrackedRates(restored.trackedRates, restored.savedRates);
  // Complete the private write before changing the public saved references so
  // process death cannot strand an exact tier without its date metadata.
  await queueTrackedRatesSecureSave(restored.trackedRates);
  store.setState({
    prefs: restored.prefs,
    savedRates: restored.savedRates,
    trackedRates: restored.trackedRates,
    favorites: restored.favorites,
    subscriptions: restored.subscriptions,
    activeSection: restored.activeSection,
  });
  if (restored.userRateScenario) {
    await restoreUserRateScenarioForAudit(restored.userRateScenario);
  }
  const actual = capturePerformanceAuditUserSnapshot(
    store.getState(),
    restored.userRateScenario ? captureUserRateScenarioForAudit() : null,
  );
  if (
    performanceAuditSnapshotFingerprint({
      ...actual,
      userRateScenario: restored.userRateScenario ? actual.userRateScenario : null,
    }) !== performanceAuditSnapshotFingerprint(restored)
  ) {
    throw new Error('Performance audit state restoration did not match the captured snapshot');
  }
  await waitForPersistence(restored);
}

export interface PerformanceAuditRollbackRestoreResult {
  restored: boolean;
  error?: string;
  cause?: unknown;
}

/** Keep the real write outcome even when a caller's timeout wins the race. */
export class PerformanceAuditRollbackOutcome {
  private attempt = 0;
  private latest: PerformanceAuditRollbackRestoreResult | null = null;

  get result(): PerformanceAuditRollbackRestoreResult | null { return this.latest; }
  get restored(): boolean { return this.latest?.restored === true; }
  get status(): 'not-attempted' | 'pending' | 'restored' | 'failed' {
    if (!this.attempt) return 'not-attempted';
    return this.latest == null ? 'pending' : this.latest.restored ? 'restored' : 'failed';
  }

  track(operation: Promise<PerformanceAuditRollbackRestoreResult>): Promise<PerformanceAuditRollbackRestoreResult> {
    const attempt = ++this.attempt;
    this.latest = null;
    return operation.then((result) => {
      if (attempt === this.attempt) this.latest = result;
      return result;
    }, (cause: unknown) => {
      if (attempt === this.attempt) {
        this.latest = { restored: false, cause, error: cause instanceof Error ? cause.message : String(cause) };
      }
      throw cause;
    });
  }
}

export interface PerformanceAuditRollbackAttemptsResult
  extends PerformanceAuditRollbackRestoreResult {
  attempts: number;
  recoveredErrors?: string;
}

/** Retry soft restoration failures while retaining every failure for the report. */
export async function retryPerformanceAuditRollback(
  attempt: (attemptNumber: number) => Promise<PerformanceAuditRollbackRestoreResult>,
  maxAttempts = 3,
  beforeRetry?: (attemptNumber: number) => void | Promise<void>,
  rethrowTerminalFailure?: (cause: unknown) => void,
): Promise<PerformanceAuditRollbackAttemptsResult> {
  const normalizedMaxAttempts = Number.isFinite(maxAttempts) ? maxAttempts : 3;
  const limit = Math.max(1, Math.floor(normalizedMaxAttempts));
  const errors: string[] = [];
  let latest: PerformanceAuditRollbackRestoreResult = { restored: false };
  for (let attemptNumber = 1; attemptNumber <= limit; attemptNumber += 1) {
    if (attemptNumber > 1) await beforeRetry?.(attemptNumber);
    try {
      latest = await attempt(attemptNumber);
    } catch (cause) {
      latest = {
        restored: false,
        error: cause instanceof Error ? cause.message : String(cause),
        cause,
      };
    }
    if (latest.restored) {
      return { ...latest, attempts: attemptNumber,
        ...(errors.length ? { recoveredErrors: errors.join('\nRetry: ') } : {}) };
    }
    rethrowTerminalFailure?.(latest.cause);
    if (latest.error) errors.push(latest.error);
  }
  return {
    ...latest,
    restored: false,
    attempts: limit,
    ...(errors.length ? { error: errors.join('\nRetry: ') } : {}),
  };
}

export async function restorePerformanceAuditRollback(
  store: PerformanceAuditRollbackStore,
  fallback?: PerformanceAuditUserSnapshot,
): Promise<boolean> {
  const result = await tryRestorePerformanceAuditRollback(store, fallback);
  if (!result.restored && result.error) {
    throw result.cause instanceof Error ? result.cause : new Error(result.error);
  }
  return result.restored;
}

/** Soft-fail wrapper for audit teardown — SecureStore/persistence errors must not crash the app. */
export async function tryRestorePerformanceAuditRollback(
  store: PerformanceAuditRollbackStore,
  fallback?: PerformanceAuditUserSnapshot,
): Promise<PerformanceAuditRollbackRestoreResult> {
  try {
    const journal = await readRollbackJournal();
    if (!journal && !fallback) return { restored: false };
    const snapshot: PerformanceAuditUserSnapshot = {
      ...(journal?.snapshot ?? fallback!),
      userRateScenario:
        journal?.snapshot.userRateScenario
        ?? fallback?.userRateScenario
        ?? null,
    };
    await restoreSnapshot(store, snapshot);
    await clearRollbackArtifacts();
    return { restored: true };
  } catch (error) {
    const message = error instanceof Error
      ? error.stack ?? `${error.name}: ${error.message}`
      : String(error);
    return { restored: false, error: message, cause: error };
  }
}

export async function recoverInterruptedPerformanceAudit(
  store: PerformanceAuditRollbackStore,
): Promise<boolean> {
  const first = await tryRestorePerformanceAuditRollback(store);
  // Ordinary launches without a journal should not wait or write anything.
  if (!first.error) return first.restored;
  const result = await retryPerformanceAuditRollback(
    (attempt) => attempt === 1
      ? Promise.resolve(first)
      : tryRestorePerformanceAuditRollback(store),
    3,
    () => new Promise((resolve) => setTimeout(resolve, 150)),
  );
  if (!result.restored) {
    // Keep the journal on every failed attempt and preserve each write error.
    throw new Error(result.error ?? 'Interrupted audit state restoration failed');
  }
  return true;
}
