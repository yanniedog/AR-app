import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  LAST_VISIT_STORAGE_KEY,
  awaitVisitCommit,
  beginForegroundVisit,
  commitVisitEnd,
  getSessionLastVisitBaseline,
  noteVisitRunDate,
  resetLastVisitSessionForTests,
  retainVisitSurface,
  seedLastVisitForTests,
} from '../src/data/lastVisit';

describe('last visit device state', () => {
  beforeEach(async () => {
    await resetLastVisitSessionForTests(true);
    jest.useRealTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns null baseline on first launch', async () => {
    expect(await getSessionLastVisitBaseline()).toBeNull();
  });

  it('freezes the stored baseline for the visit', async () => {
    await seedLastVisitForTests({
      lastVisitAt: '2026-12-01T10:00:00.000Z',
      lastSeenRunDate: '2026-12-01',
    });
    expect(await getSessionLastVisitBaseline()).toEqual({
      lastVisitAt: '2026-12-01T10:00:00.000Z',
      lastSeenRunDate: '2026-12-01',
    });
    await seedLastVisitForTests({
      lastVisitAt: '2026-12-04T10:00:00.000Z',
      lastSeenRunDate: '2026-12-04',
    });
    expect(await getSessionLastVisitBaseline()).toEqual({
      lastVisitAt: '2026-12-01T10:00:00.000Z',
      lastSeenRunDate: '2026-12-01',
    });
  });

  it('commits after the last surface releases without same-tick focus transfers ending early', async () => {
    jest.useFakeTimers();
    const releaseA = retainVisitSurface();
    noteVisitRunDate('2026-12-03');
    const releaseB = retainVisitSurface();
    noteVisitRunDate('2026-12-04');
    releaseA();
    // Same-tick re-retain (Rates→Market) must cancel the deferred commit.
    releaseB();
    const releaseC = retainVisitSurface();
    jest.runOnlyPendingTimers();
    expect(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY)).toBeNull();
    releaseC();
    jest.runOnlyPendingTimers();
    await awaitVisitCommit();
    const parsed = JSON.parse(String(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY)));
    expect(parsed.lastSeenRunDate).toBe('2026-12-04');
    expect(Number.isFinite(Date.parse(parsed.lastVisitAt))).toBe(true);
  });

  it('starts a fresh visit after a prior commit so later exits persist', async () => {
    jest.useFakeTimers();
    noteVisitRunDate('2026-12-05');
    const release = retainVisitSurface();
    release();
    jest.runOnlyPendingTimers();
    await awaitVisitCommit();
    expect(JSON.parse(String(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY))).lastSeenRunDate)
      .toBe('2026-12-05');

    const nextBaseline = beginForegroundVisit();
    expect(nextBaseline?.lastSeenRunDate).toBe('2026-12-05');
    noteVisitRunDate('2026-12-06');
    const releaseAgain = retainVisitSurface();
    releaseAgain();
    jest.runOnlyPendingTimers();
    await awaitVisitCommit();
    expect(JSON.parse(String(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY))).lastSeenRunDate)
      .toBe('2026-12-06');
  });

  it('rejects failed checkpoint writes so callers can observe them', async () => {
    noteVisitRunDate('2026-12-05');
    const spy = jest.spyOn(AsyncStorage, 'setItem').mockRejectedValueOnce(new Error('disk full'));
    await expect(commitVisitEnd(new Date('2026-12-05T12:00:00.000Z'))).rejects.toThrow('disk full');
    spy.mockRestore();
    expect(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY)).toBeNull();
  });
});
