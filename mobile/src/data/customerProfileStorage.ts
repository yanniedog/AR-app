import { Platform } from 'react-native';
import { SECURE_STORE_KEYS } from '../lib/secureStoreKey';
import { deleteSecureStoreValue, readSecureStoreValue, writeSecureStoreValue } from '../lib/secureStoreValue';
import { type CustomerProfile, validateProfile } from './customerProfile';
import { migrateCustomerProfile } from './customerProfileMigration';
import { migrateInputState, reconcileProfileAnswers } from './customerInputState';

export type CustomerProfileEvent = { reset?: boolean };
const listeners = new Set<(profile: CustomerProfile, event: CustomerProfileEvent) => void>();
export function subscribeCustomerProfile(listener: (profile: CustomerProfile, event: CustomerProfileEvent) => void): () => void {
  listeners.add(listener); return () => listeners.delete(listener);
}
function publish(profile: CustomerProfile, event: CustomerProfileEvent = {}): CustomerProfile {
  // Consumer rendering must not turn an already verified storage write into a failure.
  listeners.forEach(listener => { try { listener(profile, event); } catch { /* Subscribers retry their own state. */ } });
  return profile;
}

let tail: Promise<unknown> = Promise.resolve();
function serial<T>(work: () => Promise<T>): Promise<T> {
  const next = tail.catch(() => undefined).then(work); tail = next; return next;
}
function nativeOnly(): void { if (Platform.OS === 'web') throw new Error('Customer inputs are available only in the installed app.'); }
async function load(): Promise<CustomerProfile> {
  nativeOnly();
  const current = await readSecureStoreValue(SECURE_STORE_KEYS.customerProfile, { preserveIncomplete: true });
  const existing = current !== null ? validateProfile(JSON.parse(current)) : null;
  if (existing?.inputState) return existing;
  const legacy = await readSecureStoreValue(SECURE_STORE_KEYS.userRateScenario, { preserveIncomplete: true });
  const source = legacy === null ? null : JSON.parse(legacy);
  const comparison = await readSecureStoreValue(SECURE_STORE_KEYS.mortgageComparisonProfile, { preserveIncomplete: true });
  const base = existing ?? migrateCustomerProfile(source);
  const migrated = validateProfile({ ...base, inputState: migrateInputState(base, source, comparison === null ? null : JSON.parse(comparison)) });
  const encoded = JSON.stringify(migrated);
  await writeSecureStoreValue(SECURE_STORE_KEYS.customerProfile, encoded);
  if (await readSecureStoreValue(SECURE_STORE_KEYS.customerProfile, { preserveIncomplete: true }) !== encoded) throw new Error('Customer profile write could not be verified.');
  // Never delete, rewrite or mark the existing scenario migrated.
  return publish(migrated);
}
export function loadCustomerProfile(): Promise<CustomerProfile> { return serial(load); }
export function updateCustomerProfile(change: (current: CustomerProfile) => CustomerProfile): Promise<CustomerProfile> {
  return serial(async () => {
    const current = await load();
    const next = validateProfile({ ...reconcileProfileAnswers(current, change(current)), revision: current.revision + 1 });
    const encoded = JSON.stringify(next);
    await writeSecureStoreValue(SECURE_STORE_KEYS.customerProfile, encoded);
    if (await readSecureStoreValue(SECURE_STORE_KEYS.customerProfile, { preserveIncomplete: true }) !== encoded) throw new Error('Customer profile write could not be verified.');
    return publish(next);
  });
}

const MAX_SET_ASIDE_COPIES = 3;

type SetAsideCopy = { setAsideAt: string | null; value: string };

/**
 * The user's explicit "Start fresh" after unreadable saved inputs. Whatever profile is
 * stored is set aside under its own key before writing empty scenario inputs.
 * Validated answers and negotiated terms stay available. A read that fails
 * outright (keystore unavailable) refuses, because the stored bytes cannot be
 * preserved first; a set-aside that cannot be verified restores the previous archive.
 */
export function startFreshCustomerProfile(now: () => Date = () => new Date()): Promise<CustomerProfile> {
  return serial(async () => {
    nativeOnly();
    const stored = await readSecureStoreValue(SECURE_STORE_KEYS.customerProfile, { preserveIncomplete: true });
    if (stored !== null) {
      const previous = await readSecureStoreValue(SECURE_STORE_KEYS.customerProfileSetAside, { preserveIncomplete: true });
      let copies: SetAsideCopy[] = [];
      try {
        const parsed: unknown = previous === null ? [] : JSON.parse(previous);
        copies = (Array.isArray(parsed) ? parsed : [parsed]) as SetAsideCopy[];
      } catch { copies = [{ setAsideAt: null, value: previous! }]; }
      // A retry after a later failure must not evict older distinct copies.
      if (!copies.some(copy => copy?.value === stored)) {
        const setAside = JSON.stringify([...copies, { setAsideAt: now().toISOString(), value: stored }].slice(-MAX_SET_ASIDE_COPIES));
        let verified = false;
        try {
          await writeSecureStoreValue(SECURE_STORE_KEYS.customerProfileSetAside, setAside);
          verified = await readSecureStoreValue(SECURE_STORE_KEYS.customerProfileSetAside, { preserveIncomplete: true }) === setAside;
        } finally {
          // Keep the earlier archive intact whenever the replacement is not verified.
          if (!verified) {
            if (previous === null) await deleteSecureStoreValue(SECURE_STORE_KEYS.customerProfileSetAside);
            else await writeSecureStoreValue(SECURE_STORE_KEYS.customerProfileSetAside, previous);
          }
        }
        if (!verified) throw new Error('The unreadable saved inputs could not be set aside, so nothing was changed.');
      }
    }
    const base = migrateCustomerProfile(null);
    const inputState = migrateInputState(base, null, null);
    let retained: CustomerProfile | null = null;
    if (stored !== null) {
      try {
        retained = validateProfile({ ...JSON.parse(stored), inputState });
      } catch { /* The verified set-aside retains the original unreadable profile. */ }
    }
    const fresh = validateProfile(retained
      ? { ...retained, revision: retained.revision + 1 }
      : { ...base, inputState });
    const encoded = JSON.stringify(fresh);
    await writeSecureStoreValue(SECURE_STORE_KEYS.customerProfile, encoded);
    if (await readSecureStoreValue(SECURE_STORE_KEYS.customerProfile, { preserveIncomplete: true }) !== encoded) throw new Error('Customer profile write could not be verified.');
    return publish(fresh, { reset: true });
  });
}
