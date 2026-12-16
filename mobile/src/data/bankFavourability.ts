import type { SectionKey } from '../types';
import { isLoanSection } from '../lib/moveSemantics';
import { parseYmd } from './bankHistoryTransform';
import {
  DAY_MS,
  type BankInsightsPayload,
  type BankRateEvent,
} from './bankInsightsTypes';

/** Default lookback for customer-favourability ranking. */
export const DEFAULT_FAVOURABILITY_WINDOW_DAYS = 90;

/**
 * Treat each share-weighted move as lasting this many days when folding
 * magnitude into the same units as the peer-spread integral (bps·days).
 */
const MOVE_HOLD_DAYS = 7;

export interface BankFavourabilityRow {
  provider: string;
  rank: number;
  /**
   * Higher = better for the customer in this section.
   * Units: bps·days (peer-relative level integral + timing-weighted moves).
   */
  score: number;
  /** ∫ customer-signed (rate vs peer median) over the window, bps·days. */
  levelBpsDays: number;
  /** Timing-weighted event magnitude folded into bps·days. */
  moveBpsDays: number;
  /** Net customer-signed median change over the window, bps. */
  netCustomerBps: number;
  /** Latest median in the window (rate fraction). */
  current: number;
  /** Inclusive observation span covered by the level integral, days. */
  observationDays: number;
  /** Median delay (days from window start) of favourable product moves. */
  medianFavourableDelayDays: number | null;
  /** Count of favourable product-move events in the window. */
  favourableEvents: number;
  /** Count of adverse product-move events in the window. */
  adverseEvents: number;
}

function windowCutoffMs(runDates: readonly string[], windowDays: number): number | null {
  const anchor = parseYmd(runDates[runDates.length - 1] ?? '');
  if (anchor == null) return null;
  return anchor - windowDays * DAY_MS;
}

function windowCutoffYmd(runDates: readonly string[], windowDays: number): string | null {
  const cutoff = windowCutoffMs(runDates, windowDays);
  if (cutoff == null) return null;
  return new Date(cutoff).toISOString().slice(0, 10);
}

function windowStartIndex(runDates: readonly string[], windowDays: number): number {
  const cutoff = windowCutoffMs(runDates, windowDays);
  if (cutoff == null) return 0;
  for (let i = 0; i < runDates.length; i += 1) {
    const ts = parseYmd(runDates[i]);
    if (ts != null && ts >= cutoff) return i;
  }
  return runDates.length;
}

function daysBetween(from: string, to: string): number | null {
  const a = parseYmd(from);
  const b = parseYmd(to);
  if (a == null || b == null) return null;
  return Math.round((b - a) / DAY_MS);
}

function lastNonNullIndex(values: readonly (number | null)[], upTo: number): number | null {
  for (let i = Math.min(upTo, values.length - 1); i >= 0; i -= 1) {
    if (values[i] != null) return i;
  }
  return null;
}

function lastNonNull(values: readonly (number | null)[], upTo: number): number | null {
  const index = lastNonNullIndex(values, upTo);
  return index == null ? null : values[index]!;
}

function customerSign(section: SectionKey, rateDeltaOrSpread: number): number {
  return isLoanSection(section) ? -rateDeltaOrSpread : rateDeltaOrSpread;
}

/** Sort each observed day once per ranking, including any pre-window carry-ins. */
function peerMedians(payload: BankInsightsPayload, section: SectionKey) {
  const series = Object.values(payload.banks).map(bank => bank[section]?.median);
  const byDay = new Map<number, number[]>();
  return (index: number, ownRate: number): number | null => {
    let values = byDay.get(index);
    if (!values) {
      values = [];
      for (const rates of series) {
        const rate = rates?.[index];
        if (rate != null) values.push(rate);
      }
      values.sort((a, b) => a - b);
      byDay.set(index, values);
    }
    const peers = values.length - 1;
    if (peers < 1) return null;
    // Every caller has a rate on this date. Skip its first sorted occurrence
    // when reading the middle position(s), retaining all other tied banks.
    const at = (rank: number) => values[rank]! < ownRate ? values[rank]! : values[rank + 1]!;
    const mid = peers >> 1;
    return peers % 2 ? at(mid) : (at(mid - 1) + at(mid)) / 2;
  };
}

/**
 * Deposits weight earlier intervals more ("higher sooner").
 * Mortgages stay uniform — "lower for longer" is the day integral itself.
 */
