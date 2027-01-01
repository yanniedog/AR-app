import { create } from 'zustand';
import { sourceRowForPublicRow } from './publicRateIntegration';
import type { RateRow } from '../types';
import { calculatorAmount, MAX_CALCULATOR_MORTGAGE_AMOUNT } from './calc';
import { lvrRangeContains, lvrRangeForRow, type LvrRange } from './lvrRange';
import { scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively, type RateConditionContext } from './rateConditions';
import { scopedFinancialConditionFacts, type PublishedNumericConditionFact, type NumericConditionBoundary } from './scopedFinancialConditionFacts';
import { cooperativeSliceMs } from '../lib/firstValue';
import type { PricingScopePhase } from '../lib/pricingWorkTiming';
import { bootCount } from '../lib/bootCounters';
import { yieldToUi } from '../lib/yieldToUi';
import { Decimal, decimalText } from './publicRateDecimal';

export interface MortgageComparisonInputs {
  loanAmount: string;
  /** Raw direct-entry percentage; inactive while funds determine the ratio. */
  lvr: string;
  lvrMode?: 'lvr' | 'funds';
  fundsAvailable?: string;
  fundsType?: 'deposit' | 'offset';
  /** Raw property value required only when the funds stay in an offset account. */
  propertyValue?: string;
}
/** Active comparison inputs, including temporary audit values. Explicit user
 * edits persist through the encrypted profile store, never through this store. */
export const useMortgageComparison = create<MortgageComparisonInputs>(() => ({ loanAmount: '', lvr: '' }));
export const setMortgageComparisonInputs = (value: MortgageComparisonInputs) => useMortgageComparison.setState(value, true);
export const clearMortgageComparison = () => setMortgageComparisonInputs({ loanAmount: '', lvr: '' });

export function mortgageComparisonValues(value: MortgageComparisonInputs) {
  const amount = value.loanAmount.trim() ? calculatorAmount(value.loanAmount, MAX_CALCULATOR_MORTGAGE_AMOUNT) : null;
  const invalidAmount = !!value.loanAmount.trim() && (amount === null || amount <= 0);
  if (value.lvrMode === 'funds') {
    const offsetMode = value.fundsType === 'offset';
    const fundsText = value.fundsAvailable?.trim() ?? '';
    const funds = fundsText ? calculatorAmount(fundsText, MAX_CALCULATOR_MORTGAGE_AMOUNT) : null;
    const propertyText = offsetMode ? value.propertyValue?.trim() ?? '' : '';
    const enteredProperty = propertyText ? calculatorAmount(propertyText, MAX_CALCULATOR_MORTGAGE_AMOUNT) : null;
    const invalidProperty = !!propertyText && (enteredProperty === null || enteredProperty <= 0
      || amount !== null && enteredProperty < amount);
    const invalid = invalidAmount || !!fundsText && funds === null || invalidProperty;
    if (invalid || amount === null || amount <= 0 || !offsetMode && funds === null || offsetMode && enteredProperty === null) {
      return { amount, lvr: null, invalid, incompleteFunds: !invalid, lvrFraction: undefined, propertyValue: null, exactLvr: null,
        offsetBalance: null, interestBearingBalance: null };
    }
    // Money validation admits at most cents. Decimal keeps the ratio rational
    // for scope comparisons; only the public scenario's decimal transport and
    // the displayed number need conversion. Never feed display precision back.
    const loan = Decimal.parse(String(amount)), available = funds === null ? null : Decimal.parse(String(funds));
    // Offset savings reduce the interest-bearing balance, never the lender's
    // principal or LVR. Deposit funds instead contribute to the property value.
    const property = offsetMode ? Decimal.parse(String(enteredProperty)) : loan.add(available!);
    const fraction = loan.div(property), exactLvr = fraction.mul(Decimal.parse('100'));
    // A property and loan determine lender LVR even before the offset balance
    // is entered. Keep that display fact, but require an explicit balance for
    // scope/pricing so a blank offset is never silently treated as zero.
    if (available === null) return { amount, lvr: Number(decimalText(exactLvr)), invalid: false, incompleteFunds: true,
      lvrFraction: undefined, propertyValue: Number(decimalText(property)), exactLvr, offsetBalance: null, interestBearingBalance: null };
    const interestBearing = offsetMode ? (loan.compare(available) > 0 ? loan.sub(available) : Decimal.parse('0')) : loan;
    return { amount, lvr: Number(decimalText(exactLvr)), invalid: false, incompleteFunds: false, lvrFraction: decimalText(fraction),
      propertyValue: Number(decimalText(property)), exactLvr, offsetBalance: offsetMode ? funds : 0,
      interestBearingBalance: Number(decimalText(interestBearing)) };
  }
  // Trim before stripping % so pasted values like "71% " parse instead of becoming NaN.
  const lvrText = value.lvr.trim();
  const lvr = lvrText && /^(?:\d+(?:\.\d+)?|\.\d+)\s*%?$/.test(lvrText)
    ? Number(lvrText.replace(/\s*%$/, '')) : null;
  const invalidLvr = !!lvrText && (lvr === null || !Number.isFinite(lvr) || lvr <= 0 || lvr > 100);
  return { amount, lvr, invalid: invalidAmount || invalidLvr, incompleteFunds: false,
    lvrFraction: lvr !== null && !invalidLvr ? String(lvr / 100) : undefined, propertyValue: null, exactLvr: null,
    offsetBalance: null, interestBearingBalance: null };
}

