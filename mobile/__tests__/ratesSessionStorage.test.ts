import AsyncStorage from '@react-native-async-storage/async-storage';

import { DEFAULT_PREFS } from '../src/data/storeTypes';
import { EMPTY_FILTERS } from '../src/data/selectors';
import {
  changeRatesSection,
  initializeRatesSession,
  restoreRatesSession,
  updateRatesSection,
  useRatesSession,
} from '../src/data/ratesSession';
import {
  flushRatesSessionPersist,
  LEGACY_RATES_SESSION_STORAGE_KEYS,
  openRatesSessionStorage,
  RATES_SESSION_STORAGE_KEY,
  resetRatesSessionStorageForTests,
} from '../src/data/ratesSessionStorage';
import { setPerformanceAuditGate } from '../src/lib/performanceAuditGate';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'));

beforeEach(async () => {
  setPerformanceAuditGate(false);
  restoreRatesSession({
    initialized: false,
    section: 'Mortgage',
    sections: {
      Mortgage: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
      Savings: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
      TD: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
    },
  });
  await resetRatesSessionStorageForTests();
  await openRatesSessionStorage();
});

test('variable rate-type intent and peer list filters survive storage reopen', async () => {
  initializeRatesSession(DEFAULT_PREFS, 'Mortgage');
  updateRatesSection('Mortgage', {
    filters: {
      ...EMPTY_FILTERS,
      rateTypes: ['VARIABLE'],
      providers: ['Example Bank'],
      loanPurposes: ['OWNER_OCCUPIED'],
      repaymentTypes: ['PRINCIPAL_AND_INTEREST'],
    },
    sort: 'bank',
    query: 'offset',
  });
  changeRatesSection('Savings');
  updateRatesSection('Savings', {
    filters: { ...EMPTY_FILTERS, depositKinds: ['BONUS'] },
  });
  await flushRatesSessionPersist();

  const raw = JSON.parse((await AsyncStorage.getItem(RATES_SESSION_STORAGE_KEY))!);
  expect(raw).toMatchObject({
    version: 1,
    section: 'Savings',
    sections: {
      Mortgage: {
        sort: 'bank',
        query: 'offset',
        filters: { rateTypes: ['VARIABLE'], providers: ['Example Bank'], loanPurposes: [], repaymentTypes: [] },
      },
      Savings: { filters: { depositKinds: ['BONUS'] } },
    },
  });

  restoreRatesSession({
    initialized: false,
    section: 'Mortgage',
    sections: {
      Mortgage: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
      Savings: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
      TD: {
        query: '', path: [], hierarchyScoped: false, sort: 'rate',
        filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
        availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1,
        preferenceKey: '', intentError: null,
      },
    },
  });
  await resetRatesSessionStorageForTests();
  await AsyncStorage.setItem(RATES_SESSION_STORAGE_KEY, JSON.stringify(raw));
  await openRatesSessionStorage();
  initializeRatesSession(DEFAULT_PREFS, 'Mortgage');

  expect(useRatesSession.getState()).toMatchObject({
    initialized: true,
    section: 'Mortgage',
    sections: {
      Mortgage: {
        query: 'offset',
        sort: 'bank',
        filters: {
          rateTypes: ['VARIABLE'],
          providers: ['Example Bank'],
          loanPurposes: [],
          repaymentTypes: [],
        },
      },
      Savings: { filters: { depositKinds: ['BONUS'] } },
    },
  });
});

test('legacy session key migrates once without clearing on reopen', async () => {
  await resetRatesSessionStorageForTests();
  const legacyKey = LEGACY_RATES_SESSION_STORAGE_KEYS[0];
  await AsyncStorage.setItem(legacyKey, JSON.stringify({
    version: 1,
    section: 'Mortgage',
    sections: {
      Mortgage: { filters: { rateTypes: ['FIXED'] }, sort: 'rate', query: '', path: [], hierarchyScoped: false,
        includeNonStandardOverride: null, availability: 'listed', scrollOffset: 0, page: 1 },
      Savings: { filters: {}, sort: 'rate', query: '', path: [], hierarchyScoped: false,
        includeNonStandardOverride: null, availability: 'listed', scrollOffset: 0, page: 1 },
      TD: { filters: {}, sort: 'rate', query: '', path: [], hierarchyScoped: false,
        includeNonStandardOverride: null, availability: 'listed', scrollOffset: 0, page: 1 },
    },
  }));
  await openRatesSessionStorage();
  initializeRatesSession(DEFAULT_PREFS, 'Savings');
  expect(useRatesSession.getState().sections.Mortgage.filters.rateTypes).toEqual(['FIXED']);
  await flushRatesSessionPersist();
  const migrated = JSON.parse((await AsyncStorage.getItem(RATES_SESSION_STORAGE_KEY))!);
  expect(migrated.sections.Mortgage.filters.rateTypes).toEqual(['FIXED']);
  expect(await AsyncStorage.getItem(legacyKey)).toBeNull();
});

test('audit exploration does not overwrite durable disk filters', async () => {
  initializeRatesSession(DEFAULT_PREFS, 'Mortgage');
  updateRatesSection('Mortgage', { filters: { ...EMPTY_FILTERS, rateTypes: ['VARIABLE'] } });
  await flushRatesSessionPersist();
  const before = await AsyncStorage.getItem(RATES_SESSION_STORAGE_KEY);

  setPerformanceAuditGate(true);
  updateRatesSection('Mortgage', { filters: { ...EMPTY_FILTERS, rateTypes: ['FIXED'] } });
  await flushRatesSessionPersist();
  expect(await AsyncStorage.getItem(RATES_SESSION_STORAGE_KEY)).toBe(before);
});
