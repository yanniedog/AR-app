import type {
  AccessCategory,
  AccessStatus,
  NormalizedProductFact,
  NormalizedProductFactUnit,
  ProductDetail,
  StandardizedFactKind,
  StandardizedFactValueType,
  StandardizedProductDetail,
  StandardizedProductFact,
  StandardizedSourceDocument,
} from '../types';

const ACCESS_STATUSES = new Set<AccessStatus>(['open', 'restricted', 'verify']);
const ACCESS_CATEGORIES = new Set<AccessCategory>([
  'staff',
  'occupation',
  'membership',
  'business',
  'student',
  'first-home',
  'youth',
  'pension',
  'geographic',
  'package',
  'channel',
]);
const FACT_KINDS = new Set<StandardizedFactKind>([
  'fee',
  'feature',
  'eligibility',
  'constraint',
  'condition',
  'tier',
  'bundle',
  'attribute',
]);
const FACT_VALUE_TYPES = new Set<StandardizedFactValueType>([
  'decimal',
  'money',
  'rate',
  'range',
  'duration',
  'boolean',
  'enum',
  'text',
  'none',
]);
const CONDITION_STATUSES = new Set<StandardizedProductFact['conditionStatus']>([
  'none',
  'parsed',
  'unparsed',
  'conditional',
]);
const EVIDENCE_STATES = new Set<StandardizedProductFact['evidenceState']>([
  'observed',
  'conditional',
  'unverified',
]);
const LABEL_STATUSES = new Set<StandardizedProductFact['labelStatus']>([
  'reviewed',
  'generic',
  'unreviewed',
]);
const DOC_SPECIFICITY = new Set<StandardizedSourceDocument['specificity']>([
  'exact-product',
  'product-variant',
  'product-family',
  'provider-general',
  'background',
  'unknown',
]);
const DOC_RELEVANCE = new Set<StandardizedSourceDocument['relevance']>([
  'verified',
  'conditional',
  'supplementary',
  'candidate',
  'superseded',
]);
const DOC_VERIFICATION = new Set<StandardizedSourceDocument['verification']>([
  'declared-reference',
  'discovery-candidate',
  'pending',
  'failed',
  'deferred',
  'captured',
]);

