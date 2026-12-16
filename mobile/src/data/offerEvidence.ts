/** Original source fields are audit evidence. They never replace a published payable rate. */
import type { ProductDetail, RateRow, SectionKey } from '../types';
import { verifiedDetailsSha } from './detailsIdentity';
import { validRateConditions, type RateConditionContext } from './rateConditions';
import { isPublishedRateRow, rowsForProductKey } from './rateRowIndex';

export interface OriginalBand {
  tierSourcePointer: string;
  minimumValue?: string | null;
  maximumValue?: string | null;
  unitOfMeasure?: string | null;
  rateApplicationMethod?: string | null;
  currency?: string | null;
}

export interface OriginalOffer {
  rateFamily: 'deposit' | 'lending';
  rateIndex: number;
  rateSourcePointer: string;
  rate: string;
  comparisonRate?: string | null;
  currency?: string | null;
  applicationType?: string | null;
  applicationFrequency?: string | null;
  calculationFrequency?: string | null;
  depositRateType?: string | null;
  lendingRateType?: string | null;
  additionalValue?: string | null;
  tiers: OriginalBand[];
}

export interface OfferEvidence {
  sourceSha256: string;
  offer: OriginalOffer;
}

const hash = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{64}$/.test(v);
const object = (v: unknown): v is Record<string, unknown> => Boolean(v && typeof v === 'object' && !Array.isArray(v));
const quoteFields = new Set(['rate', 'comparisonRate', 'currency', 'applicationType', 'applicationFrequency',
  'calculationFrequency', 'additionalValue', 'depositRateType', 'lendingRateType']);
const bandFields = new Set(['minimumValue', 'maximumValue', 'unitOfMeasure', 'rateApplicationMethod', 'currency']);

// Match the producer's code-point budget without expanding an unbounded string.
function fitsField(field: string, text: string) {
  const limit = field === 'additionalValue' ? 16_384 : 256;
  return text.length <= limit || (text.length <= limit * 2 && Array.from(text).length <= limit);
}

function validFields(entry: Record<string, unknown>, fields: Set<string>, keys: string[]) {
  return Object.entries(entry).every(([k, v]) => keys.includes(k) || (fields.has(k)
    && (v === null || (typeof v === 'string' && fitsField(k, v)))));
}

function selectedEntry(input: unknown, index: number, section: SectionKey): OfferEvidence | null {
  if (!object(input) || input.schemaVersion !== 1 || !hash(input.sourceSha256)
      || Object.keys(input).some(key => !['schemaVersion', 'sourceSha256', 'entries'].includes(key))
      || !Array.isArray(input.entries) || !input.entries.length || input.entries.length > 2048) return null;
  const family = section === 'Mortgage' ? 'lending' : 'deposit';
  let previous = -1;
  let prefix: string | undefined;
  for (const [i, entry] of input.entries.entries()) {
    if (!object(entry) || entry.rateIndex !== i + 1 || entry.rateFamily !== family
        || typeof entry.rateSourcePointer !== 'string' || entry.rateSourcePointer.length > 64) return null;
    const m = /^(\/data|)\/(deposit|lending)Rates\/(0|[1-9]\d{0,3})$/.exec(entry.rateSourcePointer);
    if (!m || m[2] !== family || (prefix !== undefined && prefix !== m[1])
        || Number(m[3]) <= previous || Number(m[3]) >= 2048) return null;
    prefix = m[1];
    previous = Number(m[3]);
  }
  const entry: unknown = input.entries[index - 1];
  if (!object(entry) || !validFields(entry, quoteFields, ['rateFamily', 'rateIndex', 'rateSourcePointer', 'tiers'])
      || typeof entry.rate !== 'string' || !entry.rate.trim()
      || !Array.isArray(entry.tiers) || entry.tiers.length > 2048) return null;
  for (const [i, tier] of entry.tiers.entries()) {
    if (!object(tier) || !validFields(tier, bandFields, ['tierSourcePointer'])
      || tier.tierSourcePointer !== String(entry.rateSourcePointer) + '/tiers/' + i) return null;
  }
  const offer = entry as unknown as OriginalOffer;
  return { sourceSha256: input.sourceSha256, offer: { ...offer, tiers: offer.tiers.map(tier => ({ ...tier })) } };
}

function agreesWithDisclosures(detail: ProductDetail, { offer, sourceSha256 }: OfferEvidence): boolean {
  const provenance = detail.standardized?.sourceProvenance;
  if (provenance !== undefined && (!hash(provenance?.sourceSha256) || provenance.sourceSha256 !== sourceSha256)) return false;
  const conditions = detail.rateConditions;
  if (conditions === undefined) return true;
  if (!validRateConditions(conditions) || conditions.sourceSha256 !== sourceSha256) return false;
  const tiers = new Set(offer.tiers.map(tier => tier.tierSourcePointer));
  return conditions.entries.every(condition => {
    // An ordinal must map to its source pointer in both directions, even if
    // only one of the two rates supplied condition text.
    const sameOrdinal = condition.rateFamily === offer.rateFamily && condition.rateIndex === offer.rateIndex;
    if (sameOrdinal !== (condition.rateSourcePointer === offer.rateSourcePointer)) return false;
    return !sameOrdinal || condition.tierSourcePointer === undefined || tiers.has(condition.tierSourcePointer);
  });
}

export function scopedOfferEvidence(row: RateRow, section: SectionKey, context?: RateConditionContext): OfferEvidence | null {
  const { core, details, coreIntegrity, manifest } = context ?? {};
  const index = row.rate_index;
  if (!core || !details || !manifest || !coreIntegrity || coreIntegrity.core !== core
      || coreIntegrity.runDate !== core.run_date || core.run_date !== details.run_date || core.run_date !== manifest.run_date
      || !hash(coreIntegrity.coreSha256) || coreIntegrity.coreSha256 !== manifest.files.core.sha256
      || !hash(manifest.files.details.sha256) || verifiedDetailsSha(details) !== manifest.files.details.sha256
      || !index || !Number.isSafeInteger(index) || index < 1) return null;
  const detail: (ProductDetail & { offerEvidence?: unknown }) | undefined = details.products[row.product_key];
  if (!detail?.offerEvidence) return null;
  const rows = core.sections[section]?.rates;
  if (!rows || !isPublishedRateRow(rows, row)
      || rowsForProductKey(rows, row.product_key).filter(r => r.rate_index === index).length !== 1) return null;
  const selected = selectedEntry(detail.offerEvidence, index, section);
  return selected && agreesWithDisclosures(detail, selected) ? selected : null;
}