const inputs = mortgageComparisonValues;

/** True when loan amount or LVR text is present but not a usable comparison value. */
export function mortgageComparisonInputsInvalid(value: MortgageComparisonInputs): boolean {
  return inputs(value).invalid;
}

/** Rates requires resolved LVR + purpose + repayment. Loan amount is optional only for direct LVR entry. */
export function mortgageComparisonCriteriaReady(
  value: MortgageComparisonInputs,
  facets: { loanPurposes: readonly string[]; repaymentTypes: readonly string[] },
): boolean {
  const parsed = inputs(value);
  return !parsed.invalid && !parsed.incompleteFunds && parsed.lvr !== null
    && facets.loanPurposes.length > 0 && facets.repaymentTypes.length > 0;
}

export type MortgageComparisonMatch = 'listed' | 'unverified' | 'outside' | 'invalid';
/** Listed bounds are a comparison scope, never a bank approval or total-cost claim. */
export function mortgageComparisonMatch(row: RateRow, value: MortgageComparisonInputs, context?: RateConditionContext): MortgageComparisonMatch {
  return match(row, inputs(value), context);
}
// A parsed input lives for one scope pass. Repeated tiers share its exact
// comparisons without retaining the private input after that pass is released.
const lvrBoundaryComparisons = new WeakMap<Decimal, Map<number, number>>();
function compareBoundary(value: number, boundary: number, exact?: Decimal | null): number {
  if (!exact || !Number.isFinite(boundary)) return value < boundary ? -1 : value > boundary ? 1 : 0;
  let comparisons = lvrBoundaryComparisons.get(exact);
  if (!comparisons) { comparisons = new Map(); lvrBoundaryComparisons.set(exact, comparisons); }
  const previous = comparisons.get(boundary);
  if (previous !== undefined) return previous;
  // Source bounds are numeric and can stringify in exponential notation.
  const [coefficient, exponent = '0'] = String(boundary).split('e');
  const [whole, fraction = ''] = coefficient.split('.');
  const scale = fraction.length - Number(exponent);
  const bound = new Decimal(BigInt(whole + fraction) * (scale < 0 ? BigInt(10) ** BigInt(-scale) : BigInt(1)),
    scale > 0 ? BigInt(10) ** BigInt(scale) : BigInt(1));
  const result = exact.compare(bound);
  if (comparisons.size < 128) comparisons.set(boundary, result);
  return result;
}
function within(value: number, lower: NumericConditionBoundary, upper: NumericConditionBoundary, exact?: Decimal | null): boolean {
  return (lower.state === 'unspecified' || (lower.inclusive ? compareBoundary(value, lower.value, exact) >= 0 : compareBoundary(value, lower.value, exact) > 0))
    && (upper.state === 'unspecified' || (upper.inclusive ? compareBoundary(value, upper.value, exact) <= 0 : compareBoundary(value, upper.value, exact) < 0));
}