const FEE_AMOUNT_STATUSES = new Set<string>(['fixed', 'variable', 'rate', 'unpublished']);
const FEE_METHODS = new Set<string>(['fixed', 'variable', 'balance_rate', 'transaction_rate', 'accrued_rate', 'unknown']);
const PARSED_KINDS = new Set<string>(['lvr_range', 'balance_range', 'term_range', 'loan_amount_range', 'winner_rate']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

export function isValidStandardizedFact(value: unknown): value is StandardizedProductFact {
  if (!isRecord(value)) return false;
  if (typeof value.id !== 'string' || !value.id.trim()) return false;
  if (typeof value.canonicalKey !== 'string' || !value.canonicalKey.trim()) return false;
  if (typeof value.kind !== 'string' || !FACT_KINDS.has(value.kind as StandardizedFactKind)) return false;
  if (typeof value.label !== 'string') return false;
  if (typeof value.labelStatus !== 'string' || !LABEL_STATUSES.has(value.labelStatus as StandardizedProductFact['labelStatus'])) return false;
  if (typeof value.valueType !== 'string' || !FACT_VALUE_TYPES.has(value.valueType as StandardizedFactValueType)) return false;
  if (typeof value.conditionStatus !== 'string' || !CONDITION_STATUSES.has(value.conditionStatus as StandardizedProductFact['conditionStatus'])) return false;
  if (typeof value.evidenceState !== 'string' || !EVIDENCE_STATES.has(value.evidenceState as StandardizedProductFact['evidenceState'])) return false;
  if (value.occurrenceCount !== undefined && (!Number.isSafeInteger(value.occurrenceCount) || (value.occurrenceCount as number) < 1)) return false;
  if (value.value !== undefined && typeof value.value !== 'string' && typeof value.value !== 'boolean') return false;
  if (value.enumValues !== undefined && !isStringArray(value.enumValues)) return false;
  if (value.documentIds !== undefined && !isStringArray(value.documentIds)) return false;
  if (value.searchTerms !== undefined && !isStringArray(value.searchTerms)) return false;
  if ((value.sourceType !== undefined && typeof value.sourceType !== 'string')
    || (value.unit !== undefined && typeof value.unit !== 'string')
    || (value.cadence !== undefined && typeof value.cadence !== 'string')
    || (value.condition !== undefined && typeof value.condition !== 'string')
    || (value.groupId !== undefined && typeof value.groupId !== 'string')
    || (value.parentId !== undefined && typeof value.parentId !== 'string')) return false;
  if (value.presenceOnly !== undefined && typeof value.presenceOnly !== 'boolean') return false;
  if (value.enumCombinator !== undefined && value.enumCombinator !== 'any' && value.enumCombinator !== 'all') return false;
  if (value.applicantRole !== undefined && value.applicantRole !== 'mandatory' && value.applicantRole !== 'alternative') return false;
  if (value.range !== undefined) {
    const range = value.range;
    if (!isRecord(range)) return false;
    if ((range.min !== undefined && typeof range.min !== 'string')
      || (range.max !== undefined && typeof range.max !== 'string')
      || (range.minInclusive !== undefined && typeof range.minInclusive !== 'boolean')
      || (range.maxInclusive !== undefined && typeof range.maxInclusive !== 'boolean')) return false;
  }
  if (value.fee !== undefined) {
    const fee = value.fee;
    if (!isRecord(fee)) return false;
    if (!FEE_AMOUNT_STATUSES.has(fee.amountStatus as string) || !FEE_METHODS.has(fee.method as string)) return false;
    if ((fee.category !== undefined && typeof fee.category !== 'string')
      || (fee.rateBasis !== undefined && typeof fee.rateBasis !== 'string')
      || (fee.isAnnual !== undefined && typeof fee.isAnnual !== 'boolean')
      || (fee.isUpfront !== undefined && typeof fee.isUpfront !== 'boolean')) return false;
    if (fee.cap !== undefined) {
      const cap = fee.cap;
      if (!isRecord(cap) || typeof cap.amount !== 'string' || typeof cap.currency !== 'string'
        || (cap.period !== undefined && typeof cap.period !== 'string')) return false;
    }
    if (fee.discounts !== undefined && (!Array.isArray(fee.discounts) || !fee.discounts.every(isRecord))) return false;
  }
  if (value.scope !== undefined) {
    const scope = value.scope;
    if (!isRecord(scope)) return false;
    if (scope.rateFamily !== undefined && scope.rateFamily !== 'lending' && scope.rateFamily !== 'deposit') return false;
    if (scope.rateIndices !== undefined && (!Array.isArray(scope.rateIndices) || !scope.rateIndices.every(i => Number.isSafeInteger(i)))) return false;
    if (scope.appliesTo !== undefined && !isStringArray(scope.appliesTo)) return false;
    if (scope.tierSourcePointer !== undefined && typeof scope.tierSourcePointer !== 'string') return false;
  }
  if (value.provenance !== undefined) {
    const provenance = value.provenance;
    if (!isRecord(provenance)) return false;
    if ((provenance.sourcePointer !== undefined && typeof provenance.sourcePointer !== 'string')
      || (provenance.rateSourcePointer !== undefined && typeof provenance.rateSourcePointer !== 'string')
      || (provenance.tierSourcePointer !== undefined && typeof provenance.tierSourcePointer !== 'string')) return false;
    if (provenance.sourcePathBasis !== undefined && provenance.sourcePathBasis !== 'raw-cdr') return false;
  }
  if (value.parsedCondition !== undefined) {
    const parsed = value.parsedCondition;
    if (!isRecord(parsed) || !PARSED_KINDS.has(parsed.kind as string) || typeof parsed.subject !== 'string' || typeof parsed.unit !== 'string') return false;
    const lower = parsed.lower;
    if (lower !== undefined && (!isRecord(lower) || typeof lower.value !== 'number' || !Number.isFinite(lower.value) || typeof lower.inclusive !== 'boolean')) return false;
    const upper = parsed.upper;
    if (upper !== undefined && (!isRecord(upper) || typeof upper.value !== 'number' || !Number.isFinite(upper.value) || typeof upper.inclusive !== 'boolean')) return false;
  }
  return true;
}

export function isValidStandardizedDocument(value: unknown): value is StandardizedSourceDocument {
  if (!isRecord(value)) return false;
  if (typeof value.id !== 'string' || !value.id.trim()) return false;
  if (typeof value.url !== 'string' || !value.url.trim()) return false;
  if (typeof value.specificity !== 'string' || !DOC_SPECIFICITY.has(value.specificity as StandardizedSourceDocument['specificity'])) return false;
  if (typeof value.relevance !== 'string' || !DOC_RELEVANCE.has(value.relevance as StandardizedSourceDocument['relevance'])) return false;
  if (typeof value.verification !== 'string' || !DOC_VERIFICATION.has(value.verification as StandardizedSourceDocument['verification'])) return false;
  if ((value.finalUrl !== undefined && typeof value.finalUrl !== 'string')
    || (value.contentSha256 !== undefined && typeof value.contentSha256 !== 'string')
    || (value.mediaType !== undefined && typeof value.mediaType !== 'string')
    || (value.documentType !== undefined && typeof value.documentType !== 'string')
    || (value.checkedAt !== undefined && typeof value.checkedAt !== 'string')
    || (value.capturedAt !== undefined && typeof value.capturedAt !== 'string')
    || (value.effectiveFrom !== undefined && typeof value.effectiveFrom !== 'string')
    || (value.effectiveTo !== undefined && typeof value.effectiveTo !== 'string')
    || (value.relation !== undefined && typeof value.relation !== 'string')
    || (value.label !== undefined && typeof value.label !== 'string')) return false;
  if (value.page !== undefined && !Number.isSafeInteger(value.page)) return false;
  if (value.citations !== undefined && (!Array.isArray(value.citations) || !value.citations.every(isRecord))) return false;
  return true;
}

const validated = new WeakMap<object, StandardizedProductDetail | null>();

export function getStandardizedDetail(detail: ProductDetail | null | undefined): StandardizedProductDetail | null {
  const raw = detail?.standardized;
  if (!isRecord(raw)) return null;
  if (validated.has(raw)) return validated.get(raw) ?? null;
  const result = admitStandardizedDetail(raw);
  validated.set(raw, result);
  return result;
}

function admitStandardizedDetail(raw: Record<string, unknown>): StandardizedProductDetail | null {
  if (raw.schemaVersion !== 2) return null;
  if (!isRecord(raw.identity) || !isRecord(raw.access) || !isRecord(raw.links)) return null;
  if (raw.identity.accountClass !== 'standard' && raw.identity.accountClass !== 'non_standard') return null;
  if ((raw.identity.provider !== undefined && typeof raw.identity.provider !== 'string')
    || (raw.identity.productId !== undefined && typeof raw.identity.productId !== 'string')
    || (raw.identity.productCategory !== undefined && typeof raw.identity.productCategory !== 'string')
    || (raw.identity.name !== undefined && typeof raw.identity.name !== 'string')
    || (raw.identity.lastUpdated !== undefined && typeof raw.identity.lastUpdated !== 'string')
    || (raw.identity.description !== undefined && typeof raw.identity.description !== 'string')) return null;
  const links = raw.links;
  for (const key in links) {
    if (Object.prototype.hasOwnProperty.call(links, key) && links[key] !== undefined && typeof links[key] !== 'string') return null;
  }
  if (raw.sourceProvenance !== undefined && !isRecord(raw.sourceProvenance)) return null;
  if (!Array.isArray(raw.documents) || !Array.isArray(raw.facts) || !isRecord(raw.filterFacets)) return null;
  if (!ACCESS_STATUSES.has(raw.access.status as AccessStatus)) return null;
  const categories = raw.access.categories;
  if (!Array.isArray(categories)) return null;
  for (let i = 0; i < categories.length; i++) {
    if (!ACCESS_CATEGORIES.has(categories[i] as AccessCategory)) return null;
  }
  if (typeof raw.access.verify !== 'boolean' || typeof raw.access.structuredConfirmed !== 'boolean' || typeof raw.access.broadlyAvailable !== 'boolean') return null;
  if (!isStringArray(raw.filterFacets.featureKeys) || !isStringArray(raw.filterFacets.eligibilityKeys) || !isStringArray(raw.filterFacets.constraintKeys)) return null;
  for (let i = 0; i < raw.facts.length; i++) {
    if (!isValidStandardizedFact(raw.facts[i])) return null;
  }
  for (let i = 0; i < raw.documents.length; i++) {
    if (!isValidStandardizedDocument(raw.documents[i])) return null;
  }
  return raw as unknown as StandardizedProductDetail;
}

export function standardizedFacts(detail: ProductDetail | null | undefined): StandardizedProductFact[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  return standardized.facts.slice();
}

export function standardizedDocuments(detail: ProductDetail | null | undefined): StandardizedSourceDocument[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  return standardized.documents.slice();
}

function mapStandardizedUnit(unit: StandardizedProductFact['unit']): NormalizedProductFactUnit | undefined {
  switch (unit) {
    case 'days': return 'day';
    case 'months': return 'month';
    case 'years': return 'year';
    case 'duration':
    case 'AUD':
    case 'fraction':
    case 'count':
    case 'boolean':
    case 'enum':
    case 'text':
      return unit;
    default:
      return undefined;
  }
}

export function standardizedFactToNormalized(fact: StandardizedProductFact): NormalizedProductFact {
  // The standardized feed encodes feature flags with valueType and a
  // literal value. Presence alone cannot confirm a saved requirement.
  const constrainedFeature = fact.kind === 'feature' && (fact.conditionStatus !== 'none' || !!fact.parsedCondition);
  const unit = fact.unit === undefined && fact.kind === 'feature' && fact.valueType === 'boolean'
    && typeof fact.value === 'boolean' && fact.evidenceState === 'observed'
    && !constrainedFeature && !fact.condition?.trim()
    ? 'boolean' : mapStandardizedUnit(fact.unit);
  const valueType: NormalizedProductFact['valueType'] =
    fact.valueType === 'money' || fact.valueType === 'rate' || fact.valueType === 'range' || fact.valueType === 'decimal'
      ? 'decimal'
      : fact.valueType === 'duration' || fact.valueType === 'boolean' || fact.valueType === 'enum' || fact.valueType === 'text'
        ? fact.valueType
        : undefined;
  const value =
    typeof fact.value === 'string' || typeof fact.value === 'boolean'
      ? fact.value
      : fact.enumValues?.length === 1
        ? fact.enumValues[0]
        : undefined;
  const minValue = fact.range?.min;
  const maxValue = fact.range?.max;
  const evidenceState: NormalizedProductFact['evidenceState'] =
    fact.evidenceState === 'unverified' ? 'unknown' : fact.evidenceState;
  return {
    id: fact.id,
    kind: fact.kind,
    canonicalKey: fact.canonicalKey,
    ...(fact.labelStatus === 'reviewed' && fact.label.trim() ? { label: fact.label } : {}),
    ...(fact.sourceType ? { sourceType: fact.sourceType } : {}),
    ...(value !== undefined ? { value } : {}),
    ...(minValue !== undefined ? { minValue } : {}),
    ...(maxValue !== undefined ? { maxValue } : {}),
    ...(unit ? { unit } : {}),
    ...(fact.cadence ? { cadence: fact.cadence } : {}),
    ...(fact.scope?.appliesTo?.length ? { appliesTo: fact.scope.appliesTo } : {}),
    ...(fact.condition?.trim() ? { condition: fact.condition }
      : constrainedFeature || fact.conditionStatus === 'conditional' ? { condition: 'Conditional' } : {}),
    ...(fact.searchTerms?.length ? { searchTerms: fact.searchTerms } : {}),
    evidenceState,
    ...(valueType ? { valueType } : {}),
    ...(fact.provenance?.sourcePointer ? { sourcePath: fact.provenance.sourcePointer } : {}),
    ...(fact.provenance?.sourcePathBasis ? { sourcePathBasis: fact.provenance.sourcePathBasis } : {}),
  };
}

const SEARCH_URL_RE = /(?:https?:\/\/|www\.|:\/\/)/i;

export function standardizedFactSearchTokens(detail: ProductDetail | null | undefined): string[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  const chunks: string[] = [];
  if (typeof standardized.identity.description === 'string' && standardized.identity.description.trim()) {
    chunks.push(standardized.identity.description);
  }
  for (const cat of standardized.access.categories) chunks.push(cat);
  for (const fact of standardized.facts) {
    chunks.push(fact.canonicalKey);
    if (fact.label) chunks.push(fact.label);
    if (typeof fact.value === 'string' && fact.value.trim()) chunks.push(fact.value);
    if (fact.range?.min) chunks.push(fact.range.min);
    if (fact.range?.max) chunks.push(fact.range.max);
    if (fact.enumValues) {
      for (const token of fact.enumValues) chunks.push(token);
    }
    if (fact.condition) chunks.push(fact.condition);
    if (fact.scope?.appliesTo) {
      for (const applies of fact.scope.appliesTo) chunks.push(applies);
    }
    if (fact.searchTerms) {
      for (const term of fact.searchTerms) {
        if (term && !SEARCH_URL_RE.test(term)) chunks.push(term);
      }
    }
  }
  return chunks;
}
