/** Additive sibling shared by explicit v1 and packed v2 references.
 * Each slot belongs to one exported rate. All bands retain original order.
 * The dictionary is indexed in first-use order. Never expand an entire
 * product or borrow qualifiers from an adjacent rate.
 */
import type { OfferEvidence, OfferProductDetail } from './offerEvidence';

const fields = ['repaymentType', 'loanPurpose', 'interestPaymentDue', 'interestPaymentFrequency',
  'paymentTiming', 'paymentFrequency', 'interestPayment', 'repaymentFrequency'] as const;
const conditionKeys = ['rateApplicabilityType', 'additionalValue', 'additionalInfo', 'additionalInfoUri'] as const;
type Applicability = Partial<Record<typeof conditionKeys[number], string | null>>;
export type OfferTerms = Partial<Record<typeof fields[number], string | null>> & {
  applicabilityConditions?: Applicability | Applicability[] | null;
};

function object(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value);
}

function text(value: unknown) {
  return value === null || (typeof value === 'string' && value.length <= 32_768
    && (value.length <= 16_384 || Array.from(value).length <= 16_384));
}

function condition(value: unknown): value is Applicability {
  return object(value) && Object.entries(value).every(([k, v]) => conditionKeys.some(key => key === k) && text(v));
}

function qualifiers(value: unknown): value is OfferTerms {
  return object(value) && Object.entries(value).every(([k, v]) => {
    if (k === 'applicabilityConditions') return v === null || (Array.isArray(v) ? v.every(condition) : condition(v));
    return fields.some(key => key === k) && text(v);
  });
}

function bandCount(row: unknown, packed: boolean): number {
  if (packed) return Array.isArray(row) && Array.isArray(row[3]) ? row[3].length : -1;
  return object(row) && Array.isArray(row.tiers) ? row.tiers.length : -1;
}

export function withOfferTerms(detail: OfferProductDetail, selected: OfferEvidence): OfferEvidence | null {
  if ('offerEvidenceStatus' in detail) return null;
  if (!('offerTerms' in detail)) return selected;
  const { offerTerms: terms, offerEvidence: evidence } = detail;
  if (!evidence || !object(terms) || terms.schemaVersion !== 1 || terms.sourceSha256 !== selected.sourceSha256
      || Object.keys(terms).some(k => !['schemaVersion', 'sourceSha256', 'values', 'slots'].includes(k))) return null;
  const { values, slots } = terms;
  if (!Array.isArray(values) || !Array.isArray(slots) || slots.length !== evidence.entries.length
      || slots.length > 2048 || !values.length || values.length > slots.length) return null;
  let next = 0;
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[i];
    if (!Number.isSafeInteger(slot) || slot < 0 || slot > next || slot >= values.length) return null;
    const pair = values[slot];
    if (!Array.isArray(pair) || pair.length !== 2 || !Array.isArray(pair[1])
        || pair[1].length !== bandCount(evidence.entries[i], evidence.schemaVersion === 2)) return null;
    if (slot === next) {
      if (!qualifiers(pair[0]) || !pair[1].every(qualifiers)) return null;
      next++;
    }
  }
  if (next !== values.length) return null;
  const { offer } = selected;
  const [rate, bands] = values[slots[offer.rateIndex - 1]] as [OfferTerms, OfferTerms[]];
  return { ...selected, offer: { ...offer, ...rate, tiers: offer.tiers.map((tier, i) => ({ ...tier, ...bands[i] })) } };
}