/** Distinct source pointers are explicit alternative bands; same-pointer parses AND. */
function alternativeBands(facts: readonly PublishedNumericConditionFact[]) {
  const byPointer = new Map<string, PublishedNumericConditionFact[]>();
  for (const fact of facts) {
    const key = fact.source.sourcePointer;
    const group = byPointer.get(key);
    if (group) group.push(fact);
    else byPointer.set(key, [fact]);
  }
  return [...byPointer.values()];
}
function admitsValue(value: number, bands: readonly (readonly PublishedNumericConditionFact[])[], exact?: Decimal | null): boolean {
  for (const group of bands) {
    if (group.every(fact => within(value, fact.lower, fact.upper, exact))) return true;
  }
  return false;
}

function containsLvr(range: LvrRange, parsed: ReturnType<typeof inputs>): boolean {
  if (parsed.lvr === null) return false;
  if (!parsed.exactLvr) return lvrRangeContains(range, parsed.lvr);
  const low = compareBoundary(parsed.lvr, range.lo, parsed.exactLvr);
  const high = compareBoundary(parsed.lvr, range.hi, parsed.exactLvr);
  return parsed.lvr > 0 && (range.inclusive ? low >= 0 : low > 0) && (range.hiInclusive === false ? high < 0 : high <= 0);
}

// Fields that identify one priced variant of a product apart from its LVR tier.
const VARIANT_FIELDS = ['provider', 'product_id', 'product_key', 'product_name', 'category', 'taxonomy_path', 'ribbon_normalized',
  'account_type', 'rate_type', 'ribbon_rate_structure', 'ribbon_fixed_term', 'term', 'term_months',
  'repayment_type', 'ribbon_repayment_type', 'loan_purpose', 'security_purpose', 'account_class', 'balance_min', 'balance_max',
  'feature_set'] as const;
const variantKey = (row: RateRow) => JSON.stringify(VARIANT_FIELDS.map(field => row[field as keyof RateRow] ?? null));

// The range parser distinguishes omitted endpoints from invalid wire values.
function lvrBoundCacheKey(value: unknown): string {
  if (value === undefined) return '-';
  if (typeof value === 'number') return 'n' + value;
  if (typeof value === 'boolean') return value ? 't' : 'f';
  return 'invalid';
}

function rowLvrCacheKey(row: RateRow): string {
  // Canonical label-only rows do not need a five-element temporary array.
  // '#' is disjoint from endpoint keys (which start with -, n, t, f, invalid).
  if (row.lvr_min === undefined && row.lvr_min_inclusive === undefined
      && row.lvr_max === undefined && row.lvr_max_inclusive === undefined)
    return '#' + (row.lvr_tier ?? '');
  return [lvrBoundCacheKey(row.lvr_min), lvrBoundCacheKey(row.lvr_min_inclusive),
    lvrBoundCacheKey(row.lvr_max), lvrBoundCacheKey(row.lvr_max_inclusive), row.lvr_tier].join('|');
}

/** A lower LVR never prices worse. When a variant publishes no tier containing the
 * borrower's LVR but does publish tiers above it, the lowest of those tiers is the
 * most the borrower pays, so that tier stays in scope as an upper bound. Variants
 * whose tiers all end below the borrower's LVR are not available to them. */
