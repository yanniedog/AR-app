import { isValidCalendarDate } from '../lib/calendarDate';
import type { BankRateEvent } from './bankInsightsTypes';
import { exactRateMove, rateMovesForCore, type ExactRateMove, type RateMoves } from './exactRateMove';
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

function moveObservedOn(move: ExactRateMove | undefined): string | null {
  if (!Array.isArray(move) || move.length !== 4) return null;
  const observedOn = move[2];
  return isValidCalendarDate(observedOn) ? observedOn : null;
}

/** Count exact product-rate moves in one section newer than the last visit. */
export function countExactMovesSinceVisit(
  moves: RateMoves | undefined,
  section: SectionKey,
  baseline: LastVisitState | null | undefined,
): number {
  if (!moves || !baseline) return 0;
  const sectionMoves = moves[section];
  if (!sectionMoves) return 0;
  let count = 0;
  for (const productMoves of Object.values(sectionMoves)) {
    for (const move of Object.values(productMoves)) {
      if (observedAfterLastVisit(moveObservedOn(move), baseline)) count += 1;
    }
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

export function bankEventsSinceVisit(
  events: readonly BankRateEvent[] | null | undefined,
  baseline: LastVisitState | null | undefined,
  sections?: readonly SectionKey[] | null,
): BankRateEvent[] {
  if (!events?.length || !baseline) return [];
  const allowed = sections?.length ? new Set(sections) : null;
  return events.filter((event) =>
    (!allowed || allowed.has(event.section)) && observedAfterLastVisit(event.date, baseline));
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

export function filterRateRowsMovedSinceVisit(
  rows: readonly RateRow[],
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
  section: SectionKey,
  baseline: LastVisitState | null | undefined,
): RateRow[] {
  if (!baseline) return [];
  return rows.filter((row) => rateRowMovedSinceVisit(core, integrity, section, row, baseline));
}

export function sectionMovesFromCore(
  core: CorePayload | null,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined,
): RateMoves | undefined {
  return rateMovesForCore(core, integrity);
}
