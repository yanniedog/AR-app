import { hasBalanceScope, sourcedBalanceMatch, verifiedBalanceScope } from '../data/balanceScopeEvidence';
import { calculatorAmount, computeLvr, MAX_CALCULATOR_DEPOSIT_AMOUNT } from '../data/calc';
import { lvrRangeContains, parseLvrRange } from '../data/lvrRange';
import { scopedRateConditions, type RateConditionContext } from '../data/rateConditions';
import { scopedFinancialConditionFacts, type NumericConditionBoundary } from '../data/scopedFinancialConditionFacts';
import { isScenarioResolvedPublicRow, sourceRowForPublicRow } from '../data/publicRateIntegration';
import type { UserRateScenario } from '../data/userRateScenario';
import type { RateRow, SectionKey } from '../types';
import type { UiLabel } from './uiCopy';

export interface SelectedTargetConstraint {
  status: 'outside-lvr' | 'outside-balance' | 'unverified-balance' | 'not-contradicted' | 'unverified';
  basis: 'source-condition' | 'listed-tier' | 'unknown';
  /** Absence of a numeric contradiction is never an eligibility decision. */
  eligibility: 'unverified';
}

function within(value: number, lower: NumericConditionBoundary, upper: NumericConditionBoundary): boolean {
  return (lower.state === 'unspecified' || (lower.inclusive ? value >= lower.value : value > lower.value))
    && (upper.state === 'unspecified' || (upper.inclusive ? value <= upper.value : value < upper.value));
}

function listedAmount(value: RateRow['balance_min']): number | null {
  if (value === undefined || String(value).trim() === '') return null;
  const raw = String(value).trim();
  if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw)) return null;
  const amount = Number(raw);
  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

function listedDepositBounds(row: RateRow): { minimum: number | null; maximum: number | null } | null {
  const minimum = listedAmount(row.balance_min), maximum = listedAmount(row.balance_max);
  const specified = (value: RateRow['balance_min']) => value !== undefined && String(value).trim() !== '';
  if ((specified(row.balance_min) && minimum === null) || (specified(row.balance_max) && maximum === null)
    || (minimum !== null && maximum !== null && minimum > maximum)) return null;
  return { minimum, maximum };
}

export function depositBalanceFitsListedTier(
  row: RateRow,
  balance: number,
  section: 'Savings' | 'TD',
  context?: RateConditionContext,
): boolean {
  // Catalogue-only rows are emitted only after the public resolver has applied
  // this scenario's balance and produced a verified exact payable rate. Keep
  // that runtime provenance distinct from arbitrary rows that merely carry ids.
  const evidenceMatch = sourcedBalanceMatch(row, balance);
  if (evidenceMatch !== undefined) return evidenceMatch;
  if (isScenarioResolvedPublicRow(row)) return true;
  const source = scopedFinancialConditionFacts(scopedRateConditions(sourceRowForPublicRow(row), section, context));
  const publishedBounds = source.facts.filter(fact => fact.kind === 'published-balance-range'
    && (fact.subject === 'balance' || fact.subject === 'deposit-balance'));
  if (publishedBounds.length) return publishedBounds.some(fact => within(balance, fact.lower, fact.upper));
  const bounds = listedDepositBounds(row);
  return bounds !== null && (bounds.minimum !== null || bounds.maximum !== null)
    && withinListedDepositBounds(bounds, balance);
}

function withinListedDepositBounds({ minimum, maximum }: NonNullable<ReturnType<typeof listedDepositBounds>>, balance: number): boolean {
  return (minimum === null || balance >= minimum) && (maximum === null || balance <= maximum);
}

/** Keeps exact target identity; this admission only gates monetary illustrations. */
export function selectedTargetConstraint(
  row: RateRow,
  section: SectionKey,
  scenario: UserRateScenario,
  context?: RateConditionContext,
): SelectedTargetConstraint {
  const result = (status: SelectedTargetConstraint['status'], basis: SelectedTargetConstraint['basis']): SelectedTargetConstraint => ({ status, basis, eligibility: 'unverified' });
  const actual = section === 'Mortgage' ? computeLvr(scenario.mortgage).lvr
    : calculatorAmount((section === 'TD' ? scenario.termDeposit : scenario.savings).balance, MAX_CALCULATOR_DEPOSIT_AMOUNT);
  if (actual === null || actual <= 0) return result('unverified', 'unknown');
  if (section === 'Savings' && hasBalanceScope(row)) {
    if (!verifiedBalanceScope(row)) return result('unverified-balance', 'source-condition');
    return result(sourcedBalanceMatch(row, actual) ? 'not-contradicted' : 'outside-balance', 'source-condition');
  }
  const source = scopedFinancialConditionFacts(scopedRateConditions(row, section, context));
  const sourceBounds = source.facts.filter(fact => section === 'Mortgage'
    ? fact.kind === 'published-lvr-range'
    : fact.kind === 'published-balance-range' && (fact.subject === 'balance' || fact.subject === 'deposit-balance'));
  if (sourceBounds.length) {
    // Separate source entries can be distinct applicability alternatives. Never
    // intersect them or infer a new combined range; a contradiction requires
    // the entered value to be outside every independently published range.
    const outside = sourceBounds.every(fact => !within(actual, fact.lower, fact.upper));
    // A qualified alternative that cannot be parsed prevents a conclusive
    // contradiction, even when another source clause supplies numeric bounds.
    if (outside && source.unresolved.length) return result('unverified', 'source-condition');
    return result(outside ? section === 'Mortgage' ? 'outside-lvr' : 'outside-balance' : 'not-contradicted', 'source-condition');
  }
  // An admitted but unparsed condition may qualify or contradict the normalized
  // display tier. Its absence of recognized bounds is not permission to guess.
  if (source.state === 'admitted') return result('unverified', 'source-condition');
  if (section === 'Mortgage') {
    const tier = parseLvrRange(row.lvr_tier);
    if (!tier) return result('unverified', 'unknown');
    return result(lvrRangeContains(tier, actual) ? 'not-contradicted' : 'outside-lvr', 'listed-tier');
  }
  const bounds = listedDepositBounds(row);
  if (!bounds || (bounds.minimum === null && bounds.maximum === null)) return result('unverified', 'unknown');
  return result(withinListedDepositBounds(bounds, actual) ? 'not-contradicted' : 'outside-balance', 'listed-tier');
}

export function targetConstraintContradicted(model: SelectedTargetConstraint | undefined): boolean {
  return model?.status === 'outside-lvr' || model?.status === 'outside-balance';
}

export function targetConstraintBlocksCalculation(model: SelectedTargetConstraint | undefined): boolean {
  return targetConstraintContradicted(model) || model?.status === 'unverified-balance';
}

/** Closed status labels, not payload text or an eligibility verdict. */
export function selectedTargetConstraintLabel(model: SelectedTargetConstraint): UiLabel {
  if (model.status === 'unverified-balance') return 'Balance unverified';
  if (model.status === 'outside-lvr') return model.basis === 'source-condition' ? 'Outside published LVR' : 'Outside listed LVR tier';
  if (model.status === 'outside-balance') return model.basis === 'source-condition' ? 'Outside published balance' : 'Outside listed balance tier';
  return 'Eligibility unverified';
}
