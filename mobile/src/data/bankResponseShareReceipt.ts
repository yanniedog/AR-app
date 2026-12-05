import {
  bankResponseStatus,
  type CompactBankResponseRow,
  type CompactBankResponseWindow,
} from './bankResponseModel';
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
  uiDate,
  uiJoin,
  uiLabel,
  uiProviderName,
  type UiText,
} from '../lib/uiCopy';

const DAY_MS = 86_400_000;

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
}

/** Point-in-time RBA decision × section bank-response sheet for native share. */
export interface BankResponseShareReceipt {
  version: 1;
  decisionDate: string;
  decisionDeltaBps: number;
  decisionRate: number;
  section: SectionKey;
  /** Catalogue / payload as-at date for the observations. */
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
): BankResponseShareRow {
  return {
    provider: row.provider,
    deltaBps: row.movePp == null || !Number.isFinite(row.movePp) ? null : row.movePp * 100,
    daysAfter: row.daysAfter,
    sourceDate: rowSourceDate(decisionDate, row.daysAfter),
    status: bankResponseStatus(row, decisionDeltaBps),
    unverified: row.movePp != null && !row.evidence.firstMoveVerified,
  };
}

/** Build a shareable fact sheet from the active bank-response window. */
export function buildBankResponseShareReceipt(
  window: CompactBankResponseWindow,
  section: SectionKey,
  sourceDate: string,
): BankResponseShareReceipt {
  const decisionDate = window.decision.date;
  const decisionDeltaBps = window.decision.delta_bps;
  return {
    version: 1,
    decisionDate,
    decisionDeltaBps,
    decisionRate: window.decision.rate,
    section,
    sourceDate,
    observationStart: window.observationStart,
    windowEnd: window.windowEnd,
    observedThrough: window.observedThrough,
    partialHistory: window.partialHistory,
    open: window.open,
    rows: window.rows.map((row) => toShareRow(row, decisionDate, decisionDeltaBps)),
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

function shareRowLine(
  row: BankResponseShareRow,
  compact: CompactBankResponseRow | undefined,
  open: boolean,
): UiText {
  // Share sheets use bp for Δ (RBA-day citation); structured reasons stay when Δ is absent.
  const firstMove = row.deltaBps != null
    ? uiChartBps(row.deltaBps)
    : compact
      ? uiBankResponseMove(compact)
      : uiLabel('Unknown');
  const after = compact
    ? uiBankResponseTiming(compact)
    : uiBankResponseTiming({
      provider: row.provider,
      movePp: row.deltaBps == null ? null : row.deltaBps / 100,
      daysAfter: row.daysAfter,
      direction: null,
      evidence: {
        reason: row.deltaBps == null ? 'no-recorded-move' : 'recorded-move',
        observedDays: 0,
        missingDays: 0,
        baselineAvailable: true,
        firstMoveVerified: !row.unverified,
      },
    });
  return uiJoin(
    uiProviderName({ provider: row.provider }),
    ' · ',
    'First move',
    ': ',
    firstMove,
    ' · ',
    'After',
    ': ',
    after,
    ' · ',
    'Source',
    ': ',
    row.sourceDate ? uiDate(row.sourceDate) : uiLabel('Unknown'),
    row.status ? uiJoin(' · ', uiBankResponseStatus(row.status, open)) : null,
    row.unverified ? uiJoin(' · ', 'Unverified') : null,
  );
}

/**
 * Public share facts only: bank, Δ bp, daysAfter, source date — no marketing prose.
 * Pass the original compact rows so absence reasons stay structured.
 */
export function bankResponseShareText(
  receipt: BankResponseShareReceipt,
  compactRows?: readonly CompactBankResponseRow[],
): UiText {
  const byProvider = new Map((compactRows ?? []).map((row) => [row.provider, row]));
  const header = uiJoin(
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
  const lines = receipt.rows.map((row) => shareRowLine(row, byProvider.get(row.provider), receipt.open));
  return uiJoin(header, ...lines.flatMap((line) => [uiLabel(' · '), line]));
}

/** Convenience: build + format from the active window and its compact rows. */
export function bankResponseWindowShareText(
  window: CompactBankResponseWindow,
  section: SectionKey,
  sourceDate: string,
): UiText {
  const receipt = buildBankResponseShareReceipt(window, section, sourceDate);
  return bankResponseShareText(receipt, window.rows);
}
