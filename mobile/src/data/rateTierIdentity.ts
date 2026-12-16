import * as spec from '../contracts/rate-tier-identity-v1.json';
import type { RateRow } from '../types';

export const RATE_OBSERVATION_FIELDS: ReadonlySet<string> = new Set(spec.observationFields);
export const LEGACY_OBSERVATION_FIELDS: ReadonlySet<string> = new Set(spec.legacyObservationFields);
export const DESCRIPTOR_FIELDS: ReadonlySet<string> = new Set(spec.descriptorFields);
const interval = new RegExp(spec.lvrInterval);
const lvrFields = ['lvr_min', 'lvr_min_inclusive', 'lvr_max', 'lvr_max_inclusive'] as const;

// Mirror the producer's canonical LVR notation. Explicit bounds are redundant
// only when the whole interval, including both endpoint rules, is reproducible.
function derivedLvr(row: RateRow): boolean {
  if (lvrFields.every(key => row[key] === undefined)) return true;
  const parsed = interval.exec(String(row.lvr_tier ?? '').trim());
  if (!parsed) return false;
  const [, op, first, second] = parsed;
  if ((!op && !second) || (op === '=' && second)) return false;
  const lower = op === '=' ? 0 : Number(first);
  const upper = op === '=' ? Number(first) : second ? Number(second) : undefined;
  return row.lvr_min === lower && row.lvr_min_inclusive === (op === '=' || op === '>=') &&
    row.lvr_max === upper && row.lvr_max_inclusive === (upper === undefined ? undefined : true);
}

function derivedStructure(row: RateRow): boolean {
  if (row.rate_structure === undefined) return true;
  const source = String(row.ribbon_rate_structure || row.ribbon_deposit_kind || row.rate_type || '').trim().toLowerCase();
  return !!source && typeof row.rate_structure === 'string' &&
    row.rate_structure.trim().toLowerCase() === (source === 'intro' ? 'introductory' : source);
}

/** A provenance receipt can change without changing the CDR balance band. */
export function balanceDescriptorMatches(row: RateRow): boolean {
  if (row.balance_scope_evidence === undefined) return true;
  const cdr = row.balance_scope_evidence?.cdr;
  return !!cdr && row.balance_min != null && row.balance_max != null &&
    cdr.minimum === String(row.balance_min) && cdr.maximum === String(row.balance_max) &&
    cdr.minimumKind === 'inclusive' && cdr.maximumKind === (cdr.maximum === '0' ? 'unknown' : 'inclusive');
}

/** A non-derivable financial term must survive both signature and wire projection. */
export function tierObservationFields(row: RateRow): ReadonlySet<string> {
  const lvr = derivedLvr(row), structure = derivedStructure(row), balance = balanceDescriptorMatches(row);
  if (lvr && structure && balance) return RATE_OBSERVATION_FIELDS;
  const fields = new Set(RATE_OBSERVATION_FIELDS);
  if (!lvr) for (const field of lvrFields) fields.delete(field);
  if (!structure) fields.delete('rate_structure');
  if (!balance) fields.delete('balance_scope_evidence');
  return fields;
}