function fallbackAccumulator(parsed: ReturnType<typeof inputs>) {
  const groups = new Map<string, { contains: boolean; rows: RateRow[]; lo: number; point: number }>();
  const tiers = new Map<string, { lo: number; point: number } | 'contains' | null>();
  const lvr = parsed.lvr;
  return {
    add(row: RateRow) {
      if (lvr === null) return;
      const cacheKey = rowLvrCacheKey(row);
      let scope = tiers.get(cacheKey);
      if (scope === undefined) {
        const range = lvrRangeForRow(row);
        scope = null;
        if (range && containsLvr(range, parsed)) scope = 'contains';
        else if (range && (range.lo > lvr || range.lo === lvr && !range.inclusive)) {
          scope = { lo: range.lo, point: range.inclusive ? range.lo : Math.min(range.lo + 0.01, (range.lo + range.hi) / 2) };
        }
        tiers.set(cacheKey, scope);
      }
      // Excluded tiers cannot affect a variant's fallback choice.
      if (scope === null) return;
      const key = variantKey(row);
      const group = groups.get(key) ?? { contains: false, rows: [], lo: Infinity, point: 0 };
      if (scope === 'contains') group.contains = true;
      else if (!group.contains) {
        const { lo, point } = scope;
        // Every offer in the lowest band above the LVR stays; none is dropped for source order.
        if (lo < group.lo) { group.rows = [row]; group.lo = lo; group.point = point; }
        else if (lo === group.lo) { group.rows.push(row); group.point = Math.min(group.point, point); }
      }
      groups.set(key, group);
    },
    result() {
      const out = new Map<RateRow, number>();
      for (const group of groups.values()) {
        if (group.contains) continue;
        for (const row of group.rows) out.set(row, group.point);
      }
      return out;
    },
  };
}
export function higherLvrTierFallbacks(rows: readonly RateRow[], parsed: ReturnType<typeof inputs>): Map<RateRow, number> {
  const fallbacks = fallbackAccumulator(parsed);
  for (const row of rows) fallbacks.add(row);
  return fallbacks.result();
}
export interface MortgageScopeOptions {
  /** Strict containment only, e.g. for a loan already chosen for comparison. */
  upperBounds?: boolean;
}
const atLvr = (parsed: ReturnType<typeof inputs>, lvr: number): ReturnType<typeof inputs> =>
  ({ ...parsed, lvr, exactLvr: null, lvrFraction: String(lvr / 100) }) as ReturnType<typeof inputs>;
/** A fallback tier can only ever be an upper bound for the borrower's rate. */
const asUpperBound = (state: MortgageComparisonMatch): MortgageComparisonMatch => state === 'listed' ? 'unverified' : state;

function listedAmountBounds(row: RateRow) {
  const bound = (raw: RateRow['balance_min']): number | null => raw != null && String(raw).trim() !== ''
    && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(raw).trim()) && Number.isFinite(Number(raw)) ? Number(raw) : null;
  const low = bound(row.balance_min), high = bound(row.balance_max);
  return { low, high, invalid: (low !== null && high !== null && low > high) || (row.balance_min != null && low === null)
    || (row.balance_max != null && high === null) };
}

function matchListedTier(
  row: RateRow,
  parsed: ReturnType<typeof inputs>,
  fallthroughLvr: boolean,
  fallthroughAmount: boolean,
  range = lvrRangeForRow(row),
  amountBounds?: ReturnType<typeof listedAmountBounds>,
): MortgageComparisonMatch {
  let unverified = false;
  if (parsed.lvr !== null && fallthroughLvr) {
    // User LVR is set: missing/unparseable listed tier is outside, never an
    // unverified keep that resurfaces identity-catalogue rows (e.g. <60% at 71%).
    if (!range) return 'outside';
    if (!containsLvr(range, parsed)) return 'outside';
  }
  if (parsed.amount !== null && fallthroughAmount) {
    const { low, high, invalid } = amountBounds ?? listedAmountBounds(row);
    if (invalid) unverified = true;
    else if (low !== null && parsed.amount < low || high !== null && parsed.amount > high) return 'outside';
    else if (low === null || high === null) unverified = true;
  }
  return unverified ? 'unverified' : 'listed';
}

export function prepareMortgageComparisonRow(row: RateRow, context?: RateConditionContext) {
  return prepareComparisonMetadata(row, scopedFinancialConditionFacts(scopedRateConditions(sourceRowForPublicRow(row), 'Mortgage', context)));
}
export type PreparedMortgageComparisonRow = ReturnType<typeof prepareMortgageComparisonRow>;
const UNVERIFIED_CONDITION_PRESENTATION: ReturnType<typeof scopedFinancialConditionFacts> = {
  state: 'unverified',
  eligibility: 'unassessed',
  facts: [],
  unresolved: [],
};
const EMPTY_BANDS: ReturnType<typeof alternativeBands> = [];

