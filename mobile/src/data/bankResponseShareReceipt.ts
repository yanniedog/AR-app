import {
  bankResponseStatus,
  type CompactBankResponseRow,
  type CompactBankResponseWindow,
} from './bankResponseModel';
import type { BankResponseEvidence } from './bankResponseEvidence';
import { rankBankResponseIndex } from './bankResponseIndex';
import type { BankInsightsPayload } from './bankInsights';
import { SECTION_ORDER } from '../constants';
import type { SectionKey } from '../types';
import {
  uiBankResponseMove,
  uiBankResponseStatus,
  uiBankResponseTiming,
  uiChartBps,
  uiChartPercent,
  uiChartSection,
} from '../lib/chartUiCopy';
import {
  uiCount,
  uiDate,
  uiJoin,
  uiLabel,
  uiNumber,
  uiProviderName,
  type UiText,
} from '../lib/uiCopy';

const DAY_MS = 86_400_000;
const SECTION_KEYS = new Set<string>(SECTION_ORDER);

function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

/** One bank row on an RBA-day response fact sheet. */
export interface BankResponseShareRow {
  provider: string;
  deltaBps: number | null;
  daysAfter: number | null;
  sourceDate: string | null;
  status: ReturnType<typeof bankResponseStatus>;
  unverified: boolean;
  evidence: BankResponseEvidence;
  direction: CompactBankResponseRow['direction'];
  /** Proprietary Response Index rank when scorable. */
  rank: number | null;
  /** Proprietary Response Index 0–100 when scorable. */
  index: number | null;
}

/** Point-in-time RBA decision × section bank-response sheet for native share. */
export interface BankResponseShareReceipt {
  version: 1;
  decisionDate: string;
  decisionDeltaBps: number;
  decisionRate: number;
  section: SectionKey;
  /** Catalogue / payload as-at date — always `window.observedThrough`. */
  sourceDate: string;
  observationStart: string;
  windowEnd: string;
  observedThrough: string;
  partialHistory: boolean;
  open: boolean;
  rows: readonly BankResponseShareRow[];
}

function rowSourceDate(decisionDate: string, daysAfter: number | null): string | null {
  if (daysAfter == null || !Number.isFinite(daysAfter)) return null;
  return addDays(decisionDate, daysAfter);
}

function toShareRow(
  row: CompactBankResponseRow,
  decisionDate: string,
  decisionDeltaBps: number,
  rank: number | null = null,
  index: number | null = null,
): BankResponseShareRow {
  return {
    provider: row.provider,
    deltaBps: row.movePp == null || !Number.isFinite(row.movePp) ? null : row.movePp * 100,
    daysAfter: row.daysAfter,
    sourceDate: rowSourceDate(decisionDate, row.daysAfter),
    status: bankResponseStatus(row, decisionDeltaBps),
    unverified: row.movePp != null && !row.evidence.firstMoveVerified,
    evidence: row.evidence,
    direction: row.direction,
    rank,
    index,
  };
}

function asCompactRow(row: BankResponseShareRow): CompactBankResponseRow {
  return {
    provider: row.provider,
    movePp: row.deltaBps == null ? null : row.deltaBps / 100,
    daysAfter: row.daysAfter,
    direction: row.direction,
    evidence: row.evidence,
  };
}

