import type { BankInsightsPayload, BankRateEvent } from './bankInsights';
import type { CompactBankResponseWindow } from './bankResponseModel';
import {
  productMovesForBankEvent,
  type ProductRateMove,
} from './productHistoryModel';
import type { ProductHistoryPayload } from './productHistory';
import type { CorePayload, SectionKey } from '../types';

const DAY_MS = 86_400_000;

export interface BankResponseEventBar {
  date: string;
  daysAfter: number;
  moved: number;
  total: number;
  avgBps: number;
  dir: BankRateEvent['dir'];
}

export interface BankResponseProductBar {
  productKey: string;
  productName: string;
  rateIndex: number | null;
  date: string;
  daysAfter: number;
  bps: number;
  fromRate: number;
  toRate: number;
}

export interface BankResponseDrillDownModel {
  provider: string;
  section: SectionKey;
  decisionDate: string;
  windowEnd: string;
  /** Aggregate first-party event bars inside the RBA window. */
  events: BankResponseEventBar[];
  /** Product-level bars when product history is available. */
  products: BankResponseProductBar[];
  /** True when product history was requested but produced no product bars. */
  productsUnavailable: boolean;
}

function daysAfter(decisionDate: string, date: string): number | null {
  const start = Date.parse(`${decisionDate}T00:00:00Z`);
  const end = Date.parse(`${date}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return Math.round((end - start) / DAY_MS);
}

function eventsInWindow(
  payload: BankInsightsPayload | null | undefined,
  provider: string,
  section: SectionKey,
  window: CompactBankResponseWindow,
): BankRateEvent[] {
  if (!payload?.events?.length) return [];
  const start = window.observationStart;
  const end = window.windowEnd;
  return payload.events
    .filter((event) =>
      event.provider === provider
      && event.section === section
      && event.date >= start
      && event.date <= end
      && event.total > 0
      && event.moved > 0)
    .sort((a, b) => a.date.localeCompare(b.date) || a.avg_bps - b.avg_bps);
}

/**
 * Build graphical drill-down facts for one bank inside an RBA response window.
 * Uses live bank-history events always; product bars require published product history.
 */
export function buildBankResponseDrillDown(args: {
  payload: BankInsightsPayload | null | undefined;
  window: CompactBankResponseWindow;
  provider: string;
  section: SectionKey;
  core?: CorePayload | null;
  productHistory?: ProductHistoryPayload | null;
}): BankResponseDrillDownModel {
  const { payload, window, provider, section, core = null, productHistory = null } = args;
  const decisionDate = window.decision.date;
  const eventRows = eventsInWindow(payload, provider, section, window);
  const events: BankResponseEventBar[] = [];
  for (const event of eventRows) {
    const delay = daysAfter(decisionDate, event.date);
    if (delay == null || delay < 0) continue;
    events.push({
      date: event.date,
      daysAfter: delay,
      moved: event.moved,
      total: event.total,
      avgBps: event.avg_bps,
      dir: event.dir,
    });
  }

  const products: BankResponseProductBar[] = [];
  if (core && productHistory && eventRows.length) {
    const seen = new Set<string>();
    for (const event of eventRows) {
      const moves: ProductRateMove[] = productMovesForBankEvent(core, productHistory, {
        provider,
        section,
        date: event.date,
      });
      for (const move of moves) {
        const key = `${move.productKey}:${move.rateIndex ?? 'x'}:${move.date}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const delay = daysAfter(decisionDate, move.date);
        if (delay == null || delay < 0) continue;
        products.push({
          productKey: move.productKey,
          productName: move.productName,
          rateIndex: move.rateIndex,
          date: move.date,
          daysAfter: delay,
          bps: move.bps,
          fromRate: move.fromRate,
          toRate: move.toRate,
        });
      }
    }
    products.sort(
      (a, b) =>
        a.daysAfter - b.daysAfter
        || Math.abs(b.bps) - Math.abs(a.bps)
        || a.productName.localeCompare(b.productName),
    );
  }

  const attemptedProducts = Boolean(core && productHistory && eventRows.length);
  return {
    provider,
    section,
    decisionDate,
    windowEnd: window.windowEnd,
    events,
    products,
    // True when product bars could not be shown (missing inputs or empty reconstruction).
    productsUnavailable: !attemptedProducts || products.length === 0,
  };
}
