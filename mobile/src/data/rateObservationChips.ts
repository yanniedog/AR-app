import { displayEvidenceFacts, type EvidenceKind } from './displayEvidenceFacts';
import { freshnessDeadlineUtc } from './displayEvidence';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../lib/appHealth/sourceContract';
import { uiDate, uiJoin, uiLabel, type UiText } from '../lib/uiCopy';
import type { PayloadSource } from '../types';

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
  readonly statusLabel: UiText | null;
  readonly accessibilityLabel: UiText;
}

const YMD = /^(\d{4})-(\d{2})-(\d{2})/;

/** Calendar day from an ISO date or instant; invalid calendar days stay unknown. */
export function observationDay(value: string | null | undefined): string | null {
  if (!value) return null;
  const match = YMD.exec(String(value).trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year
    && parsed.getUTCMonth() === month - 1
    && parsed.getUTCDate() === day
    ? `${match[1]}-${match[2]}-${match[3]}`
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
  /** Exact row observation when published; otherwise the payload run date. */
  lastUpdated?: string | null;
  runDate?: string | null;
  source: PayloadSource;
  offline: boolean;
  nextDueUtc?: string | null;
  now?: Date;
}

/**
 * Compact observed-date + status facts for Rates rows and headers.
 * Overdue uses the producer schedule + app-health grace — never raw age.
 */
export function rateObservationChips(input: RateObservationChipInput): RateObservationChipModel {
  const observedDay = observationDay(input.lastUpdated) ?? observationDay(input.runDate);
  const overdueAfterUtc = freshnessDeadlineUtc(
    input.nextDueUtc,
    CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.freshnessGraceMs,
  );
  const presentation = displayEvidenceFacts({
    source: input.source,
    offline: input.offline,
    runDate: observedDay,
    overdueAfterUtc,
    hasUsableData: observedDay != null,
    now: input.now,
  });
  const status = statusFromEvidence(presentation.kind);
  const dateLabel = observedDay ? uiDate(observedDay) : uiLabel('Unknown');
  const statusText = status ? statusLabel(status) : null;
  return {
    observedDay,
    status,
    dateLabel,
    statusLabel: statusText,
    accessibilityLabel: uiJoin(
      'Observed',
      ': ',
      dateLabel,
      statusText ? uiJoin(' · ', statusText) : null,
    ),
  };
}
