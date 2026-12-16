import type { ProductDetail, RateRow } from '../types';
import { toFraction } from './rateNumbers';
import { advertisedTermMonths } from './calc';
import { isBroadlyAvailable, isConditionalDepositRate, isNonStandard } from './rateClassification';
import { getSuitabilityAllowed } from './suitabilityGate';
import { mandatoryEligibleRows } from './eligibilityGate';
import { uiDate, uiJoin, uiLabel, uiNumber, uiOpaqueEnum, uiRate, uiPercentageDigits, type UiLabel, type UiText } from '../lib/uiCopy';

export { toFraction, effectiveRate, effectiveFraction, ratePercentValue, bpsBetween, isoDurationMonths } from './rateNumbers';
export { isNonStandard, isConditionalDepositRate, isBroadlyAvailable } from './rateClassification';

/** Format a fraction (0.0634) or percent (6.34) as an en-AU percentage string ("6.34%"). */
export function formatRate(rate: string | number | null | undefined, digits = 2): UiText {
  const f = toFraction(rate);
  return f === null ? uiLabel('—') : uiRate(f, digits);
}

/**
 * Format an already-ranked rate fraction as a percent.
 * Unlike {@link formatRate}/{@link toFraction}, a published 0% ranks as 0 and
 * must render as "0.00%" rather than the missing-rate em dash.
 */
export function formatRankedFraction(fraction: number | null | undefined, digits = 2): UiText {
  return fraction === null || fraction === undefined || !isFinite(fraction) ? uiLabel('—') : uiRate(fraction, digits);
}

/** Percent digits only (no suffix) — chart axis labels. */
export function formatRateDigits(rate: string | number | null | undefined, _digits = 2): UiText {
  const f = toFraction(rate);
  return f === null ? uiLabel('—') : uiPercentageDigits(f * 100);
}

const ENUM_LABEL_OVERRIDES: Readonly<Record<string, UiLabel>> = {
  OFFSET: 'Offset account',
  EXTRA_REPAYMENTS: 'Early / extra repayments',
  REDRAW: 'Redraw facility',
  GUARANTOR: 'Guarantor option',
  CASHBACK_OFFER: 'Cashback offer',
  NPP_PAYID: 'PayID',
  UNLIMITED_TXNS: 'Unlimited transactions',
  FREE_TXNS: 'Free transactions',
  BILL_PAYMENT: 'Bill payment',
  CARD_ACCESS: 'Card access',
  DIGITAL_BANKING: 'Digital banking',
  OVERDRAFT: 'Overdraft',
  BUSINESS: 'Business applicants',
  EMPLOYMENT_STATUS: 'Employment status',
  MIN_INCOME: 'Minimum income',
  NATURAL_PERSON: 'Individual applicants',
  PENSION_RECIPIENT: 'Pension recipients',
  RESIDENCY_STATUS: 'Residency status',
  STUDENT: 'Students',
  NPP_ENABLED: 'NPP payments',
  NOTIFICATIONS: 'Notifications',
  DIGITAL_WALLET: 'Digital wallet',
  FRAUD_PROTECTION: 'Fraud protection',
  RELATIONSHIP_MANAGEMENT: 'Relationship management',
  COMPLEMENTARY_PRODUCT_DISCOUNTS: 'Complementary product discounts',
  ADDITIONAL_CARDS: 'Additional cards',
  LOYALTY_PROGRAM: 'Loyalty program',
  BONUS_REWARDS: 'Bonus rewards',
  FUNDS_AVAILABLE_AFTER: 'Funds availability',
  INTEREST_FREE: 'Interest free',
  INTEREST_FREE_TRANSFERS: 'Interest free transfers',
  BALANCE_TRANSFERS: 'Balance transfers',
  INSURANCE: 'Insurance',
  INSTALMENT_PLAN: 'Instalment plan',
  DONATE_INTEREST: 'Donate interest',
  FREE_TXNS_ALLOWANCE: 'Free transactions allowance',
  OPENING_BALANCE: 'Opening balance',
  STAFF: 'Staff applicants',
  MIN_TURNOVER: 'Minimum turnover',
  // This code occurs in both loan-purpose and repayment fields. It does not
  // establish customer eligibility or a particular purpose/repayment method.
  UNCONSTRAINED: 'Unspecified',
  PRINCIPAL_AND_INTEREST: 'Principal & interest', PRINCIPAL_INTEREST: 'Principal & interest', PI: 'Principal & interest', 'P&I': 'Principal & interest',
  INTEREST_ONLY: 'Interest only', IO: 'Interest only',
  OWNER_OCCUPIED: 'Owner occupied', OWNER_OCCUPIER: 'Owner occupied', OO: 'Owner occupied',
  INVESTOR: 'Investor', INVESTMENT: 'Investor', INV: 'Investor',
  VARIABLE: 'Variable', FIXED: 'Fixed', BASE: 'Ongoing', BONUS: 'Bonus rate', INTRO: 'Introductory', INTRODUCTORY: 'Introductory',
  BUNDLE_DISCOUNT_FIXED: 'Fixed · bundle', BUNDLE_DISCOUNT_VARIABLE: 'Variable · bundle',
  QUARTERLY: 'Paid quarterly', SEMI_ANNUALLY: 'Paid semi-annually',
  FORTNIGHTLY: 'Paid fortnightly', FOUR_WEEKLY: 'Paid every 4 weeks', FORTNIGHTLY_OR_MONTHLY: 'Fortnightly or monthly',
  ONLINE: 'Online', MONTHLY: 'Monthly', AT_MATURITY: 'at maturity', LVR: 'LVR', TD: 'TD',
  SAVINGS: 'Savings', STANDARD: 'Standard', ANNUALLY: 'Annually', BASIC: 'Basic',
  MIN_AGE: 'Minimum age', MAX_AGE: 'Maximum age', MIN_BALANCE: 'Minimum balance', MAX_BALANCE: 'Maximum balance',
  MIN_LVR: 'Minimum LVR', MAX_LVR: 'Maximum LVR', MIN_TERM: 'Minimum term', MAX_TERM: 'Maximum term',
  MIN_LIMIT: 'Minimum limit', MAX_LIMIT: 'Maximum limit',
};

