import { displayEvidenceFacts, type EvidenceAssetStatus, type EvidenceKind, type EvidenceInput } from './displayEvidenceFacts';
import { freshnessDeadlineUtc } from './displayEvidence';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../lib/appHealth/sourceContract';
import { uiDate, uiJoin, uiLabel, type UiText } from '../lib/uiCopy';
import type { PayloadCoverage, PayloadSource } from '../types';

export type RateObservationStatus =
  | 'stale'
  | 'cached'
  | 'sample'
  | 'offline'
  | 'partial'
  | 'unavailable'
  | 'loading';

export interface RateObservationChipModel {
  readonly observedDay: string | null;
  readonly status: RateObservationStatus | null;
  readonly dateLabel: UiText;
  readonly dateChipLabel: UiText;
  readonly statusLabel: UiText | null;
  /** Full disclosure including payload status (Rates header). */
  readonly accessibilityLabel: UiText;
  /**
   * Dense product-list rows: Observed date only. Payload completeness /
   * staleness status is disclosed once on the Rates header, not repeated
   * as a "Partial" (etc.) chip on every row.
   */
  readonly rowAccessibilityLabel: UiText;
}

/** Complete calendar day or ISO instant; reject malformed suffixes. */
const SUPPORTED_INSTANT = /^\d{4}-\d{2}-\d{2}(?:T[\d:.+\-Z]+)?$/;

/** Calendar day from a complete supported date or instant; invalid values stay unknown. */
export function observationDay(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = String(value).trim();
  if (!SUPPORTED_INSTANT.test(trimmed) || !Number.isFinite(Date.parse(trimmed))) return null;
  const day = trimmed.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const date = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, date));
  return parsed.getUTCFullYear() === year
    && parsed.getUTCMonth() === month - 1
    && parsed.getUTCDate() === date
    ? day
    : null;
}

function statusFromEvidence(kind: EvidenceKind): RateObservationStatus | null {
  switch (kind) {
    case 'overdue': return 'stale';
    case 'saved': return 'cached';
    case 'sample': return 'sample';
    case 'offline': return 'offline';
    case 'partial': return 'partial';
    case 'unavailable': return 'unavailable';
    case 'loading': return 'loading';
    case 'current': return null;
  }
}

function statusLabel(status: RateObservationStatus): UiText {
  switch (status) {
    case 'stale': return uiLabel('Stale');
    case 'cached': return uiLabel('Cached');
    case 'sample': return uiLabel('Sample');
    case 'offline': return uiLabel('Offline');
    case 'partial': return uiLabel('Partial');
    case 'unavailable': return uiLabel('Unavailable');
    case 'loading': return uiLabel('Loading');
  }
}

export interface RateObservationChipInput {
  /** Dataset observation/publication day (`core.run_date`), never upstream `last_updated`. */
  runDate?: string | null;
  source: PayloadSource;
  offline: boolean;
  nextDueUtc?: string | null;
  coverage?: PayloadCoverage | null;
  assetStatus?: EvidenceAssetStatus;
  assetReason?: string | null;
  now?: Date;
}

/**
 * Compact observed-date + status facts for Rates rows and headers.
 * Observed is the payload run date. Overdue uses producer schedule + grace only.
 */
export function rateObservationChips(input: RateObservationChipInput): RateObservationChipModel {
  const observedDay = observationDay(input.runDate);
  const overdueAfterUtc = freshnessDeadlineUtc(
    input.nextDueUtc,
    CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.freshnessGraceMs,
  );
  const evidenceInput: EvidenceInput = {
    source: input.source,
    offline: input.offline,
    runDate: observedDay,
    coverage: input.coverage ?? null,
    assetStatus: input.assetStatus,
    assetReason: input.assetReason,
    overdueAfterUtc,
    hasUsableData: observedDay != null || (input.assetStatus != null
      && ['live', 'cached', 'sample', 'partial'].includes(input.assetStatus)),
    now: input.now,
  };
  const presentation = displayEvidenceFacts(evidenceInput);
  const status = statusFromEvidence(presentation.kind);
  const dateLabel = observedDay ? uiDate(observedDay) : uiLabel('Unknown');
  const dateChipLabel = uiJoin(uiLabel('Observed'), ' · ', dateLabel);
  const statusText = status ? statusLabel(status) : null;
  const observedAccessibility = uiJoin('Observed', ': ', dateLabel);
  return {
    observedDay,
    status,
    dateLabel,
    dateChipLabel,
    statusLabel: statusText,
    accessibilityLabel: uiJoin(
      observedAccessibility,
      statusText ? uiJoin(' · ', statusText) : null,
    ),
    rowAccessibilityLabel: observedAccessibility,
  };
}

export function observationFreshnessDeadlineMs(nextDueUtc: string | null | undefined): number | null {
  const deadline = freshnessDeadlineUtc(
    nextDueUtc,
    CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.freshnessGraceMs,
  );
  if (!deadline) return null;
  const at = Date.parse(deadline);
  return Number.isFinite(at) ? at : null;
}
