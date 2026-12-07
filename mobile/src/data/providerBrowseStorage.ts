import AsyncStorage from '@react-native-async-storage/async-storage';

import { debugLog } from '../lib/debugLog';
import {
  normalizeProfileFilters,
  type ProfileFilters,
} from './profile';

/** Stable AsyncStorage key for per-lender browse filters (rate type, purpose, etc.). */
export const PROVIDER_BROWSE_STORAGE_KEY = 'ar-rates:provider-browse:v1';

export const LEGACY_PROVIDER_BROWSE_STORAGE_KEYS = [
  'ar-rates-provider-browse-v1',
  'ar.provider.browse.v1',
] as const;

export const PROVIDER_BROWSE_STORAGE_VERSION = 1 as const;

export type ProviderBrowseStorageStatus = 'pending' | 'ready' | 'empty' | 'unavailable';

export type PersistedProviderBrowseEntry = {
  /** Null means inherit the global saved profile; only local overrides are stored. */
  profile: ProfileFilters | null;
  view: 'carousel' | 'list';
};

export type PersistedProviderBrowse = {
  version: typeof PROVIDER_BROWSE_STORAGE_VERSION;
  providers: Record<string, PersistedProviderBrowseEntry>;
};

const MAX_PROVIDERS = 32;

let status: ProviderBrowseStorageStatus = 'pending';
let warmed: PersistedProviderBrowse | null = null;
let writeTimer: ReturnType<typeof setTimeout> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function normalizeView(value: unknown): 'carousel' | 'list' {
  return value === 'carousel' ? 'carousel' : 'list';
}

function normalizeEntry(raw: unknown): PersistedProviderBrowseEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Partial<PersistedProviderBrowseEntry> & { profile?: unknown };
  const hasProfile = Object.prototype.hasOwnProperty.call(value, 'profile');
  return {
    profile: !hasProfile || value.profile == null
      ? null
      : normalizeProfileFilters(value.profile as Partial<ProfileFilters>),
    view: normalizeView(value.view),
  };
}

export function normalizePersistedProviderBrowse(raw: unknown): PersistedProviderBrowse | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Partial<PersistedProviderBrowse>;
  if (value.version !== undefined && (typeof value.version !== 'number' || value.version < 1)) {
    return null;
  }
  const providers: Record<string, PersistedProviderBrowseEntry> = {};
  if (value.providers && typeof value.providers === 'object') {
    for (const [name, entry] of Object.entries(value.providers)) {
      if (typeof name !== 'string' || !name.trim()) continue;
      const normalized = normalizeEntry(entry);
      if (normalized) providers[name] = normalized;
    }
  }
  return { version: PROVIDER_BROWSE_STORAGE_VERSION, providers };
}

async function readRaw(): Promise<string | null> {
  const current = await AsyncStorage.getItem(PROVIDER_BROWSE_STORAGE_KEY);
  if (current != null) return current;
  for (const key of LEGACY_PROVIDER_BROWSE_STORAGE_KEYS) {
    const legacy = await AsyncStorage.getItem(key);
    if (legacy == null) continue;
    try {
      await AsyncStorage.setItem(PROVIDER_BROWSE_STORAGE_KEY, legacy);
    } catch {
      // Return the legacy payload even when the stable-key copy fails.
    }
    await AsyncStorage.removeItem(key).catch(() => undefined);
    return legacy;
  }
  return null;
}

export function getProviderBrowseStorageStatus(): ProviderBrowseStorageStatus {
  return status;
}

export function isProviderBrowseStorageWritable(): boolean {
  return status === 'ready' || status === 'empty';
}

export async function openProviderBrowseStorage(): Promise<PersistedProviderBrowse | null> {
  if (status !== 'pending') return warmed;
  try {
    const raw = await readRaw();
    if (raw == null) {
      warmed = null;
      status = 'empty';
      return null;
    }
    const parsed = normalizePersistedProviderBrowse(JSON.parse(raw));
    warmed = parsed;
    status = parsed ? 'ready' : 'empty';
    return warmed;
  } catch (error) {
    status = 'unavailable';
    warmed = null;
    debugLog.warn(
      'provider-browse',
      `open failed; retaining unread disk state: ${String((error as Error)?.message ?? error)}`,
    );
    return null;
  }
}

export function peekProviderBrowseStorage(): PersistedProviderBrowse | null {
  return status === 'ready' ? warmed : null;
}

export function readProviderBrowseEntry(provider: string): PersistedProviderBrowseEntry | null {
  if (status !== 'ready') return null;
  const stored = warmed?.providers[provider];
  if (!stored) return null;
  return {
    profile: stored.profile ? normalizeProfileFilters(stored.profile) : null,
    view: stored.view,
  };
}

function trimProviders(
  providers: Record<string, PersistedProviderBrowseEntry>,
  touch: string,
): Record<string, PersistedProviderBrowseEntry> {
  const next = { ...providers, [touch]: providers[touch] };
  const keys = Object.keys(next);
  if (keys.length <= MAX_PROVIDERS) return next;
  for (const key of keys) {
    if (key === touch) continue;
    delete next[key];
    if (Object.keys(next).length <= MAX_PROVIDERS) break;
  }
  return next;
}

async function writeBrowse(value: PersistedProviderBrowse): Promise<void> {
  await AsyncStorage.setItem(PROVIDER_BROWSE_STORAGE_KEY, JSON.stringify(value));
  warmed = value;
  status = 'ready';
  await Promise.all(
    LEGACY_PROVIDER_BROWSE_STORAGE_KEYS.map((key) => AsyncStorage.removeItem(key).catch(() => undefined)),
  );
}

function enqueueWrite(): void {
  writeChain = writeChain
    .catch(() => undefined)
    .then(async () => {
      if (!isProviderBrowseStorageWritable()) return;
      const latest = warmed;
      if (!latest) return;
      try {
        await writeBrowse(latest);
      } catch (error) {
        debugLog.warn(
          'provider-browse',
          `persist failed; latest snapshot retained for retry: ${String((error as Error)?.message ?? error)}`,
        );
      }
    });
}

export function scheduleProviderBrowsePersist(
  provider: string,
  entry: PersistedProviderBrowseEntry,
): void {
  if (!isProviderBrowseStorageWritable()) return;
  const base = warmed ?? { version: PROVIDER_BROWSE_STORAGE_VERSION, providers: {} };
  const providers = trimProviders(
    {
      ...base.providers,
      [provider]: {
        profile: entry.profile ? normalizeProfileFilters(entry.profile) : null,
        view: normalizeView(entry.view),
      },
    },
    provider,
  );
  warmed = { version: PROVIDER_BROWSE_STORAGE_VERSION, providers };
  status = 'ready';
  if (writeTimer) clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    writeTimer = null;
    enqueueWrite();
  }, 120);
}

export async function flushProviderBrowsePersist(): Promise<void> {
  if (writeTimer) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  enqueueWrite();
  await writeChain.catch(() => undefined);
}

export async function resetProviderBrowseStorageForTests(): Promise<void> {
  if (writeTimer) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  writeChain = Promise.resolve();
  status = 'pending';
  warmed = null;
  await AsyncStorage.removeItem(PROVIDER_BROWSE_STORAGE_KEY);
  await Promise.all(
    LEGACY_PROVIDER_BROWSE_STORAGE_KEYS.map((key) => AsyncStorage.removeItem(key)),
  );
}
