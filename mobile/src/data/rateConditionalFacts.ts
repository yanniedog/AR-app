import { conditionalDepositKind } from './rateClassification';
import { toFraction } from './rateNumbers';

export type RateSection = 'Mortgage' | 'Savings' | 'TD';
export type RateConditionality = 'base' | 'bonus' | 'intro' | 'none';
export interface ConditionalRateInput {
  category?: string;
  rate_structure?: string;
  ribbon_deposit_kind?: string;
  ribbon_rate_structure?: string;
  taxonomy_path?: string;
  ongoing_rate?: string | number | null;
  term?: string;
}

export type ConditionalRateFact =
  | { readonly kind: 'rate-kind'; readonly value: 'bonus' | 'intro' }
  | { readonly kind: 'bonus-conditions'; readonly state: 'required' }
  | { readonly kind: 'intro-period'; readonly state: 'known'; readonly months: number }
  | { readonly kind: 'intro-period'; readonly state: 'unknown' }
  | { readonly kind: 'ongoing-rate'; readonly state: 'known'; readonly fraction: number }
  | { readonly kind: 'ongoing-rate'; readonly state: 'unknown' };

export interface ConditionalRatePresentation {
  readonly kind: RateConditionality;
  readonly conditional: boolean;
  readonly facts: readonly ConditionalRateFact[];
}

/** A base label cannot override conditions in another source field. */
export function rateConditionality(row: ConditionalRateInput, section: RateSection): RateConditionality {
  if (section === 'Mortgage') return 'none';
  const conditional = conditionalDepositKind(row);
  if (conditional) return conditional;
  const raw = section === 'Savings'
    ? row.ribbon_deposit_kind ?? row.rate_structure
    : row.rate_structure ?? row.ribbon_rate_structure;
  if (typeof raw === 'string' && raw.trim().toLowerCase() === 'base') return 'base';
  const path = typeof row.taxonomy_path === 'string' ? row.taxonomy_path.toUpperCase() : '';
  return path.includes('.BASE.') ? 'base' : 'none';
}

/** Ranking and the displayed ongoing rate require the same decimal evidence. */
export function ongoingFraction(raw: ConditionalRateInput['ongoing_rate']): number | null {
  const fraction = toFraction(raw);
  return fraction !== null && fraction >= 0 ? fraction : null;
}

/** The current qualifier uses ISO term, not the independent term_months field. */
function introMonths(term: string | undefined): number | null {
  if (typeof term !== 'string') return null;
  const match = /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?$/.exec(term.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const months = Number(match[1] ?? 0) * 12 + Number(match[2] ?? 0);
  return Number.isSafeInteger(months) && months > 0 ? months : null;
}

/** No source prose, arbitrary labels, descriptions, notes, or inferred lower rate. */
export function rateConditionalFacts(
  row: ConditionalRateInput | null | undefined,
  section: RateSection,
): ConditionalRatePresentation {
  const kind = row ? rateConditionality(row, section) : 'none';
  if (!row || kind === 'none' || kind === 'base') return { kind, conditional: false, facts: [] };
  const fraction = ongoingFraction(row.ongoing_rate);
  const facts: ConditionalRateFact[] = [{ kind: 'rate-kind', value: kind }];
  if (kind === 'bonus') facts.push({ kind: 'bonus-conditions', state: 'required' });
  else {
    const months = introMonths(row.term);
    facts.push(months === null
      ? { kind: 'intro-period', state: 'unknown' }
      : { kind: 'intro-period', state: 'known', months });
  }
  facts.push(fraction === null
    ? { kind: 'ongoing-rate', state: 'unknown' }
    : { kind: 'ongoing-rate', state: 'known', fraction });
  return { kind, conditional: true, facts };
}
