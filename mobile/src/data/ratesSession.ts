import { create } from 'zustand';

import { SECTION_ORDER } from '../constants';
import { isPerformanceAuditGateActive } from '../lib/performanceAuditGate';
import type { SectionKey } from '../types';
import { EMPTY_FILTERS, type Filters, type SortKey } from './selectors';
import type { Prefs } from './storeTypes';
import { PROFILE_GROUPS, profileFeaturesForSection } from './profile';
import {
  applyPersistedSection,
  isRatesSessionStorageWritable,
  peekRatesSessionStorage,
  scheduleRatesSessionPersist,
  scheduleRatesSessionScrollPersist,
  type PersistedRatesSession,
} from './ratesSessionStorage';

export type RateAvailability = 'listed' | 'unlisted';
export interface RatesSectionState {
  query: string;
  path: string[];
  hierarchyScoped: boolean;
  sort: SortKey;
  filters: Filters;
  includeNonStandardOverride: boolean | null;
  availability: RateAvailability;
  selectMode: boolean;
  selected: string[];
  scrollOffset: number;
  page: number;
  preferenceKey: string;
  intentError: string | null;
}
export interface RatesSessionSnapshot {
  initialized: boolean;
  section: SectionKey;
  sections: Record<SectionKey, RatesSectionState>;
}
const emptySection = (): RatesSectionState => ({
  query: '', path: [], hierarchyScoped: false, sort: 'rate',
  filters: { ...EMPTY_FILTERS }, includeNonStandardOverride: null,
  availability: 'listed', selectMode: false, selected: [], scrollOffset: 0, page: 1, preferenceKey: '', intentError: null,
});
const initial = (): RatesSessionSnapshot => ({ initialized: false, section: 'Mortgage',
  sections: { Mortgage: emptySection(), Savings: emptySection(), TD: emptySection() } });
/** In-memory Rates workspace. Durable list intent is mirrored to AsyncStorage. */
export const useRatesSession = create<RatesSessionSnapshot>(() => initial());
let restoreRevision = 0;
/** Explicit snapshot restoration can change scroll on the same data/page. */
export function getRatesSessionRestoreRevision(): number { return restoreRevision; }
function preferenceKey(prefs: Prefs, section: SectionKey): string {
  return JSON.stringify([prefs.includeNonStandard, prefs.ratesPageSize, section === 'Mortgage' ? prefs.mortgageRateMetric : prefs.depositRankMetric,
    PROFILE_GROUPS.filter(group => group.section === section).map(group => prefs.profileFilters[group.key]),
    profileFeaturesForSection(prefs.profileFilters, section)]);
}

function persistIfNeeded(immediate = false): void {
  // Audits explore temporary filters; keep the last user-owned disk snapshot intact.
  if (isPerformanceAuditGateActive()) return;
  if (!isRatesSessionStorageWritable()) return;
  scheduleRatesSessionPersist(useRatesSession.getState(), { immediate });
}

function seedFromPersisted(
  prefs: Prefs,
  section: SectionKey,
  persisted: PersistedRatesSession | null,
  mortgageFacets: Pick<Filters, 'loanPurposes' | 'repaymentTypes'>,
): RatesSessionSnapshot['sections'] {
  return Object.fromEntries(SECTION_ORDER.map(key => {
    const base = emptySection();
    const saved = persisted?.sections[key];
    const seeded = saved
      ? applyPersistedSection(base, saved, preferenceKey(prefs, key))
      : { ...base, preferenceKey: preferenceKey(prefs, key) };
    if (key !== 'Mortgage') return [key, seeded];
    // Encrypted comparison facets remain the only durable source for purpose/repayment.
    return [key, {
      ...seeded,
      filters: {
        ...seeded.filters,
        loanPurposes: mortgageFacets.loanPurposes,
        repaymentTypes: mortgageFacets.repaymentTypes,
      },
    }];
  })) as RatesSessionSnapshot['sections'];
}

export function initializeRatesSession(prefs: Prefs, section: SectionKey): void {
  const current = useRatesSession.getState();
  if (current.initialized) return;
  const { loanPurposes, repaymentTypes } = current.sections.Mortgage.filters;
  const persisted = peekRatesSessionStorage();
  const sections = seedFromPersisted(prefs, section, persisted, { loanPurposes, repaymentTypes });
  // Active family stays owned by the persisted store `activeSection` argument.
  useRatesSession.setState({ initialized: true, section, sections });
  // Only rewrite disk once storage opened successfully (empty or ready).
  persistIfNeeded(true);
}
/** Saved scope/ranking changes reset affected pages without altering temporary choices. */
export function syncRatesPreferences(prefs: Prefs): void {
  const current = useRatesSession.getState();
  if (!current.initialized) return;
  const sections = { ...current.sections };
  let changed = false;
  for (const section of SECTION_ORDER) {
    const key = preferenceKey(prefs, section);
    if (sections[section].preferenceKey === key) continue;
    sections[section] = { ...sections[section], preferenceKey: key, page: 1, scrollOffset: 0 };
    changed = true;
  }
  if (changed) {
    useRatesSession.setState({ sections });
    persistIfNeeded();
  }
}
export function changeRatesSection(section: SectionKey): void {
  useRatesSession.setState({ section });
  persistIfNeeded();
}
export function updateRatesSection(section: SectionKey,
  update: Partial<RatesSectionState> | ((current: RatesSectionState) => Partial<RatesSectionState>),
  resetOffset = false): void {
  const current = useRatesSession.getState();
  const value = current.sections[section];
  const patch = typeof update === 'function' ? update(value) : update;
  const resultKeys = ['query', 'path', 'hierarchyScoped', 'sort', 'filters', 'availability',
    'includeNonStandardOverride', 'intentError'] as const;
  const changed = resultKeys.some(key => key in patch && JSON.stringify(value[key]) !== JSON.stringify(patch[key]));
  const page = changed ? 1 : patch.page ?? value.page;
  useRatesSession.setState({ sections: { ...current.sections,
    [section]: { ...value, ...patch, page, ...(resetOffset || page !== value.page ? { scrollOffset: 0 } : {}) } } });
  persistIfNeeded();
}
/** Native scroll events update the owner without waking every result subscriber. */
export function recordRatesScroll(section: SectionKey, offset: number): void {
  if (!Number.isFinite(offset) || offset < 0) return;
  useRatesSession.getState().sections[section].scrollOffset = offset;
  if (isPerformanceAuditGateActive() || !isRatesSessionStorageWritable()) return;
  scheduleRatesSessionScrollPersist(section, offset);
}
export function captureRatesSession(): RatesSessionSnapshot {
  return JSON.parse(JSON.stringify(useRatesSession.getState())) as RatesSessionSnapshot;
}
/** Restoring wakes mounted subscribers; audit cleanup restores this before navigation. */
export function restoreRatesSession(snapshot: RatesSessionSnapshot): void {
  restoreRevision++;
  useRatesSession.setState(JSON.parse(JSON.stringify(snapshot)) as RatesSessionSnapshot, true);
  persistIfNeeded(true);
}
