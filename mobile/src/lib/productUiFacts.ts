import type { DetailItem, FeeDiscount, NormalizedProductFact, StandardizedFactUnit, StandardizedProductFact } from '../types';
import { humanizeEnum, toFraction } from '../data/format';
import { descriptiveValue } from '../data/descriptiveValue';
import { uiCount, uiDuration, uiExactFactDecimal, uiFeeTypeLabel, uiIdentifier, uiJoin, uiLabel, uiMoney, uiNumber, uiPercentage, uiPublishedFeeName, uiRate, uiStandardizedEnumList, uiStandardizedFactLabel, type UiCopy, type UiLabel, type UiText } from './uiCopy';

export interface ProductPresentationFact {
  sourceFact?: NormalizedProductFact;
  standardizedFact?: StandardizedProductFact;
  label: UiCopy;
  value: UiText;
  reference: UiText;
  conditions: 'source-review-required' | 'none';
  conditionsUnverified: boolean;
  scope: readonly UiText[];
  rateReferences?: UiText;
}

/** Repeated source entries (same label, name, value and wording) are one fact. */
export function dedupeDetailItems(items: readonly DetailItem[] | undefined): DetailItem[] {
  const seen = new Set<string>();
  return (items ?? []).filter(item => {
    const key = JSON.stringify(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
/** Identical normalized facts (same id, kind, values and wording) are one fact. */
export function dedupeFacts<T extends object>(facts: readonly T[]): T[] {
  const seen = new Set<string>();
  return facts.filter(fact => {
    const key = JSON.stringify(fact);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function presentationIdentity(fact: ProductPresentationFact): string {
  return JSON.stringify([fact.label, uiProductFactValue(fact), fact.scope]);
}

/** Keep every distinct legacy entry while removing exact normalized render duplicates. */
export function mergeLegacyDetailItems(
  published: readonly DetailItem[] | undefined,
  normalized: readonly NormalizedProductFact[],
  group: 'Eligibility' | 'Features' | 'Constraints',
): DetailItem[] | undefined {
  if (!published?.length && !normalized.length) return undefined;
  const seen = new Set(normalized.map(fact => presentationIdentity(uiNormalizedProductFact(fact))));
  const retained: DetailItem[] = [];
  for (const item of published ?? []) {
    const fact = uiDetailItem(item, retained.length, group);
    const identity = presentationIdentity(fact);
    if (seen.has(identity)) continue;
    // Generic rows are counted by uiLegacyDetailFacts before display.
    if (!isGenericProductFact(fact)) seen.add(identity);
    retained.push(item);
  }
  return retained;
}
/** Annual and upfront charges are recognised by published category or name, never by guesswork. */
export function isAnnualFee(fee: DetailItem): boolean {
  const label = (fee.label ?? '').toUpperCase();
  return label === 'ANNUAL' || label === 'ANNUAL_FEE' || /\bannual\b/i.test(fee.name ?? '')
    || label === 'PERIODIC' && String(fee.additionalValue ?? fee.accrualFrequency ?? '') === 'P1Y';
}
export function isUpfrontFee(fee: DetailItem): boolean { return (fee.label ?? '').toUpperCase() === 'UPFRONT'; }
// A negative or boolean value never establishes a feature or criterion.
const NON_ESTABLISHING_VALUE = /^(?:true|false|yes|no|n\/?a|nil|not (?:offered|available|applicable|included|required))\.?$/i;
const PRESENCE_ONLY_CODES = new Set(['NATURAL_PERSON', 'BUSINESS', 'STAFF', 'STUDENT', 'PENSION_RECIPIENT', 'FIRST_HOME_BUYER', 'MIN_RESIDENCY']);

export function uiProductFactValue(fact: ProductPresentationFact): UiText {
  if (fact.standardizedFact) {
    if (fact.standardizedFact.evidenceState === 'unverified') return uiLabel('Unknown');
    if (fact.standardizedFact.evidenceState === 'conditional') return uiJoin(fact.value, ' · ', 'Conditional');
    return uiJoin(fact.value, fact.conditionsUnverified ? uiJoin(' · ', 'Conditions', ': ', 'Unverified') : null);
  }
  if (fact.sourceFact?.evidenceState === 'unknown') return uiLabel('Unknown');
  if (fact.sourceFact?.evidenceState === 'conflicting') return uiLabel('Conflicting');
  if (fact.sourceFact?.evidenceState === 'conditional') return uiJoin(fact.value, ' · ', 'Conditional');
  return uiJoin(fact.value, fact.conditionsUnverified ? uiJoin(' · ', 'Conditions', ': ', 'Unverified') : null);
}

function isGenericProductFact(fact: ProductPresentationFact): boolean {
  return fact.label === 'Other feature' || fact.label === 'Other criterion';
}

/** Combine rows with the same generic wording and tier while retaining their
 * occurrence count. A source link makes a row individually useful. */
export function groupUnlinkedGenericFacts(facts: readonly ProductPresentationFact[],
  hasSourceLink: (fact: NormalizedProductFact) => boolean): ProductPresentationFact[] {
  const groups = new Map<string, { fact: ProductPresentationFact; count: number }>();
  const rows: { fact: ProductPresentationFact; count: number }[] = [];
  for (const fact of facts) {
    if (!isGenericProductFact(fact) || (fact.sourceFact && hasSourceLink(fact.sourceFact))) {
      rows.push({ fact, count: 1 });
      continue;
    }
    const key = JSON.stringify([fact.label, uiProductFactValue(fact), fact.scope,
      fact.sourceFact?.appliesTo ?? [], fact.sourceFact?.groupId, fact.sourceFact?.parentId]);
    const group = groups.get(key);
    if (group) {
      group.count++;
    } else {
      const row = { fact, count: 1 };
      groups.set(key, row);
      rows.push(row);
    }
  }
  return rows.map(({ fact, count }) => count === 1 ? fact : { ...fact, label: uiJoin(fact.label, ' · ', uiCount(count)) });
}

const LEADING_PERCENT = /^(\d+(?:\.\d+)?)%/;
/** Same-shape percentage rows (same label, basis and scope) become one range with a count, so a tier matrix reads as one fact.
 * Rows that cannot collapse (caps, discounts) and rows of any other shape are returned unchanged and in order. */
export function condenseRateFacts<T extends { label: UiCopy }>(items: readonly T[], read: (item: T) => UiText,
  rebuild: (high: T, value: UiText) => T, shapeKey: (item: T) => string = () => '', eligible: (item: T) => boolean = () => true): T[] {
  const groups = new Map<string, { first: number; members: { item: T; pct: number }[] }>();
  items.forEach((item, index) => {
    const match = eligible(item) ? LEADING_PERCENT.exec(read(item)) : null;
    if (!match) return;
    const key = JSON.stringify([item.label, read(item).slice(match[0].length), shapeKey(item)]);
    const group = groups.get(key) ?? { first: index, members: [] };
    group.members.push({ item, pct: Number(match[1]) });
    groups.set(key, group);
  });
  const replaced = new Map<number, T>();
  const removed = new Set<T>();
  for (const group of groups.values()) {
    if (group.members.length < 2) continue;
    const sorted = [...group.members].sort((a, b) => a.pct - b.pct);
    const high = sorted[sorted.length - 1].item;
    group.members.forEach(member => removed.add(member.item));
    replaced.set(group.first, rebuild(high, uiJoin(uiPercentage(sorted[0].pct), ' – ', read(high), ' · ', uiCount(group.members.length))));
  }
  return items.flatMap((item, index) => replaced.get(index) ?? (removed.has(item) ? [] : [item]));
}
/** Business and individual applicant codes list who may apply, so neither reads as individually Required.
 * Only presence-only rows merge: an explicit Yes/No or residency qualifier is a published value and stays as it is. */
export function mergeApplicantFacts<T extends { label: UiCopy }>(items: readonly T[], merge: (business: T, individual: T) => T,
  presenceOnly: (item: T) => boolean): T[] {
  const business = items.filter(item => item.label === 'Business applicants');
  const individual = items.filter(item => item.label === 'Individual applicants');
  if (!business.length || !individual.length || ![...business, ...individual].every(presenceOnly)) return [...items];
  const drop = new Set<T>([...business, ...individual]);
  return items.flatMap(item => item === business[0] ? [merge(business[0], individual[0])] : drop.has(item) ? [] : [item]);
}
export const APPLICANT_CONDITIONS_UNVERIFIED: UiText = uiJoin('Conditions', ': ', 'Unverified');
export function mergeApplicantPresentation(facts: readonly ProductPresentationFact[]): ProductPresentationFact[] {
  return mergeApplicantFacts(facts, (business, individual) => ({ ...business, sourceFact: undefined,
    label: uiJoin(business.label, ' · ', individual.label), value: APPLICANT_CONDITIONS_UNVERIFIED, conditionsUnverified: false,
    scope: business.scope.length ? business.scope : individual.scope }), fact => fact.value === 'Required');
}

export function uiLegacyDetailFacts(items: readonly DetailItem[] | undefined, group: 'Eligibility' | 'Features' | 'Constraints') {
  const distinctItems = new Set(dedupeDetailItems(items));
  const facts = (items ?? []).flatMap((item, index) => {
    const fact = uiDetailItem(item, index, group);
    return isGenericProductFact(fact) || distinctItems.delete(item) ? [fact] : [];
  });
  return mergeApplicantPresentation(groupUnlinkedGenericFacts(facts, () => false));
}

const CASHBACK_VALUE_MAX_LENGTH = 80;
function number(value: unknown): number | null {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\s*\$?\s*[+-]?(?:\d+|[1-9]\d{0,2}(?:,\d{3})+)(?:\.\d+)?\s*$/.test(value))) return null;
  const n = Number(String(value).replace(/[$,\s]/g, '')); return Number.isFinite(n) ? n : null;
}
function precision(n: number): number { return Math.min(6, (String(n).split('.')[1] ?? '').length); }
function money(value: unknown, currency?: string): UiText {
  const n = number(value); if (n === null) return uiLabel('Unknown');
  if (!currency || currency === 'AUD') return uiMoney(n, Math.min(2, precision(n)));
  return /^[A-Z]{3}$/.test(currency) ? uiJoin(uiIdentifier(currency), ' ', uiNumber(n, Math.min(2, precision(n)))) : uiLabel('Unknown');
}
export function uiCadence(value?: string): UiText {
  if (!value) return uiLabel('');
  const match = /^P(\d+)([DWMY])$/.exec(value);
  if (!match || !Number.isSafeInteger(Number(match[1])) || Number(match[1]) <= 0) return uiLabel('Unverified');
  if (Number(match[1]) === 1) return uiJoin('per', ' ', match[2] === 'D' ? 'day' : match[2] === 'W' ? 'week' : match[2] === 'M' ? 'month' : 'year');
  return uiJoin('every', ' ', uiCount(Number(match[1])), ' ', match[2] === 'D' ? 'days' : match[2] === 'W' ? 'weeks' : match[2] === 'M' ? 'months' : 'years');
}
function amountRange(lo: unknown, hi: unknown, currency?: string): UiText {
  const lower = number(lo), upper = number(hi);
  if (lower !== null && upper !== null) return lower <= upper ? uiJoin(money(lower, currency), '–', money(upper, currency)) : uiLabel('Unverified');
  if (lower !== null) return uiJoin('≥', money(lower, currency));
  if (upper !== null) return uiJoin('≤', money(upper, currency));
  return uiLabel('Unknown');
}
function ratePart(raw: unknown): UiText | null {
  const n = number(raw); if (n === null || n < 0) return null; return uiRate(toFraction(n));
}
function cashbackRange(item: DetailItem): UiText | null {
  if (item.label !== 'CASHBACK_OFFER' || typeof item.value !== 'string'
    || item.value.length > CASHBACK_VALUE_MAX_LENGTH || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(item.value)) return null;
  const bound = '(?:\\d{1,12}|[1-9]\\d{0,2}(?:,\\d{3}){1,3})(?:\\.\\d{1,2})?';
  const match = new RegExp(`^ *\\$? *(${bound}) *[-–] *\\$? *(${bound}) *$`).exec(item.value);
  if (!match) return null;
  const lower = number(match[1]), upper = number(match[2]);
  return lower !== null && upper !== null && lower <= upper
    ? uiJoin(money(lower, item.currency), '–', money(upper, item.currency)) : null;
}
export function uiFeeValue(item: DetailItem): UiText {
  const method = item.feeMethodUType?.toLowerCase();
  if (item.amountStatus === 'variable' || method === 'variable' || item.label === 'VARIABLE') return amountRange(item.variable?.feeMinimum, item.variable?.feeMaximum, item.currency);
  const rate = ratePart(item.rateBased?.rate ?? item.balanceRate ?? item.transactionRate ?? item.accruedRate);
  const basis = item.rateBased?.rateType ?? (item.balanceRate !== undefined ? 'BALANCE' : item.transactionRate !== undefined ? 'TRANSACTION' : item.accruedRate !== undefined ? 'ACCRUED' : undefined);
  if (rate) return uiJoin(rate, basis ? uiJoin(' · ', humanizeEnum(basis)) : null,
    item.rateBased?.accrualFrequency || item.accrualFrequency ? uiJoin(' · ', uiCadence(item.rateBased?.accrualFrequency ?? item.accrualFrequency)) : null,
    item.rateBased?.amountRange ? uiJoin(' · ', amountRange(item.rateBased.amountRange.feeMinimum, item.rateBased.amountRange.feeMaximum, item.currency)) : null);
  if (item.amountStatus && item.amountStatus !== 'fixed') return uiLabel('Unknown');
  const legacyCadence = typeof item.value === 'string' ? uiCadence(item.value) : null;
  const amount = number(item.amount ?? item.fixedAmount?.amount ?? item.value);
  if (amount === null) {
    return legacyCadence && legacyCadence !== 'Unverified' ? uiJoin('Unknown', ' · ', legacyCadence) : uiLabel('Unknown');
  }
  return uiJoin(money(amount, item.currency),
    item.additionalValue !== undefined || item.accrualFrequency ? uiJoin(' · ', uiCadence(String(item.additionalValue ?? item.accrualFrequency)))
      : legacyCadence && legacyCadence !== 'Unverified' ? uiJoin(' · ', legacyCadence) : null);
}
export function uiFeeCap(item: DetailItem): UiText | null {
  return number(item.feeCap) === null ? null : uiJoin('Fee cap', ': ', money(item.feeCap, item.currency), item.feeCapPeriod ? uiJoin(' · ', uiCadence(item.feeCapPeriod)) : null);
}
export function uiFeeDiscount(discount: FeeDiscount): UiText {
  const amount = number(discount.amount ?? discount.fixedAmount?.amount);
  const rate = ratePart(discount.rateBased?.rate ?? discount.feeRate ?? discount.balanceRate ?? discount.transactionRate ?? discount.accruedRate);
  return uiJoin('Discount', ': ', amount !== null ? money(amount) : rate ?? uiLabel('Unknown'),
    discount.discountType ? uiJoin(' · ', humanizeEnum(discount.discountType)) : null,
    discount.additionalInfo?.trim() || discount.description?.trim() || discount.eligibility?.length
      ? uiJoin(' · ', 'Conditions', ': ', 'Unverified') : null);
}
/**
 * ISO 8601 durations such as P1Y, P30Y or PT12H read as "1 year", "30 years" or "12 hours". Week form stands alone, only the last
 * component may be fractional, and anything else is not a duration, so the published text is left as it is.
 */
function isoDurationText(value: string): UiText | null {
  const n = '(\\d+(?:[.,]\\d+)?)';
  const parts = new RegExp(`^P(?:${n}Y)?(?:${n}M)?(?:${n}W)?(?:${n}D)?(?:T(?:${n}H)?(?:${n}M)?(?:${n}S)?)?$`).exec(value.trim());
  if (!parts || /T$/.test(value.trim())) return null;
  const present = parts.slice(1).flatMap((raw, index) => raw ? [{ raw, index }] : []);
  if (!present.length || parts[3] && present.length > 1) return null;
  if (present.slice(0, -1).some(({ raw }) => /[.,]/.test(raw))) return null;
  const units: readonly (readonly [UiLabel, UiLabel])[] = [['year', 'years'], ['month', 'months'], ['week', 'weeks'], ['day', 'days'], ['hour', 'hours'], ['minute', 'minutes'], ['second', 'seconds']];
  const values = present.map(({ raw, index }) => {
    const amount = Number(raw.replace(',', '.'));
    return uiJoin(/[.,]/.test(raw) ? uiNumber(amount, raw.split(/[.,]/)[1].length) : uiCount(amount), ' ', units[index][amount === 1 ? 0 : 1]);
  });
  return uiJoin(...values.flatMap((part, i) => i ? [uiLabel(', '), part] : [part]));
}
function factValue(value: unknown, unit?: string): UiText {
  if (unit === 'boolean' || typeof value === 'boolean') return value === true ? uiLabel('Yes') : value === false ? uiLabel('No') : uiLabel('Unknown');
  if (unit === 'enum' && typeof value === 'string') return humanizeEnum(value);
  if ((unit === 'text' || !unit) && typeof value === 'string' && number(value) === null) {
    // Only a recognised controlled value is shown; other source wording stays Unknown.
    return humanizeEnum(value);
  }
  if (unit === 'duration' && typeof value === 'string') return isoDurationText(value) ?? uiLabel('Unknown');
  const n = number(value); if (n === null) return uiLabel('Unknown');
  if (unit === 'fraction') return uiRate(toFraction(n));
  if (unit === 'AUD' || unit && /^[A-Z]{3}$/.test(unit)) return money(n, unit);
  if (unit === 'day' || unit === 'month' || unit === 'year') return uiDuration(n, unit === 'day' ? 'days' : unit === 'month' ? 'months' : 'years');
  return unit === 'count' || !unit ? uiNumber(n, precision(n)) : uiLabel('Unverified');
}
function standardizedScalarValue(value: unknown, unit?: StandardizedFactUnit, currency?: string): UiText {
  if (unit === 'boolean' || typeof value === 'boolean') return value === true ? uiLabel('Yes') : value === false ? uiLabel('No') : uiLabel('Unknown');
  if (unit === 'enum' && typeof value === 'string') return humanizeEnum(value);
  if ((unit === 'text' || !unit) && typeof value === 'string' && number(value) === null) {
    return humanizeEnum(value);
  }
  if ((unit === 'days' || unit === 'months' || unit === 'years') && typeof value === 'string' && /^P/i.test(value.trim())) {
    return isoDurationText(value) ?? uiLabel('Unknown');
  }
  const n = number(value);
  if (n === null) return typeof value === 'string' ? isoDurationText(value) ?? uiLabel('Unknown') : uiLabel('Unknown');
  if (unit === 'percent') return uiPercentage(n);
  if (unit === 'fraction') return uiRate(toFraction(n));
  if (unit === 'AUD' || currency) return money(n, currency ?? 'AUD');
  if (unit === 'days' || unit === 'months' || unit === 'years') {
    return uiDuration(n, unit === 'days' ? 'days' : unit === 'months' ? 'months' : 'years');
  }
  return unit === 'count' || !unit ? uiNumber(n, precision(n)) : uiLabel('Unverified');
}

function standardizedRangeValue(fact: StandardizedProductFact): UiText {
  const range = fact.range;
  if (!range) return uiLabel('Unknown');
  const unit = fact.unit;
  const currency = unit && /^[A-Z]{3}$/.test(unit) ? unit : undefined;
  const minVal = range.min !== undefined ? standardizedScalarValue(range.min, unit, currency) : null;
  const maxVal = range.max !== undefined ? standardizedScalarValue(range.max, unit, currency) : null;
  if (minVal && minVal !== 'Unknown' && minVal !== 'Unverified' && maxVal && maxVal !== 'Unknown' && maxVal !== 'Unverified') {
    if (range.min === range.max && range.minInclusive !== false && range.maxInclusive !== false) return minVal;
    return uiJoin(range.minInclusive === false ? '>' : '', minVal, '–', range.maxInclusive === false ? '<' : '', maxVal);
  }
  if (minVal && minVal !== 'Unknown' && minVal !== 'Unverified') {
    return uiJoin(range.minInclusive === false ? '>' : '≥', minVal);
  }
  if (maxVal && maxVal !== 'Unknown' && maxVal !== 'Unverified') {
    return uiJoin(range.maxInclusive === false ? '<' : '≤', maxVal);
  }
  return uiLabel('Unknown');
}

function standardizedFeeValue(fact: StandardizedProductFact): UiText {
  const fee = fact.fee;
  if (!fee) return uiLabel('Unknown');
  const currency = fact.unit && /^[A-Z]{3}$/.test(fact.unit) ? fact.unit : 'AUD';
  const cadence = fact.cadence ? uiCadence(fact.cadence) : null;
  if (fee.amountStatus === 'variable') {
    return uiJoin(
      amountRange(fact.range?.min, fact.range?.max, currency),
      cadence && cadence !== 'Unverified' ? uiJoin(' · ', cadence) : null,
    );
  }
  if (fee.amountStatus === 'rate') {
    const rate = ratePart(typeof fact.value === 'string' ? fact.value : undefined);
    if (!rate) return uiLabel('Unknown');
    return uiJoin(
      rate,
      fee.rateBasis ? uiJoin(' · ', humanizeEnum(fee.rateBasis)) : null,
      cadence && cadence !== 'Unverified' ? uiJoin(' · ', cadence) : null,
      fact.range?.min !== undefined || fact.range?.max !== undefined
        ? uiJoin(' · ', amountRange(fact.range?.min, fact.range?.max, currency))
        : null,
    );
  }
  if (fee.amountStatus === 'fixed') {
    const amount = number(typeof fact.value === 'string' ? fact.value : undefined);
    if (amount === null) {
      return cadence && cadence !== 'Unverified' ? uiJoin('Unknown', ' · ', cadence) : uiLabel('Unknown');
    }
    return uiJoin(
      money(amount, currency),
      cadence && cadence !== 'Unverified' ? uiJoin(' · ', cadence) : null,
    );
  }
  return cadence && cadence !== 'Unverified' ? uiJoin('Unknown', ' · ', cadence) : uiLabel('Unknown');
}

export function standardizedFeeCap(fact: StandardizedProductFact): UiText | null {
  const cap = fact.fee?.cap;
  if (!cap || number(cap.amount) === null) return null;
  return uiJoin(
    'Fee cap',
    ': ',
    money(cap.amount, cap.currency),
    cap.period ? uiJoin(' · ', uiCadence(cap.period)) : null,
  );
}

export function standardizedFeeDiscounts(fact: StandardizedProductFact): UiText[] {
  return (fact.fee?.discounts ?? []).map(uiFeeDiscount);
}

/** Product-level references only. Matching still uses the exact selected occurrence.
 * Never round an exclusive or fractional threshold into its neighbour. */
function publishedInterval(fact: StandardizedProductFact): UiText | null {
  const bounds = fact.parsedCondition;
  if (fact.kind !== 'condition' || fact.conditionStatus !== 'parsed' || !bounds || !fact.scope?.rateIndices?.length ||
      !fact.scope.rateIndices.every(i => Number.isSafeInteger(i) && i > 0)) return null;
  const { lower, upper, kind, unit, subject } = bounds;
  const lvr = kind === 'lvr_range' && subject === 'lvr' && unit === 'percent' && fact.canonicalKey === 'condition.lvr';
  const amount = unit === 'AUD' && ((kind === 'balance_range' && subject === 'balance' && fact.canonicalKey === 'condition.balance')
    || (kind === 'loan_amount_range' && subject === 'loan_amount' && fact.canonicalKey === 'condition.amount'));
  const time = kind === 'term_range' && subject === 'term' && fact.canonicalKey === 'condition.term'
    && (unit === 'months' || unit === 'days' || unit === 'years');
  if (!lvr && !amount && !time) return null;
  if (lower && upper && (lower.value > upper.value ||
      (lower.value === upper.value && !(lower.inclusive && upper.inclusive)))) return null;
  const render = (n: number): UiText | null => {
    if (!Number.isFinite(n) || n < 0 || n > Number.MAX_SAFE_INTEGER || String(n).includes('e')) return null;
    const digits = String(n).split('.')[1]?.length ?? 0;
    if (digits > 12) return null;
    if (lvr) return uiJoin(uiNumber(n, digits), '%');
    if (amount) return uiMoney(n, digits);
    return time && Number.isSafeInteger(n) ? uiDuration(n, unit) : null;
  };
  const min = lower && render(lower.value), max = upper && render(upper.value);
  if (min === null || max === null) return null;
  if (lower && upper && min && max) {
    if (lower.value === upper.value) return min;
    return uiJoin(lower.inclusive ? '≥' : '>', min, ' · ', upper.inclusive ? '≤' : '<', max);
  }
  if (min && lower) return uiJoin(lower.inclusive ? '≥' : '>', min);
  if (max && upper) return uiJoin(upper.inclusive ? '≤' : '<', max);
  return null;
}

function reviewedAttribute(fact: StandardizedProductFact): UiText | null {
  if (fact.valueType !== 'text' || typeof fact.value !== 'string' || fact.value.length > 100) return null;
  const text = fact.value.trim().toLowerCase().replace(/\.$/, '');
  if (fact.kind === 'feature' && fact.sourceType === 'OTHER') {
    switch (text) {
      case 'split loan': case 'split loans available': case 'ability to split loan': return uiLabel('Split loan');
      case 'lmi available': return uiLabel('Lenders mortgage insurance');
      case 'ability to top up': return uiLabel('Loan top-up');
      case 'no monthly account keeping fees': return uiLabel('No monthly account keeping fee');
      case 'no account keeping fee': return uiLabel('No account keeping fee');
      case 'flexible repayments - weekly, fortnightly or monthly':
        return uiJoin('Flexible repayments', ' · ', 'Weekly, fortnightly or monthly');
    }
  }
  if (fact.kind === 'eligibility' && fact.sourceType === 'OTHER') {
    if (/^(?:you must be or become a (?:bcu|p&n) bank member|must be a member of the credit union)$/.test(text)) return uiLabel('Membership required');
    if (text === 'meets our lending eligibility criteria') return uiLabel('Lending criteria');
  }
  if (fact.kind === 'eligibility' && fact.sourceType === 'EMPLOYMENT_STATUS') {
    if (text === 'employed') return uiLabel('Employed');
    if (text === 'applicants must be a payg employee') return uiLabel('PAYG employee');
  }
  return null;
}

export function uiStandardizedProductFact(fact: StandardizedProductFact): ProductPresentationFact {
  const leaf = fact.canonicalKey.split(/[.:/]/).at(-1);
  const fallback = humanizeEnum(
    fact.sourceType?.toUpperCase() !== 'OTHER' ? fact.sourceType ?? leaf : leaf,
  );
  const categoryLabel = fact.kind === 'fee'
    ? uiFeeTypeLabel(fact.fee?.category ?? fact.sourceType ?? leaf?.toUpperCase())
    : null;
  const label = uiStandardizedFactLabel(fact, fallback, { categoryLabel });

  const interval = publishedInterval(fact);
  const reviewed = interval ?? reviewedAttribute(fact);
  let value: UiText;
  if (fact.evidenceState === 'unverified') {
    value = uiLabel('Unknown');
  } else if (reviewed) {
    value = reviewed;
  } else if (fact.kind === 'fee' && fact.fee) {
    value = standardizedFeeValue(fact);
  } else if (fact.enumValues?.length) {
    value = uiStandardizedEnumList(fact.enumValues, fact.enumCombinator === 'all' ? 'and' : 'or', humanizeEnum);
  } else if (fact.range && (fact.range.min !== undefined || fact.range.max !== undefined)) {
    value = standardizedRangeValue(fact);
  } else if (fact.presenceOnly) {
    value = fact.kind === 'feature' || fact.kind === 'bundle'
      ? uiLabel(fact.condition?.trim() || fact.conditionStatus === 'conditional' ? 'Conditions apply' : 'Included')
      : uiLabel('Required');
  } else if (fact.valueType === 'boolean' || typeof fact.value === 'boolean') {
    value = uiLabel(fact.value === true ? 'Yes' : fact.value === false ? 'No' : 'Unknown');
  } else if (fact.valueType === 'duration' && typeof fact.value === 'string') {
    value = isoDurationText(fact.value) ?? standardizedScalarValue(fact.value, fact.unit);
  } else if (fact.value !== undefined) {
    const currency = fact.unit && /^[A-Z]{3}$/.test(fact.unit) ? fact.unit : undefined;
    value = (fact.kind === 'feature' && typeof fact.value === 'string' ? reviewedFeatureValues(fact.value) : null)
      ?? standardizedScalarValue(fact.value, fact.unit, currency);
  } else if (fact.kind === 'feature' || fact.kind === 'bundle') {
    value = uiLabel(fact.condition?.trim() || fact.conditionStatus === 'conditional' ? 'Conditions apply' : 'Included');
  } else {
    value = uiLabel('Unknown');
  }

  const conditionsUnverified = Boolean(
    fact.condition?.trim() ||
    fact.conditionStatus === 'conditional' ||
    fact.conditionStatus === 'unparsed' ||
    fact.evidenceState !== 'observed' ||
    (fact.kind === 'fee' && fact.labelStatus === 'unreviewed'),
  );
  const scope = [
    ...(fact.scope?.appliesTo?.map(humanizeEnum) ?? []),
    ...(fact.applicantRole === 'alternative' ? [uiLabel('Alternative')] : []),
  ];
  const indices = fact.scope?.rateIndices;
  let rateReferences: UiText | undefined;
  if (interval && indices?.length && fact.evidenceState !== 'unverified') {
    rateReferences = uiJoin('Rate references', ' · ', uiCount(indices[0]));
    for (const index of indices.slice(1, 8)) rateReferences = uiJoin(rateReferences, ', ', uiCount(index));
    if (indices.length > 8) rateReferences = uiJoin(rateReferences, ' ', '+', uiCount(indices.length - 8));
  }

  return {
    standardizedFact: fact,
    rateReferences,
    label,
    value,
    reference: uiIdentifier(fact.id),
    conditions: conditionsUnverified ? 'source-review-required' : 'none',
    conditionsUnverified,
    scope,
  };
}

export function uiNormalizedProductFact(fact: NormalizedProductFact): ProductPresentationFact {
  const lower = fact.minValue, upper = fact.maxValue;
  const declaredWithoutValue = (fact.kind === 'feature' || fact.kind === 'bundle') && fact.value === undefined && lower === undefined
    && upper === undefined && !fact.cadence && fact.evidenceState !== 'unknown' && fact.evidenceState !== 'conflicting';
  const render = (field: 'value' | 'minValue' | 'maxValue') => {
    const raw = fact[field];
    if (fact.valueType === 'decimal') return uiExactFactDecimal(fact, field);
    return (fact.kind === 'feature' && typeof raw === 'string' ? reviewedFeatureValues(raw) : null) ?? factValue(raw, fact.unit);
  };
  const value = fact.evidenceState === 'unknown' ? uiLabel('Unknown') : fact.evidenceState === 'conflicting' ? uiLabel('Conflicting')
    : declaredWithoutValue ? uiLabel(fact.condition?.trim() ? 'Conditions apply' : 'Included')
    : lower !== undefined && upper !== undefined ? uiJoin(render('minValue'), '–', render('maxValue'))
      : lower !== undefined ? uiJoin('≥', render('minValue')) : upper !== undefined ? uiJoin('≤', render('maxValue')) : render('value');
  // Same rule as uiDetailItem: an unreviewed text value is never shown; the code still establishes the feature or criterion.
  const code = (fact.sourceType ?? fact.canonicalKey.split(/[.:/]/).at(-1) ?? '').toUpperCase();
  const unreviewedValue = value === 'Unknown' && fact.evidenceState !== 'unknown' && lower === undefined && upper === undefined
    && typeof fact.value === 'string' && fact.value.trim() !== '' && !NON_ESTABLISHING_VALUE.test(fact.value.trim());
  const shownValue = unreviewedValue && fact.kind === 'feature' && code !== 'CASHBACK_OFFER' ? uiLabel('Conditions apply')
    : unreviewedValue && fact.kind === 'eligibility' && PRESENCE_ONLY_CODES.has(code) ? uiLabel('Required') : value;
  const conditionsUnverified = Boolean(fact.condition?.trim() || fact.evidenceState && fact.evidenceState !== 'observed') || shownValue !== value;
  const generic = humanizeEnum(fact.sourceType?.toUpperCase() !== 'OTHER' ? fact.sourceType ?? fact.canonicalKey.split(/[.:/]/).at(-1) : fact.canonicalKey.split(/[.:/]/).at(-1));
  const other = generic === 'Unknown' || fact.canonicalKey.split(/[.:/]/).at(-1)?.toLowerCase() === 'other';
  const label = fact.kind === 'fee' ? uiFeeTypeLabel(fact.sourceType) ?? uiFeeTypeLabel(fact.canonicalKey.split(/[.:/]/).at(-1)?.toUpperCase()) ?? uiLabel('Other fee')
    : other ? uiLabel(fact.kind === 'feature' ? 'Other feature' : 'Other criterion') : generic;
  return { sourceFact: fact, label,
    value: uiJoin(shownValue, fact.cadence ? uiJoin(' · ', uiCadence(fact.cadence)) : null), reference: uiIdentifier(fact.id),
    conditions: conditionsUnverified || declaredWithoutValue && fact.condition?.trim() ? 'source-review-required' : 'none', conditionsUnverified,
    scope: fact.appliesTo?.map(humanizeEnum) ?? [] };
}
function residencyValue(item: DetailItem): UiText | null {
  if (item.label !== 'RESIDENCY_STATUS') return null;
  // Missing additionalValue may carry a compact requirement in additionalInfo.
  // An unsupported value never falls back to a different info requirement.
  const source = item.value == null || item.value === '' ? item.info : item.value;
  if (typeof source !== 'string' || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(source)) return null;
  switch (source.trim().toLowerCase()) {
    case 'australian citizen':
    case 'australian citizens': return uiLabel('Australian citizen');
    case 'australian resident':
    case 'australian residents':
    case 'australian resident only':
    case 'australian residents only':
    case 'australian residents only.': return uiLabel('Australian resident');
    case 'permanent resident': return uiLabel('Permanent resident');
    case 'permanent australian resident':
    case 'australian permanent resident':
    case 'must be a permanent resident of australia':
    case 'must be a permanent resident of australia.': return uiLabel('Australian permanent resident');
    case 'australian citizen or australian permanent resident':
      return uiJoin('Australian citizen', ' ', 'or', ' ', 'Australian permanent resident');
    case 'an australian citizen or permanent resident':
    case 'australian citizen or permanent resident':
    case 'australian citizens or permanent residents':
    case 'australian citizen or permanent residency only':
    case 'australian citizen or premanent residency only':
      return uiJoin('Australian citizen', ' ', 'or', ' ', 'Permanent resident');
    case 'citizen or permanent resident':
      return uiJoin('Citizen', ' ', 'or', ' ', 'Permanent resident');
    case 'resident or citizen': return uiJoin('Resident', ' ', 'or', ' ', 'Citizen');
    case 'australian resident or citizen': return uiJoin('Australian resident', ' ', 'or', ' ', 'Citizen');
    case 'permanent australian residents or australian citizens':
      return uiJoin('Australian permanent resident', ' ', 'or', ' ', 'Australian citizen');
    default: return null;
  }
}
export function uiDetailItem(item: DetailItem, index: number, group: 'Fees' | 'Eligibility' | 'Features' | 'Constraints'): ProductPresentationFact {
  const codes: Readonly<Record<string, UiLabel>> = { MIN_AGE: 'Minimum age', MAX_AGE: 'Maximum age', MIN_LIMIT: 'Minimum limit', MAX_LIMIT: 'Maximum limit', MIN_BALANCE: 'Minimum balance', MAX_BALANCE: 'Maximum balance', OTHER: 'Other' };
  const names: Readonly<Record<string, UiLabel>> = { 'minimum age': 'Minimum age', 'maximum age': 'Maximum age', 'annual fee': 'Annual fee', 'monthly fee': 'Monthly fee' };
  const isOther = (item.label ?? '').toUpperCase() === 'OTHER';
  const controlled = isOther ? undefined : codes[item.label ?? ''] ?? names[(item.name ?? '').toLowerCase()];
  const category = group === 'Fees' ? uiFeeTypeLabel(item.label) ?? (item.label ? uiLabel('Other fee') : uiLabel('Unknown'))
    : isOther ? uiLabel(group === 'Features' ? 'Other feature' : 'Other criterion')
      : controlled ? uiLabel(controlled) : humanizeEnum(item.label);
  const feeName = group === 'Fees' ? uiPublishedFeeName(item) : null;
  const label = feeName && feeName !== 'Unknown' ? uiJoin(feeName,
    category && category !== 'Unknown' && feeName.trim().toLowerCase() !== category.trim().toLowerCase() ? uiJoin(' · ', category) : null) : category;
  const info = /^(?:Australian resident|Permanent resident)\.?$/i.exec(item.info?.trim() ?? '');
  const knownInfo = info ? uiLabel(/^Australian/i.test(info[0]) ? 'Australian resident' : 'Permanent resident') : null;
  const rejectedCashback = group === 'Features' && item.label === 'CASHBACK_OFFER'
    && typeof item.value === 'string' && item.value.length > CASHBACK_VALUE_MAX_LENGTH;
  const scalar = rejectedCashback ? null : descriptiveValue(item.value);
  const numeric = number(scalar);
  const residencyField = group === 'Eligibility' && item.label === 'RESIDENCY_STATUS';
  const residency = residencyField ? residencyValue(item) : null;
  const textLike = group === 'Eligibility' || group === 'Constraints';
  // The criterion code itself establishes the restriction. Wording beside it may narrow it, so it reads
  // Required with conditions unverified, never an unconditional Required.
  const scalarText = scalar ? isoDurationText(scalar) ?? (group === 'Features' ? reviewedFeatureValues(scalar) : null) ?? uiTextValue(scalar) : null;
  // A published value no reviewed rule can present. It is never shown, and never dropped silently either.
  const unreviewedValue = scalarText === 'Unknown' && numeric === null && !NON_ESTABLISHING_VALUE.test((scalar ?? '').trim());
  const presenceOnly = textLike && PRESENCE_ONLY_CODES.has((item.label ?? '').toUpperCase()) && (!detailValuePresent(item.value) || unreviewedValue);
  // The feature code itself says the feature is offered; an unreviewed value describes it, so it reads Conditions apply.
  // A monetary feature (cashback) never reads as an offer without a parsed amount.
  const featureWithUnreviewedValue = group === 'Features' && unreviewedValue && item.label !== 'CASHBACK_OFFER';
  const cashback = group === 'Features' ? cashbackRange(item) : null;
  // These published CDR constraint codes establish the unit. Older payloads
  // contain both ratios (0.8) and percentage numbers (98), like the rate DTO.
  const lvr = group === 'Constraints' && /^(?:MIN|MAX)_LVR$/.test(item.label ?? '');
  const lvrDecimals = (scalar?.split('.')[1] ?? '').replace(/0+$/, '').length;
  const lvrValue = lvr && scalar !== null && /^\s*\d+(?:\.\d+)?\s*$/.test(scalar)
    && numeric !== null && numeric >= 0 && numeric <= 100
    ? uiRate(toFraction(numeric), Math.max(2, Math.min(6, lvrDecimals - (numeric <= 1 ? 2 : 0)))) : uiLabel('Unknown');
  const value = group === 'Fees' ? uiFeeValue(item) : residencyField ? residency ?? uiLabel('Unknown') : lvr ? lvrValue : numeric !== null ? uiJoin(group === 'Constraints' && /^(?:MIN|MAX)_(?:LIMIT|BALANCE|AMOUNT)$/.test(item.label ?? '') ? uiMoney(numeric, Math.min(2, precision(numeric))) : uiNumber(numeric, precision(numeric)),
    ['Minimum age', 'Maximum age'].includes(controlled ?? '') ? uiJoin(' ', 'years') : null)
    : residency ?? cashback ?? (scalar?.toLowerCase() === 'false' || scalar?.toLowerCase() === 'true' ? uiLabel(scalar.toLowerCase() === 'true' ? 'Yes' : 'No') : group === 'Features' && item.value == null ? uiLabel(item.info?.trim() ? 'Conditions apply' : 'Included') : presenceOnly ? uiLabel('Required') : featureWithUnreviewedValue ? uiLabel('Conditions apply') : scalarText ?? uiLabel('Unknown'));
  const unresolvedInfo = Boolean(item.info?.trim() && !knownInfo);
  // Unclassified eligibility prose can describe the criterion itself, rather
  // than an extra condition on a published amount or limit.
  const conditionsUnverified = unresolvedInfo && (
    // A feature value never stands as unconditional while its published wording is unreviewed.
    group === 'Fees' || group === 'Features'
    || (lvr && lvrValue !== 'Unknown') || presenceOnly
  ) || unreviewedValue && (presenceOnly || featureWithUnreviewedValue);
  return { label: label || uiJoin(group, ' ', uiCount(index + 1)), value: uiJoin(value || uiLabel('Unknown'), knownInfo && knownInfo !== residency ? uiJoin(' · ', knownInfo) : null),
    reference: uiCount(index + 1),
    conditions: unresolvedInfo || feeName === 'Unknown' && !!item.name?.trim()
      || group === 'Eligibility' && item.label === 'RESIDENCY_STATUS' && !!scalar && !residency
      || numeric === null && group !== 'Fees' && !item.label ? 'source-review-required' : 'none',
    conditionsUnverified, scope: [] };
}
/** Reviewed names for common published feature values: wallets, payment networks, cards and alert channels. */
const REVIEWED_FEATURE_VALUES: Readonly<Record<string, UiLabel>> = {
  'apple pay': 'Apple Pay', 'google pay': 'Google Pay', 'samsung pay': 'Samsung Pay', 'garmin pay': 'Garmin Pay', 'fitbit pay': 'Fitbit Pay',
  'bpay': 'BPAY', 'payto': 'PayTo', 'osko': 'Osko', 'payid': 'PayID',
  'visa debit card': 'Visa Debit card', 'visa debit': 'Visa Debit card', 'mastercard debit card': 'Mastercard Debit card',
  'debit mastercard': 'Mastercard Debit card', 'debit card': 'Debit card', 'credit card': 'Credit card',
  'sms': 'SMS', 'email': 'Email', 'push notifications': 'Push notifications', 'alerts': 'Alerts',
};
/**
 * A list of reviewed values reads as that list; one unreviewed token leaves the whole value unknown.
 * Values joined by "or" are alternatives and keep "or"; a value mixing "and" with "or" stays unknown.
 */
function reviewedFeatureValues(scalar: string): UiText | null {
  if (scalar.length > 120 || /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/.test(scalar)) return null;
  const text = scalar.trim().replace(/\.$/, '');
  const alternatives = /\bor\b/i.test(text);
  if (alternatives && /\band\b|&/i.test(text)) return null;
  const tokens = text.split(/\s*(?:,|&|\/|\band\b|\bor\b)\s*/i).map(token => token.trim().toLowerCase()).filter(Boolean);
  const labels = tokens.map(token => Object.prototype.hasOwnProperty.call(REVIEWED_FEATURE_VALUES, token) ? REVIEWED_FEATURE_VALUES[token] : undefined);
  if (!labels.length || labels.some(label => !label)) return null;
  const distinct = [...new Set(labels as UiLabel[])];
  return uiJoin(...distinct.flatMap((label, i) => !i ? [uiLabel(label)]
    : [alternatives && i === distinct.length - 1 ? uiJoin(' ', 'or', ' ') : uiLabel(', '), uiLabel(label)]));
}
/** A published detail value is present unless it is empty or a "null"/"none" placeholder. */
export function detailValuePresent(value: unknown): boolean {
  if (value == null) return false;
  const text = String(value).trim().toLowerCase();
  return text !== '' && text !== 'null' && text !== 'none';
}
function uiTextValue(scalar: string): UiText {
  const label = humanizeEnum(scalar);
  // A code-like value with no reviewed label would otherwise render as the raw source token.
  const unreviewedCode = label === scalar.trim() && /^[A-Z][A-Z0-9_]*$/.test(label);
  return label !== 'Unknown' && label !== '' && !unreviewedCode ? label : uiLabel('Unknown');
}
