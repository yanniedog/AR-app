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

type DecoratedMoveRow = {
  row: RateRow;
  originalIndex: number;
  absBps: number | null;
  observedOn: string | null;
};

function decorateMoveRow(
  row: RateRow,
  originalIndex: number,
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
): DecoratedMoveRow {
  const source = sourceRowForPublicRow(row);
  const summary = exactRateMove(core, section, source, source.rate, integrity);
  const moved = summary?.kind === 'changed' ? summary : null;
  return {
    row,
    originalIndex,
    absBps: moved ? Math.abs(moved.bps) : null,
    observedOn: moved?.observedOn ?? null,
  };
}

function compareDecoratedMoveRows(a: DecoratedMoveRow, b: DecoratedMoveRow): number {
  if (a.absBps == null && b.absBps != null) return 1;
  if (a.absBps != null && b.absBps == null) return -1;
  if (a.absBps != null && b.absBps != null) {
    if (a.absBps !== b.absBps) return b.absBps - a.absBps;
    if (a.observedOn && b.observedOn && a.observedOn !== b.observedOn) {
      return b.observedOn.localeCompare(a.observedOn);
    }
  }
  return a.originalIndex - b.originalIndex;
}

/**
 * Rank listed rows by verified exact moves: largest |bps| first, then newest observation day.
 * Rows without a verified move keep their relative input order after every moved row.
 */
export function sortRateRowsByRecentExactMove(
  rows: readonly RateRow[],
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
): RateRow[] {
  if (!rows.length) return [];
  return rows
    .map((row, originalIndex) => decorateMoveRow(row, originalIndex, core, integrity, section))
    .sort(compareDecoratedMoveRows)
    .map((item) => item.row);
}

const MOVE_SORT_CHUNK = 64;

/** Same ranking as {@link sortRateRowsByRecentExactMove}, yielding between decoration chunks. */
export async function sortRateRowsByRecentExactMoveCooperatively(
  rows: readonly RateRow[],
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
  control?: { cancelled?: () => boolean },
): Promise<RateRow[] | null> {
  if (!rows.length) return [];
  const decorated: DecoratedMoveRow[] = [];
  for (let index = 0; index < rows.length; index += 1) {
    if (control?.cancelled?.()) return null;
    decorated.push(decorateMoveRow(rows[index], index, core, integrity, section));
    if ((index + 1) % MOVE_SORT_CHUNK === 0) {
      const { yieldToUi } = await import('../lib/yieldToUi');
      await yieldToUi();
      if (control?.cancelled?.()) return null;
    }
  }
  if (control?.cancelled?.()) return null;
  decorated.sort(compareDecoratedMoveRows);
  return decorated.map((item) => item.row);
}