/** Humanize a CDR enum like "PRINCIPAL_AND_INTEREST" -> "Principal & interest". */
export function humanizeEnum(value: string | number | null | undefined): UiText {
  if (value === null || value === undefined || value === '') return uiLabel('');
  const raw = String(value).trim();
  if (!raw) return uiLabel('');
  const override = ENUM_LABEL_OVERRIDES[raw.toUpperCase()];
  return override ? uiLabel(override) : uiOpaqueEnum(raw);
}

/** Case-insensitive sort by display label (defaults to humanizeEnum). */
export function sortByDisplayLabel(
  values: string[],
  labelOf: (value: string) => string = humanizeEnum,
): string[] {
  return [...values].sort((a, b) => {
    const byLabel = labelOf(a).localeCompare(labelOf(b), undefined, {
      sensitivity: 'base',
      numeric: true,
    });
    return byLabel !== 0 ? byLabel : a.localeCompare(b, undefined, { sensitivity: 'base' });
  });
}

type Amount = string | number | null | undefined;

function absent(value: Amount): boolean {
  return value == null || value === '';
}

/** Do not turn an invalid or inexact upper bound into an open-ended offer. */
function depositAmount(value: Amount): number | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const token = String(value).trim();
  if (token.length > 260 || !/^(?:\d+(?:\.\d+)?|\.\d+)$/u.test(token)) return null;
  const [whole, fraction = ''] = token.split('.');
  const digits = fraction.replace(/0+$/u, '');
  const canonical = (whole!.replace(/^0+/u, '') || '0') + (digits ? '.' + digits : '');
  const amount = Number(token);
  // The formatter admits at most six fractional places. Require a decimal
  // round trip before comparing bounds, including large finite cent values.
  if (digits.length > 6 || amount > Number.MAX_SAFE_INTEGER || String(amount) !== canonical) return null;
  return amount;
}

export function formatMoneyShort(value: Amount): UiText {
  if (absent(value)) return uiLabel('');
  const amount = depositAmount(value);
  if (amount === null) return uiLabel('Unverified');
  // Never round an eligibility threshold up to the next dollar or thousand.
  // Use compact units only when they express the original amount exactly.
  if (Number.isInteger(amount) && amount >= 1_000 && amount <= Number.MAX_SAFE_INTEGER / 100) {
    const millions = amount >= 1_000_000 && amount % 1_000 === 0;
    const scaled = amount / (millions ? 1_000_000 : 1_000);
    const digits = (String(scaled).split('.')[1] ?? '').length;
    return uiJoin('$', uiNumber(scaled, digits), millions ? 'm' : 'k');
  }
  const digits = (String(amount).split('.')[1] ?? '').length;
  return uiJoin('$', uiNumber(amount, digits ? Math.max(2, digits) : 0));
}

