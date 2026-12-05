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
  commit: Promise<void> | null;
};

const session: SessionGate = {
  baseline: null,
  activeSurfaces: 0,
  pendingRunDate: null,
  committed: false,
  load: null,
  commit: null,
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
  return parseState(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY));
}

async function writeStored(state: LastVisitState): Promise<void> {
  await AsyncStorage.setItem(LAST_VISIT_STORAGE_KEY, JSON.stringify(state));
}

function preferRunDate(current: string | null, next: string | null): string | null {
  if (!next || !isValidCalendarDate(next)) return current;
  if (!current || !isValidCalendarDate(current)) return next;
  return next > current ? next : current;
}

/** Frozen baseline for the current app foreground session (null = first visit). */
export async function getSessionLastVisitBaseline(): Promise<LastVisitState | null> {
  if (!session.load) {
    session.load = readStored().then((value) => {
      session.baseline = value;
      return value;
    });
  }
  return session.load;
}

/**
 * Retain a Rates/Market surface while focused. When the last surface releases
 * (or the caller commits explicitly), persist a new last-visit checkpoint.
 */
export function retainVisitSurface(runDate: string | null): () => void {
  session.activeSurfaces += 1;
  session.pendingRunDate = preferRunDate(session.pendingRunDate, runDate);
  void getSessionLastVisitBaseline();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    session.activeSurfaces = Math.max(0, session.activeSurfaces - 1);
    session.pendingRunDate = preferRunDate(session.pendingRunDate, runDate);
    if (session.activeSurfaces === 0) void commitVisitEnd();
  };
}

/** Update the pending publication day while a visit surface stays focused. */
export function noteVisitRunDate(runDate: string | null): void {
  session.pendingRunDate = preferRunDate(session.pendingRunDate, runDate);
}

/** Persist the end of this visit once per foreground session. */
export async function commitVisitEnd(at: Date = new Date()): Promise<void> {
  if (session.committed) return session.commit ?? Promise.resolve();
  const runDate = session.pendingRunDate;
  if (!runDate || !isValidCalendarDate(runDate)) return;
  session.committed = true;
  const next: LastVisitState = {
    lastVisitAt: at.toISOString(),
    lastSeenRunDate: runDate,
  };
  session.commit = writeStored(next).catch(() => {
    session.committed = false;
    session.commit = null;
  });
  await session.commit;
}

/** Await the in-flight visit commit (tests / shutdown). */
export function awaitVisitCommit(): Promise<void> {
  return session.commit ?? Promise.resolve();
}

/** Test-only reset of in-memory session gate and optional storage wipe. */
export async function resetLastVisitSessionForTests(clearStorage = false): Promise<void> {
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
