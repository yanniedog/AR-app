export type SectionKey = 'Mortgage' | 'Savings' | 'TD';

export const SECTION_KEYS: SectionKey[] = ['Mortgage', 'Savings', 'TD'];

/** A flattened rate row (a superset of the dashboard's BANK_SECTION_COLUMNS). */
export interface RateRow {
  provider: string;
  product_id?: string;
  product_key: string;
  product_name: string;
  category?: string;
  /** Normalized fraction as a string, e.g. "0.0634" == 6.34%. */
  rate: string;
  /**
   * For a bonus/intro headline, the product's published unconditional ongoing
   * (base) tier rate — what the customer earns once the bonus conditions lapse
   * or the intro window ends. Pi-joined from the sibling base tier; absent when
   * the bank does not publish a separate base tier.
   */
  ongoing_rate?: string;
  comparison_rate?: string;
  rate_type?: string;
  repayment_type?: string;
  loan_purpose?: string;
  term?: string;
  term_months?: string | number;
  lvr_tier?: string;
  ribbon_normalized?: boolean;
  security_purpose?: string;
  ribbon_repayment_type?: string;
  ribbon_rate_structure?: string;
  ribbon_fixed_term?: string | number;
  account_type?: string;
  ribbon_deposit_kind?: string;
  balance_scope_evidence?: import('./data/balanceScopeEvidence').BalanceScopeEvidence;
  balance_min?: string | number;
  balance_max?: string | number;
  interest_payment?: string;
  feature_set?: string;
  /** 'standard' | 'non_standard' | '' (legacy). */
  account_class?: string;
  /** Additive standardized v2 fields emitted on core RateRows. */
  broadly_available?: boolean;
  has_lender_website?: boolean;
  rate_structure?: string;
  lvr_min?: number;
  lvr_min_inclusive?: boolean;
  lvr_max?: number;
  lvr_max_inclusive?: boolean;
  /** Canonical semantic-tier identity is safe for an exact saved-rate alert. */
  exact_alert_eligible?: boolean;
  /** Resolved catalogue identity added by the app; never inferred from nearest rate. */
  public_programme_id?: string;
  public_offer_id?: string;
  rate_index?: number;
  /** Section-local reference into the core's compressed bank-rate history. */
  bank_rate_tier?: number;
  last_updated?: string;
  /** Dot-delimited hierarchy, e.g. "HOME_LOAN.OO.PI.VARIABLE.LVR_70_80". */
  taxonomy_path?: string;
}

export interface RibbonStats {
  min: number | null;
  max: number | null;
  mean: number | null;
  median: number | null;
}

export interface RibbonProvider extends RibbonStats {
  provider: string;
  rates: number;
  products: number;
}

export interface Ribbon {
  counts: { rates: number; products: number; providers: number };
  range: RibbonStats;
  providers: RibbonProvider[];
}

export interface SectionData {
  rates: RateRow[];
  ribbon: Ribbon;
}

export interface Brand {
  short: string;
  color: string;
  /** Offline-capable artwork or monogram embedded by AR-local. */
  logo?: string;
  logo_source?: 'artwork' | 'monogram';
  /** CDR Register logoUri (regulator-maintained) for brands without embedded art. */
  logo_uri?: string;
  /** Register logoUri in SVG form — rendered via react-native-svg, not <Image>. */
  logo_svg_uri?: string;
}

export interface RbaEntry {
  date: string;
  rate: number;
}

export interface CorePayload {
  bank_rate_history_catalogue?: import('./data/historicalBankRateCatalogueWire').HistoricalBankRateCatalogue;
  bank_rate_history?: import('./data/bankRateHistoryWire').PackedBankRateHistory;
  schema_version: number;
  run_date: string;
  sections: Record<SectionKey, SectionData>;
  brands: Record<string, Brand>;
  rba: RbaEntry[];
  /** RBA meeting dates that left the cash-rate target unchanged (holds). */
  rba_holds?: string[];
  /** Optional producer-measured ingest coverage; absent on older payloads. */
  coverage?: PayloadCoverage;
}

