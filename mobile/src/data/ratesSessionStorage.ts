import AsyncStorage from '@react-native-async-storage/async-storage';

import { SECTION_ORDER } from '../constants';
import { debugLog } from '../lib/debugLog';
import type { SectionKey } from '../types';
import { normalizeSortKey, type Filters, type SortKey } from './selectors';
import { normalizeFilterSnapshot, type FilterSnapshot } from './subscriptions';

/** Stable AsyncStorage key. App version bumps must not clear or rename this. */
export const RATES_SESSION_STORAGE_KEY = 'ar-rates:session:v1';

/**
 * Prior key spellings retained for one-way migration only. Reads still succeed;
 * writes always use {@link RATES_SESSION_STORAGE_KEY}.
 */
export const LEGACY_RATES_SESSION_STORAGE_KEYS = [
  'ar-rates-session-v1',
  'ar.rates.session.v1',
] as const;

export const RATES_SESSION_STORAGE_VERSION = 1 as const;

export type PersistedRateAvailability = 'listed' | 'unlisted';
export type RatesSessionStorageStatus = 'pending' | 'ready' | 'empty' | 'unavailable';

export type PersistedRatesSection = {
  query: string;
  path: string[];
  hierarchyScoped: boolean;
  sort: SortKey;
  filters: FilterSnapshot;
  includeNonStandardOverride: boolean | null;
  availability: PersistedRateAvailability;
  scrollOffset: number;
  page: number;
};

type DurableRatesSection = {
  query: string;
  path: string[];
  hierarchyScoped: boolean;
  sort: SortKey;
  filters: Filters;
  includeNonStandardOverride: boolean | null;
  availability: PersistedRateAvailability;
  scrollOffset: number;
  page: number;
};

type DurableRatesSnapshot = {
  initialized: boolean;
  section: SectionKey;
  sections: Record<SectionKey, DurableRatesSection>;
};

export type PersistedRatesSession = {
  version: typeof RATES_SESSION_STORAGE_VERSION;
  section: SectionKey;
  sections: Record<SectionKey, PersistedRatesSection>;
};

let status: RatesSessionStorageStatus = 'pending';
let warmed: PersistedRatesSession | null = null;
let writeTimer: ReturnType<typeof setTimeout> | null = null;
let scrollTimer: ReturnType<typeof setTimeout> | null = null;
let writeChain: Promise<void> = Promise.resolve();

function stringList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function normalizeAvailability(value: unknown): PersistedRateAvailability {
  return value === 'unlisted' ? 'unlisted' : 'listed';
}

function normalizeOverride(value: unknown): boolean | null {
  return value === true || value === false ? value : null;
}

function normalizePage(value: unknown): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 ? value : 1;
}

function normalizeOffset(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 0;
}

/** Mortgage purpose/repayment stay in the encrypted customer profile only. */
function publicFilterSnapshot(filters: Filters | FilterSnapshot): FilterSnapshot {
  return normalizeFilterSnapshot({
    ...filters,
    loanPurposes: [],
    repaymentTypes: [],
  });
}

function filtersFromSnapshot(filters: FilterSnapshot): Filters {
  return {
    query: '',
    ...publicFilterSnapshot(filters),
    factCriteria: filters.factCriteria ?? [],
  };
}

function normalizePersistedSection(raw: unknown): PersistedRatesSection {
  const value = (raw && typeof raw === 'object' ? raw : {}) as Partial<PersistedRatesSection>;
  return {
    query: typeof value.query === 'string' ? value.query : '',
    path: stringList(value.path),
    hierarchyScoped: value.hierarchyScoped === true,
    sort: normalizeSortKey(typeof value.sort === 'string' ? value.sort : undefined),
    filters: publicFilterSnapshot((value.filters ?? {}) as FilterSnapshot),
    includeNonStandardOverride: normalizeOverride(value.includeNonStandardOverride),
    availability: normalizeAvailability(value.availability),
    scrollOffset: normalizeOffset(value.scrollOffset),
    page: normalizePage(value.page),
  };
}

function emptyPersistedSection(): PersistedRatesSection {
  return normalizePersistedSection({});
}

