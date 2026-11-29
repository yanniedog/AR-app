import { create } from 'zustand';
import { sourceRowForPublicRow } from './publicRateIntegration';
import type { RateRow } from '../types';
import { calculatorAmount, MAX_CALCULATOR_MORTGAGE_AMOUNT } from './calc';
import { lvrRangeContains, parseLvrRange } from './lvrRange';
import { scopedRateConditions, scopedRateConditionsForRows, scopedRateConditionsForRowsCooperatively, type RateConditionContext } from './rateConditions';
import { scopedFinancialConditionFacts, type PublishedNumericConditionFact, type NumericConditionBoundary } from './scopedFinancialConditionFacts';
import { cooperativeSliceMs } from '../lib/firstValue';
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

function containsLvr(range: NonNullable<ReturnType<typeof parseLvrRange>>, parsed: ReturnType<typeof inputs>): boolean {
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

/** A lower LVR never prices worse. When a variant publishes no tier containing the
 * borrower's LVR but does publish tiers above it, the lowest of those tiers is the
 * most the borrower pays, so that tier stays in scope as an upper bound. Variants
 * whose tiers all end below the borrower's LVR are not available to them. */
function fallbackAccumulator(parsed: ReturnType<typeof inputs>) {
  const groups = new Map<string, { contains: boolean; rows: RateRow[]; lo: number; point: number }>();
  return {
    add(row: RateRow) {
      if (parsed.lvr === null) return;
      const range = parseLvrRange(row.lvr_tier);
      if (!range) return;
      const key = variantKey(row);
      const group = groups.get(key) ?? { contains: false, rows: [], lo: Infinity, point: 0 };
      if (containsLvr(range, parsed)) group.contains = true;
      else if (range.lo > parsed.lvr || range.lo === parsed.lvr && !range.inclusive) {
        const point = range.inclusive ? range.lo : Math.min(range.lo + 0.01, (range.lo + range.hi) / 2);
        // Every offer in the lowest band above the LVR stays; none is dropped for source order.
        if (range.lo < group.lo) { group.rows = [row]; group.lo = range.lo; group.point = point; }
        else if (range.lo === group.lo) { group.rows.push(row); group.point = Math.min(group.point, point); }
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
  range = parseLvrRange(row.lvr_tier),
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
function prepareComparisonMetadata(row: RateRow, source: ReturnType<typeof scopedFinancialConditionFacts>) {
  return { source, range: parseLvrRange(row.lvr_tier), amountBounds: listedAmountBounds(row),
    lvrBands: alternativeBands(source.facts.filter(fact => fact.kind === 'published-lvr-range')),
    amountBands: alternativeBands(source.facts.filter(fact => fact.kind === 'published-balance-range'
      && (fact.subject === 'loan-amount' || fact.subject === 'borrowing-amount'))) };
}

/** Validate each product envelope once per synchronous batch, then yield before
 * the next product. A cancelled source owner never publishes prepared facts. */
export async function prepareMortgageComparisonRowsCooperatively(rows: readonly RateRow[], context?: RateConditionContext,
  control: { cancelled?: () => boolean; yieldControl?: () => Promise<void>; now?: () => number } = {}) {
  const cancelled = control.cancelled ?? (() => false);
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  await yieldControl();
  let checkpoint = now();
  const sources: RateRow[] = [];
  for (const row of rows) {
    if (cancelled()) return null;
    sources.push(sourceRowForPublicRow(row));
    if (now() - checkpoint >= cooperativeSliceMs(4)) { await yieldControl(); checkpoint = now(); }
  }
  // One reader caches each product envelope within this call. Avoid a forced
  // native yield per product: a catalogue can contain thousands of products.
  const scopes = await scopedRateConditionsForRowsCooperatively(sources, 'Mortgage', context, control);
  if (!scopes || cancelled()) return null;
  const prepared = new WeakMap<RateRow, PreparedMortgageComparisonRow>();
  checkpoint = now();
  for (let index = 0; index < rows.length; index++) {
    if (cancelled()) return null;
    prepared.set(rows[index], prepareComparisonMetadata(rows[index], scopedFinancialConditionFacts(scopes[index])));
    if (now() - checkpoint >= cooperativeSliceMs(4)) { await yieldControl(); checkpoint = now(); }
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
        const range = prepared ? prepared.range : parseLvrRange(row.lvr_tier);
        if (!range || !containsLvr(range, parsed)) return 'outside';
      }
      if (!unverified && !fallthroughLvr && !fallthroughAmount) return 'listed';
      if (!fallthroughLvr && !fallthroughAmount) return unverified ? 'unverified' : 'listed';
      // Missing admitted LVR/amount facts only: fall through to listed tier/bounds.
    }
  }
  const listed = matchListedTier(row, parsed, fallthroughLvr, fallthroughAmount,
    prepared ? prepared.range : parseLvrRange(row.lvr_tier), prepared?.amountBounds);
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

/** Created by one pricing pass for its leading page and full result. */
export interface MortgageTierFallbackCache {
  entry?: { rows: readonly RateRow[]; value: MortgageComparisonInputs; fallbacks: ReadonlyMap<RateRow, number> };
}

/** Amount/LVR matching against published conditions stays off the render path. */
export async function mortgageComparisonRowsCooperatively(
  rows: RateRow[], value: MortgageComparisonInputs, context?: RateConditionContext,
  control: { cancelled?: () => boolean; yieldControl?: () => Promise<void>; now?: () => number;
    /** Every tier of the catalogue when `rows` is a ranked prefix, so fallbacks match the full pass. */
    tierRows?: readonly RateRow[];
    tierFallbackCache?: MortgageTierFallbackCache } = {},
): Promise<MortgageComparisonScope | null> {
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  const cancelled = control.cancelled ?? (() => false);
  await yieldControl();
  if (cancelled()) return null;
  const parsed = inputs(value);
  if (parsed.invalid) return { rows: [], unverified: 0, unverifiedRows: new WeakSet<RateRow>(), invalid: true };
  if (parsed.incompleteFunds) return { rows: [], unverified: 0, unverifiedRows: new WeakSet<RateRow>(), invalid: false };
  // Empty scope is a cheap identity pass; keep it synchronous after the yield.
  if (parsed.amount === null && parsed.lvr === null) {
    return { rows: [...rows], unverified: 0, unverifiedRows: new WeakSet<RateRow>(), invalid: false };
  }
  // Source wording can narrow an LVR tier, and every admitted row must still
  // clear its listed tier. Reject impossible rows before reading that wording.
  let candidates: RateRow[] = parsed.lvr === null ? rows : [];
  let fallbacks: ReadonlyMap<RateRow, number> = new Map();
  let sliceStarted = now();
  if (parsed.lvr !== null) {
    const matchingTiers = new Map<RateRow['lvr_tier'], boolean>();
    const contained = new Set<RateRow>();
    const tierRows = control.tierRows ?? rows;
    const cache = control.tierFallbackCache;
    const cached = cache?.entry;
    if (cached?.rows === tierRows && cached.value === value) {
      fallbacks = cached.fallbacks;
      bootCount('pricing-tier-scan-reused');
    } else {
      if (cache) bootCount('pricing-tier-scan');
      const accumulator = fallbackAccumulator(parsed);
      for (let offset = 0; offset < tierRows.length; offset += 1) {
        accumulator.add(tierRows[offset]);
        if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
          await yieldControl();
          sliceStarted = now();
          if (cancelled()) return null;
        }
      }
      fallbacks = accumulator.result();
      if (cancelled()) return null;
      if (cache) cache.entry = { rows: tierRows, value, fallbacks };
    }
    for (let offset = 0; offset < rows.length; offset += 1) {
      const row = rows[offset];
      let matches = matchingTiers.get(row.lvr_tier);
      if (matches === undefined) {
        const range = parseLvrRange(row.lvr_tier);
        matches = range !== null && containsLvr(range, parsed);
        matchingTiers.set(row.lvr_tier, matches);
      }
      if (matches) contained.add(row);
      if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
        await yieldControl();
        sliceStarted = now();
        if (cancelled()) return null;
      }
    }
    // Keep the caller's ranked order for contained and fallback rows alike.
    candidates = rows.filter(row => contained.has(row) || fallbacks.has(row));
  }
  const prepared = await prepareMortgageComparisonRowsCooperatively(candidates, context, control);
  if (!prepared || cancelled()) return null;
  let unverified = 0;
  const unverifiedRows = new WeakSet<RateRow>();
  const selected: RateRow[] = [];
  sliceStarted = now();
  for (let offset = 0; offset < candidates.length; offset += 1) {
    const row = candidates[offset];
    const point = fallbacks.get(row);
    const state = point === undefined ? match(row, parsed, context, prepared.get(row))
      : asUpperBound(match(row, atLvr(parsed, point), context, prepared.get(row)));
    if (state === 'unverified') { unverified += 1; unverifiedRows.add(row); }
    if (state === 'listed' || state === 'unverified') selected.push(row);
    if ((offset + 1) % 16 === 0 && now() - sliceStarted >= cooperativeSliceMs()) {
      await yieldControl();
      sliceStarted = now();
      if (cancelled()) return null;
    }
  }
  return cancelled() ? null : { rows: selected, unverified, unverifiedRows, invalid: parsed.invalid };
}
