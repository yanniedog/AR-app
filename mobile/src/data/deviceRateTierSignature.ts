import type { RateRow } from '../types';
import { LEGACY_OBSERVATION_FIELDS, tierObservationFields } from './rateTierIdentity';

// The reference encoding in bankRateOverview is part of the pinned producer
// compiler. Hermes creates an Android ICU collator for each localeCompare.
// Reuse one collator and at most one field layout across mobile catalogue rows.
const fieldCollator = new Intl.Collator();
let previousFields: string[] = [];
let signatureFields: string[] = [];
let previousProjection: ReadonlySet<string> | undefined;

export function rateTierSignature(row: RateRow): string {
  return encode(row, tierObservationFields(row));
}

/** Only unversioned persisted formats may address the pre-v1 keys. */
export function legacyRateTierSignature(row: RateRow): string {
  return encode(row, LEGACY_OBSERVATION_FIELDS);
}

function encode(row: RateRow, observations: ReadonlySet<string>): string {
  const fields = Object.keys(row);
  if (previousProjection !== observations || fields.length !== previousFields.length || fields.some((field, i) => field !== previousFields[i])) {
    signatureFields = fields.filter(key => !observations.has(key)).sort(fieldCollator.compare);
    previousFields = fields;
    previousProjection = observations;
  }
  return JSON.stringify(signatureFields.map(key => [key, row[key as keyof RateRow]]));
}
