import { useEffect, useSyncExternalStore } from 'react';
import { AppState } from 'react-native';
import { startFreshCustomerProfile, subscribeCustomerProfile } from '../data/customerProfileStorage';

import {
  consumeUserRateScenarioRecoveryWarning,
  loadUserRateScenario,
  normalizeUserRateScenario,
  mergeScenarioChanges,
  saveUserRateScenario,
  type UserRateScenario,
} from '../data/userRateScenario';

export type ScenarioStorageStatus = 'idle' | 'loading' | 'ready' | 'error';
export type ScenarioSaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export interface UserRateScenarioSnapshot {
  scenario: UserRateScenario;
  storageStatus: ScenarioStorageStatus;
  saveStatus: ScenarioSaveStatus;
  error: string | null;
  warning: string | null;
}

const listeners = new Set<() => void>();
let snapshot: UserRateScenarioSnapshot = {
  scenario: normalizeUserRateScenario(undefined),
  storageStatus: 'idle',
  saveStatus: 'idle',
  error: null,
  warning: null,
};
let loadPromise: Promise<void> | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
let writeChain: Promise<void> = Promise.resolve();
let revision = 0;
let enqueuedRevision = 0;
let persistedRevision = 0;
let persistedScenario = snapshot.scenario;
const SCENARIO_SAVE_DEBOUNCE_MS = 200;

function emit(next: Partial<UserRateScenarioSnapshot>): void {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): UserRateScenarioSnapshot {
  return snapshot;
}
subscribeCustomerProfile(profile => {
  if (!profile.inputState || snapshot.storageStatus !== 'ready') return;
  const incoming = normalizeUserRateScenario(profile.inputState.scenario);
  const scenario = revision === persistedRevision ? incoming : mergeScenarioChanges(incoming, persistedScenario, snapshot.scenario);
  persistedScenario = incoming;
  emit({ scenario });
});

export function ensureUserRateScenarioLoaded(): Promise<void> {
  if (snapshot.storageStatus === 'ready') return Promise.resolve();
  if (loadPromise) return loadPromise;
  emit({ storageStatus: 'loading', error: null, warning: null });
  loadPromise = loadUserRateScenario()
    .then((scenario) => {
      persistedScenario = scenario;
      revision = 0;
      enqueuedRevision = 0;
      persistedRevision = 0;
      emit({
        scenario,
        storageStatus: 'ready',
        saveStatus: 'idle',
        error: null,
        warning: consumeUserRateScenarioRecoveryWarning(),
      });
    })
    .catch((error) => {
      enqueuedRevision = persistedRevision;
      emit({
        storageStatus: 'error',
        error: error instanceof Error ? error.message : String(error),
        warning: null,
      });
    })
    .finally(() => {
      loadPromise = null;
    });
  return loadPromise;
}

/**
 * The user's explicit recovery from an unreadable saved scenario: set the stored copy
 * aside (never delete it), start from empty inputs, then load as normal. Only offered
 * while loading has failed; a failure leaves the error state and the stored bytes as
 * they were.
 */
export async function startFreshUserRateScenario(): Promise<boolean> {
  if (snapshot.storageStatus !== 'error') return false;
  try {
    await startFreshCustomerProfile();
  } catch (error) {
    emit({ error: error instanceof Error ? error.message : String(error) });
    return false;
  }
  await ensureUserRateScenarioLoaded();
  return getSnapshot().storageStatus === 'ready';
}

function enqueueLatestScenario(): Promise<void> {
  if (revision <= enqueuedRevision || snapshot.storageStatus !== 'ready') return writeChain;
  const queuedRevision = revision;
  const queuedScenario = snapshot.scenario;
  const queuedBase = persistedScenario;
  enqueuedRevision = queuedRevision;
  emit({ saveStatus: 'saving', error: null });
  writeChain = writeChain
    .catch(() => undefined)
    .then(() => saveUserRateScenario(queuedScenario, queuedBase))
    .then(() => {
      persistedRevision = Math.max(persistedRevision, queuedRevision);
      if (persistedRevision === revision) emit({ saveStatus: 'saved', error: null });
    })
    .catch((error) => {
      enqueuedRevision = persistedRevision;
      emit({
        saveStatus: 'error',
        error: error instanceof Error ? error.message : String(error),
      });
    });
  return writeChain;
}