function intervalTimingWeight(
  section: SectionKey,
  windowStart: string,
  windowEnd: string,
  intervalStart: string,
): number {
  if (isLoanSection(section)) return 1;
  const span = daysBetween(windowStart, windowEnd);
  if (span == null || span <= 0) return 1;
  const offset = daysBetween(windowStart, intervalStart);
  if (offset == null) return 1;
  const progress = Math.min(1, Math.max(0, offset / span));
  return 2 - progress;
}

/**
 * Favourable moves sooner score higher; adverse moves later hurt less.
 * Factor is in [1, 2], applied to the customer-signed move magnitude.
 * Early adverse (negative × high factor) penalises more; late adverse less.
 */
function moveTimingFactor(
  customerBps: number,
  delayDays: number,
  windowDays: number,
): number {
  if (customerBps === 0) return 1;
  const span = Math.max(1, windowDays);
  const progress = Math.min(1, Math.max(0, delayDays / span));
  return 2 - progress;
}

function median(values: number[]): number | null {
  if (!values.length) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function accumulateInterval(args: {
  section: SectionKey;
  held: number;
  peer: number | null;
  days: number;
  windowStart: string;
  windowEnd: string;
  intervalStart: string;
}): { level: number; days: number } | null {
  if (args.peer == null || args.days <= 0) return null;
  const spreadBps = (args.held - args.peer) * 10_000;
  const weight = intervalTimingWeight(
    args.section,
    args.windowStart,
    args.windowEnd,
    args.intervalStart,
  );
  return {
    level: customerSign(args.section, spreadBps) * args.days * weight,
    days: args.days,
  };
}

function scoreProvider(
  payload: BankInsightsPayload,
  provider: string,
  section: SectionKey,
  start: number,
  windowDays: number,
  cutoffYmd: string,
  events: readonly BankRateEvent[],
  peerMedianAt: ReturnType<typeof peerMedians>,
): Omit<BankFavourabilityRow, 'rank'> | null {
  const series = payload.banks[provider]?.[section];
  if (!series) return null;
  const windowEndDate = payload.run_dates[payload.run_dates.length - 1] ?? payload.run_date;
  if (!windowEndDate) return null;

  let levelBpsDays = 0;
  let observationDays = 0;
  let prevIndex: number | null = null;
  let firstMedian: number | null = null;
  let lastMedian: number | null = null;

  // Partial opening interval: rate held from the last pre-cutoff observation
  // through to the first in-window ledger date.
  if (start > 0) {
    const preIdx = lastNonNullIndex(series.median, start - 1);
    const firstDate = payload.run_dates[start];
    if (preIdx != null && firstDate) {
      const held = series.median[preIdx]!;
      const days = daysBetween(cutoffYmd, firstDate);
      const part = days == null ? null : accumulateInterval({
        section,
        held,
        peer: peerMedianAt(preIdx, held),
        days,
        windowStart: cutoffYmd,
        windowEnd: windowEndDate,
        intervalStart: cutoffYmd,
      });
      if (part) {
        levelBpsDays += part.level;
        observationDays += part.days;
        firstMedian = held;
        lastMedian = held;
        prevIndex = preIdx;
      }
    }
  }

  for (let i = start; i < payload.run_dates.length; i += 1) {
    const medianRate = series.median[i];
    if (medianRate == null) continue;
    if (firstMedian == null) firstMedian = medianRate;
    lastMedian = medianRate;
    if (prevIndex == null) {
      prevIndex = i;
      continue;
    }
    const fromDate = prevIndex < start ? cutoffYmd : payload.run_dates[prevIndex]!;
    // When prevIndex is pre-window, the partial opening interval already counted
    // cutoff→first in-window date; continue from the first in-window observation.
    if (prevIndex < start) {
      prevIndex = i;
      continue;
    }
    const days = daysBetween(fromDate, payload.run_dates[i]!);
    if (days == null || days <= 0) {
      prevIndex = i;
      continue;
    }
    const held = series.median[prevIndex];
    if (held != null) {
      const peer = peerMedianAt(prevIndex, held) ?? peerMedianAt(i, medianRate);
      const part = accumulateInterval({
        section,
        held,
        peer,
        days,
        windowStart: cutoffYmd,
        windowEnd: windowEndDate,
        intervalStart: payload.run_dates[prevIndex]!,
      });
      if (part) {
        levelBpsDays += part.level;
        observationDays += part.days;
      }
    }
    prevIndex = i;
  }

  if (lastMedian == null || firstMedian == null) return null;
  // Snapshot-only series (one in-window median, no held interval) cannot
  // establish a trend; excluding them keeps unverified history out of ranks.
  if (observationDays <= 0) return null;

  let moveBpsDays = 0;
  let favourableEvents = 0;
  let adverseEvents = 0;
  const favourableDelays: number[] = [];

  for (const event of events) {
    if (event.provider !== provider || event.section !== section) continue;
    if (event.date < cutoffYmd || event.date > windowEndDate) continue;
    const share = event.total > 0 ? event.moved / event.total : 0;
    if (!(share > 0) || !Number.isFinite(event.avg_bps)) continue;
    const customerBps = customerSign(section, event.avg_bps);
    const delay = daysBetween(cutoffYmd, event.date) ?? 0;
    const factor = moveTimingFactor(customerBps, delay, windowDays);
    moveBpsDays += customerBps * share * factor * MOVE_HOLD_DAYS;
    if (customerBps > 0) {
      favourableEvents += 1;
      favourableDelays.push(delay);
    } else if (customerBps < 0) {
      adverseEvents += 1;
    }
  }

  // Carry-forward baseline when the first in-window median already differs from
  // the last pre-window observation — count the net change without inventing events.
  const baseline = start > 0 ? lastNonNull(series.median, start - 1) : null;
  const netFrom = baseline ?? firstMedian;
  const netCustomerBps = customerSign(section, (lastMedian - netFrom) * 10_000);

  return {
    provider,
    // Keep full precision for sort/rank; UI rounds for display.
    score: levelBpsDays + moveBpsDays,
    levelBpsDays: round1(levelBpsDays),
    moveBpsDays: round1(moveBpsDays),
    netCustomerBps: round1(netCustomerBps),
    current: lastMedian,
    observationDays,
    medianFavourableDelayDays: median(favourableDelays),
    favourableEvents,
    adverseEvents,
  };
}

/**
 * Rank providers by customer favourability over the trailing window.
 *
 * Mortgages: lower vs peers for longer scores higher; early cuts and late hikes
 * add magnitude/timing credit. Savings/TD: higher vs peers, front-weighted in
 * time ("higher sooner"), with early hikes / late cuts scoring better.
 *
 * Uses the live `bankInsights` ledger (series + product-move events) — no mocks.
 * Move magnitude requires `eventLedgerComplete === true`; otherwise only the
 * peer-relative level integral contributes.
 */
function runDatesAligned(runDates: readonly string[]): boolean {
  for (let i = 1; i < runDates.length; i += 1) {
    if (runDates[i]! <= runDates[i - 1]!) return false;
  }
  return true;
}

export function bankFavourabilityRanking(
  payload: BankInsightsPayload | null | undefined,
  section: SectionKey,
  windowDays = DEFAULT_FAVOURABILITY_WINDOW_DAYS,
): BankFavourabilityRow[] {
  if (!payload?.run_dates?.length || windowDays <= 0) return [];
  // Series are positional to run_dates. Refuse unsorted/duplicate dates so a
  // median cannot be scored against a different day than its ledger position.
  if (!runDatesAligned(payload.run_dates)) return [];
  const cutoffYmd = windowCutoffYmd(payload.run_dates, windowDays);
  if (!cutoffYmd) return [];
  const start = windowStartIndex(payload.run_dates, windowDays);
  if (start >= payload.run_dates.length) return [];

  // Incomplete event ledgers must not present absence of moves as verified quiet.
  const events = payload.eventLedgerComplete === true ? (payload.events ?? []) : [];
  const peerMedianAt = peerMedians(payload, section);

  const rows: Omit<BankFavourabilityRow, 'rank'>[] = [];
  for (const provider of Object.keys(payload.banks).sort((a, b) => a.localeCompare(b))) {
    const row = scoreProvider(payload, provider, section, start, windowDays, cutoffYmd, events, peerMedianAt);
    if (row) rows.push(row);
  }

  rows.sort(
    (a, b) =>
      b.score - a.score ||
      b.netCustomerBps - a.netCustomerBps ||
      a.provider.localeCompare(b.provider),
  );

  let rank = 0;
  let lastScore: number | null = null;
  return rows.map((row, index) => {
    if (lastScore === null || row.score !== lastScore) {
      rank = index + 1;
      lastScore = row.score;
    }
    return { ...row, rank };
  });
}
