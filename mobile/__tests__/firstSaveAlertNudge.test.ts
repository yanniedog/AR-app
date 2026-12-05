import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

import {
  FIRST_SAVE_ALERT_NUDGE_KEY,
  firstSaveAlertNudgeAlreadyShown,
  markFirstSaveAlertNudgeShown,
  maybeOfferFirstSaveAlertNudge,
  resetFirstSaveAlertNudgeForTests,
} from '../src/lib/firstSaveAlertNudge';
import type { RateRow } from '../src/types';

jest.mock('../src/data/notifications', () => ({
  ensurePermissions: jest.fn(async () => true),
}));

const { ensurePermissions } = jest.requireMock('../src/data/notifications') as {
  ensurePermissions: jest.Mock<Promise<boolean>, []>;
};

const row: RateRow = {
  provider: 'Example Bank',
  product_key: 'EX|HL',
  product_name: 'Home loan',
  rate_index: 2,
  rate: '0.06',
};

async function flush(): Promise<void> {
  await new Promise<void>(resolve => setTimeout(resolve, 0));
}

beforeEach(async () => {
  await AsyncStorage.clear();
  await resetFirstSaveAlertNudgeForTests();
  jest.spyOn(Alert, 'alert').mockImplementation(jest.fn());
  ensurePermissions.mockReset();
  ensurePermissions.mockResolvedValue(true);
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('skips when alerts are already enabled', async () => {
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: true, enableAlertsForSaved: jest.fn(() => true) },
  );
  await flush();
  expect(Alert.alert).not.toHaveBeenCalled();
  expect(await firstSaveAlertNudgeAlreadyShown()).toBe(false);
});

test('offers Enable alerts once with provider · product facts', async () => {
  const enableAlertsForSaved = jest.fn(() => true);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
  const [title, message, buttons] = (Alert.alert as jest.Mock).mock.calls[0];
  expect(title).toBe('Enable alerts');
  expect(message).toBe('Example Bank · Home loan');
  expect(buttons.map((button: { text: string }) => button.text)).toEqual(['Not now', 'Alerts on']);
  expect(await AsyncStorage.getItem(FIRST_SAVE_ALERT_NUDGE_KEY)).toBe('1');

  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
});

test('concurrent Saves claim the one-shot gate only once', async () => {
  const enableAlertsForSaved = jest.fn(() => true);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  maybeOfferFirstSaveAlertNudge(
    { row: { ...row, product_key: 'EX|OTHER', product_name: 'Other' }, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
});

test('Alerts on enables through the atomic callback', async () => {
  const enableAlertsForSaved = jest.fn(() => true);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(ensurePermissions).toHaveBeenCalled();
  expect(enableAlertsForSaved).toHaveBeenCalled();
});

test('subscribe failure surfaces Alert unavailable without implying success', async () => {
  const enableAlertsForSaved = jest.fn(() => false);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(Alert.alert).toHaveBeenLastCalledWith('Alert unavailable');
});

test('removed save is a no-op without Alert unavailable', async () => {
  const enableAlertsForSaved = jest.fn(() => 'gone' as const);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(Alert.alert).toHaveBeenCalledTimes(1);
});

test('permission refusal surfaces Notifications disabled without enabling', async () => {
  ensurePermissions.mockResolvedValue(false);
  const enableAlertsForSaved = jest.fn(() => true);
  maybeOfferFirstSaveAlertNudge(
    { row, scope: 'rate' },
    { notificationsAlreadyEnabled: false, enableAlertsForSaved },
  );
  await flush();
  const enable = (Alert.alert as jest.Mock).mock.calls[0][2][1].onPress as () => void;
  enable();
  await flush();
  expect(enableAlertsForSaved).not.toHaveBeenCalled();
  expect(Alert.alert).toHaveBeenLastCalledWith('Notifications disabled');
});

test('mark helper persists the one-shot gate', async () => {
  expect(await firstSaveAlertNudgeAlreadyShown()).toBe(false);
  await markFirstSaveAlertNudgeShown();
  expect(await firstSaveAlertNudgeAlreadyShown()).toBe(true);
});
