import type { ProductDetail, RateRow } from '../types';
import { hasUnspecifiedMortgageLvr, isKnownNonStandardProduct } from './accountClass';
import { accessExcludesFromStandard, assessAccess } from './access';
import { getStandardizedDetail } from './standardizedProductDetail';

export function isNonStandard(row: RateRow): boolean {
  if ((row.account_class ?? '') === 'non_standard') return true;
  if (hasUnspecifiedMortgageLvr(row)) return true;
  return isKnownNonStandardProduct(row);
}

type DepositSignals = Pick<RateRow,
  'category' | 'taxonomy_path' | 'ribbon_deposit_kind' | 'rate_structure' | 'ribbon_rate_structure'>;

/** One positive signal takes precedence over any base/ordinary label. */
export function conditionalDepositKind(row: DepositSignals): 'bonus' | 'intro' | null {
  const tokens = typeof row.taxonomy_path === 'string' ? row.taxonomy_path.toLowerCase().split('.') : [];
  if (row.category === 'RESIDENTIAL_MORTGAGES' || tokens[0] === 'home_loan') return null;
  for (const field of [row.ribbon_deposit_kind, row.rate_structure, row.ribbon_rate_structure, ...tokens]) {
    const value = typeof field === 'string' ? field.toLowerCase().trim() : '';
    if (value === 'bonus') return 'bonus';
    if (value === 'introductory' || value === 'intro') return 'intro';
  }
  return null;
}

export function isConditionalDepositRate(row: RateRow): boolean {
  return conditionalDepositKind(row) !== null;
}

/**
 * The unified default-suitability gate. A product is shown to ordinary users by
 * default only when it is *broadly available*: not a non-standard account class,
 * not a curated non-standard cohort, not a conditional bonus/introductory rate,
 * and not access-restricted (youth, region, staff, occupation, membership,
 * business, student, pension, package/existing-customer gates — via product
 * name, lender brand, or loaded eligibility).
 * Known LVR bands, deposit size, TD term, OO/investor and fixed/variable
 * structure are allowed; mortgages with unspecified LVR are non-standard.
 * Advanced users opt everything back in via the
 * "Broadly applicable products" setting (`includeNonStandard`). This is the ONE
 * predicate every surface must use; it shares {@link assessAccess} with the
 * orange restricted badge so badge and filter never disagree.
 */
export function isBroadlyAvailable(
  row: RateRow | null | undefined,
  detail?: ProductDetail | null,
): boolean {
  if (!row) return false;
  if (isNonStandard(row)) return false;
  if (isConditionalDepositRate(row)) return false;
  const standardized = getStandardizedDetail(detail);
  if (standardized) {
    return (
      standardized.access.broadlyAvailable &&
      standardized.access.status === 'open' &&
      !standardized.access.verify &&
      standardized.identity.accountClass !== 'non_standard'
    );
  }
  if (!detail && typeof row.broadly_available === 'boolean') {
    return row.broadly_available;
  }
  const access = assessAccess(row.product_name, detail ?? null, row.provider);
  if (accessExcludesFromStandard(access)) return false;
  return true;
}