export function normalizePersistedRatesSession(raw: unknown): PersistedRatesSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Partial<PersistedRatesSession>;
  // Unknown future versions stay readable when they still carry section maps.
  if (value.version !== undefined && (typeof value.version !== 'number' || value.version < 1)) {
    return null;
  }
  const section = SECTION_ORDER.includes(value.section as SectionKey)
    ? (value.section as SectionKey)
    : 'Mortgage';
  const sections = Object.fromEntries(
    SECTION_ORDER.map((key) => [
      key,
      normalizePersistedSection(
        value.sections && typeof value.sections === 'object'
          ? (value.sections as Record<string, unknown>)[key]
          : undefined,
      ),
    ]),
  ) as Record<SectionKey, PersistedRatesSection>;
  return { version: RATES_SESSION_STORAGE_VERSION, section, sections };
}

export function durableRatesSection(section: DurableRatesSection): PersistedRatesSection {
  return {
    query: section.query,
    path: [...section.path],
    hierarchyScoped: section.hierarchyScoped,
    sort: section.sort,
    filters: publicFilterSnapshot(section.filters),
    includeNonStandardOverride: section.includeNonStandardOverride,
    availability: section.availability,
    scrollOffset: section.scrollOffset,
    page: section.page,
  };
}

export function durableRatesSession(snapshot: DurableRatesSnapshot): PersistedRatesSession {
  return {
    version: RATES_SESSION_STORAGE_VERSION,
    section: snapshot.section,
    sections: Object.fromEntries(
      SECTION_ORDER.map((key) => [key, durableRatesSection(snapshot.sections[key])]),
    ) as Record<SectionKey, PersistedRatesSection>,
  };
}

export function applyPersistedSection<T extends DurableRatesSection>(
  base: T,
  persisted: PersistedRatesSection,
  preferenceKey: string,
): T {
  return {
    ...base,
    query: persisted.query,
    path: [...persisted.path],
    hierarchyScoped: persisted.hierarchyScoped,
    sort: persisted.sort,
    filters: filtersFromSnapshot(persisted.filters),
    includeNonStandardOverride: persisted.includeNonStandardOverride,
    availability: persisted.availability,
    scrollOffset: persisted.scrollOffset,
    page: persisted.page,
    preferenceKey,
    // Compare selection and intent errors stay process-local.
    selectMode: false,
    selected: [],
    intentError: null,
  };
}

async function readRawSession(): Promise<string | null> {
  const current = await AsyncStorage.getItem(RATES_SESSION_STORAGE_KEY);
  if (current != null) return current;
  for (const key of LEGACY_RATES_SESSION_STORAGE_KEYS) {
    const legacy = await AsyncStorage.getItem(key);
    if (legacy == null) continue;
    try {
      await AsyncStorage.setItem(RATES_SESSION_STORAGE_KEY, legacy);
    } catch {
      // Copied value is still returned; stable-key write can retry later.
    }
    await AsyncStorage.removeItem(key).catch(() => undefined);
    return legacy;
  }
  return null;
}

export function getRatesSessionStorageStatus(): RatesSessionStorageStatus {
  return status;
}

export function isRatesSessionStorageWritable(): boolean {
  return status === 'ready' || status === 'empty';
}

/** Warm the in-memory cache before Rates initializes. Safe to call repeatedly. */
export async function openRatesSessionStorage(): Promise<PersistedRatesSession | null> {
  if (status !== 'pending') return warmed;
  try {
    const raw = await readRawSession();
    if (raw == null) {
      warmed = null;
      status = 'empty';
      return null;
    }
    const parsed = normalizePersistedRatesSession(JSON.parse(raw));
    warmed = parsed;
    status = parsed ? 'ready' : 'empty';
    return warmed;
  } catch (error) {
    // Leave pending→unavailable without caching empty, so defaults cannot overwrite unread data.
    status = 'unavailable';
    warmed = null;
    debugLog.warn(
      'rates-session',
      `open failed; retaining unread disk state: ${String((error as Error)?.message ?? error)}`,
    );
    return null;
  }
}

export function peekRatesSessionStorage(): PersistedRatesSession | null {
  return status === 'ready' ? warmed : null;
}

function encode(session: PersistedRatesSession): string {
  return JSON.stringify(session);
}

async function writeSession(session: PersistedRatesSession): Promise<void> {
  const encoded = encode(session);
  await AsyncStorage.setItem(RATES_SESSION_STORAGE_KEY, encoded);
  warmed = session;
  status = 'ready';
  await Promise.all(
    LEGACY_RATES_SESSION_STORAGE_KEYS.map((key) => AsyncStorage.removeItem(key).catch(() => undefined)),
  );
}

