import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

import { useStore } from '../src/data/store';
import { resetFirstSaveAlertNudgeForTests } from '../src/lib/firstSaveAlertNudge';
import type { Manifest, RateRow } from '../src/types';

jest.mock('../src/data/notifications', () => ({
  ensurePermissions: jest.fn(async () => true),
}));

const { ensurePermissions } = jest.requireMock('../src/data/notifications') as {
  ensurePermissions: jest.Mock<Promise<boolean>, []>;
};

const row: RateRow = { provider: 'Example Bank', product_key: 'EX|HL', product_name: 'Home loan', rate_index: 2, rate: '0.06' };

async function flush(): Promise<void> {
  await new Promise<void>(resolve => setTimeout(resolve, 0));
}

async function reset(notificationsEnabled: boolean) {
  await AsyncStorage.clear();
  await resetFirstSaveAlertNudgeForTests();
  useStore.setState(state => ({
    savedRates: [], trackedRates: [], favorites: [], subscriptions: [], manifest: {} as Manifest,
    hydrated: true,
    prefs: { ...state.prefs, notificationsEnabled },
  }));
}

beforeEach(async () => {
  jest.spyOn(Alert, 'alert').mockImplementation(jest.fn());
  ensurePermissions.mockReset();
  ensurePermissions.mockResolvedValue(true);
  await reset(false);
});

afterEach(() => {
  jest.restoreAllMocks();
});

it('subscribes a newly saved rate when alerts are already allowed', async () => {
  await reset(true);
  useStore.getState().toggleSavedRate(row);
  await flush();
  expect(useStore.getState().savedRates).toHaveLength(1);
  expect(useStore.getState().isProductSubscribed(row.product_key, 2)).toBe(true);
  expect(Alert.alert).not.toHaveBeenCalled();
  // Removing the save leaves the alert choice alone and does not resubscribe.
  useStore.getState().unsubscribeProduct(row.product_key, 2);
  useStore.getState().toggleSavedRate(row);
  await flush();
  expect(useStore.getState().savedRates).toHaveLength(0);
  expect(useStore.getState().subscriptions).toHaveLength(0);
});

it('saves without auto-subscribe when alerts are off and offers a one-shot nudge', async () => {
  useStore.getState().toggleSavedRate(row);
  expect(useStore.getState().savedRates).toHaveLength(1);
  expect(useStore.getState().subscriptions).toHaveLength(0);
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
  expect((Alert.alert as jest.Mock).mock.calls[0][0]).toBe('Enable alerts');
  expect((Alert.alert as jest.Mock).mock.calls[0][1]).toBe('Example Bank · Home loan');

  // Second Save (remove then add) must not re-prompt.
  useStore.getState().toggleSavedRate(row);
  useStore.getState().toggleSavedRate(row);
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
});

it('nudge Alerts on enables notifications and subscribes the saved rate atomically', async () => {
  useStore.getState().toggleSavedRate(row);
  await flush();
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(ensurePermissions).toHaveBeenCalled();
  expect(useStore.getState().prefs.notificationsEnabled).toBe(true);
  expect(useStore.getState().isProductSubscribed(row.product_key, 2)).toBe(true);
});

it('nudge Alerts on does nothing when the save was removed before confirm', async () => {
  useStore.getState().toggleSavedRate(row);
  await flush();
  useStore.getState().toggleSavedRate(row); // remove
  expect(useStore.getState().savedRates).toHaveLength(0);
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(useStore.getState().prefs.notificationsEnabled).toBe(false);
  expect(useStore.getState().subscriptions).toHaveLength(0);
  expect(Alert.alert).toHaveBeenCalledTimes(1);
});

it('defers subscribe-or-nudge until prefs hydrate', async () => {
  useStore.setState(state => ({
    savedRates: [], trackedRates: [], favorites: [], subscriptions: [], manifest: {} as Manifest,
    hydrated: false,
    prefs: { ...state.prefs, notificationsEnabled: true },
  }));
  useStore.getState().toggleSavedRate(row);
  expect(useStore.getState().subscriptions).toHaveLength(0);
  useStore.setState({ hydrated: true });
  await flush();
  await new Promise<void>(resolve => setTimeout(resolve, 40));
  expect(useStore.getState().isProductSubscribed(row.product_key, 2)).toBe(true);
  expect(Alert.alert).not.toHaveBeenCalled();
});

it('Save all rates subscribes to the product even on an unindexed exact offer', async () => {
  await reset(true);
  const offer = { ...row, rate_index: undefined, public_offer_id: 'offer', exact_alert_eligible: true };
  useStore.getState().toggleSavedRate(offer, 'product');
  await flush();

  const state = useStore.getState();
  expect(state.subscriptions).toHaveLength(1);
  expect(state.isProductSubscribed(row.product_key, null)).toBe(true);
  expect(state.isProductSubscribed(row.product_key, null, offer.public_offer_id)).toBe(false);
});
