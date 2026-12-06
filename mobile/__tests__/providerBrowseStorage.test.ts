import AsyncStorage from '@react-native-async-storage/async-storage';

import { EMPTY_PROFILE } from '../src/data/profile';
import {
  flushProviderBrowsePersist,
  LEGACY_PROVIDER_BROWSE_STORAGE_KEYS,
  openProviderBrowseStorage,
  PROVIDER_BROWSE_STORAGE_KEY,
  readProviderBrowseEntry,
  resetProviderBrowseStorageForTests,
  scheduleProviderBrowsePersist,
} from '../src/data/providerBrowseStorage';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'));

beforeEach(async () => {
  await resetProviderBrowseStorageForTests();
  await openProviderBrowseStorage();
});

test('lender rate-type browse filters persist across storage reopen', async () => {
  scheduleProviderBrowsePersist('Example Bank', {
    profile: { ...EMPTY_PROFILE, rateTypes: ['VARIABLE'], loanPurposes: ['OWNER_OCCUPIED'] },
    view: 'carousel',
  });
  await flushProviderBrowsePersist();
  const raw = JSON.parse((await AsyncStorage.getItem(PROVIDER_BROWSE_STORAGE_KEY))!);
  expect(raw.providers['Example Bank']).toMatchObject({
    view: 'carousel',
    profile: { rateTypes: ['VARIABLE'], loanPurposes: ['OWNER_OCCUPIED'] },
  });

  await resetProviderBrowseStorageForTests();
  await AsyncStorage.setItem(PROVIDER_BROWSE_STORAGE_KEY, JSON.stringify(raw));
  await openProviderBrowseStorage();
  expect(readProviderBrowseEntry('Example Bank')).toMatchObject({
    view: 'carousel',
    profile: { rateTypes: ['VARIABLE'], loanPurposes: ['OWNER_OCCUPIED'] },
  });
});

test('legacy provider-browse key migrates to the stable key', async () => {
  await resetProviderBrowseStorageForTests();
  const legacyKey = LEGACY_PROVIDER_BROWSE_STORAGE_KEYS[0];
  await AsyncStorage.setItem(legacyKey, JSON.stringify({
    version: 1,
    providers: {
      'Legacy Bank': { profile: { ...EMPTY_PROFILE, rateTypes: ['FIXED'] }, view: 'list' },
    },
  }));
  await openProviderBrowseStorage();
  expect(readProviderBrowseEntry('Legacy Bank')?.profile?.rateTypes).toEqual(['FIXED']);
  scheduleProviderBrowsePersist('Legacy Bank', {
    profile: { ...EMPTY_PROFILE, rateTypes: ['FIXED'] },
    view: 'list',
  });
  await flushProviderBrowsePersist();
  const migrated = JSON.parse((await AsyncStorage.getItem(PROVIDER_BROWSE_STORAGE_KEY))!);
  expect(migrated.providers['Legacy Bank'].profile.rateTypes).toEqual(['FIXED']);
  expect(await AsyncStorage.getItem(legacyKey)).toBeNull();
});

test('inherited global profiles are stored as null overrides', async () => {
  scheduleProviderBrowsePersist('Example Bank', { profile: null, view: 'carousel' });
  await flushProviderBrowsePersist();
  expect(readProviderBrowseEntry('Example Bank')).toEqual({ profile: null, view: 'carousel' });
});