export interface CoverageFailure {
  provider: string;
  reason?: string;
  phase?: string;
  status?: string;
  count?: number;
}

export interface PayloadCoverage {
  /** Producer's exhaustive source-to-published exclusions; verified by app health. */
  payload_accounting?: unknown;
  provider_observations?: readonly { provider_uid?: string; state?: string; prd_availability?: string }[];
  schema_version?: number;
  /** Canonical producer observation date. */
  observed_on?: string;
  /** Backward-compatible timestamp alias. */
  observed_at?: string;
  providers_attempted?: number;
  providers_succeeded?: number;
  /** Canonical producer failure groups. */
  provider_failures?: CoverageFailure[];
  /** Backward-compatible failure alias. */
  failures?: CoverageFailure[];
  counts?: {
    brands_observed?: number;
    provider_counts_source?: string;
    providers_registered?: number;
    providers_attempted?: number;
    providers_succeeded?: number;
    providers_complete?: number;
    providers_empty?: number;
    providers_prd_unavailable?: number;
    providers_with_products?: number;
    providers_with_published_rates?: number;
    providers_failed?: number;
    providers_partial?: number;
    products?: number;
    rates?: number;
    failure_records?: number;
  };
  limitations?: string[];
}

export interface FeeAmountRange {
  feeMinimum?: string | number;
  feeMaximum?: string | number;
}

export interface FeeRateBased {
  rateType?: string;
  rate?: string | number;
  accrualFrequency?: string;
  amountRange?: FeeAmountRange;
}

export interface FeeDiscountEligibility {
  discountEligibilityType?: string;
  additionalValue?: string | number;
  additionalInfo?: string;
}

export interface FeeDiscount {
  description?: string;
  discountType?: string;
  amount?: string | number;
  balanceRate?: string | number;
  feeRate?: string | number;
  transactionRate?: string | number;
  accruedRate?: string | number;
  additionalValue?: string | number;
  additionalInfo?: string;
  fixedAmount?: { amount?: string | number };
  rateBased?: FeeRateBased;
  eligibility?: FeeDiscountEligibility[];
}

export interface DetailItem {
    label?: string;
    name?: string;
    value?: string | number;
    info?: string;
    /** Structured CDR fee evidence. Additive so older cached payloads remain valid. */
    amountStatus?: 'fixed' | 'variable' | 'rate' | 'unpublished';
    amount?: string | number;
    currency?: string;
    additionalValue?: string | number;
    balanceRate?: string | number;
    transactionRate?: string | number;
    accruedRate?: string | number;
    accrualFrequency?: string;
    feeCap?: string | number;
    feeCapPeriod?: string;
    feeMethodUType?: string;
    fixedAmount?: { amount?: string | number };
    variable?: FeeAmountRange;
    rateBased?: FeeRateBased;
    discounts?: FeeDiscount[];
  }

export type NormalizedProductFactKind =
  | 'fee'
  | 'rate'
  | 'tier'
  | 'bundle'
  | 'attribute'
  | 'feature'
  | 'eligibility'
  | 'constraint'
  | 'condition';

export type NormalizedProductFactUnit =
  | 'AUD'
  | 'fraction'
  | 'duration'
  | 'day'
  | 'month'
  | 'year'
  | 'count'
  | 'boolean'
  | 'text'
  | 'enum'
  /** Other ISO 4217 currency codes, for example USD. */
  | (string & {});

