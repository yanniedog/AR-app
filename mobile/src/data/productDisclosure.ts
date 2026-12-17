import type { ProductDetail, StandardizedProductDetail, StandardizedProductFact, StandardizedSourceDocument } from '../types';
import { getStandardizedDetail, isValidStandardizedDocument, isValidStandardizedFact } from './standardizedProductDetail';

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

// The dated v2 wire format uses a second vocabulary for references and
// parsed conditions. Expose the common display fields only. Neither a
// normalized string bound nor a general reference authorizes a rate match.
type Disclosure = Pick<StandardizedProductDetail, 'facts' | 'documents' | 'links'>;
const disclosures = new WeakMap<object, Disclosure | null>();

function publishedBound(value: unknown) {
  if (!isRecord(value) || typeof value.inclusive !== 'boolean' || typeof value.value !== 'string' ||
      !/^(?:0|[1-9]\d{0,14})(?:\.\d{1,12})?$/.test(value.value)) return null;
  const n = Number(value.value);
  const exact = value.value.includes('.') ? value.value.replace(/0+$/, '').replace(/\.$/, '') : value.value;
  if (!Number.isFinite(n) || String(n) !== exact) return null;
  return { value: n, inclusive: value.inclusive };
}

function disclosureFact(raw: unknown): StandardizedProductFact | null {
  if (isValidStandardizedFact(raw)) return raw;
  if (!isRecord(raw)) return null;
  const fact = { ...raw };
  if (raw.evidenceState === 'unknown') fact.evidenceState = 'unverified';
  const parsed = raw.parsedCondition;
  if (isRecord(parsed) && raw.kind === 'condition' && raw.conditionStatus === 'parsed') {
    const { kind, subject, unit } = parsed;
    const shape = kind === 'lvr' && subject === 'lvr' && unit === 'percent' ? ['lvr_range', 'lvr']
      : kind === 'balance' && subject === 'balance' && unit === 'AUD' ? ['balance_range', 'balance']
        : kind === 'amount' && subject === 'loan-amount' && unit === 'AUD' ? ['loan_amount_range', 'loan_amount']
          : kind === 'term' && (subject === 'fixed-term' || subject === 'term') &&
            (unit === 'days' || unit === 'months' || unit === 'years') ? ['term_range', 'term'] : null;
    if (!shape || raw.canonicalKey !== 'condition.' + kind) return null;
    const lower = parsed.lower === undefined ? undefined : publishedBound(parsed.lower);
    const upper = parsed.upper === undefined ? undefined : publishedBound(parsed.upper);
    if (lower === null || upper === null || (!lower && !upper) || (upper && lower &&
      (lower.value > upper.value || (lower.value === upper.value && !(lower.inclusive && upper.inclusive))))) return null;
    fact.parsedCondition = { kind: shape[0], subject: shape[1], unit,
      ...(lower ? { lower } : {}), ...(upper ? { upper } : {}) };
  }
  return isValidStandardizedFact(fact) ? fact : null;
}

function disclosureReference(raw: unknown): StandardizedSourceDocument | null {
  if (isValidStandardizedDocument(raw)) return raw;
  if (!isRecord(raw) || raw.specificity !== 'product' || raw.relevance !== 'general' ||
      raw.verification !== 'unverified' || raw.contentSha256 !== undefined || raw.finalUrl !== undefined ||
      raw.capturedAt !== undefined) return null;
  const doc = { ...raw, specificity: 'unknown', relevance: 'candidate', verification: 'declared-reference' };
  return isValidStandardizedDocument(doc) ? doc : null;
}

function readDisclosure(raw: StandardizedProductDetail): Disclosure | null {
  const { access } = raw;
  if (!isRecord(access) || !Array.isArray(access.categories) ||
      !Array.isArray(raw.facts) || !Array.isArray(raw.documents)) return null;

  // Validate a detached header with the same strict reader the browse compiler
  // uses. Only restricted, non-public disclosures can carry the extra codes.
  // The display adapter returns no access data and never mutates the source.
  const categories = access.broadlyAvailable === false && access.status !== 'open'
    ? access.categories.filter(code => !['member', 'residency', 'restricted_other'].includes(code))
    : access.categories;
  const header = getStandardizedDetail({ standardized: {
    ...raw, access: { ...access, categories }, facts: [], documents: [],
  } });
  if (!header) return null;
  const result: Disclosure = { facts: [], documents: [], links: header.links };
  for (const candidate of raw.facts) {
    const fact = disclosureFact(candidate);
    if (!fact) return null;
    result.facts.push(fact);
  }
  for (const candidate of raw.documents) {
    const doc = disclosureReference(candidate);
    if (!doc) return null;
    result.documents.push(doc);
  }
  return result;
}

export function getProductDisclosure(detail: ProductDetail | null | undefined): Disclosure | null {
  const raw = detail?.standardized;
  if (!isRecord(raw)) return null;
  if (!disclosures.has(raw)) {
    const admitted = getStandardizedDetail(detail);
    disclosures.set(raw, admitted
      ? { facts: admitted.facts, documents: admitted.documents, links: admitted.links }
      : readDisclosure(raw));
  }
  return disclosures.get(raw) ?? null;
}