export function parseBalanceBounds(min: Amount, max: Amount): { lo: number | null; hi: number | null } | null {
  const lo = depositAmount(min);
  const hi = depositAmount(max);
  if ((!absent(min) && lo === null) || (!absent(max) && hi === null)
    || (lo !== null && hi !== null && lo > hi)) return null;
  return { lo, hi };
}

export function formatBalanceRange(min: Amount, max: Amount, mode: 'normal' | 'compact' = 'normal'): UiText {
  const range = parseBalanceBounds(min, max);
  if (!range) return uiLabel('Unverified');
  const { lo, hi } = range;
  if (lo === null && hi === null) return uiLabel(mode === 'compact' ? 'Unknown' : '');
  if (lo !== null && hi !== null) return uiJoin(formatMoneyShort(lo), '–', formatMoneyShort(hi));
  if (mode === 'compact') return lo !== null ? uiJoin('≥', formatMoneyShort(lo)) : uiJoin('≤', formatMoneyShort(hi));
  if (lo !== null) return uiJoin(formatMoneyShort(lo), '+');
  return uiJoin('Up to', ' ', formatMoneyShort(hi));
}

export function formatTerm(row: RateRow): UiText {
  const dayTerm = /^P(\d+)D$/.exec(row.term ?? '');
  if (dayTerm && Number.isSafeInteger(Number(dayTerm[1])) && Number(dayTerm[1]) > 0) {
    const days = Number(dayTerm[1]);
    return uiJoin(uiNumber(days), ' ', days === 1 ? 'day' : 'days');
  }
  const months = advertisedTermMonths(row);
  if (months !== null && months > 0) {
    if (months % 12 === 0) {
      const years = months / 12;
      return uiJoin(uiNumber(years), ' ', years > 1 ? 'yrs' : 'yr');
    }
    return uiJoin(uiNumber(months, Math.min(6, (String(months).split('.')[1] ?? '').length)), ' ', 'mo');
  }
  return uiLabel('');
}

export function visibleAccountRows(
  rows: RateRow[],
  includeNonStandard = false,
  detailsProducts?: Record<string, ProductDetail> | null,
  suitabilityAllowed: ReadonlySet<string> | null = getSuitabilityAllowed(),
): RateRow[] {
  rows = mandatoryEligibleRows(rows);
  if (includeNonStandard) return rows;
  // Prefer the one-shot post-ingest index so Browse/Home/Search stay O(1) after
  // details warm. Fall back to per-row assessAccess before the index exists.
  if (suitabilityAllowed) {
    // The suitability index is product-key based. Recheck row-level rate
    // restrictions so an allowed sibling cannot admit a non-standard or
    // conditional variant of the same product.
    return rows.filter(
      (row) => suitabilityAllowed.has(row.product_key) && !isNonStandard(row) && !isConditionalDepositRate(row),
    );
  }
  return rows.filter((row) => isBroadlyAvailable(row, detailsProducts?.[row.product_key] ?? null));
}

/** Short, friendly "Updated 3 days ago" / "Updated today". */
export function relativeDate(iso: string | null | undefined): UiText {
  if (!iso) return uiLabel('');
  const then = new Date(iso).getTime();
  if (isNaN(then)) return uiLabel('');
  const days = Math.floor((Date.now() - then) / 86_400_000);
  if (days <= 0) return uiLabel('today');
  if (days === 1) return uiLabel('yesterday');
  if (days < 30) return uiJoin(uiNumber(days), ' ', 'days ago');
  const months = Math.round(days / 30);
  if (months < 12) return uiJoin(uiNumber(months), ' ', 'mo ago');
  return uiJoin(uiNumber(Math.round(months / 12)), ' ', 'yr ago');
}

export function formatRunDate(iso: string | null | undefined): UiText {
  return iso ? uiDate(iso) : uiLabel('');
}

/**
 * Calendar-day-safe label for an observed rate change.
 * Recent observations are relative; older ones use an exact date.
 */
export function formatRateChangeDate(
  iso: string | null | undefined,
  now: Date = new Date(),
): UiText {
  const ymd = String(iso || '').slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  if (!match || uiDate(ymd) === 'Unknown') return uiLabel('');
  const observedDay = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.floor((today - observedDay) / 86_400_000);
  if (days <= 0) return uiLabel('today');
  if (days === 1) return uiLabel('yesterday');
  if (days < 7) return uiJoin(uiNumber(days), ' ', 'days ago');
  return uiDate(ymd);
}
