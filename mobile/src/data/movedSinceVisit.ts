import { isValidCalendarDate } from '../lib/calendarDate';
import type { BankRateEvent } from './bankInsightsTypes';
import { exactRateMove } from './exactRateMove';
import { sourceRowForPublicRow } from './publicRateIntegration';
import type { CoreIntegrityContext } from './sectionIntegrity';
import type { CorePayload, RateRow, SectionKey } from '../types';
import type { LastVisitState } from './lastVisit';

/** True when an observation calendar day is strictly after the last-seen run day. */
export function observedAfterLastVisit(
  observedOn: string | null | undefined,
  baseline: LastVisitState | null | undefined,
): boolean {
  if (!baseline || !isValidCalendarDate(baseline.lastSeenRunDate)) return false;
  if (!isValidCalendarDate(observedOn)) return false;
  return observedOn > baseline.lastSeenRunDate;
}

/** Whether a listed rate row has a verified exact move after the last visit. */
export function rateRowMovedSinceVisit(
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
  row: RateRow,
  baseline: LastVisitState | null | undefined,
): boolean {
  if (!baseline) return false;
  const source = sourceRowForPublicRow(row);
  const summary = exactRateMove(core, section, source, source.rate, integrity);
  return summary?.kind === 'changed' && observedAfterLastVisit(summary.observedOn, baseline);
}

/**
 * Count verified exact product-rate moves in one section newer than the last visit.
 * Uses the same `exactRateMove` gate as the Rates row filter so badge and list agree.
 */
export function countExactMovesSinceVisit(
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
  baseline: LastVisitState | null | undefined,
): number {
  if (!core || !baseline) return 0;
  const rows = core.sections[section]?.rates;
  if (!Array.isArray(rows)) return 0;
  let count = 0;
  for (const row of rows) {
    if (rateRowMovedSinceVisit(core, integrity, section, row, baseline)) count += 1;
  }
  return count;
}

/** Count bank-insight events newer than the last visit (optional section filter). */
export function countBankEventsSinceVisit(
  events: readonly BankRateEvent[] | null | undefined,
  baseline: LastVisitState | null | undefined,
  sections?: readonly SectionKey[] | null,
): number {
  if (!events?.length || !baseline) return 0;
  const allowed = sections?.length ? new Set(sections) : null;
  let count = 0;
  for (const event of events) {
    if (allowed && !allowed.has(event.section)) continue;
    if (observedAfterLastVisit(event.date, baseline)) count += 1;
  }
  return count;
}

/** Newest-first bank events newer than the last visit. */
export function bankEventsSinceVisit(
  events: readonly BankRateEvent[] | null | undefined,
  baseline: LastVisitState | null | undefined,
  sections?: readonly SectionKey[] | null,
): BankRateEvent[] {
  if (!events?.length || !baseline) return [];
  const allowed = sections?.length ? new Set(sections) : null;
  return events
    .filter((event) =>
      (!allowed || allowed.has(event.section)) && observedAfterLastVisit(event.date, baseline))
    .sort((a, b) =>
      a.date === b.date ? a.provider.localeCompare(b.provider) : b.date.localeCompare(a.date));
}

/** Filter listed rows to verified moves after the last visit. Without a baseline, leave rows unfiltered. */
export function filterRateRowsMovedSinceVisit(
  rows: readonly RateRow[],
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
  baseline: LastVisitState | null | undefined,
): RateRow[] {
  if (!baseline) return [...rows];
  return rows.filter((row) => rateRowMovedSinceVisit(core, integrity, section, row, baseline));
}