function enqueueWrite(): void {
  writeChain = writeChain
    .catch(() => undefined)
    .then(async () => {
      if (!isRatesSessionStorageWritable()) return;
      const latest = warmed;
      if (!latest) return;
      try {
        await writeSession(latest);
      } catch (error) {
        debugLog.warn(
          'rates-session',
          `persist failed; latest snapshot retained for retry: ${String((error as Error)?.message ?? error)}`,
        );
      }
    });
}

/** Persist durable Rates list intent (filters/sort/query/page) across restarts and APK updates. */
export function scheduleRatesSessionPersist(
  snapshot: DurableRatesSnapshot,
  options: { immediate?: boolean } = {},
): void {
  if (!snapshot.initialized || !isRatesSessionStorageWritable()) return;
  warmed = durableRatesSession(snapshot);
  status = 'ready';
  if (writeTimer) clearTimeout(writeTimer);
  if (options.immediate) {
    writeTimer = null;
    enqueueWrite();
    return;
  }
  writeTimer = setTimeout(() => {
    writeTimer = null;
    enqueueWrite();
  }, 120);
}

/** Scroll offset alone uses a longer debounce so list scrolling stays light. */
export function scheduleRatesSessionScrollPersist(
  section: SectionKey,
  offset: number,
): void {
  if (!isRatesSessionStorageWritable()) return;
  const base = warmed ?? {
    version: RATES_SESSION_STORAGE_VERSION,
    section: 'Mortgage' as SectionKey,
    sections: Object.fromEntries(
      SECTION_ORDER.map((key) => [key, emptyPersistedSection()]),
    ) as Record<SectionKey, PersistedRatesSection>,
  };
  warmed = {
    ...base,
    sections: {
      ...base.sections,
      [section]: { ...base.sections[section], scrollOffset: offset },
    },
  };
  status = 'ready';
  if (scrollTimer) clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    scrollTimer = null;
    enqueueWrite();
  }, 500);
}

export async function flushRatesSessionPersist(): Promise<void> {
  if (writeTimer) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  if (scrollTimer) {
    clearTimeout(scrollTimer);
    scrollTimer = null;
  }
  enqueueWrite();
  await writeChain.catch(() => undefined);
}

/** Test helper — clears warm cache and storage. */
export async function resetRatesSessionStorageForTests(): Promise<void> {
  if (writeTimer) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  if (scrollTimer) {
    clearTimeout(scrollTimer);
    scrollTimer = null;
  }
  writeChain = Promise.resolve();
  status = 'pending';
  warmed = null;
  await AsyncStorage.removeItem(RATES_SESSION_STORAGE_KEY);
  await Promise.all(
    LEGACY_RATES_SESSION_STORAGE_KEYS.map((key) => AsyncStorage.removeItem(key)),
  );
}

export function ratesSessionStorageHasDurableChoice(section: PersistedRatesSection): boolean {
  const filters = filtersFromSnapshot(section.filters);
  return (
    section.query.trim().length > 0 ||
    section.path.length > 0 ||
    section.hierarchyScoped ||
    section.sort !== 'rate' ||
    section.availability !== 'listed' ||
    section.includeNonStandardOverride != null ||
    filters.providers.length > 0 ||
    filters.rateTypes.length > 0 ||
    filters.lvrTiers.length > 0 ||
    filters.depositKinds.length > 0 ||
    filters.interestPayments.length > 0 ||
    filters.accountFeatures.length > 0 ||
    filters.eligibilityCriteria.length > 0 ||
    filters.factCriteria.length > 0 ||
    filters.includeNonStandard ||
    filters.includeLowSavingsRates === true ||
    filters.includeZeroSavingsRates === true ||
    filters.includeUnlinkedProducts === true ||
    filters.factMatchMode === 'unknown' ||
    section.scrollOffset > 0 ||
    section.page > 1
  );
}

export function emptyPersistedRatesSession(): PersistedRatesSession {
  return {
    version: RATES_SESSION_STORAGE_VERSION,
    section: 'Mortgage',
    sections: Object.fromEntries(
      SECTION_ORDER.map((key) => [key, emptyPersistedSection()]),
    ) as Record<SectionKey, PersistedRatesSection>,
  };
}
