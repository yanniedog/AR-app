/** Original source fields are audit evidence. They never replace a published payable rate. */
import { type OfferTerms, withOfferTerms } from './offerTerms';
import { type PackedOfferEvidence, unpackSelectedOffer } from './packedOfferEvidence';
import type { ProductDetail, RateConditionEntry, RateRow, SectionKey, StandardizedProductFact } from '../types';
import { jsonContentHash } from '../lib/jsonContentHash';
import { getStandardizedDetail } from './standardizedProductDetail';
import { type CoreIntegrityContext, verifiedCoreContents } from './sectionIntegrity';
import { verifiedDetailsSha, verifiedOfferDetail } from './detailsIdentity';
import { validRateConditions, type RateConditionContext } from './rateConditions';
import { isPublishedRateRow, rowsForProductKey } from './rateRowIndex';

export interface OriginalBand extends OfferTerms {
  tierSourcePointer: string;
  minimumValue?: string | null;
  maximumValue?: string | null;
  unitOfMeasure?: string | null;
  rateApplicationMethod?: string | null;
  currency?: string | null;
}

export interface OriginalOffer extends OfferTerms {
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

/** Untrusted wire data also records malformed observations for the audit. */
type CapturedRate = Omit<OriginalOffer, 'tiers' | 'rate'> & {
  rate?: string | null;
  tiers: (OriginalBand & { invalid?: boolean; invalidFields?: string[] })[] | null;
  invalidFields?: string[];
};
export type OfferEvidenceV1 = {
  schemaVersion: 1;
  sourceSha256: string;
  entries: CapturedRate[];
  invalidRatePointers?: string[];
  invalidCollection?: string;
  collectionState?: 'null' | 'malformed';
};
export type OfferProductDetail = ProductDetail & {
  offerEvidence?: OfferEvidenceV1 | PackedOfferEvidence;
  offerTerms?: unknown;
  offerEvidenceStatus?: unknown;
};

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

// The producer gives every object a one-based index. Non-objects occupy an
// original array position but no rate index. The two sequences must partition
// exactly 0..N-1, under the same source root, with no swaps or unexplained gaps.
function validMapping(entries: unknown[], skipped: unknown, family: OriginalOffer['rateFamily']) {
  if (!Array.isArray(skipped) || !entries.length || entries.length + skipped.length > 2048) return false;
  const first = entries[0];
  if (!object(first) || typeof first.rateSourcePointer !== 'string') return false;
  const root = first.rateSourcePointer.startsWith('/data/') ? '/data' : '';
  let i = 0, invalid = 0;
  for (let position = 0; position < entries.length + skipped.length; position++) {
    const pointer = root + '/' + family + 'Rates/' + position;
    if (skipped[invalid] === pointer) { invalid++; continue; }
    const entry = entries[i++];
    if (!object(entry) || entry.rateIndex !== i || entry.rateFamily !== family
        || entry.rateSourcePointer !== pointer) return false;
  }
  return i === entries.length && invalid === skipped.length;
}

function selectedEntry(input: unknown, index: number, section: SectionKey): OfferEvidence | null {
  const family = section === 'Mortgage' ? 'lending' : 'deposit';
  if (!object(input) || !hash(input.sourceSha256)) return null;
  let entry: unknown;
  if (input.schemaVersion === 2) {
    entry = unpackSelectedOffer(input, index, family);
  } else {
    if (input.schemaVersion !== 1
        || Object.keys(input).some(key => !['schemaVersion', 'sourceSha256', 'entries', 'invalidRatePointers'].includes(key))
        || !Array.isArray(input.entries)
        || !validMapping(input.entries, input.invalidRatePointers === undefined ? [] : input.invalidRatePointers, family)) return null;
    entry = input.entries[index - 1];
  }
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

function sameText(a: string, b: string) {
  return a.trim().replace(/\s+/g, ' ') === b.trim().replace(/\s+/g, ' ');
}

// A producer may combine repeated wording for several rates and retain
// the first pointer. Only the individual legacy occurrences can prove that
// the same condition was actually attached to the other selected rate.
function sharedCondition(fact: StandardizedProductFact, offer: OriginalOffer, entries: RateConditionEntry[]) {
  const location = fact.provenance;
  const indices = fact.scope?.rateIndices;
  const text = typeof fact.value === 'string' ? fact.value : fact.condition ?? fact.label;
  if (!location || !indices || indices.length < 2 || !text.trim()) return false;
  const anchor = entries.find(e => e.sourcePointer === location.sourcePointer);
  if (!anchor || anchor.rateFamily !== offer.rateFamily || !indices.includes(anchor.rateIndex)
      || anchor.rateSourcePointer !== location.rateSourcePointer || anchor.tierSourcePointer !== location.tierSourcePointer
      || !sameText(anchor.text, text)) return false;
  const tier = anchor.tierSourcePointer?.slice(anchor.rateSourcePointer.length);
  return entries.some(e => e.rateFamily === offer.rateFamily && e.rateIndex === offer.rateIndex
    && e.tierSourcePointer?.slice(e.rateSourcePointer.length) === tier && sameText(e.text, text));
}

function agreesWithDisclosures(detail: ProductDetail, { offer, sourceSha256 }: OfferEvidence): boolean {
  const provenance = detail.standardized?.sourceProvenance;
  if (provenance !== undefined && (!hash(provenance?.sourceSha256) || provenance.sourceSha256 !== sourceSha256)) return false;
  const conditions = detail.rateConditions;
  if (conditions !== undefined && (!validRateConditions(conditions) || conditions.sourceSha256 !== sourceSha256)) return false;
  const entries = conditions?.entries ?? [];
  const tiers = new Set(offer.tiers.map(tier => tier.tierSourcePointer));
  for (const condition of entries) {
    const sameOrdinal = condition.rateFamily === offer.rateFamily && condition.rateIndex === offer.rateIndex;
    if (sameOrdinal !== (condition.rateSourcePointer === offer.rateSourcePointer)) return false;
    if (sameOrdinal && condition.tierSourcePointer !== undefined && !tiers.has(condition.tierSourcePointer)) return false;
  }

  const standardized = getStandardizedDetail(detail);
  // Use the same admission as scopedRateConditions. Earlier publications
  // can carry an unadmitted extension and valid legacy condition rows.
  for (const fact of standardized?.facts ?? []) {
    if (fact.kind !== 'condition') continue;
    const { rateSourcePointer, tierSourcePointer, sourcePointer } = fact.provenance ?? {};
    if (fact.parsedCondition?.kind === 'winner_rate' && !rateSourcePointer && !sourcePointer) continue;
    const sameOrdinal = fact.scope?.rateFamily === offer.rateFamily && fact.scope.rateIndices?.includes(offer.rateIndex);
    if (!sameOrdinal && rateSourcePointer !== offer.rateSourcePointer) continue;
    if (!sameOrdinal || !provenance || !sourcePointer) return false;
    if (fact.scope?.tierSourcePointer !== undefined && fact.scope.tierSourcePointer !== tierSourcePointer) return false;
    if (rateSourcePointer !== offer.rateSourcePointer) {
      if (!sharedCondition(fact, offer, entries)) return false;
      continue;
    }
    if (tierSourcePointer !== undefined && !tiers.has(tierSourcePointer)) return false;
    const base = tierSourcePointer ?? rateSourcePointer;
    if (!sourcePointer.startsWith(base + '/') ||
        !/^\/(?:additionalInfo|applicabilityConditions\/(?:(?:0|[1-9]\d*)\/)?additionalInfo)$/.test(sourcePointer.slice(base.length))) return false;
  }
  return true;
}

interface BoundRows {
  rows: RateRow[];
  size: number;
  positions: WeakMap<RateRow, number>;
  digests: string[];
}
const rowBindings = new WeakMap<CoreIntegrityContext, Map<SectionKey, BoundRows>>();
const PAGE = 32;

// Verify each section against the bound core before first use. Later receipts
// recheck the selected row's original position and the contents of its page.
// Hashing the entire catalogue for each receipt would make audits quadratic.
function intactRow(core: CoreIntegrityContext, section: SectionKey, rows: RateRow[], row: RateRow): boolean {
  try {
    let sections = rowBindings.get(core);
    if (!sections) rowBindings.set(core, sections = new Map());
    let bound = sections.get(section);
    if (!bound) {
      if (!verifiedCoreContents(core)) return false;
      const positions = new WeakMap<RateRow, number>(), digests = [];
      for (let i = 0; i < rows.length; i += PAGE) {
        const page = rows.slice(i, i + PAGE);
        page.forEach((entry, offset) => positions.set(entry, i + offset));
        digests.push(jsonContentHash(page));
      }
      bound = { rows, positions, size: rows.length, digests };
      sections.set(section, bound);
    }
    const index = bound.positions.get(row);
    if (rows !== bound.rows || rows.length !== bound.size || index === undefined || rows[index] !== row) return false;
    const page = Math.floor(index / PAGE);
    return bound.digests[page] === jsonContentHash(rows.slice(page * PAGE, (page + 1) * PAGE));
  } catch { return false; }
}

// One warning per loaded edition, without retaining catalogues, source data
// or selection details. Pure Node readers have no native log persistence.
const warned = new WeakSet<object>();
function reportInvalidEvidence(details: object, packed: boolean) {
  if (warned.has(details)) return;
  warned.add(details);
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- Node audits have no native storage
    const { debugLog } = require('../lib/debugLog') as typeof import('../lib/debugLog');
    debugLog.warn('offer-evidence', packed
      ? 'Rejected packed source evidence during validation.'
      : 'Rejected explicit source terms during validation.');
  } catch {
    // Diagnostic storage must never change evidence admission.
  }
}

/** Display the original deposit schedule for one verified product. This is
 * deliberately independent of individual core rows. A single published
 * quote may have several source bands. No receipt, price or eligibility
 * decision is derived from this projection. Never rehash the entire core on
 * the render path, or mix authenticated and legacy entries in one schedule. */
export function originalSavingsSchedule(details: NonNullable<RateConditionContext['details']>, key: string) {
  const detail = verifiedOfferDetail(details, key);
  const input = detail?.offerEvidence;
  if (!detail || !input || !Array.isArray(input.entries) || !input.entries.length ||
      input.entries.length > 32 || input.invalidRatePointers?.length) return null;
  const offers: OriginalOffer[] = [];
  for (let i = 1; i <= input.entries.length; i++) {
    const entry = selectedEntry(input, i, 'Savings');
    if (!entry || !agreesWithDisclosures(detail, entry)) return null;
    const verified = withOfferTerms(detail, entry);
    if (!verified) return null;
    offers.push(verified.offer);
  }
  return offers;
}

export function scopedOfferEvidence(row: RateRow, section: SectionKey, context?: RateConditionContext): OfferEvidence | null {
  const { core, details, coreIntegrity, manifest } = context ?? {};
  const index = row.rate_index;
  if (!core || !details || !manifest || !coreIntegrity || coreIntegrity.core !== core
      || coreIntegrity.runDate !== core.run_date || core.run_date !== details.run_date || core.run_date !== manifest.run_date
      || !hash(coreIntegrity.coreSha256) || coreIntegrity.coreSha256 !== manifest.files.core.sha256
      || !hash(manifest.files.details.sha256) || verifiedDetailsSha(details) !== manifest.files.details.sha256
      || !index || !Number.isSafeInteger(index) || index < 1) return null;
  const detail = verifiedOfferDetail(details, row.product_key);
  if (!detail?.offerEvidence) return null;
  const rows = core.sections[section]?.rates;
  if (!rows || !isPublishedRateRow(rows, row) || !intactRow(coreIntegrity, section, rows, row)
      || rowsForProductKey(rows, row.product_key).filter(r => r.rate_index === index).length !== 1) return null;
  const selected = selectedEntry(detail.offerEvidence, index, section);
  if (selected && agreesWithDisclosures(detail, selected)) {
    const qualified = withOfferTerms(detail, selected);
    if (qualified) return qualified;
  }
  const packed = detail.offerEvidence.schemaVersion === 2;
  if (packed || 'offerTerms' in detail) reportInvalidEvidence(details, packed);
  return null;
}
