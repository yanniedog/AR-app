import { Platform } from 'react-native';
import { SECURE_STORE_KEYS } from '../src/lib/secureStoreKey';
import { deleteSecureStoreValue, readSecureStoreValue, writeSecureStoreValue } from '../src/lib/secureStoreValue';
import { loadCustomerProfile, startFreshCustomerProfile, updateCustomerProfile } from '../src/data/customerProfileStorage';
jest.mock('../src/lib/secureStoreValue', () => ({ deleteSecureStoreValue: jest.fn(), readSecureStoreValue: jest.fn(), writeSecureStoreValue: jest.fn() }));
const values = new Map<string, string>();
const originalOS = Platform.OS;
beforeEach(() => {
  values.clear(); jest.clearAllMocks(); Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
  jest.mocked(readSecureStoreValue).mockImplementation(async key => values.get(key) ?? null);
  jest.mocked(deleteSecureStoreValue).mockImplementation(async key => { values.delete(key); });
  jest.mocked(writeSecureStoreValue).mockImplementation(async (key, value) => { values.set(key, value); });
});
afterAll(() => Object.defineProperty(Platform, 'OS', { configurable: true, value: originalOS }));
test('migrates with verified destination write while preserving exact original scenario', async () => {
  const raw = '{"version":3,"savings":{"balance":"0"},"extra":[false,0]}';
  values.set(SECURE_STORE_KEYS.userRateScenario, raw);
  const p = await loadCustomerProfile();
  expect(p.answers['legacy.savings.balance']).toMatchObject({ state: 'known', fact: { value: '0' } });
  expect(values.get(SECURE_STORE_KEYS.userRateScenario)).toBe(raw);
  expect(writeSecureStoreValue).toHaveBeenCalledTimes(1);
  expect(await loadCustomerProfile()).toEqual(p);
});
test('failed legacy read never creates a replacement', async () => {
  jest.mocked(readSecureStoreValue).mockImplementation(async key => { if (key === SECURE_STORE_KEYS.userRateScenario) throw new Error('locked'); return null; });
  await expect(loadCustomerProfile()).rejects.toThrow(); expect(writeSecureStoreValue).not.toHaveBeenCalled();
});
test('interrupted migration retains original and retries safely', async () => {
  const raw = '{"version":3,"savings":{"balance":"12"}}'; values.set(SECURE_STORE_KEYS.userRateScenario, raw);
  jest.mocked(writeSecureStoreValue).mockRejectedValueOnce(new Error('interrupted'));
  await expect(loadCustomerProfile()).rejects.toThrow('interrupted');
  expect(values.get(SECURE_STORE_KEYS.userRateScenario)).toBe(raw);
  expect((await loadCustomerProfile()).legacyScenario).toEqual(JSON.parse(raw));
});
test('future profile and corrupt profile are never overwritten', async () => {
  for (const raw of ['{"version":99}', '{corrupt']) {
    values.set(SECURE_STORE_KEYS.customerProfile, raw);
    await expect(loadCustomerProfile()).rejects.toThrow(); expect(values.get(SECURE_STORE_KEYS.customerProfile)).toBe(raw);
  }
  expect(writeSecureStoreValue).not.toHaveBeenCalled();
});
test('failed readback is not reported as migrated', async () => {
  jest.mocked(writeSecureStoreValue).mockResolvedValue(undefined);
  await expect(loadCustomerProfile()).rejects.toThrow('verified');
});
test('incomplete committed profile remains blocked on retry and never remigrates legacy', async () => {
  values.set(SECURE_STORE_KEYS.userRateScenario, '{"version":3}');
  jest.mocked(readSecureStoreValue).mockImplementation(async (key, options) => {
    if (key === SECURE_STORE_KEYS.customerProfile) {
      expect(options).toEqual({ preserveIncomplete: true });
      throw new Error('Incomplete encrypted value retained unchanged.');
    }
    return values.get(key) ?? null;
  });
  await expect(loadCustomerProfile()).rejects.toThrow('retained unchanged');
  await expect(loadCustomerProfile()).rejects.toThrow('retained unchanged');
  expect(writeSecureStoreValue).not.toHaveBeenCalled();
});
test('concurrent edits read latest profile and preserve both changes', async () => {
  await loadCustomerProfile();
  await Promise.all([updateCustomerProfile(p => ({ ...p, legacyScenario: { keep: 1 } })), updateCustomerProfile(p => ({ ...p, definitions: { ...p.definitions } }))]);
  expect(await loadCustomerProfile()).toMatchObject({ revision: 2, legacyScenario: { keep: 1 } });
});
test('web never reads or writes customer data', async () => {
  Object.defineProperty(Platform, 'OS', { configurable: true, value: 'web' });
  await expect(loadCustomerProfile()).rejects.toThrow('installed app');
  expect(readSecureStoreValue).not.toHaveBeenCalled(); expect(writeSecureStoreValue).not.toHaveBeenCalled();
});

