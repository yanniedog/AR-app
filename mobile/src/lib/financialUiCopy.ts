import { hasBalanceScope, balanceScopeForRow, verifiedBalanceScope, type BalanceBoundKind } from '../data/balanceScopeEvidence';
import { rowRepaymentType } from '../data/mortgageFacets';
import type { ConditionalRateFact, ConditionalRatePresentation } from '../data/rateConditionalFacts';
import type { EvidenceFact, EvidencePresentation } from '../data/displayEvidenceFacts';
import type { NumericConditionBoundary, PublishedNumericConditionFact } from '../data/scopedFinancialConditionFacts';
import { advertisedTermMonths, isPublishedFixedRate } from '../data/calc';
import { formatMoneyShort, formatTerm, parseBalanceBounds } from '../data/format';
import { lvrRangeForRow } from '../data/lvrRange';
import type { RateRow } from '../types';
import type { SelectedTargetConstraint } from './selectedTargetConstraints';
import type { AccessAssessment, AccessCategory } from '../data/access';
import { uiCount, uiDate, uiDecimal, uiDuration, uiJoin, uiLabel, uiMoney, uiPercentage, uiProviderName, uiRate, type UiLabel, type UiText } from './uiCopy';

export interface FinancialFactRow { readonly label: UiLabel; readonly value: UiText }
const ACCESS_LABELS: Readonly<Record<AccessCategory, UiLabel>> = {
  staff: 'Staff', occupation: 'Occupation', membership: 'Membership', business: 'Business / SMSF', student: 'Students',
  'first-home': 'First-home buyers', youth: 'Youth', pension: 'Pensioners', geographic: 'Region', package: 'Package / existing customers', channel: 'Application channel',
};
export function uiAccessBadge(model: Pick<AccessAssessment, 'categories' | 'restricted' | 'verify'>): UiText {
  if (!model.restricted && !model.verify) return uiLabel('');
  return uiJoin(...model.categories.flatMap((category, index) => index ? [uiLabel(' / '), uiLabel(ACCESS_LABELS[category] ?? 'Unknown')] : [uiLabel(ACCESS_LABELS[category] ?? 'Unknown')]),
    model.categories.length ? uiLabel(' · ') : null, 'Eligibility unverified');
}
export function uiTargetConstraint(model: SelectedTargetConstraint): UiText {
  if (model.status === 'unverified-balance') return uiLabel('Balance unverified');
  return uiLabel(model.status === 'outside-lvr' ? model.basis === 'source-condition' ? 'Outside published LVR' : 'Outside listed LVR tier'
    : model.status === 'outside-balance' ? model.basis === 'source-condition' ? 'Outside published balance' : 'Outside listed balance tier'
      : 'Eligibility unverified');
}

