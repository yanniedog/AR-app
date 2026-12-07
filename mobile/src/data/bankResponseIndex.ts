import type { BankInsightsPayload, BankRateEvent } from './bankInsights';
import type { BankResponseReason } from './bankResponseEvidence';
import {
  bankResponseStatus,
  type CompactBankResponseRow,
  type CompactBankResponseWindow,
} from './bankResponseModel';
import type { SectionKey } from '../types';

/** Only complete absence/presence observations may enter the Response Index. */
const SCORABLE_REASONS: ReadonlySet<BankResponseReason> = new Set([
  'recorded-move',
  'no-recorded-move',
]);

/** Maximum contribution of each Response Index component. */
export const RESPONSE_INDEX_ALIGNMENT_MAX = 50;
export const RESPONSE_INDEX_SPEED_MAX = 35;
export const RESPONSE_INDEX_BREADTH_MAX = 15;

export interface BankResponseIndexParts {
  /** Pass-through fidelity vs the RBA decision (0–50). */
  alignment: number;
  /** Earlier same-direction first move scores higher (0–35). */
  speed: number;
  /** Share of matched products that moved on the first-move day (0–15). */
  breadth: number;
}

export interface BankResponseIndexRow {
  provider: string;
  rank: number | null;
  /** Integer 0–100 Response Index, or null when the observation cannot be scored. */
  index: number | null;
  parts: BankResponseIndexParts | null;
  status: ReturnType<typeof bankResponseStatus>;
  moveBps: number | null;
  daysAfter: number | null;
  /** Products moved / matched on the first-move event when known. */
  moved: number | null;
  total: number | null;
  unverified: boolean;
  row: CompactBankResponseRow;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function roundIndex(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function windowDays(window: CompactBankResponseWindow): number {
  const start = Date.parse(`${window.decision.date}T00:00:00Z`);
  const end = Date.parse(`${window.windowEnd}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return 1;
  return Math.max(1, Math.round((end - start) / 86_400_000));
}

function matchingEvent(
  events: readonly BankRateEvent[],
  provider: string,
  section: SectionKey,
  decisionDate: string,
  windowEnd: string,
  daysAfter: number | null,
): BankRateEvent | null {
  if (daysAfter == null) return null;
  const targetMs = Date.parse(`${decisionDate}T00:00:00Z`) + daysAfter * 86_400_000;
  if (!Number.isFinite(targetMs)) return null;
  const target = new Date(targetMs).toISOString().slice(0, 10);
  let best: BankRateEvent | null = null;
  for (const event of events) {
    if (event.provider !== provider || event.section !== section) continue;
    if (event.date < decisionDate || event.date > windowEnd) continue;
    if (event.date === target) return event;
    if (!best || event.date < best.date) best = event;
  }
  return best && best.date >= decisionDate && best.date <= windowEnd ? best : null;
}

/**
 * Proprietary Australian Rates Response Index for one bank in one RBA window.
 *
 * Index = alignment (0–50) + speed (0–35) + breadth (0–15).
 * - Alignment rewards same-direction pass-through magnitude vs the decision.
 * - Speed rewards earlier first moves inside the observed window.
 * - Breadth rewards a higher share of matched products moving on that day.
 *
 * Rows with history gaps / filtered / quarantined evidence stay unscored.
 */
export function scoreBankResponseIndex(
  row: CompactBankResponseRow,
  window: CompactBankResponseWindow,
  section: SectionKey,
  events: readonly BankRateEvent[] = [],
): Omit<BankResponseIndexRow, 'rank'> {
  const decisionBps = window.decision.delta_bps;
  const status = bankResponseStatus(row, decisionBps);
  const moveBps = row.movePp == null || !Number.isFinite(row.movePp) ? null : row.movePp * 100;
  const unverified = moveBps != null && !row.evidence.firstMoveVerified;
  const event = matchingEvent(
    events,
    row.provider,
    section,
    window.decision.date,
    window.windowEnd,
    row.daysAfter,
  );
  const moved = event && event.total > 0 ? event.moved : null;
  const total = event && event.total > 0 ? event.total : null;

  const base = {
    provider: row.provider,
    status,
    moveBps,
    daysAfter: row.daysAfter,
    moved,
    total,
    unverified,
    row,
  };

  // Holds and incomplete evidence cannot establish a Response Index.
  // bankResponseStatus can still classify a move when collection days are
  // missing; refuse those rows so an earlier unobserved move cannot rank.
  if (!decisionBps || status == null || !SCORABLE_REASONS.has(row.evidence.reason)) {
    return { ...base, index: null, parts: null };
  }

  const absDecision = Math.abs(decisionBps);
  let alignment = 0;
  if (status === 'full') alignment = RESPONSE_INDEX_ALIGNMENT_MAX;
  else if (status === 'partial' && moveBps != null) {
    alignment = RESPONSE_INDEX_ALIGNMENT_MAX * clamp01(Math.abs(moveBps) / absDecision);
  }

  const span = windowDays(window);
  let speed = 0;
  if ((status === 'full' || status === 'partial') && row.daysAfter != null && Number.isFinite(row.daysAfter)) {
    speed = RESPONSE_INDEX_SPEED_MAX * clamp01(1 - row.daysAfter / span);
  }

  let breadth = 0;
  if (status === 'full' || status === 'partial') {
    if (moved != null && total != null && total > 0) {
      breadth = RESPONSE_INDEX_BREADTH_MAX * clamp01(moved / total);
    } else if (moveBps != null) {
      breadth = RESPONSE_INDEX_BREADTH_MAX * clamp01(Math.abs(moveBps) / absDecision);
    }
    if (unverified) breadth *= 0.5;
  }

  const parts = {
    alignment: Math.round(alignment * 10) / 10,
    speed: Math.round(speed * 10) / 10,
    breadth: Math.round(breadth * 10) / 10,
  };
  return {
    ...base,
    index: roundIndex(parts.alignment + parts.speed + parts.breadth),
    parts,
  };
}

/**
 * Rank banks for a decision window by Response Index (desc).
 * Unscored rows follow scored rows, A–Z, with rank null.
 */
export function rankBankResponseIndex(
  window: CompactBankResponseWindow,
  section: SectionKey,
  payload?: Pick<BankInsightsPayload, 'events'> | null,
  queryProviders?: ReadonlySet<string> | null,
): BankResponseIndexRow[] {
  const events = payload?.events ?? [];
  const scored: Omit<BankResponseIndexRow, 'rank'>[] = [];
  for (const row of window.rows) {
    if (queryProviders && !queryProviders.has(row.provider)) continue;
    scored.push(scoreBankResponseIndex(row, window, section, events));
  }
  scored.sort((a, b) => {
    const ai = a.index;
    const bi = b.index;
    if (ai == null && bi == null) return a.provider.localeCompare(b.provider);
    if (ai == null) return 1;
    if (bi == null) return -1;
    return bi - ai || (a.daysAfter ?? Infinity) - (b.daysAfter ?? Infinity) || a.provider.localeCompare(b.provider);
  });

  let rank = 0;
  let lastIndex: number | null = null;
  return scored.map((row, index) => {
    if (row.index == null) return { ...row, rank: null };
    if (lastIndex === null || row.index !== lastIndex) {
      rank = index + 1;
      lastIndex = row.index;
    }
    return { ...row, rank };
  });
}