/** Lossless, source-stable product fact emitted by the payload producer. */
export interface NormalizedProductFact {
  id: string;
  /** Stable semantic association without exposing a raw source/object path. */
  groupId?: string;
  /** Parent fact id for tier/condition/discount relationships. */
  parentId?: string;
  kind: NormalizedProductFactKind;
  canonicalKey: string;
  /** Concise customer-facing name; preferred over a humanized canonical key. */
  label?: string;
  /** Original CDR enum, when one exists. Never free-form producer commentary. */
  sourceType?: string;
  value?: string | number | boolean;
  minValue?: string | number;
  maxValue?: string | number;
  unit?: NormalizedProductFactUnit;
  /** ISO-8601 duration, for example P1M. */
  cadence?: string;
  appliesTo?: string[];
  /** Customer-facing source condition; distinct conditions remain distinct facts. */
  condition?: string;
  /** Curated aliases only; descriptions and URLs are excluded by contract. */
  searchTerms?: string[];
  criteriaVersion?: 1;
  valueType?: 'decimal' | 'enum' | 'text' | 'boolean' | 'duration';
  evidenceState?: 'observed' | 'conditional' | 'unknown' | 'conflicting';
  sourcePath?: string;
  sourcePathBasis?: 'raw-cdr' | 'cleaned-cdr';
}

export interface ProductSourceDocument {
  url: string;
  sourceUrl?: string;
  sourcePath: string;
  relation: string;
  label?: string;
  specificity?: 'exact-product' | 'product-variant' | 'product-family' | 'provider-general' | 'background';
  relevance?: 'verified' | 'conditional' | 'supplementary' | 'candidate' | 'superseded';
  documentType?: string;
  checkedAt?: string;
  capturedAt?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  verification?: 'declared-reference' | 'discovery-candidate' | 'pending' | 'failed' | 'deferred' | 'captured';
  finalUrl?: string;
  contentSha256?: string;
  mediaType?: string;
  documentVersionId?: string;
  citations?: { page?: number; section?: string; sourcePath?: string; relation?: string; sourceUrl?: string }[];
}

/** Authoritative lender document URIs (CDR additionalInformation). */
export interface ProductLinks {
  overview?: string;
  eligibility?: string;
  fees?: string;
  terms?: string;
  bundle?: string;
}

export type AccessStatus = 'open' | 'restricted' | 'verify';

export type AccessCategory =
  | 'staff'
  | 'occupation'
  | 'membership'
  | 'business'
  | 'student'
  | 'first-home'
  | 'youth'
  | 'pension'
  | 'geographic'
  | 'package'
  | 'channel';

export interface StandardizedSourceDocument {
  id: string;
  url: string;
  finalUrl?: string;
  contentSha256?: string;
  mediaType?: string;
  page?: number;
  specificity: 'exact-product' | 'product-variant' | 'product-family' | 'provider-general' | 'background' | 'unknown';
  relevance: 'verified' | 'conditional' | 'supplementary' | 'candidate' | 'superseded';
  verification: 'declared-reference' | 'discovery-candidate' | 'pending' | 'failed' | 'deferred' | 'captured';
  documentType?: string;
  checkedAt?: string;
  capturedAt?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  relation?: string;
  label?: string;
  citations?: {
    sourcePath: string;
    relation: string;
    label?: string;
    sourceUrl?: string;
    page?: number;
    section?: string;
  }[];
}

export type StandardizedFactKind =
  | 'fee'
  | 'feature'
  | 'eligibility'
  | 'constraint'
  | 'condition'
  | 'tier'
  | 'bundle'
  | 'attribute';

export type StandardizedFactValueType =
  | 'decimal'
  | 'money'
  | 'rate'
  | 'range'
  | 'duration'
  | 'boolean'
  | 'enum'
  | 'text'
  | 'none';

export type StandardizedFactUnit =
  | 'AUD'
  | 'fraction'
  | 'percent'
  | 'days'
  | 'months'
  | 'years'
  | 'duration'
  | 'count'
  | 'enum'
  | (string & {});

export interface StandardizedParsedCondition {
  kind: 'lvr_range' | 'balance_range' | 'term_range' | 'loan_amount_range' | 'winner_rate';
  subject: 'lvr' | 'balance' | 'term' | 'loan_amount' | 'rate_eligibility';
  unit: 'percent' | 'AUD' | 'months' | 'days' | 'years' | 'none';
  lower?: { value: number; inclusive: boolean };
  upper?: { value: number; inclusive: boolean };
}