export function uiConditionalRateFact(fact: ConditionalRateFact): UiText {
  switch (fact.kind) {
    case 'rate-kind': return uiLabel(fact.value === 'bonus' ? 'Bonus rate' : 'Introductory');
    case 'bonus-conditions': return uiLabel('Conditions required');
    case 'intro-period': return uiJoin('Introductory period', ': ', fact.state === 'known' ? uiDuration(fact.months, 'months') : uiLabel('Unknown'));
    case 'ongoing-rate': return uiJoin('Ongoing rate', ': ', fact.state === 'known' ? uiRate(fact.fraction) : uiLabel('Unknown'));
  }
}
export function uiConditionalRateFacts(model: ConditionalRatePresentation): UiText {
  return uiJoin(...model.facts.flatMap((fact, index) => index ? [uiLabel(' · '), uiConditionalRateFact(fact)] : [uiConditionalRateFact(fact)]));
}
export function uiEvidenceStatus(model: EvidencePresentation): UiText {
  switch (model.kind) {
    case 'current': return uiLabel(model.observedToday ? 'Today' : 'Verified');
    case 'partial': return uiLabel('Partial');
    case 'saved': return uiLabel('Cached');
    case 'overdue': return uiLabel('Update overdue');
    case 'sample': return uiLabel('Sample data');
    case 'offline': return uiLabel('Offline');
    case 'unavailable': return uiLabel('Unavailable');
    case 'loading': return uiLabel('Loading');
  }
}
export function uiEvidenceFact(fact: EvidenceFact): FinancialFactRow {
  switch (fact.kind) {
    case 'source': return { label: 'Source', value: uiLabel(fact.value === 'remote' ? 'Verified' : fact.value === 'cache' ? 'Cached' : 'Sample data') };
    case 'observed': return { label: 'Observed', value: fact.state === 'known' ? uiDate(fact.day) : uiLabel('Unknown') };
    case 'coverage': return { label: 'Coverage', value: uiLabel(fact.value === 'complete' ? 'Complete' : fact.value === 'partial' ? 'Partial' : 'Unknown') };
    case 'providers-attempted': return { label: 'Providers attempted', value: fact.state === 'known' ? uiCount(fact.count) : uiLabel('Unknown') };
    case 'providers-succeeded': return { label: 'Providers succeeded', value: fact.state === 'known' ? uiCount(fact.count) : uiLabel('Unknown') };
    case 'providers-partial': return { label: 'Partial providers', value: fact.state === 'known' ? uiCount(fact.count) : uiLabel('Unknown') };
    case 'providers-failed': return { label: 'Failed providers', value: fact.state === 'known' ? uiCount(fact.count) : uiLabel('Unknown') };
    case 'provider-issue': return { label: 'Bank', value: uiJoin(uiProviderName({ provider: fact.provider }), ' · ', uiLabel(fact.state === 'partial' ? 'Partial' : fact.state === 'failed' ? 'Failed' : 'Unknown')) };
    case 'coverage-limitations': return { label: 'Coverage limitations', value: uiCount(fact.count) };
    case 'asset-status': return { label: 'Data', value: uiLabel(fact.value === 'live' ? 'Live' : fact.value === 'cached' ? 'Cached' : fact.value === 'sample' ? 'Sample data' : fact.value === 'partial' ? 'Partial' : fact.value === 'loading' ? 'Loading' : fact.value === 'error' ? 'Error' : 'Unavailable') };
    case 'connection': return { label: 'Connection', value: uiLabel(fact.value === 'offline' ? 'Offline' : 'Online') };
    case 'update-deadline': return { label: 'Update deadline', value: fact.state === 'known' ? uiDate(fact.utc) : uiLabel('Unknown') };
  }
}

