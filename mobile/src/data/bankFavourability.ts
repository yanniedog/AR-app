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

function windowStartIndex(runDates: readonly string[], windowDays: number): number {
  const anchor = parseYmd(runDates[runDates.length - 1] ?? '');
  if (anchor == null) return 0;
  const cutoff = anchor - windowDays * DAY_MS;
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

function lastNonNull(values: readonly (number | null)[], upTo: number): number | null {
  for (let i = Math.min(upTo, values.length - 1); i >= 0; i -= 1) {
    const value = values[i];
    if (value != null) return value;
  }
  return null;
}

function customerSign(section: SectionKey, rateDeltaOrSpread: number): number {
  return isLoanSection(section) ? -rateDeltaOrSpread : rateDeltaOrSpread;
}

/** Peer median of provider medians on one ledger date (fraction). */
function peerMedianAt(
  payload: BankInsightsPayload,
  section: SectionKey,
  index: number,
): number | null {
  const values: number[] = [];
  for (const sections of Object.values(payload.banks)) {
    const median = sections[section]?.median[index];
    if (median != null) values.push(median);
  }
  if (!values.length) return null;
  values.sort((a, b) => a - b);
  const mid = values.length >> 1;
  return values.length % 2 ? values[mid]! : (values[mid - 1]! + values[mid]!) / 2;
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

function scoreProvider(
  payload: BankInsightsPayload,
  provider: string,
  section: SectionKey,
  start: number,
  windowDays: number,
  events: readonly BankRateEvent[],
): Omit<BankFavourabilityRow, 'rank'> | null {
  const series = payload.banks[provider]?.[section];
  if (!series) return null;
  const windowStartDate = payload.run_dates[start] ?? payload.run_dates[0];
  const windowEndDate = payload.run_dates[payload.run_dates.length - 1] ?? payload.run_date;
  if (!windowStartDate || !windowEndDate) return null;

  let levelBpsDays = 0;
  let observationDays = 0;
  let prevIndex: number | null = null;
  let firstMedian: number | null = null;
  let lastMedian: number | null = null;

  for (let i = start; i < payload.run_dates.length; i += 1) {
    const medianRate = series.median[i];
    if (medianRate == null) continue;
    if (firstMedian == null) firstMedian = medianRate;
    lastMedian = medianRate;
    if (prevIndex == null) {
      prevIndex = i;
      continue;
    }
    const days = daysBetween(payload.run_dates[prevIndex]!, payload.run_dates[i]!);
    if (days == null || days <= 0) {
      prevIndex = i;
      continue;
    }
    const held = series.median[prevIndex];
    const peer = peerMedianAt(payload, section, prevIndex);
    if (held != null && peer != null) {
      const spreadBps = (held - peer) * 10_000;
      const weight = intervalTimingWeight(
        section,
        windowStartDate,
        windowEndDate,
        payload.run_dates[prevIndex]!,
      );
      levelBpsDays += customerSign(section, spreadBps) * days * weight;
      observationDays += days;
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
    if (event.date < windowStartDate || event.date > windowEndDate) continue;
    const share = event.total > 0 ? event.moved / event.total : 0;
    if (!(share > 0) || !Number.isFinite(event.avg_bps)) continue;
    const customerBps = customerSign(section, event.avg_bps);
    const delay = daysBetween(windowStartDate, event.date) ?? 0;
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
    score: round1(levelBpsDays + moveBpsDays),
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
 */
export function bankFavourabilityRanking(
  payload: BankInsightsPayload | null | undefined,
  section: SectionKey,
  windowDays = DEFAULT_FAVOURABILITY_WINDOW_DAYS,
): BankFavourabilityRow[] {
  if (!payload?.run_dates?.length || windowDays <= 0) return [];
  const start = windowStartIndex(payload.run_dates, windowDays);
  if (start >= payload.run_dates.length) return [];

  const rows: Omit<BankFavourabilityRow, 'rank'>[] = [];
  for (const provider of Object.keys(payload.banks).sort((a, b) => a.localeCompare(b))) {
    const row = scoreProvider(payload, provider, section, start, windowDays, payload.events ?? []);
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