export interface StandardizedProductFact {
  id: string;
  groupId?: string;
  parentId?: string;
  canonicalKey: string;
  kind: StandardizedFactKind;
  sourceType?: string;
  label: string;
  labelStatus: 'reviewed' | 'generic' | 'unreviewed';
  occurrenceCount?: number;
  valueType: StandardizedFactValueType;
  value?: string | boolean;
  range?: {
    min?: string;
    minInclusive?: boolean;
    max?: string;
    maxInclusive?: boolean;
  };
  unit?: StandardizedFactUnit;
  cadence?: string;
  enumValues?: string[];
  enumCombinator?: 'any' | 'all';
  applicantRole?: 'mandatory' | 'alternative';
  presenceOnly?: boolean;
  fee?: {
    category?: string;
    isAnnual?: boolean;
    isUpfront?: boolean;
    amountStatus: 'fixed' | 'variable' | 'rate' | 'unpublished';
    method: 'fixed' | 'variable' | 'balance_rate' | 'transaction_rate' | 'accrued_rate' | 'unknown';
    rateBasis?: string;
    cap?: { amount: string; currency: string; period?: string };
    discounts?: FeeDiscount[];
  };
  scope?: {
    rateFamily?: 'lending' | 'deposit';
    rateIndices?: number[];
    tierSourcePointer?: string;
    appliesTo?: string[];
  };
  parsedCondition?: StandardizedParsedCondition;
  conditionStatus: 'none' | 'parsed' | 'unparsed' | 'conditional';
  evidenceState: 'observed' | 'conditional' | 'unverified';
  condition?: string;
  documentIds?: string[];
  provenance?: {
    sourcePointer?: string;
    rateSourcePointer?: string;
    tierSourcePointer?: string;
    sourcePathBasis?: 'raw-cdr';
  };
  searchTerms?: string[];
}

export interface StandardizedProductDetail {
  schemaVersion: 2;
  identity: {
    provider?: string;
    productId?: string;
    productCategory?: string;
    dataset?: SectionKey;
    name?: string;
    accountClass: 'standard' | 'non_standard';
    lastUpdated?: string;
    isTailored?: boolean;
    description?: string;
  };
  access: {
    status: AccessStatus;
    categories: AccessCategory[];
    verify: boolean;
    structuredConfirmed: boolean;
    broadlyAvailable: boolean;
  };
  links: {
    productPageUrl?: string;
    overview?: string;
    eligibility?: string;
    fees?: string;
    terms?: string;
    bundle?: string;
  };
  documents: StandardizedSourceDocument[];
  facts: StandardizedProductFact[];
  filterFacets: {
    featureKeys: string[];
    eligibilityKeys: string[];
    constraintKeys: string[];
  };
  sourceProvenance?: {
    sourceSha256?: string;
  };
}

export interface ProductDetail {
  displayIdentity?: { name?: string; provider?: string; productCategory?: string };
  /** Original per-rate wording; optional on older immutable payloads. */
  rateConditions?: RateConditions;
  description?: string;
  last_updated?: string;
  fees?: DetailItem[];
  features?: DetailItem[];
  eligibility?: DetailItem[];
  constraints?: DetailItem[];
  /** Additive normalized facts; legacy arrays remain supported for old payloads. */
  facts?: NormalizedProductFact[];
  /** Links to the lender's official overview / eligibility / fees / terms pages. */
  links?: ProductLinks;
  /** Original references retained before generic URL cleaning. */
  sourceDocuments?: ProductSourceDocument[];
  /** Producer-standardized product detail (schemaVersion 2). */
  standardized?: StandardizedProductDetail;
}

export interface RateConditions {
  schemaVersion: 1;
  sourceSha256: string;
  entries: RateConditionEntry[];
}
export interface RateConditionEntry {
  id: string; rateFamily: 'deposit' | 'lending'; rateIndex: number;
  rateSourcePointer: string; tierSourcePointer?: string; sourcePointer: string; text: string;
  /** Additive pre-parsed condition bounds from ProductDetail.standardized (schemaVersion 2). */
  parsedCondition?: StandardizedParsedCondition;
  conditionStatus?: StandardizedProductFact['conditionStatus'];
}