function scheduleSave(): void {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void enqueueLatestScenario();
  }, SCENARIO_SAVE_DEBOUNCE_MS);
}

export function updateUserRateScenario(
  updater: (current: UserRateScenario) => UserRateScenario,
): boolean {
  if (snapshot.storageStatus !== 'ready') return false;
  revision += 1;
  emit({
    scenario: normalizeUserRateScenario(updater(snapshot.scenario)),
    saveStatus: 'idle',
    error: null,
    warning: null,
  });
  scheduleSave();
  return true;
}

/** Acknowledge a recovered/reset encrypted scenario without changing its values. */
export function dismissUserRateScenarioWarning(): void {
  if (snapshot.warning == null) return;
  emit({ warning: null });
}

export async function flushUserRateScenario(): Promise<boolean> {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  await enqueueLatestScenario();
  return persistedRevision === revision && snapshot.saveStatus !== 'error';
}

export function useUserRateScenario(): UserRateScenarioSnapshot & {
  update: typeof updateUserRateScenario;
  flush: typeof flushUserRateScenario;
  retryLoad: typeof ensureUserRateScenarioLoaded;
  startFresh: typeof startFreshUserRateScenario;
  dismissWarning: typeof dismissUserRateScenarioWarning;
} {
  const current = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  useEffect(() => {
    void ensureUserRateScenarioLoaded();
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') void flushUserRateScenario(); });
    return () => { listener.remove(); void flushUserRateScenario(); };
  }, []);
  return {
    ...current,
    update: updateUserRateScenario,
    flush: flushUserRateScenario,
    retryLoad: ensureUserRateScenarioLoaded,
    startFresh: startFreshUserRateScenario,
    dismissWarning: dismissUserRateScenarioWarning,
  };
}

export function resetUserRateScenarioStoreForTests(): void {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = null;
  writeChain = Promise.resolve();
  loadPromise = null;
  revision = 0;
  enqueuedRevision = 0;
  persistedRevision = 0;
  snapshot = {
    scenario: normalizeUserRateScenario(undefined),
    storageStatus: 'idle',
    saveStatus: 'idle',
    error: null,
    warning: null,
  };
  persistedScenario = snapshot.scenario;
  listeners.clear();
}

export function getUserRateScenarioSnapshotForTests(): UserRateScenarioSnapshot {
  return snapshot;
}

/** Snapshot encrypted calculator/projection inputs for audit rollback. */
export function captureUserRateScenarioForAudit(): UserRateScenario | null {
  if (snapshot.storageStatus !== 'ready') return null;
  return normalizeUserRateScenario(snapshot.scenario);
}

/** Restore encrypted calculator/projection inputs after an audit mutation. */
export async function restoreUserRateScenarioForAudit(
  scenario: UserRateScenario,
): Promise<void> {
  await ensureUserRateScenarioLoaded();
  if (snapshot.storageStatus !== 'ready') {
    throw new Error('Encrypted rate scenario is unavailable for audit restore');
  }
  revision += 1;
  emit({
    scenario: normalizeUserRateScenario(scenario),
    saveStatus: 'idle',
    error: null,
    warning: null,
  });
  const persisted = await flushUserRateScenario();
  if (!persisted) {
    // The queue deliberately turns write rejection into UI state. Retain that
    // cause here so interrupted-audit recovery does not hide the native error.
    throw new Error(`Encrypted rate scenario restore did not persist: ${
      snapshot.error ?? 'scenario changed before the write completed'
    }`);
  }
}
