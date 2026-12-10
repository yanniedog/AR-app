import {
  marketPulse,
  recentBankEvents,
  type BankInsightsPayload,
  type BankRateEvent,
  type MarketPulse,
} from './bankInsights';
import { isValidCalendarDate } from '../lib/calendarDate';
import type { SectionKey } from '../types';
import { uiChartBps, uiChartMove, uiChartSection } from '../lib/chartUiCopy';
import {
  uiCount,
  uiDate,
  uiDuration,
  uiJoin,
  uiLabel,
  uiProviderName,
  type UiText,
} from '../lib/uiCopy';

const DEFAULT_WINDOW_DAYS = 7;
const DEFAULT_EVENT_LIMIT = 8;
const DAY_MS = 86_400_000;

/** One bank-event line on a Market 7-day changes fact sheet. */
export interface MarketChangesShareEvent {
  date: string;
  provider: string;
  section: SectionKey;
  dir: BankRateEvent['dir'];
  moved: number;
  avgBps: number;
}

/** Point-in-time Market changes sheet for native share (facts only). */
export interface MarketChangesShareReceipt {
  version: 1;
  sourceDate: string;
  /** Inclusive lower bound of the pulse window (calendar day). */
  windowStart: string;
  /** Inclusive upper bound of the pulse window (catalogue anchor day). */
  windowEnd: string;
  sinceDate: string;
  windowDays: number;
  section: SectionKey | null;
  /** False when the bank-event ledger is incomplete; pulse counts stay Partial. */
  eventLedgerComplete: boolean;
  pulse: MarketPulse;
  events: readonly MarketChangesShareEvent[];
  /** Matching events inside the window before the share limit. */
  eventTotal: number;
}

function asShareEvent(event: BankRateEvent): MarketChangesShareEvent {
  return {
    date: event.date,
    provider: event.provider,
    section: event.section,
    dir: event.dir,
    moved: event.moved,
    avgBps: event.avg_bps,
  };
}

function windowAnchorDay(payload: BankInsightsPayload): string | null {
  const last = payload.run_dates.at(-1);
  return isValidCalendarDate(last) ? last : null;
}

function addCalendarDays(day: string, days: number): string | null {
  const ms = Date.parse(`${day}T00:00:00Z`);
  if (!Number.isFinite(ms)) return null;
  const next = new Date(ms + days * DAY_MS).toISOString().slice(0, 10);
  return isValidCalendarDate(next) ? next : null;
}

/**
 * Build a shareable 7-day changes fact sheet from Market pulse + recent bank events.
 * Section null = all catalogue sections contributing to the pulse.
 */
export function buildMarketChangesShareReceipt(
  payload: BankInsightsPayload,
  section: SectionKey | null,
  windowDays = DEFAULT_WINDOW_DAYS,
  eventLimit = DEFAULT_EVENT_LIMIT,
): MarketChangesShareReceipt {
  if (!isValidCalendarDate(payload.run_date)) {
    throw new Error('Market changes share source date must be a catalogue run_date');
  }
  const windowEnd = windowAnchorDay(payload);
  if (!windowEnd) {
    throw new Error('Market changes share requires a catalogue run_dates anchor');
  }
  const windowStart = addCalendarDays(windowEnd, -windowDays);
  if (!windowStart) {
    throw new Error('Market changes share window start is not a calendar day');
  }
  const sections = section ? [section] as const : undefined;
  const pulse = marketPulse(payload, windowDays, sections);
  if (!pulse) {
    throw new Error('Market changes share requires a market pulse for the catalogue window');
  }
  const matched = recentBankEvents(payload, {
    sections: sections ? [...sections] : undefined,
  }).filter((event) => event.date >= windowStart && event.date <= windowEnd);
  const events = matched.slice(0, eventLimit).map(asShareEvent);
  return {
    version: 1,
    sourceDate: payload.run_date,
    windowStart,
    windowEnd,
    sinceDate: pulse.sinceDate,
    windowDays,
    section,
    eventLedgerComplete: payload.eventLedgerComplete === true,
    pulse,
    events,
    eventTotal: matched.length,
  };
}

function eventLine(event: MarketChangesShareEvent): UiText {
  return uiJoin(
    uiDate(event.date),
    ' · ',
    uiProviderName({ provider: event.provider }),
    ' · ',
    uiChartSection(event.section),
    ' · ',
    uiChartMove(event.section, event.dir),
    ' · ',
    'Average',
    ' ',
    uiChartBps(event.avgBps),
    ' · ',
    uiCount(event.moved),
    ' ',
    'products',
  );
}

/** Public share facts only: window counts + dated bank events — no marketing prose. */
export function marketChangesShareText(receipt: MarketChangesShareReceipt): UiText {
  const scope = receipt.section ? uiChartSection(receipt.section) : uiLabel('Banks');
  const omitted = Math.max(0, receipt.eventTotal - receipt.events.length);
  const header = uiJoin(
    'Changes',
    ' · ',
    scope,
    ' · ',
    uiDuration(receipt.windowDays, 'days'),
    ' · ',
    uiDate(receipt.windowStart),
    ' ',
    '–',
    ' ',
    uiDate(receipt.windowEnd),
    receipt.eventLedgerComplete ? null : uiJoin(' · ', 'Partial'),
    ' · ',
    'Banks',
    ' · ',
    uiCount(receipt.pulse.banksMoved),
    ' · ',
    'Increase',
    ' ',
    uiCount(receipt.pulse.banksUp),
    ' · ',
    'Decrease',
    ' ',
    uiCount(receipt.pulse.banksDown),
    receipt.pulse.banksMixed
      ? uiJoin(' · ', 'Mixed', ' ', uiCount(receipt.pulse.banksMixed))
      : null,
    omitted > 0
      ? uiJoin(' · ', 'Omitted', ' ', uiCount(omitted))
      : null,
    ' · ',
    'Source',
    ': ',
    uiDate(receipt.sourceDate),
  );
  if (!receipt.events.length) return header;
  return uiJoin(header, ...receipt.events.flatMap((event) => [uiLabel(' · '), eventLine(event)]));
}

/** Convenience: build + format for the active Market section. */
export function marketChangesWindowShareText(
  payload: BankInsightsPayload,
  section: SectionKey | null,
  windowDays = DEFAULT_WINDOW_DAYS,
  eventLimit = DEFAULT_EVENT_LIMIT,
): UiText {
  return marketChangesShareText(
    buildMarketChangesShareReceipt(payload, section, windowDays, eventLimit),
  );
}
