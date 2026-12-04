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
  for (const key of ['sourceType', 'unit', 'cadence', 'condition', 'groupId', 'parentId'] as const) {
    if (value[key] !== undefined && typeof value[key] !== 'string') return false;
  }
  if (value.presenceOnly !== undefined && typeof value.presenceOnly !== 'boolean') return false;
  if (value.enumCombinator !== undefined && value.enumCombinator !== 'any' && value.enumCombinator !== 'all') return false;
  if (value.applicantRole !== undefined && value.applicantRole !== 'mandatory' && value.applicantRole !== 'alternative') return false;
  if (value.range !== undefined) {
    const range = value.range;
    if (!isRecord(range)) return false;
    for (const key of ['min', 'max'] as const) if (range[key] !== undefined && typeof range[key] !== 'string') return false;
    for (const key of ['minInclusive', 'maxInclusive'] as const) if (range[key] !== undefined && typeof range[key] !== 'boolean') return false;
  }
  if (value.fee !== undefined) {
    const fee = value.fee;
    if (!isRecord(fee)) return false;
    if (!FEE_AMOUNT_STATUSES.has(fee.amountStatus as string) || !FEE_METHODS.has(fee.method as string)) return false;
    for (const key of ['category', 'rateBasis'] as const) if (fee[key] !== undefined && typeof fee[key] !== 'string') return false;
    for (const key of ['isAnnual', 'isUpfront'] as const) if (fee[key] !== undefined && typeof fee[key] !== 'boolean') return false;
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
    for (const key of ['sourcePointer', 'rateSourcePointer', 'tierSourcePointer'] as const) {
      if (provenance[key] !== undefined && typeof provenance[key] !== 'string') return false;
    }
    if (provenance.sourcePathBasis !== undefined && provenance.sourcePathBasis !== 'raw-cdr') return false;
  }
  if (value.parsedCondition !== undefined) {
    const parsed = value.parsedCondition;
    if (!isRecord(parsed) || !PARSED_KINDS.has(parsed.kind as string) || typeof parsed.subject !== 'string' || typeof parsed.unit !== 'string') return false;
    for (const key of ['lower', 'upper'] as const) {
      const bound = parsed[key];
      if (bound !== undefined && (!isRecord(bound) || typeof bound.value !== 'number' || !Number.isFinite(bound.value) || typeof bound.inclusive !== 'boolean')) return false;
    }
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
  for (const key of ['finalUrl', 'contentSha256', 'mediaType', 'documentType', 'checkedAt', 'capturedAt', 'effectiveFrom', 'effectiveTo', 'relation', 'label'] as const) {
    if (value[key] !== undefined && typeof value[key] !== 'string') return false;
  }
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
  for (const key of ['provider', 'productId', 'productCategory', 'name', 'lastUpdated', 'description'] as const) {
    if (raw.identity[key] !== undefined && typeof raw.identity[key] !== 'string') return null;
  }
  if (Object.values(raw.links).some(url => url !== undefined && typeof url !== 'string')) return null;
  if (raw.sourceProvenance !== undefined && !isRecord(raw.sourceProvenance)) return null;
  if (!Array.isArray(raw.documents) || !Array.isArray(raw.facts) || !isRecord(raw.filterFacets)) return null;
  if (!ACCESS_STATUSES.has(raw.access.status as AccessStatus)) return null;
  if (!Array.isArray(raw.access.categories) || !raw.access.categories.every(cat => ACCESS_CATEGORIES.has(cat as AccessCategory))) return null;
  if (typeof raw.access.verify !== 'boolean' || typeof raw.access.structuredConfirmed !== 'boolean' || typeof raw.access.broadlyAvailable !== 'boolean') return null;
  if (!isStringArray(raw.filterFacets.featureKeys) || !isStringArray(raw.filterFacets.eligibilityKeys) || !isStringArray(raw.filterFacets.constraintKeys)) return null;
  if (!raw.facts.every(isValidStandardizedFact) || !raw.documents.every(isValidStandardizedDocument)) return null;
  return raw as unknown as StandardizedProductDetail;
}

export function standardizedFacts(detail: ProductDetail | null | undefined): StandardizedProductFact[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  return standardized.facts.filter(isValidStandardizedFact);
}

export function standardizedDocuments(detail: ProductDetail | null | undefined): StandardizedSourceDocument[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  return standardized.documents.filter(isValidStandardizedDocument);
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
  const unit = mapStandardizedUnit(fact.unit);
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
    ...(fact.condition ? { condition: fact.condition } : fact.conditionStatus === 'conditional' ? { condition: 'Conditional' } : {}),
    ...(fact.searchTerms?.length ? { searchTerms: fact.searchTerms } : {}),
    evidenceState,
    ...(valueType ? { valueType } : {}),
    ...(fact.provenance?.sourcePointer ? { sourcePath: fact.provenance.sourcePointer } : {}),
    ...(fact.provenance?.sourcePathBasis ? { sourcePathBasis: fact.provenance.sourcePathBasis } : {}),
  };
}

export function standardizedFactSearchTokens(detail: ProductDetail | null | undefined): string[] | null {
  const standardized = getStandardizedDetail(detail);
  if (!standardized) return null;
  const chunks: string[] = [];
  if (typeof standardized.identity.description === 'string' && standardized.identity.description.trim()) {
    chunks.push(standardized.identity.description);
  }
  for (const cat of standardized.access.categories) chunks.push(cat);
  for (const fact of standardized.facts) {
    if (!isValidStandardizedFact(fact)) continue;
    chunks.push(fact.canonicalKey);
    if (fact.label) chunks.push(fact.label);
    if (typeof fact.value === 'string' && fact.value.trim()) chunks.push(fact.value);
    if (fact.range?.min) chunks.push(fact.range.min);
    if (fact.range?.max) chunks.push(fact.range.max);
    for (const token of fact.enumValues ?? []) chunks.push(token);
    if (fact.condition) chunks.push(fact.condition);
    for (const applies of fact.scope?.appliesTo ?? []) chunks.push(applies);
    for (const term of fact.searchTerms ?? []) {
      if (term && !/(?:https?:\/\/|www\.|:\/\/)/i.test(term)) chunks.push(term);
    }
  }
  return chunks;
}