test('start fresh sets an unreadable profile aside before writing an empty one', async () => {
  values.set(SECURE_STORE_KEYS.customerProfile, '{corrupt');
  const fresh = await startFreshCustomerProfile(() => new Date('2026-11-30T02:00:00Z'));
  expect(JSON.parse(values.get(SECURE_STORE_KEYS.customerProfileSetAside)!)).toEqual([{ setAsideAt: '2026-11-30T02:00:00.000Z', value: '{corrupt' }]);
  expect(fresh.inputState).toBeDefined();
  expect(await loadCustomerProfile()).toEqual(fresh);
  values.set(SECURE_STORE_KEYS.customerProfile, '{again');
  await startFreshCustomerProfile(() => new Date('2026-11-30T03:00:00Z'));
  expect(JSON.parse(values.get(SECURE_STORE_KEYS.customerProfileSetAside)!).map((c: { value: string }) => c.value)).toEqual(['{corrupt', '{again']);
});
test('start fresh retains readable answers and starts the scenario empty after migration fails', async () => {
  values.set(SECURE_STORE_KEYS.userRateScenario, '{"version":3,"savings":{"balance":"12"}}');
  const readable = await loadCustomerProfile();
  expect(readable.answers['legacy.savings.balance']).toBeDefined();
  const stored = JSON.stringify({ ...readable, inputState: undefined });
  values.set(SECURE_STORE_KEYS.customerProfile, stored);
  values.set(SECURE_STORE_KEYS.userRateScenario, '{corrupt');
  await expect(loadCustomerProfile()).rejects.toThrow();
  const fresh = await startFreshCustomerProfile();
  expect(fresh.answers).toEqual(readable.answers);
  expect(fresh.inputState?.scenario.savings.balance).toBe('');
  expect(JSON.parse(values.get(SECURE_STORE_KEYS.customerProfileSetAside)!)[0].value).toBe(stored);
  expect(values.get(SECURE_STORE_KEYS.userRateScenario)).toBe('{corrupt');
  expect(await loadCustomerProfile()).toEqual(fresh);
});
test('a failed first archive verification restores the missing key', async () => {
  values.set(SECURE_STORE_KEYS.customerProfile, '{corrupt');
  jest.mocked(writeSecureStoreValue).mockImplementation(async key => { values.set(key, 'torn'); });
  await expect(startFreshCustomerProfile()).rejects.toThrow('could not be set aside');
  expect(values.has(SECURE_STORE_KEYS.customerProfileSetAside)).toBe(false);
  expect(values.get(SECURE_STORE_KEYS.customerProfile)).toBe('{corrupt');
});
test('a retry does not set the same unreadable copy aside twice', async () => {
  values.set(SECURE_STORE_KEYS.customerProfileSetAside, JSON.stringify([{ setAsideAt: null, value: 'a' }, { setAsideAt: null, value: 'b' }, { setAsideAt: null, value: '{corrupt' }]));
  values.set(SECURE_STORE_KEYS.customerProfile, '{corrupt');
  await startFreshCustomerProfile();
  expect(JSON.parse(values.get(SECURE_STORE_KEYS.customerProfileSetAside)!).map((c: { value: string }) => c.value)).toEqual(['a', 'b', '{corrupt']);
});
test('start fresh changes nothing when the stored copy cannot be read or set aside', async () => {
  jest.mocked(readSecureStoreValue).mockRejectedValueOnce(new Error('locked'));
  await expect(startFreshCustomerProfile()).rejects.toThrow('locked');
  expect(writeSecureStoreValue).not.toHaveBeenCalled();
  const archive = JSON.stringify([{ setAsideAt: null, value: 'older' }]);
  values.set(SECURE_STORE_KEYS.customerProfileSetAside, archive);
  values.set(SECURE_STORE_KEYS.customerProfile, '{corrupt');
  jest.mocked(writeSecureStoreValue).mockImplementation(async (key, value) => {
    if (key === SECURE_STORE_KEYS.customerProfileSetAside && value !== archive) { values.set(key, 'torn'); throw new Error('full'); }
    values.set(key, value);
  });
  await expect(startFreshCustomerProfile()).rejects.toThrow('full');
  expect(jest.mocked(writeSecureStoreValue).mock.calls.map(([key]) => key)).toEqual([SECURE_STORE_KEYS.customerProfileSetAside, SECURE_STORE_KEYS.customerProfileSetAside]);
  expect(values.get(SECURE_STORE_KEYS.customerProfileSetAside)).toBe(archive);
  expect(values.get(SECURE_STORE_KEYS.customerProfile)).toBe('{corrupt');
  jest.mocked(writeSecureStoreValue).mockImplementation(async (key, value) => {
    values.set(key, key === SECURE_STORE_KEYS.customerProfileSetAside && value !== archive ? 'unverifiable' : value);
  });
  await expect(startFreshCustomerProfile()).rejects.toThrow('could not be set aside');
  expect(values.get(SECURE_STORE_KEYS.customerProfileSetAside)).toBe(archive);
  expect(values.get(SECURE_STORE_KEYS.customerProfile)).toBe('{corrupt');
});