function numberDigits(value: number): number { return Math.min(6, (String(value).split('.')[1] ?? '').length); }
function boundValue(value: number, unit: 'percent' | 'AUD' | 'months', compactMoney: boolean): UiText {
  return unit === 'percent' ? uiPercentage(value)
    : unit === 'AUD' ? (compactMoney ? formatMoneyShort(value) : uiMoney(value, numberDigits(value))) : uiDuration(value, 'months');
}
function numericRange(lower: NumericConditionBoundary, upper: NumericConditionBoundary, unit: 'percent' | 'AUD' | 'months', compactMoney = false): UiText {
  if (unit === 'AUD' && !parseBalanceBounds(
    lower.state === 'known' ? lower.value : null,
    upper.state === 'known' ? upper.value : null,
  )) return uiLabel('Unverified');
  // A ratio cannot fall below zero: an inclusive 0% floor states only the cap.
  if (unit === 'percent' && lower.state === 'known' && lower.value === 0 && lower.inclusive && upper.state === 'known' && upper.value > 0) {
    return uiJoin(upper.inclusive ? '≤' : '<', boundValue(upper.value, unit, compactMoney));
  }
  if (lower.state === 'known' && upper.state === 'known') {
    if (lower.value === upper.value && lower.inclusive && upper.inclusive) return boundValue(lower.value, unit, compactMoney);
    return uiJoin(lower.inclusive ? '' : '>', boundValue(lower.value, unit, compactMoney), '–', upper.inclusive ? '' : '<', boundValue(upper.value, unit, compactMoney));
  }
  if (lower.state === 'known') return uiJoin(lower.inclusive ? '≥' : '>', boundValue(lower.value, unit, compactMoney));
  if (upper.state === 'known') return uiJoin(upper.inclusive ? '≤' : '<', boundValue(upper.value, unit, compactMoney));
  return uiLabel('Unknown');
}
export function uiConditionRange(fact: PublishedNumericConditionFact, compactMoney = false): UiText {
  return numericRange(fact.lower, fact.upper, fact.unit, compactMoney);
}
export function uiConditionFact(fact: PublishedNumericConditionFact): FinancialFactRow {
  const label: UiLabel = fact.kind === 'published-lvr-range' ? 'LVR'
    : fact.kind === 'published-balance-range' ? fact.subject === 'loan-amount' ? 'Loan amount' : fact.subject === 'borrowing-amount' ? 'Borrowing amount' : fact.subject === 'deposit-balance' ? 'Deposit balance' : 'Balance'
      : fact.subject === 'fixed-term' ? 'Fixed term' : fact.subject === 'loan-term' ? 'Loan term' : fact.subject === 'deposit-term' ? 'Deposit term' : 'Term';
  return { label, value: uiConditionRange(fact) };
}
export function uiConditionTag(fact: PublishedNumericConditionFact): UiText {
  const row = uiConditionFact(fact); return uiJoin(row.label, ' ', row.value);
}
export function uiListedLvrRange(row: Pick<RateRow, 'lvr_tier' | 'lvr_min' | 'lvr_min_inclusive' | 'lvr_max' | 'lvr_max_inclusive'>): UiText {
  const hasNumericLvr = typeof row.lvr_min === 'number' || typeof row.lvr_max === 'number';
  const value = row.lvr_tier?.trim() ?? '';
  // Keep malformed percent placement out of structured display facts when falling back to string tier.
  if (!hasNumericLvr && /%(?!\s*(?:[-–_]|$))/.test(value)) return uiLabel('Unverified');
  const range = lvrRangeForRow(row);
  if (!range) return uiLabel('Unverified');
  return numericRange(range.lo > 0 ? { state: 'known', value: range.lo, inclusive: range.inclusive } : { state: 'unspecified' },
    Number.isFinite(range.hi) ? { state: 'known', value: range.hi, inclusive: range.hiInclusive !== false } : { state: 'unspecified' }, 'percent');
}
export function uiListedLvr(row: Pick<RateRow, 'lvr_tier' | 'lvr_min' | 'lvr_min_inclusive' | 'lvr_max' | 'lvr_max_inclusive'>): UiText { return uiJoin('Listed LVR', ' ', uiListedLvrRange(row)); }
export function uiPublishedTerm(row: RateRow): UiText { const months = advertisedTermMonths(row); return months === null ? formatTerm(row) || uiJoin('Term', ' ', 'Unknown') : uiDuration(months, 'months'); }
export function uiRateStructure(row: RateRow): UiText {
  const value = (row.rate_structure ?? row.ribbon_rate_structure ?? row.rate_type ?? '').toLowerCase().trim();
  return uiLabel(value === 'fixed' ? 'Fixed' : value === 'variable' ? 'Variable' : value === 'base' ? 'Ongoing' : value === 'bonus' ? 'Bonus rate' : ['intro', 'introductory'].includes(value) ? 'Introductory' : 'Unknown');
}
/** A structured ribbon is authoritative; older Mortgage rows can instead publish a qualified rate type. */
export function uiMortgageStructure(row: RateRow): UiText {
  const structure = uiRateStructure(row);
  if (structure !== 'Unknown' || row.ribbon_rate_structure?.trim()) return structure;
  const type = row.rate_type?.trim() ?? '';
  if (/^fixed\b/i.test(type) && isPublishedFixedRate(row)) return uiLabel('Fixed');
  return /^variable\b/i.test(type) ? uiLabel('Variable') : structure;
}
export function uiRepayment(row: RateRow): UiText {
  const value = (rowRepaymentType(row) ?? '').toUpperCase();
  return uiLabel(['PI', 'P&I', 'PRINCIPAL_AND_INTEREST', 'PRINCIPAL_INTEREST'].includes(value) ? 'Principal & interest'
    : ['IO', 'INTEREST_ONLY'].includes(value) ? 'Interest only' : 'Unknown');
}
export function uiLoanPurpose(row: Pick<RateRow, 'loan_purpose' | 'security_purpose'>): UiText {
  const value = (row.loan_purpose ?? row.security_purpose ?? '').trim().toUpperCase();
  return uiLabel(['OO', 'OWNER_OCCUPIED', 'OWNER_OCCUPIER'].includes(value) ? 'Owner occupied' : ['INV', 'INVESTOR', 'INVESTMENT'].includes(value) ? 'Investor' : value === 'UNCONSTRAINED' ? 'Unspecified purpose' : value === 'OTHER' ? 'Other purpose' : 'Unknown');
}
function sourceEndpoint(raw: string | null | undefined, kind: BalanceBoundKind | undefined, lower: boolean): UiText {
  if (kind === 'open' && raw === null) return uiLabel(lower ? 'No lower limit' : 'No upper limit');
  if (typeof raw !== 'string' || !/^\d+(?:\.\d+)?$/.test(raw)) return uiLabel('Unverified');
  if (kind === 'inclusive') return uiJoin(lower ? '≥' : '≤', uiDecimal(raw));
  if (kind === 'exclusive') return uiJoin(lower ? '>' : '<', uiDecimal(raw));
  return uiJoin(lower ? 'Minimum balance' : 'Maximum balance', ' ', uiDecimal(raw), ' · ', 'Unverified');
}