function assertShareContext(section: string, sourceDate: string, window: CompactBankResponseWindow): asserts section is SectionKey {
  if (!SECTION_KEYS.has(section)) {
    throw new Error(`Bank response share section does not match a catalogue section: ${section}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sourceDate) || sourceDate !== window.observedThrough) {
    throw new Error('Bank response share source date must match the window observedThrough catalogue as-at');
  }
}

/** Build a shareable fact sheet from the active bank-response window. */
export function buildBankResponseShareReceipt(
  window: CompactBankResponseWindow,
  section: SectionKey,
  sourceDate: string,
  payload?: Pick<BankInsightsPayload, 'events'> | null,
): BankResponseShareReceipt {
  assertShareContext(section, sourceDate, window);
  const decisionDate = window.decision.date;
  const decisionDeltaBps = window.decision.delta_bps;
  const ranked = rankBankResponseIndex(window, section, payload);
  const byProvider = new Map(ranked.map((row) => [row.provider, row]));
  return {
    version: 1,
    decisionDate,
    decisionDeltaBps,
    decisionRate: window.decision.rate,
    section,
    sourceDate: window.observedThrough,
    observationStart: window.observationStart,
    windowEnd: window.windowEnd,
    observedThrough: window.observedThrough,
    partialHistory: window.partialHistory,
    open: window.open,
    rows: ranked.map((rankedRow) => {
      const base = byProvider.get(rankedRow.provider)?.row ?? rankedRow.row;
      return toShareRow(base, decisionDate, decisionDeltaBps, rankedRow.rank, rankedRow.index);
    }),
  };
}

function trackedWindowFact(receipt: BankResponseShareReceipt): UiText {
  if (receipt.partialHistory) {
    return uiJoin('Tracked from', ' ', uiDate(receipt.observationStart));
  }
  return uiJoin(
    'Tracked to',
    ' ',
    uiDate(receipt.open ? receipt.observedThrough : receipt.windowEnd),
  );
}

function moveLabel(row: BankResponseShareRow): UiText {
  // Share sheets use bp for Δ; structured evidence reasons stay when Δ is absent.
  if (row.deltaBps != null) return uiChartBps(row.deltaBps);
  return uiBankResponseMove(asCompactRow(row));
}

function shareRowLine(row: BankResponseShareRow, open: boolean, partialHistory: boolean): UiText {
  const compact = asCompactRow(row);
  return uiJoin(
    row.rank != null ? uiJoin(uiLabel('Rank'), ' ', uiCount(row.rank), ' · ') : null,
    uiProviderName({ provider: row.provider }),
    ' · ',
    uiLabel('Response index'),
    ': ',
    row.index == null ? uiLabel('Unscored') : uiNumber(row.index),
    ' · ',
    'First move',
    ': ',
    moveLabel(row),
    ' · ',
    'After',
    ': ',
    uiBankResponseTiming(compact),
    ' · ',
    'Source',
    ': ',
    row.sourceDate ? uiDate(row.sourceDate) : uiLabel('Unknown'),
    row.status ? uiJoin(' · ', uiBankResponseStatus(row.status, open)) : null,
    row.unverified || (partialHistory && row.deltaBps != null)
      ? uiJoin(' · ', 'Unverified')
      : null,
  );
}

/**
 * Public share facts only: bank, Δ bp, daysAfter, source date — no marketing prose.
 * Receipt rows retain evidence, so formatting does not need the original compact rows.
 */
export function bankResponseShareText(receipt: BankResponseShareReceipt): UiText {
  const header = uiJoin(
    uiLabel('Leaderboard'),
    ' · ',
    'RBA',
    ' · ',
    uiDate(receipt.decisionDate),
    ' · ',
    receipt.decisionDeltaBps
      ? uiChartBps(receipt.decisionDeltaBps)
      : uiLabel('Held'),
    ' · ',
    uiChartPercent(receipt.decisionRate),
    ' · ',
    uiChartSection(receipt.section),
    ' · ',
    trackedWindowFact(receipt),
    ' · ',
    'Source',
    ': ',
    uiDate(receipt.sourceDate),
  );
  const lines = receipt.rows.map((row) => shareRowLine(row, receipt.open, receipt.partialHistory));
  return uiJoin(header, ...lines.flatMap((line) => [uiLabel(' · '), line]));
}

/** Convenience: build + format from the active window. */
export function bankResponseWindowShareText(
  window: CompactBankResponseWindow,
  section: SectionKey,
  sourceDate: string,
  payload?: Pick<BankInsightsPayload, 'events'> | null,
): UiText {
  return bankResponseShareText(buildBankResponseShareReceipt(window, section, sourceDate, payload));
}
