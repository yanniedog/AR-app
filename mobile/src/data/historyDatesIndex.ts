import type { Manifest } from '../types';
import { parseDatesIndex, type DatesIndex } from './datesIndex';
import { assertHistoricalIdentitiesAdvance, historicalSourceIdentity } from './historyIdentity';
import { assertRevisionManifest, type PayloadRevisionHead } from './payloadRevision';
import { validateOptionalEvidencePublication } from './productEvidencePublication';
import { HISTORY_CAPACITY, HistoryCapacityError, assertCapacityCount, assertHistoryDateCapacity } from './historyCapacity';

/** Small recovery receipt; parsing it must not load the historical catalogue. */
export function parseHistoryDatesIndex(raw: unknown, manifest: Manifest, strictCapacity = false): DatesIndex | null {
  try {
    const dates = (raw as DatesIndex | null)?.dates;
    // Same day budget as the catalogue, checked before parsing untrusted cache data.
    if (Array.isArray(dates)) assertCapacityCount(dates.length, HISTORY_CAPACITY.days, 'cached dates index');
    const heads = (raw as DatesIndex | null)?.revision_heads;
    if (heads && typeof heads === 'object') assertCapacityCount(Object.keys(heads).length, HISTORY_CAPACITY.days, 'cached revision heads');
    if (!manifest.payload_revision || !Array.isArray(dates) || !heads || typeof heads !== 'object') return null;
    const index = parseDatesIndex(raw, manifest.repo);
    const head = index?.revision_heads?.[manifest.run_date];
    if (!index || !head) return null;
    assertRevisionManifest(manifest, head, manifest.run_date, manifest.repo);
    validateOptionalEvidencePublication(manifest, head);
    return index;
  } catch (error) { if (strictCapacity && error instanceof HistoryCapacityError) throw error; return null; }
}

/** Preserve the actual validated selection across cache hydration and manifest clones. */
export function selectedProductEvidenceHead(raw: unknown, manifest: Manifest) {
  const head = parseHistoryDatesIndex(raw, manifest)?.revision_heads?.[manifest.run_date];
  return head ? { ...head } : null;
}

export function assertHistoryDatesIndexAdvances(index: DatesIndex, previous: DatesIndex): void {
  const dates = Object.keys(previous.revision_heads ?? {}).filter(day => day <= index.latest_date);
  assertHistoricalIdentitiesAdvance(index, dates, Object.fromEntries(
    dates.map(day => [day, historicalSourceIdentity(previous, day)]),
  ));
}

/** One capacity budget across existing revision receipts, incoming indexes and
 * the render calendar. Reserve before insertion; never clip known barriers. */
export function selectBoundedReadyHistoryReceipts(
  indexes: readonly (DatesIndex | null | undefined)[],
  priorHeads: Readonly<Record<string, PayloadRevisionHead>>,
  priorConflicts: readonly string[],
  coreDate: string,
) {
  const heads = new Map<string, PayloadRevisionHead>(), conflicts = new Set<string>();
  const selectedDates = new Set<string>(), calendarBudget = new Set<string>();
  const reserve = (set: Set<string>, day: string) => {
    if (!set.has(day)) {
      assertCapacityCount(set.size + 1, HISTORY_CAPACITY.days, 'retained ready selection');
      set.add(day);
    }
  };
  const reserveSelected = (day: string) => { reserve(calendarBudget, day); reserve(selectedDates, day); };
  for (const [day, head] of Object.entries(priorHeads)) { reserveSelected(day); heads.set(day, head); }
  for (const day of priorConflicts) { reserveSelected(day); reserve(conflicts, day); }
  reserve(calendarBudget, coreDate);
  for (const index of indexes) if (index) {
    for (const day of index.dates) reserveSelected(day);
    for (const [day, head] of Object.entries(index.revision_heads ?? {})) {
      reserveSelected(day);
      const previous = heads.get(day);
      if (!previous || head.revision > previous.revision) { heads.set(day, head); conflicts.delete(day); }
      else if (head.revision === previous.revision && (head.manifest_sha256 !== previous.manifest_sha256 ||
        head.bundle_sha256 !== previous.bundle_sha256 || head.generation_id !== previous.generation_id)) reserve(conflicts, day);
    }
  }
  assertHistoryDateCapacity([...calendarBudget]);
  return { heads, conflicts, selectedDates, calendarBudget, reserve };
}
