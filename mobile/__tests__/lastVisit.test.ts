import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  LAST_VISIT_STORAGE_KEY,
  awaitVisitCommit,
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
  });

  it('returns null baseline on first launch', async () => {
    expect(await getSessionLastVisitBaseline()).toBeNull();
  });

  it('freezes the stored baseline for the session', async () => {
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
    // Session baseline stays frozen until process/session reset.
    expect(await getSessionLastVisitBaseline()).toEqual({
      lastVisitAt: '2026-12-01T10:00:00.000Z',
      lastSeenRunDate: '2026-12-01',
    });
  });

  it('commits a new checkpoint when the last visit surface releases', async () => {
    const releaseA = retainVisitSurface('2026-12-03');
    const releaseB = retainVisitSurface('2026-12-04');
    releaseA();
    expect(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY)).toBeNull();
    releaseB();
    await awaitVisitCommit();
    const raw = await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY);
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(String(raw));
    expect(parsed.lastSeenRunDate).toBe('2026-12-04');
    expect(Number.isFinite(Date.parse(parsed.lastVisitAt))).toBe(true);
  });

  it('commits once per session even if commitVisitEnd is called repeatedly', async () => {
    noteVisitRunDate('2026-12-05');
    const at = new Date('2026-12-05T12:00:00.000Z');
    await commitVisitEnd(at);
    await commitVisitEnd(new Date('2026-12-05T13:00:00.000Z'));
    const parsed = JSON.parse(String(await AsyncStorage.getItem(LAST_VISIT_STORAGE_KEY)));
    expect(parsed).toEqual({
      lastVisitAt: '2026-12-05T12:00:00.000Z',
      lastSeenRunDate: '2026-12-05',
    });
  });
});
