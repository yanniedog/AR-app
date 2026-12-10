import type { RateRow } from '../types';
import { RATE_OBSERVATION_FIELDS } from './bankRateOverview';

// The reference encoding in bankRateOverview is part of the pinned producer
// compiler. Hermes creates an Android ICU collator for each localeCompare.
// Reuse one collator and at most one field layout across mobile catalogue rows.
const fieldCollator = new Intl.Collator();
let previousFields: string[] = [];
let signatureFields: string[] = [];

export function rateTierSignature(row: RateRow): string {
  const fields = Object.keys(row);
  if (fields.length !== previousFields.length || fields.some((field, i) => field !== previousFields[i])) {
    signatureFields = fields.filter(key => !RATE_OBSERVATION_FIELDS.has(key)).sort(fieldCollator.compare);
    previousFields = fields;
  }
  return JSON.stringify(signatureFields.map(key => [key, row[key as keyof RateRow]]));
}
