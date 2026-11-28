import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { DEFAULT_PREFS, type AppState } from '../src/data/storeTypes';
import { makeSavedRateRef } from '../src/data/savedRates';
import { legacyPublicOfferRefId } from '../src/data/publicOfferIdentity';
import {
  loadTrackedRatesSecure,
  makeTrackedRate,
  saveTrackedRatesSecure,
  setTrackedRateDate,
  TRACKED_RATE_AUDIT_ROLLBACK_STORAGE_KEY,
  TRACKED_RATE_SECURE_STORAGE_KEY,
} from '../src/data/trackedRates';
import type { RateRow } from '../src/types';
import {
  resetUserRateScenarioStoreForTests,
  ensureUserRateScenarioLoaded,
  updateUserRateScenario,
} from '../src/hooks/useUserRateScenario';
import {
  beginPerformanceAuditRollback,
  capturePerformanceAuditUserSnapshot,
  PERFORMANCE_AUDIT_ROLLBACK_KEY,
  PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY,
  PerformanceAuditRollbackOutcome,
  performanceAuditSnapshotFingerprint,
  recoverInterruptedPerformanceAudit,
  retryPerformanceAuditRollback,
  restorePerformanceAuditRollback,
  tryRestorePerformanceAuditRollback,
  type PerformanceAuditRollbackStore,
} from '../src/lib/performanceAuditRollback';
import { PerformanceAuditMutationBarrier } from '../src/lib/performanceAuditTiming';
import { clearMortgageComparison, setMortgageComparisonInputs, useMortgageComparison } from '../src/data/mortgageComparison';

const originalOs = Platform.OS;
const secureStore = new Map<string, string>();

function makeState(): AppState {
  return {
    prefs: { ...DEFAULT_PREFS, onboarded: true },
    savedRates: [],
    trackedRates: [],
    favorites: [],
    subscriptions: [],
    activeSection: 'Mortgage',
  } as unknown as AppState;
}

function makeStore(initial = makeState()): PerformanceAuditRollbackStore {
  let state = initial;
  return {
    getState: () => state,
    setState: (next) => {
      state = { ...state, ...next };
      const { calc: _calc, diagnosticsEnabled: _legacy, rateIntelligencePro: _pro, ...prefs } = state.prefs;
      void AsyncStorage.setItem('ar-rates', JSON.stringify({
        state: {
          prefs,
          savedRates: state.savedRates,
          favorites: state.favorites,
          subscriptions: state.subscriptions,
          activeSection: state.activeSection,
        },
        version: 0,
      }));
    },
  };
}