export function balanceScopeFacts(row: RateRow): FinancialFactRow[] {
  const scope = balanceScopeForRow(row);
  if (scope === undefined) return [];
  const range = (low: UiText, high: UiText) => uiJoin(low, ' · ', high);
  return [
    { label: row.balance_scope_evidence === undefined ? 'Listed balance' : 'CDR balance', value: scope?.cdr ? range(sourceEndpoint(scope.cdr.minimum, scope.cdr.minimumKind, true),
      sourceEndpoint(scope.cdr.maximum, scope.cdr.maximumKind, false)) : uiLabel('Unverified') },
    { label: 'Bank brochure balance', value: scope?.retail ? range(sourceEndpoint(scope.retail.minimum, 'inclusive', true),
      sourceEndpoint(scope.retail.maximum, scope.retail.maximumKind, false)) : uiLabel('Unverified') },
    { label: 'Balance scope', value: uiLabel(verifiedBalanceScope(row) ? 'Verified' : 'Unverified') },
  ];
}

export function uiBalanceTier(row: RateRow): UiText {
  if (hasBalanceScope(row)) return verifiedBalanceScope(row)
    ? balanceScopeFacts(row)[0].value : uiJoin('Balance', ' ', 'Unverified');
  const parse = (value: RateRow['balance_min']): NumericConditionBoundary => value !== undefined && String(value).trim() !== '' && /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(String(value).trim()) && Number.isFinite(Number(value))
    ? { state: 'known', value: Number(value), inclusive: true } : { state: 'unspecified' };
  const lower = parse(row.balance_min), upper = parse(row.balance_max);
  if ((row.balance_min && lower.state !== 'known') || (row.balance_max && upper.state !== 'known') ||
    (lower.state === 'known' && upper.state === 'known' && lower.value > upper.value)) return uiJoin('Balance', ' ', 'Unverified');
  return uiJoin('Balance', ' ', numericRange(lower, upper, 'AUD'));
}
