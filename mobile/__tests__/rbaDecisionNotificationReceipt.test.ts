import AsyncStorage from '@react-native-async-storage/async-storage';
import { deliverRbaAlerts } from '../src/data/rbaDecisionNotificationReceipt';

jest.mock(
  '@react-native-async-storage/async-storage',
  () => jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const augustHold = { date: '2026-08-11', rate: 4.35 };
beforeEach(async () => { await AsyncStorage.clear(); });

it('retries a denied scheduling attempt and serialises concurrent delivery', async () => {
  await expect(deliverRbaAlerts([augustHold], async () => false)).resolves.toBe(0);
  const deliver = async () => true;
  const counts = await Promise.all([deliverRbaAlerts([], deliver), deliverRbaAlerts([augustHold], deliver)]);
  expect(counts).toEqual([1, 0]);
});

it('retains decisions after a scheduling error', async () => {
  await expect(deliverRbaAlerts([augustHold], async () => { throw Error('scheduling failed'); })).rejects.toThrow();
  await expect(deliverRbaAlerts([], async () => true)).resolves.toBe(1);
});