describe('performance audit rollback journal', () => {
  beforeEach(async () => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
    await AsyncStorage.clear();
    secureStore.clear();
    resetUserRateScenarioStoreForTests();
    jest.mocked(SecureStore.getItemAsync).mockImplementation(async (key) => secureStore.get(key) ?? null);
    jest.mocked(SecureStore.setItemAsync).mockImplementation(async (key, value) => {
      secureStore.set(key, value);
    });
    jest.mocked(SecureStore.deleteItemAsync).mockImplementation(async (key) => {
      secureStore.delete(key);
    });
  });

  afterAll(() => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: originalOs });
  });

  afterEach(() => {
    clearMortgageComparison();
    jest.useRealTimers();
  });

  it('captures user state before mutations and restores exact values and ordering', async () => {
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    const before = await beginPerformanceAuditRollback(store);
    store.setState({
      prefs: { ...store.getState().prefs, themeMode: 'dark', depositRankMetric: 'max' },
      favorites: ['changed'],
      activeSection: 'Savings',
    });
    expect(updateUserRateScenario((value) => ({
      ...value,
      mortgage: { ...value.mortgage, currentRate: '9.99', propertyValue: '1' },
    }))).toBe(true);

    await expect(restorePerformanceAuditRollback(store, before)).resolves.toBe(true);
    expect(performanceAuditSnapshotFingerprint(capturePerformanceAuditUserSnapshot(store.getState())))
      .toBe(performanceAuditSnapshotFingerprint(before));
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.toBeNull();
    expect(SecureStore.deleteItemAsync).toHaveBeenCalled();
  });

  it('stores calculator scenario in SecureStore instead of the AsyncStorage rollback journal', async () => {
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    expect(updateUserRateScenario((value) => ({
      ...value,
      mortgage: { ...value.mortgage, currentRate: '6.25', propertyValue: '750000' },
    }))).toBe(true);

    await beginPerformanceAuditRollback(store);

    const journalRaw = await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY);
    expect(journalRaw).not.toBeNull();
    const journal = JSON.parse(journalRaw as string);
    // Scan the snapshot rather than the whole record: the journal's own
    // `startedAt` timestamp contains a seconds/milliseconds pair such as
    // "06.256Z" roughly one run in a hundred, which matches /6\.25/ and fails
    // this assertion for a leak that never happened.
    expect(JSON.stringify(journal.snapshot)).not.toMatch(/6\.25|750000/);
    expect(journal.snapshot.userRateScenarioCaptured).toBe(true);
    expect(journal.snapshot.userRateScenario).toBeNull();
    expect(jest.mocked(SecureStore.setItemAsync).mock.calls.some(
      ([key, chunk]) => key.startsWith(`${PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY}.chunk.`) && /6\.25/.test(chunk),
    )).toBe(true);
    expect(secureStore.get(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY)).toMatch(/ar\.secure-value/);
  });

  it.each(['deposit', 'offset'] as const)('keeps exploratory %s funds and inactive drafts out of every durable rollback store', async fundsType => {
    const baseline = { loanAmount: '654321.98', lvr: '71.234567', lvrMode: 'funds' as const, fundsAvailable: '123456.79',
      fundsType, propertyValue: '876543.21' };
    setMortgageComparisonInputs(baseline);
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    const snapshot = await beginPerformanceAuditRollback(store);
    const persisted = await Promise.all((await AsyncStorage.getAllKeys()).map(key => AsyncStorage.getItem(key)));
    const serialized = JSON.stringify([snapshot, persisted, [...secureStore.values()]]);
    expect(serialized).not.toMatch(/654321\.98|71\.234567|123456\.79|876543\.21|fundsAvailable|lvrMode|fundsType/);
    expect(useMortgageComparison.getState()).toEqual(baseline);
    await expect(restorePerformanceAuditRollback(store, snapshot)).resolves.toBe(true);
    expect(useMortgageComparison.getState()).toEqual(baseline);
  });

  it.each([false, true])('keeps the actual late restoration outcome after timeout/drain (failure=%s)', async (failRestore) => {
    const store = makeStore();
    const before = await beginPerformanceAuditRollback(store);
    store.setState({ favorites: ['audit mutation'] });
    if (failRestore) store.setState = () => { throw new Error('late persistence failure'); };
    const realRead = jest.mocked(AsyncStorage.getItem).getMockImplementation()!;
    let release!: () => void;
    const blockedRead = new Promise<void>(resolve => { release = resolve; });
    jest.mocked(AsyncStorage.getItem).mockImplementationOnce(async (key) => {
      await blockedRead;
      return realRead(key);
    });
    jest.useFakeTimers();
    const outcome = new PerformanceAuditRollbackOutcome();
    const barrier = new PerformanceAuditMutationBarrier();
    const operation = barrier.track(outcome.track(tryRestorePerformanceAuditRollback(store, before)));
    const deadline = Promise.race([
      operation,
      new Promise<string>(resolve => setTimeout(() => resolve('timed out'), 5_000)),
    ]);
    await jest.advanceTimersByTimeAsync(5_000);
    expect(await deadline).toBe('timed out');
    expect(outcome.status).toBe('pending');
    expect(outcome.restored).toBe(false);
    expect(barrier.hasPending).toBe(true);
    const drained = barrier.drain();
    release();
    expect(await drained).toBe(true);
    expect(outcome.status).toBe(failRestore ? 'failed' : 'restored');
    expect(outcome.restored).toBe(!failRestore);
    if (failRestore) {
      expect(outcome.result?.error).toContain('late persistence failure');
      expect(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).not.toBeNull();
    } else {
      expect(performanceAuditSnapshotFingerprint(capturePerformanceAuditUserSnapshot(store.getState())))
        .toBe(performanceAuditSnapshotFingerprint(before));
      expect(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).toBeNull();
    }
  });

  it('keeps tracked dates in a dedicated rollback record and survives a live audit overwrite', async () => {
    const row: RateRow = {
      provider: 'Example Bank',
      product_key: 'EX|TD',
      product_name: 'Term Deposit 12 months',
      rate_index: 4,
      rate: '0.0475',
    };
    const saved = makeSavedRateRef(row, 'rate', '2026-08-13T00:00:00.000Z');
    const tracked = {
      ...makeTrackedRate(saved),
      relevantDate: '2027-08-13',
      relevantDateKind: 'term-maturity' as const,
    };
    const store = makeStore({
      ...makeState(),
      savedRates: [saved],
      trackedRates: [tracked],
      favorites: [saved.productKey],
      activeSection: 'TD',
    });

    const before = await beginPerformanceAuditRollback(store);
    const journalRaw = await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY);
    expect(journalRaw).not.toContain('2027-08-13');
    expect(JSON.parse(journalRaw as string).snapshot).not.toHaveProperty('trackedRates');
    expect(secureStore.has(TRACKED_RATE_AUDIT_ROLLBACK_STORAGE_KEY)).toBe(true);
    expect(secureStore.has(TRACKED_RATE_SECURE_STORAGE_KEY)).toBe(false);

    const auditTrackedRates = setTrackedRateDate(
      before.trackedRates,
      saved.id,
      '2031-01-02',
      'term-maturity',
    );
    store.setState({ trackedRates: auditTrackedRates });
    await saveTrackedRatesSecure(auditTrackedRates);
    await expect(loadTrackedRatesSecure([saved])).resolves.toEqual([
      expect.objectContaining({ relevantDate: '2031-01-02' }),
    ]);

    const restarted = makeStore(store.getState());
    await expect(recoverInterruptedPerformanceAudit(restarted)).resolves.toBe(true);
    expect(restarted.getState().trackedRates).toEqual(before.trackedRates);
    await expect(loadTrackedRatesSecure([saved])).resolves.toEqual([
      expect.objectContaining({ relevantDate: '2027-08-13' }),
    ]);
    expect(secureStore.has(TRACKED_RATE_AUDIT_ROLLBACK_STORAGE_KEY)).toBe(false);
  });

  it('recovers old semantic IDs with their encrypted date and alert after restart', async () => {
    const saved = makeSavedRateRef({ provider: 'Unit Bank', product_key: 'UNIT', product_name: 'Unit Loan', rate_index: 4,
      rate: '0.05', public_offer_id: 'A#B' }, 'rate', '2026-10-16');
    const old = { ...saved, id: legacyPublicOfferRefId('rate', saved.productKey, saved.offerId!) };
    const tracked = { ...makeTrackedRate(old), relevantDate: '2027-01-31', relevantDateKind: 'fixed-rate-end' as const };
    const subscription = { id: legacyPublicOfferRefId('product', saved.productKey, saved.offerId!), kind: 'product' as const,
      productKey: saved.productKey, rateIndex: saved.rateIndex, offerId: saved.offerId, label: 'Unit Loan', createdAt: '2026-10-16' };
    const store = makeStore({ ...makeState(), savedRates: [old], trackedRates: [tracked], subscriptions: [subscription] });
    await beginPerformanceAuditRollback(store);
    expect(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).not.toContain('2027-01-31');
    const restarted = makeStore();
    await expect(recoverInterruptedPerformanceAudit(restarted)).resolves.toBe(true);
    expect(restarted.getState().savedRates).toEqual([saved]);
    expect(restarted.getState().trackedRates[0]).toMatchObject({ id: saved.id, relevantDate: tracked.relevantDate, relevantDateKind: tracked.relevantDateKind });
    expect(restarted.getState().subscriptions[0]).toMatchObject({ ...subscription, id: expect.stringMatching(/^product-offer-v2:/) });
    await expect(loadTrackedRatesSecure([saved])).resolves.toEqual([expect.objectContaining({ id: saved.id, relevantDate: tracked.relevantDate })]);
  });

  it('retains every rollback artifact when an ambiguous old date exists beside a unique date', async () => {
    const refs = [makeSavedRateRef({ provider: 'Unit', product_name: 'Loan A', product_key: 'UNIT:offer:A', public_offer_id: 'B', rate_index: 0, rate: '0.05' }),
      makeSavedRateRef({ provider: 'Unit', product_name: 'Loan B', product_key: 'UNIT', public_offer_id: 'A:offer:B', rate_index: 1, rate: '0.05' }),
      makeSavedRateRef({ provider: 'Unit', product_name: 'Loan C', product_key: 'UNIQUE', public_offer_id: 'UNIQUE', rate_index: 2, rate: '0.05' })];
    const old = refs.map(ref => ({ ...ref, id: legacyPublicOfferRefId('rate', ref.productKey, ref.offerId!) }));
    const tracked = old.map(ref => ({ ...makeTrackedRate(ref), relevantDate: '2027-01-31', relevantDateKind: 'fixed-rate-end' as const }));
    // Exact version-1 journal/private shape emitted by the old binary.
    const snapshot = capturePerformanceAuditUserSnapshot({ ...makeState(), savedRates: old, trackedRates: tracked }, null);
    const { trackedRates: _private, userRateScenario: _scenario, ...publicSnapshot } = snapshot;
    await AsyncStorage.setItem(PERFORMANCE_AUDIT_ROLLBACK_KEY, JSON.stringify({ schemaVersion: 1, startedAt: '2026-10-16',
      snapshot: { ...publicSnapshot, userRateScenario: null, userRateScenarioCaptured: false, trackedRatesCaptured: true } }));
    secureStore.set(TRACKED_RATE_AUDIT_ROLLBACK_STORAGE_KEY, JSON.stringify(tracked.map(({ id, relevantDate, relevantDateKind }) => ({ id, relevantDate, relevantDateKind }))));
    const privateBefore = new Map(secureStore), journalBefore = await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY);
    await expect(recoverInterruptedPerformanceAudit(makeStore())).rejects.toThrow(/Ambiguous legacy/);
    expect(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).toBe(journalBefore);
    expect(secureStore).toEqual(privateBefore);
  });

  it('retains malformed private rollback evidence even when the old captured flag is false', async () => {
    const snapshot = capturePerformanceAuditUserSnapshot(makeState(), null);
    const { trackedRates: _private, userRateScenario: _scenario, ...publicSnapshot } = snapshot;
    const raw = JSON.stringify({ schemaVersion: 1, startedAt: '2026-10-16', snapshot: { ...publicSnapshot,
      userRateScenario: null, userRateScenarioCaptured: false, trackedRatesCaptured: false } });
    await AsyncStorage.setItem(PERFORMANCE_AUDIT_ROLLBACK_KEY, raw);
    secureStore.set(TRACKED_RATE_AUDIT_ROLLBACK_STORAGE_KEY, '[null]');
    const before = new Map(secureStore);
    await expect(recoverInterruptedPerformanceAudit(makeStore())).rejects.toThrow(/unavailable; journal retained/);
    expect(await AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).toBe(raw);
    expect(secureStore).toEqual(before);
  });

  it('recovers an interrupted audit from its durable journal on the next launch', async () => {
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    const before = await beginPerformanceAuditRollback(store);
    store.setState({
      prefs: { ...store.getState().prefs, showHistoryRibbon: true },
      activeSection: 'TD',
    });

    const restarted = makeStore(store.getState());
    resetUserRateScenarioStoreForTests();
    await expect(recoverInterruptedPerformanceAudit(restarted)).resolves.toBe(true);
    expect(performanceAuditSnapshotFingerprint(capturePerformanceAuditUserSnapshot(restarted.getState())))
      .toBe(performanceAuditSnapshotFingerprint(before));
  });

  it('retries a transient encrypted scenario write on a cold recovery and verifies the original inputs', async () => {
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    updateUserRateScenario(value => ({ ...value, savings: { balance: '12345', currentRate: '4.25' } }));
    const before = await beginPerformanceAuditRollback(store);
    store.setState({ favorites: ['audit-only'] });
    resetUserRateScenarioStoreForTests();
    const realWrite = jest.mocked(SecureStore.setItemAsync).getMockImplementation()!;
    let failures = 0;
    jest.mocked(SecureStore.setItemAsync).mockImplementation(async (key, value, options) => {
      if (key.startsWith('ar.customer-profile.v1.chunk.') && failures++ === 0) {
        throw new Error('keystore temporarily unavailable');
      }
      return realWrite(key, value, options);
    });

    await expect(recoverInterruptedPerformanceAudit(store)).resolves.toBe(true);
    expect(failures).toBeGreaterThanOrEqual(2);
    expect(capturePerformanceAuditUserSnapshot(store.getState())).toEqual(before);
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.toBeNull();
    resetUserRateScenarioStoreForTests();
    await ensureUserRateScenarioLoaded();
    expect(capturePerformanceAuditUserSnapshot(store.getState())).toEqual(before);
  });

  it('bounds failed cold recovery and retains the journal with the actual encrypted write error', async () => {
    const store = makeStore();
    await beginPerformanceAuditRollback(store);
    resetUserRateScenarioStoreForTests();
    let failures = 0;
    jest.mocked(SecureStore.setItemAsync).mockImplementation(async (key) => {
      if (key.startsWith('ar.customer-profile.v1.chunk.')) {
        failures += 1;
        throw new Error('native keystore write rejected');
      }
    });

    await expect(recoverInterruptedPerformanceAudit(store)).rejects.toThrow(
      'Encrypted rate scenario restore did not persist: native keystore write rejected',
    );
    expect(failures).toBe(3);
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.not.toBeNull();
    expect(secureStore.has(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY)).toBe(true);
  });

  it('does not retry or write when no interrupted audit exists', async () => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    await expect(recoverInterruptedPerformanceAudit(makeStore())).resolves.toBe(false);
    expect(jest.getTimerCount()).toBe(0);
    expect(SecureStore.setItemAsync).not.toHaveBeenCalled();
    expect(AsyncStorage.setItem).not.toHaveBeenCalledWith(PERFORMANCE_AUDIT_ROLLBACK_KEY, expect.anything());
  });

  it('refuses to clear the journal when persistence never confirms restoration', async () => {
    jest.useFakeTimers();
    const store = makeStore();
    const before = await beginPerformanceAuditRollback(store);
    store.setState = (next) => {
      const current = store.getState();
      (store as { getState: () => AppState }).getState = () => ({ ...current, ...next });
    };
    const pending = restorePerformanceAuditRollback(store, before);
    const rejected = expect(pending).rejects.toThrow(/not durably persisted/);
    await jest.advanceTimersByTimeAsync(3_100);
    await rejected;
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.not.toBeNull();
  });

  it('retains rollback artifacts when a captured SecureStore scenario companion is missing', async () => {
    const store = makeStore();
    await ensureUserRateScenarioLoaded();
    expect(updateUserRateScenario((value) => ({
      ...value,
      mortgage: { ...value.mortgage, currentRate: '5.50', propertyValue: '400000' },
    }))).toBe(true);
    await beginPerformanceAuditRollback(store);
    secureStore.delete(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY);

    await expect(restorePerformanceAuditRollback(store)).rejects.toThrow(/missing from SecureStore/);
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.not.toBeNull();
  });

  it('reports a teardown restoration failure without throwing or clearing recovery artifacts', async () => {
    const store = makeStore();
    const before = await beginPerformanceAuditRollback(store);
    store.setState = (next) => {
      const current = store.getState();
      (store as { getState: () => AppState }).getState = () => ({ ...current, ...next });
    };

    jest.useFakeTimers();
    const pending = tryRestorePerformanceAuditRollback(store, before);
    await jest.advanceTimersByTimeAsync(3_100);
    const result = await pending;

    expect(result.restored).toBe(false);
    expect(result.error).toMatch(/not durably persisted/);
    await expect(AsyncStorage.getItem(PERFORMANCE_AUDIT_ROLLBACK_KEY)).resolves.not.toBeNull();
    await expect(
      SecureStore.getItemAsync(PERFORMANCE_AUDIT_ROLLBACK_SCENARIO_KEY),
    ).resolves.not.toBeNull();
  });

  it('uses a bounded third restoration attempt and reports the successful attempt count', async () => {
    const attempt = jest.fn()
      .mockResolvedValueOnce({ restored: false, error: 'first' })
      .mockResolvedValueOnce({ restored: false, error: 'second' })
      .mockResolvedValueOnce({ restored: true });
    const beforeRetry = jest.fn();

    await expect(
      retryPerformanceAuditRollback(attempt, 3, beforeRetry),
    ).resolves.toEqual({ restored: true, attempts: 3, recoveredErrors: 'first\nRetry: second' });
    expect(attempt).toHaveBeenCalledTimes(3);
    expect(beforeRetry.mock.calls.map(([attemptNumber]) => attemptNumber)).toEqual([2, 3]);
  });

  it('retries rejected restoration attempts and retains their failure evidence', async () => {
    const attempt = jest.fn()
      .mockRejectedValueOnce(new Error('native storage unavailable'))
      .mockResolvedValueOnce({ restored: false, error: 'verification failed' })
      .mockResolvedValueOnce({ restored: true });

    await expect(retryPerformanceAuditRollback(attempt, 3)).resolves.toEqual({
      restored: true,
      attempts: 3,
      recoveredErrors: 'native storage unavailable\nRetry: verification failed',
    });
    expect(attempt).toHaveBeenCalledTimes(3);
  });

  it('retains all failure evidence when the bounded restoration attempts are exhausted', async () => {
    const attempt = jest.fn(async (attemptNumber: number) => {
      if (attemptNumber === 2) throw new Error('native storage unavailable');
      return { restored: false, error: `failure-${attemptNumber}` };
    });

    await expect(retryPerformanceAuditRollback(attempt, 3)).resolves.toMatchObject({
      restored: false,
      attempts: 3,
      error: 'failure-1\nRetry: native storage unavailable\nRetry: failure-3',
    });
    expect(attempt).toHaveBeenCalledTimes(3);
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY])(
    'normalizes non-finite retry limit %p to three bounded attempts',
    async (maxAttempts) => {
      const attempt = jest.fn().mockResolvedValue({ restored: false });

      await expect(retryPerformanceAuditRollback(attempt, maxAttempts)).resolves.toMatchObject({
        restored: false,
        attempts: 3,
      });
      expect(attempt).toHaveBeenCalledTimes(3);
    },
  );
});