function conditionFactsAndBands(source: ReturnType<typeof scopedFinancialConditionFacts>) {
  return {
    source,
    lvrBands: source.facts.length ? alternativeBands(source.facts.filter(fact => fact.kind === 'published-lvr-range')) : EMPTY_BANDS,
    amountBands: source.facts.length
      ? alternativeBands(source.facts.filter(fact => fact.kind === 'published-balance-range'
        && (fact.subject === 'loan-amount' || fact.subject === 'borrowing-amount')))
      : EMPTY_BANDS,
  };
}

function prepareComparisonMetadata(row: RateRow, source: ReturnType<typeof scopedFinancialConditionFacts>) {
  const cached = conditionFactsAndBands(source);
  return { source: cached.source, range: lvrRangeForRow(row), amountBounds: listedAmountBounds(row),
    lvrBands: cached.lvrBands, amountBands: cached.amountBands };
}

/** Validate each product envelope once per synchronous batch, then yield before
 * the next product. A cancelled source owner never publishes prepared facts. */
export async function prepareMortgageComparisonRowsCooperatively(rows: readonly RateRow[], context?: RateConditionContext,
  control: { cancelled?: () => boolean; yieldControl?: () => Promise<void>; now?: () => number;
    markScopePhase?: (phase: PricingScopePhase) => void } = {}) {
  const cancelled = control.cancelled ?? (() => false);
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  control.markScopePhase?.('source-rows');
  await yieldControl();
  let checkpoint = now();
  // There can be no admitted condition envelopes without details. Preserve
  // the same unverified state and all listed bounds without building two
  // intermediate arrays and an unavailable record for every mortgage tier.
  if (context?.core && !context.details) {
    const prepared = new WeakMap<RateRow, PreparedMortgageComparisonRow>();
    for (let i = 0; i < rows.length; i++) {
      if (cancelled()) return null;
      const row = rows[i];
      prepared.set(row, { source: UNVERIFIED_CONDITION_PRESENTATION, range: lvrRangeForRow(row),
        amountBounds: listedAmountBounds(row), lvrBands: EMPTY_BANDS, amountBands: EMPTY_BANDS });
      if (now() - checkpoint >= cooperativeSliceMs(8)) {
        await yieldControl();
        checkpoint = now();
      }
    }
    return cancelled() ? null : prepared;
  }
  const sources: RateRow[] = [];
  for (const row of rows) {
    if (cancelled()) return null;
    sources.push(sourceRowForPublicRow(row));
    if (now() - checkpoint >= cooperativeSliceMs(8)) { await yieldControl(); checkpoint = now(); }
  }
  // One reader caches each product envelope within this call. Avoid a forced
  // native yield per product: a catalogue can contain thousands of products.
  control.markScopePhase?.('source-scopes');
  const scopes = await scopedRateConditionsForRowsCooperatively(sources, 'Mortgage', context, control);
  if (!scopes || cancelled()) return null;
  control.markScopePhase?.('prepared-facts');
  const prepared = new WeakMap<RateRow, PreparedMortgageComparisonRow>();
  const unverifiedShared = conditionFactsAndBands(UNVERIFIED_CONDITION_PRESENTATION);
  const factsByScopeKey = new Map<string, ReturnType<typeof conditionFactsAndBands>>();
  checkpoint = now();
  for (let index = 0; index < rows.length; index++) {
    if (cancelled()) return null;
    const scope = scopes[index];
    const sourceRow = sources[index];
    let shared: ReturnType<typeof conditionFactsAndBands>;
    if (scope.status !== 'available') {
      shared = unverifiedShared;
    } else if (sourceRow.rate_index != null) {
      const key = `${sourceRow.product_key}\u0001${sourceRow.rate_index}`;
      let cached = factsByScopeKey.get(key);
      if (!cached) {
        cached = conditionFactsAndBands(scopedFinancialConditionFacts(scope));
        factsByScopeKey.set(key, cached);
      }
      shared = cached;
    } else {
      shared = conditionFactsAndBands(scopedFinancialConditionFacts(scope));
    }
    const row = rows[index];
    prepared.set(row, {
      source: shared.source,
      range: lvrRangeForRow(row),
      amountBounds: listedAmountBounds(row),
      lvrBands: shared.lvrBands,
      amountBands: shared.amountBands,
    });
    if (now() - checkpoint >= cooperativeSliceMs(8)) { await yieldControl(); checkpoint = now(); }
  }
  return cancelled() ? null : prepared;
}
function match(row: RateRow, parsed: ReturnType<typeof inputs>, context?: RateConditionContext,
  prepared?: PreparedMortgageComparisonRow,
  scoped?: ReturnType<typeof scopedRateConditions>): MortgageComparisonMatch {
  if (parsed.invalid) return 'invalid';
  if (parsed.incompleteFunds) return 'outside';
  let unverified = false;
  let fallthroughLvr = parsed.lvr !== null;
  let fallthroughAmount = parsed.amount !== null;
  if (parsed.lvr !== null || parsed.amount !== null) {
    const source = prepared?.source ?? scopedFinancialConditionFacts(scoped ?? scopedRateConditions(sourceRowForPublicRow(row), 'Mortgage', context));
    if (source.state === 'admitted') {
      const dimensions: readonly [number | null, readonly (readonly PublishedNumericConditionFact[])[], 'lvr' | 'amount'][] = [
        [parsed.lvr, prepared?.lvrBands ?? alternativeBands(source.facts.filter(fact => fact.kind === 'published-lvr-range')), 'lvr'],
        [parsed.amount, prepared?.amountBands ?? alternativeBands(source.facts.filter(fact => fact.kind === 'published-balance-range'
          && (fact.subject === 'loan-amount' || fact.subject === 'borrowing-amount'))), 'amount'],
      ];
      for (const [value, facts, dimension] of dimensions) {
        if (value === null) continue;
        if (!facts.length) { unverified = true; continue; }
        // Admitted facts for this dimension are conclusive — do not fall through
        // to a looser listed tier/bounds that could rescue an excluded input.
        if (dimension === 'lvr') fallthroughLvr = false;
        else fallthroughAmount = false;
        if (!admitsValue(value, facts, dimension === 'lvr' ? parsed.exactLvr : null)) return 'outside';
      }
      if (source.unresolved.length) unverified = true;
      // Admitted LVR alternatives must still clear a parseable listed tier so a
      // stray second published band cannot rescue e.g. 71% onto an lvr_<60% row.
      // Missing/unparseable listed tier is outside (same as matchListedTier).
      if (!fallthroughLvr && parsed.lvr !== null) {
        const range = prepared ? prepared.range : lvrRangeForRow(row);
        if (!range || !containsLvr(range, parsed)) return 'outside';
      }
      if (!unverified && !fallthroughLvr && !fallthroughAmount) return 'listed';
      if (!fallthroughLvr && !fallthroughAmount) return unverified ? 'unverified' : 'listed';
      // Missing admitted LVR/amount facts only: fall through to listed tier/bounds.
    }
  }
  const listed = matchListedTier(row, parsed, fallthroughLvr, fallthroughAmount,
    prepared ? prepared.range : lvrRangeForRow(row), prepared?.amountBounds);
  if (listed === 'outside' || listed === 'invalid') return listed;
  return listed === 'unverified' || unverified ? 'unverified' : 'listed';
}
export function mortgageComparisonRows(rows: RateRow[], value: MortgageComparisonInputs, context?: RateConditionContext,
  options: MortgageScopeOptions = {}) {
  const parsed = inputs(value);
  let unverified = 0;
  const unverifiedRows = new WeakSet<RateRow>();
  // Tiers of the same product share a condition envelope. Revalidate it once
  // per batch while preserving the publication and exact-row checks per tier.
  const scopes = !parsed.invalid && !parsed.incompleteFunds && (parsed.lvr !== null || parsed.amount !== null)
    ? scopedRateConditionsForRows(rows.map(sourceRowForPublicRow), 'Mortgage', context)
    : null;
  const fallbacks = options.upperBounds === false ? new Map<RateRow, number>() : higherLvrTierFallbacks(rows, parsed);
  const selected = rows.filter((row, index) => {
    const point = fallbacks.get(row);
    const state = point === undefined ? match(row, parsed, context, undefined, scopes?.[index])
      : asUpperBound(match(row, atLvr(parsed, point), context, undefined, scopes?.[index]));
    if (state === 'unverified') { unverified++; unverifiedRows.add(row); }
    return state === 'listed' || state === 'unverified';
  });
  return { rows: selected, unverified, unverifiedRows, invalid: parsed.invalid };
}

