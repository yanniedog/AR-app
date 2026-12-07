import AsyncStorage from '@react-native-async-storage/async-storage';

import { isValidCalendarDate } from '../lib/calendarDate';

/** Device-local last Rates/Market visit. Not preferences; not synced. */
export const LAST_VISIT_STORAGE_KEY = 'ar-rates:last-visit:v1';

export interface LastVisitState {
  /** Instant the previous Rates/Market session ended (ISO-8601). */
  lastVisitAt: string;
  /**
   * Payload `run_date` observed when that session ended.
   * Moves/events with observation dates strictly after this day count as new.
   */
  lastSeenRunDate: string;
}

type SessionGate = {
  baseline: LastVisitState | null;
  activeSurfaces: number;
  pendingRunDate: string | null;
  committed: boolean;
  load: Promise<LastVisitState | null> | null;
  commit: Promise<boolean> | null;
  /** Defers commit so effect cleanup→setup in the same tick does not end the visit. */
  releaseTimer: ReturnType<typeof setTimeout> | null;
};

const session: SessionGate = {
  baseline: null,
  activeSurfaces: 0,
  pendingRunDate: null,
  committed: false,
  load: null,
  commit: null,
  releaseTimer: null,
};

function parseState(raw: string | null): LastVisitState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<LastVisitState>;
    if (typeof data?.lastVisitAt !== 'string' || !Number.isFinite(Date.parse(data.lastVisitAt))) return null;
    if (!isValidCalendarDate(data.lastSeenRunDate)) return null;
    return { lastVisitAt: data.lastVisitAt, lastSeenRunDate: data.lastSeenRunDate };
  } catch {
    return null;
  }
}

async function readStored(): Promise<LastVisitState | null> {
  try {
    return parseState(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY));
  } catch {
    return null;
  }
}

async function writeStored(state: LastVisitState): Promise<void> {
  await AsyncStorage.setItem(LAST_VISIT_STORAGE_KEY, JSON.stringify(state));
}

function preferRunDate(current: string | null, next: string | null): string | null {
  if (!next || !isValidCalendarDate(next)) return current;
  if (!current || !isValidCalendarDate(current)) return next;
  return next > current ? next : current;
}

function clearReleaseTimer(): void {
  if (!session.releaseTimer) return;
  clearTimeout(session.releaseTimer);
  session.releaseTimer = null;
}

/** Open a new visit after a prior checkpoint in this process. */
export function beginForegroundVisit(): LastVisitState | null {
  clearReleaseTimer();
  if (!session.committed) return session.baseline;
  session.committed = false;
  session.commit = null;
  session.pendingRunDate = null;
  // Baseline already updated on the successful commit that ended the prior visit.
  return session.baseline;
}

/** Frozen baseline for the current visit (null = first visit / unread). */
export function getFrozenBaseline(): LastVisitState | null {
  return session.baseline;
}

/** Frozen baseline for the current app visit (null = first visit). */
export async function getSessionLastVisitBaseline(): Promise<LastVisitState | null> {
  if (session.load) return session.load;
  const load = readStored().then((value) => {
    session.baseline = value;
    return value;
  }).catch(() => {
    // Allow a later call to retry after a transient storage failure.
    if (session.load === load) session.load = null;
    session.baseline = null;
    return null;
  });
  session.load = load;
  return load;
}

/**
 * Retain a Rates/Market surface while focused. Focus-only: publication dates
 * update via `noteVisitRunDate` so effect dependency churn cannot end the visit.
 */
export function retainVisitSurface(): () => void {
  clearReleaseTimer();
  if (session.activeSurfaces === 0 && session.committed) beginForegroundVisit();
  session.activeSurfaces += 1;
  void getSessionLastVisitBaseline();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    session.activeSurfaces = Math.max(0, session.activeSurfaces - 1);
    if (session.activeSurfaces > 0) return;
    // Defer so a same-tick retain (Rates↔Market focus transfer) cancels the commit.
    session.releaseTimer = setTimeout(() => {
      session.releaseTimer = null;
      if (session.activeSurfaces === 0) void commitVisitEnd().catch(() => undefined);
    }, 0);
  };
}

/** Update the pending publication day while a visit surface stays focused. */
export function noteVisitRunDate(runDate: string | null): void {
  session.pendingRunDate = preferRunDate(session.pendingRunDate, runDate);
}

/**
 * Persist the end of this visit once. Resolves true on success, false when there
 * was nothing to write; rejects when storage fails so callers can observe it.
 */
export async function commitVisitEnd(at: Date = new Date()): Promise<boolean> {
  clearReleaseTimer();
  if (session.committed) return session.commit ?? Promise.resolve(true);
  const runDate = session.pendingRunDate;
  if (!runDate || !isValidCalendarDate(runDate)) return false;
  session.committed = true;
  const next: LastVisitState = {
    lastVisitAt: at.toISOString(),
    lastSeenRunDate: runDate,
  };
  session.commit = writeStored(next).then(() => {
    session.baseline = next;
    return true;
  }).catch((error) => {
    session.committed = false;
    session.commit = null;
    throw error;
  });
  return session.commit;
}

/** Await the in-flight visit commit (tests / shutdown). */
export function awaitVisitCommit(): Promise<boolean> {
  return session.commit ?? Promise.resolve(true);
}

/** Test-only reset of in-memory session gate and optional storage wipe. */
export async function resetLastVisitSessionForTests(clearStorage = false): Promise<void> {
  clearReleaseTimer();
  session.baseline = null;
  session.activeSurfaces = 0;
  session.pendingRunDate = null;
  session.committed = false;
  session.load = null;
  session.commit = null;
  if (clearStorage) await AsyncStorage.removeItem(LAST_VISIT_STORAGE_KEY);
}

/** Test helper: seed stored last visit without touching the session gate. */
export async function seedLastVisitForTests(state: LastVisitState): Promise<void> {
  await writeStored(state);
}