export interface DetailsPayload {
  schema_version: number;
  detail_schema_version?: number;
  run_date: string;
  products: Record<string, ProductDetail>;
}

/** Present when the asset is AES-256-GCM encrypted (docs/SECURITY_CDR_PIPELINE.md). */
export interface ManifestEnc {
  alg: string;
  key_id: string;
}

export interface ManifestFile {
  name: string;
  bytes: number;
  sha256: string;
  url: string;
  enc?: ManifestEnc;
}

export interface Manifest {
  /** Lazy, detached descriptive evidence; never a pricing or eligibility authority. */
  product_evidence_v1?: import('./data/productEvidencePublication').EvidenceReference;
  product_response_evidence_v1?: import('./data/productEvidencePublication').EvidenceReference;
  optional_product_evidence_status?: import('./data/productEvidenceStatus').EvidenceDeliveryStatus;
  /** Public pricing is lazy, independently hashed and bound to the selected ingest. */
  public_rate_catalogue?: import('./data/publicRateModel').PublicRateCapability;
  /** Verified full history loaded after first paint, outside legacy eager files. */
  bank_rate_history_catalogue?: { schema_version: 1; file: ManifestFile };
  /** Routing follows the manifest's trusted release; no embedded URL. */
  bank_rate_history_catalogue_packed?: { schema_version: 1; file: Omit<ManifestFile, 'url'> };
  bank_rate_history_ready?: { schema_version: 1; file: Omit<ManifestFile, 'url'> };
  executable_v3?: import('./data/monetaryContracts/types').MonetaryNamespace;
  executable_v4?: import('./data/activityContracts/types').ActivityNamespace;
  /** Optional lazy capability descriptors; deliberately outside legacy eager files. */
  executable_v2?: { schema_version: 2; index: { name: string; bytes: number; sha256: string }; shards: Record<string, { name: string; bytes: number; sha256: string }> };
  source_observation?: { generation_id?: string; contract_digest?: string; [key: string]: unknown };
  payload_revision?: {
    schema_version: 1;
    revision: number;
    generation_id: string;
    bundle_sha256: string;
    parent_revision: number | null;
  };
  schema_version: number;
  run_date: string;
  generated_at: string;
  app_min_version: string;
  repo: string;
  tag: string;
  counts: Record<string, number>;
  schedule: { label: string; next_due_utc?: string };
  files: {
    core: ManifestFile;
    details: ManifestFile;
    search_index?: ManifestFile;
    history_banks?: ManifestFile;
    /** Per-bank daily series + rate-move events (bank intelligence asset). */
    bank_history?: ManifestFile;
    /** Variable-mortgage minus at-call-savings provider mean history. */
    bank_spread_history?: ManifestFile;
    /** RBA decision calendar + forward meeting schedule (countdown asset). */
    rba_calendar?: ManifestFile;
    /** Lazy immutable per-product document evidence index. */
    terms_index?: ManifestFile;
  };
  enc?: ManifestEnc;
}

export type PayloadSource = 'sample' | 'cache' | 'remote';

export type HistoryWindow = '30D' | '90D' | '1Y' | 'All';

export interface BankHistoryPoint {
  date: string;
  min: number | null;
  max: number | null;
  mean: number | null;
  median: number | null;
  count?: number;
}

/** Chart model passed to BankHistoryChart (dashboard bank-history parity). */
export interface BankHistoryChartModel {
  dates: string[];
  points: BankHistoryPoint[];
  section: SectionKey;
  allDates?: string[];
}

/**
 * Pi `/api/banks/history/section` cache — populated by the history-cache agent.
 * Rates carry `run_date` for the time axis.
 */
export interface BankHistoryCache {
  run_dates: string[];
  rates: (RateRow & { run_date?: string })[];
  section?: SectionKey;
  carry_forward_count?: number;
  current_only?: boolean;
}