/** Reuses source-verified wording and parsed tiers from the same immutable context. */
export function indexedMortgageComparisonRows(rows: RateRow[], value: MortgageComparisonInputs,
  prepared: WeakMap<RateRow, PreparedMortgageComparisonRow>) {
  const parsed = inputs(value), unverifiedRows = new WeakSet<RateRow>();
  let unverified = 0;
  const fallbacks = higherLvrTierFallbacks(rows, parsed);
  const selected = rows.filter(row => {
    const metadata = prepared.get(row);
    if (!metadata) throw new Error('Unprepared mortgage row');
    const point = fallbacks.get(row);
    const state = point === undefined ? match(row, parsed, undefined, metadata)
      : asUpperBound(match(row, atLvr(parsed, point), undefined, metadata));
    if (state === 'unverified') { unverified++; unverifiedRows.add(row); }
    return state === 'listed' || state === 'unverified';
  });
  return { rows: selected, unverified, unverifiedRows, invalid: parsed.invalid };
}

export type MortgageComparisonScope = ReturnType<typeof mortgageComparisonRows>;

/** Scope a single published row snapshot. An optional leading page uses the same
 * parsed inputs and fallback map as the full result within this invocation. */
export async function mortgageComparisonRowsCooperatively(
  rows: RateRow[], value: MortgageComparisonInputs, context?: RateConditionContext,
  control: { cancelled?: () => boolean; yieldControl?: () => Promise<void>; now?: () => number;
    /** Every tier of the catalogue when `rows` is a ranked prefix. */
    tierRows?: readonly RateRow[];
    markScopePhase?: (phase: PricingScopePhase) => void;
    leading?: { rows: RateRow[]; onReady: (scope: MortgageComparisonScope) => boolean };
  } = {},
): Promise<MortgageComparisonScope | null> {
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  const cancelled = control.cancelled ?? (() => false);
  control.markScopePhase?.('scope-entry');
  await yieldControl();
  if (cancelled()) return null;
  const parsed = inputs(value);
  if (parsed.invalid) return { rows: [], unverified: 0, unverifiedRows: new WeakSet<RateRow>(), invalid: true };
  if (parsed.incompleteFunds || (parsed.amount === null && parsed.lvr === null)) {
    const scope = (source: RateRow[]) => ({
      rows: parsed.incompleteFunds ? [] : [...source], unverified: 0,
      unverifiedRows: new WeakSet<RateRow>(), invalid: false,
    });
    if (control.leading && !control.leading.onReady(scope(control.leading.rows))) return null;
    return scope(rows);
  }
  let fallbacks: ReadonlyMap<RateRow, number> = new Map();
  // A priced variant includes product_key. Only tiers of the products in
  // the leading page can influence its fallback, even when a sibling tier
  // is outside the ranked prefix. Defer unrelated products until after the
  // verified leading scope; the same accumulator then completes all tiers.
  // Both passes retain the exact immutable published row identities.
  let completeTierScan: (() => Promise<boolean>) | undefined;
  if (parsed.lvr !== null) {
    control.markScopePhase?.('tier-head');
    if (control.leading) bootCount('pricing-tier-scan');
    const accumulator = fallbackAccumulator(parsed);
    const tierRows = control.tierRows ?? rows;
    // A malformed runtime key is not entitled to a partition. The valid
    // string domain is the same exact product-key component of variantKey;
    // any other full-tier value stays in the initial scan.
    const leadingProducts = control.leading && control.leading.rows.every(row => typeof row.product_key === 'string')
      ? new Set(control.leading.rows.map(row => row.product_key)) : null;
    const deferred: RateRow[] = [];
    let sliceStarted = now();
    for (let offset = 0; offset < tierRows.length; offset += 1) {
      const row = tierRows[offset];
      if (leadingProducts && typeof row.product_key === 'string' && !leadingProducts.has(row.product_key)) deferred.push(row);
      else accumulator.add(row);
      if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
        await yieldControl();
        sliceStarted = now();
        if (cancelled()) return null;
      }
    }
    fallbacks = accumulator.result();
    if (deferred.length) completeTierScan = async () => {
      if (cancelled()) return false;
      control.markScopePhase?.('tier-tail');
      let sliceStarted = now();
      for (let offset = 0; offset < deferred.length; offset += 1) {
        accumulator.add(deferred[offset]);
        if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
          await yieldControl();
          sliceStarted = now();
          if (cancelled()) return false;
        }
      }
      if (cancelled()) return false;
      fallbacks = accumulator.result();
      return true;
    };
  }
  if (cancelled()) return null;

  // Source wording can narrow an LVR tier. Reject impossible rows before
  // reading that wording, and retain the caller's order.
  const matchingTiers = new Map<string, boolean>();
  // Both passes share the publication, comparison inputs and fallback map.
  // Keep the leading decisions by exact row identity for this request only.
  const leadingMatches = control.leading ? new WeakMap<RateRow, MortgageComparisonMatch>() : null;

  const select = async (rows: RateRow[], captureLeading = false): Promise<MortgageComparisonScope | null> => {
    control.markScopePhase?.(captureLeading ? 'lead-filter' : 'full-filter');
    let candidates = rows;
    let sliceStarted = now();
    if (parsed.lvr !== null) {
      candidates = [];
      for (let offset = 0; offset < rows.length; offset += 1) {
        const row = rows[offset];
        const cacheKey = rowLvrCacheKey(row);
        let matches = matchingTiers.get(cacheKey);
        if (matches === undefined) {
          const range = lvrRangeForRow(row);
          matches = range !== null && containsLvr(range, parsed);
          matchingTiers.set(cacheKey, matches);
        }
        if (matches || fallbacks.has(row)) candidates.push(row);
        if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
          await yieldControl();
          sliceStarted = now();
          if (cancelled()) return null;
        }
      }
    }
    // The existing preparation fast path explicitly establishes that a core
    // with no details can only use listed bounds, not admitted source wording.
    // Scope those rows directly: avoid a per-row metadata map and fresh array.
    const listedOnly = Boolean(context?.core && !context.details);
    let fresh = candidates;
    if (!listedOnly && leadingMatches && !captureLeading) {
      fresh = [];
      for (let offset = 0; offset < candidates.length; offset += 1) {
        const row = candidates[offset];
        if (!leadingMatches.has(row)) fresh.push(row);
        if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
          await yieldControl();
          if (cancelled()) return null;
          sliceStarted = now();
        }
      }
    }
    const prepared = !listedOnly && fresh.length ? await prepareMortgageComparisonRowsCooperatively(fresh, context, control) : null;
    if ((!listedOnly && fresh.length > 0 && !prepared) || cancelled()) return null;
    control.markScopePhase?.(captureLeading ? 'lead-match' : 'full-match');
    let unverified = 0;
    const unverifiedRows = new WeakSet<RateRow>();
    const selected: RateRow[] = [];
    sliceStarted = now();
    for (let offset = 0; offset < candidates.length; offset += 1) {
      const row = candidates[offset];
      const point = fallbacks.get(row);
      let state = leadingMatches?.get(row);
      if (state === undefined) {
        const effective = point === undefined ? parsed : atLvr(parsed, point);
        state = listedOnly ? matchListedTier(row, effective, effective.lvr !== null, effective.amount !== null,
          effective.lvr === null ? null : lvrRangeForRow(row)) : match(row, effective, context, prepared?.get(row));
        if (point !== undefined) state = asUpperBound(state);
      }
      if (captureLeading) leadingMatches?.set(row, state);
      if (state === 'unverified') { unverified += 1; unverifiedRows.add(row); }
      if (state === 'listed' || state === 'unverified') selected.push(row);
      if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
        await yieldControl();
        sliceStarted = now();
        if (cancelled()) return null;
      }
    }
    return cancelled() ? null : { rows: selected, unverified, unverifiedRows, invalid: parsed.invalid };
  };

  if (control.leading) {
    const leading = await select(control.leading.rows, true);
    if (!leading || cancelled() || !control.leading.onReady(leading)) return null;
    if (completeTierScan && !await completeTierScan()) return null;
    if (parsed.lvr !== null) bootCount('pricing-tier-scan-reused');
  }
  return select(rows);
}
