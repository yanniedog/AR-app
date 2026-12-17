import { rowRepaymentType } from './mortgageFacets';
import type { ProductDetail, RateRow, SectionKey } from '../types';
import { yieldToUi } from '../lib/yieldToUi';
import { productEligibilityTypes } from './eligibility';
import { getMandatoryEligibilityRevision, mandatoryEligibleRows } from './eligibilityGate';
import { productFeatureTypes } from './features';
import { sortByDisplayLabel } from './format';
import { compareLvrTiers } from './lvrTier';
import {
  featureEvidenceScope,
  addPublishedFactOptions,
  type PublishedFactFilterOption,
} from './productFacts';
import type { Filters } from './selectors';

export interface SearchFilterGroup {
  title: string;
  field: keyof RateRow;
  key: keyof Filters;
}

export interface SearchFilterOptions {
  groups: { g: SearchFilterGroup; options: string[] }[];
  providers: string[];
  accountFeatures: string[];
  eligibilityCriteria: string[];
  publishedDetails: PublishedFactFilterOption[];
}

export const EMPTY_SEARCH_FILTER_OPTIONS: SearchFilterOptions = {
  groups: [], providers: [], accountFeatures: [], eligibilityCriteria: [], publishedDetails: [],
};

export function searchFilterGroupsFor(section: SectionKey): SearchFilterGroup[] {
  if (section === 'Mortgage') return [
    { title: 'Purpose', field: 'loan_purpose', key: 'loanPurposes' },
    { title: 'Rate type', field: 'rate_type', key: 'rateTypes' },
    { title: 'Repayment', field: 'ribbon_repayment_type', key: 'repaymentTypes' },
  ];
  if (section === 'TD') return [{ title: 'Interest paid', field: 'interest_payment', key: 'interestPayments' }];
  return [{ title: 'Account type', field: 'ribbon_deposit_kind', key: 'depositKinds' }];
}

/** Build the whole scoped facet catalogue outside render, yielding between
 * small batches. Product/tier scopes stay distinct and no options are capped. */
export async function prepareSearchFilterOptions(
  rows: RateRow[],
  detailsProducts: Record<string, ProductDetail> | null | undefined,
  section: SectionKey,
  control: {
    // Only row-derived groups and providers, after the last eligible row.
    onPrimary?: (primary: Pick<SearchFilterOptions, 'groups' | 'providers'>) => void;
    cancelled?: () => boolean;
    yieldControl?: () => Promise<void>;
    now?: () => number;
  } = {},
): Promise<SearchFilterOptions | null> {
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  const eligibilityRevision = getMandatoryEligibilityRevision();
  const cancelled = () => control.cancelled?.() || getMandatoryEligibilityRevision() !== eligibilityRevision;
  // Even the first batch runs after the calling screen has had a chance to paint.
  await yieldControl();
  if (cancelled()) return null;
  const groups = searchFilterGroupsFor(section);
  const counts = groups.map(() => new Map<string, number>());
  const providers = new Set<string>();
  // Keep the exact eligible row references. Scanning the product facts for
  // each group would delay Fixed, Variable and the other row-only choices.
  const eligible: RateRow[] = [];
  let sliceStarted = now();
  for (let offset = 0; offset < rows.length; offset += 16) {
    if (cancelled()) return null;
    const batch = mandatoryEligibleRows(rows.slice(offset, offset + 16));
    for (const row of batch) {
      if (detailsProducts) eligible.push(row);
      if (row.provider) providers.add(row.provider);
      groups.forEach((group, index) => {
        const raw = group.key === 'repaymentTypes' ? rowRepaymentType(row) : row[group.field];
        if (raw === undefined || raw === null || raw === '') return;
        const key = String(raw);
        counts[index].set(key, (counts[index].get(key) ?? 0) + 1);
      });
    }
    if (now() - sliceStarted >= 8 && offset + 16 < rows.length) {
      await yieldControl();
      if (cancelled()) return null;
      sliceStarted = now();
    }
  }
  if (cancelled()) return null;
  const primary = {
    groups: groups.map((g, index) => {
      const options = [...counts[index]].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([key]) => key);
      if (g.field === 'lvr_tier') options.sort(compareLvrTiers);
      return { g, options };
    }).filter(({ options }) => options.length > 0),
    providers: sortByDisplayLabel([...providers], name => name),
  };
  if (!detailsProducts || !eligible.length) return {
    groups: primary.groups, providers: primary.providers, accountFeatures: [], eligibilityCriteria: [], publishedDetails: [],
  };
  if (control.onPrimary) {
    control.onPrimary(primary);
    await yieldControl();
    if (cancelled()) return null;
  }
  const accountFeatures = new Set<string>();
  const eligibilityCriteria = new Set<string>();
  const publishedDetails = new Map<string, PublishedFactFilterOption>();
  const seenScopes = new Set<string>();
  const seenProducts = new Set<string>();
  sliceStarted = now();
  for (let offset = 0; offset < eligible.length; offset += 16) {
    if (cancelled()) return null;
    for (const row of eligible.slice(offset, offset + 16)) {
      const scope = featureEvidenceScope(row.product_key, row, section);
      const scopeKey = JSON.stringify(scope);
      if (!seenScopes.has(scopeKey)) {
        seenScopes.add(scopeKey);
        const detail = detailsProducts[row.product_key];
        for (const key of productFeatureTypes(detail, scope)) accountFeatures.add(key);
        addPublishedFactOptions(publishedDetails, detail, scope);
      }
      if (!seenProducts.has(row.product_key)) {
        seenProducts.add(row.product_key);
        for (const key of productEligibilityTypes(detailsProducts[row.product_key])) eligibilityCriteria.add(key);
      }
    }
    // Check every sixteen rows rather than every product fact; a slice cannot
    // grow into the former whole-catalogue render burst on slower devices.
    if (now() - sliceStarted >= 8 && offset + 16 < eligible.length) {
      await yieldControl();
      if (cancelled()) return null;
      sliceStarted = now();
    }
  }
  if (cancelled()) return null;
  return {
    groups: primary.groups,
    providers: primary.providers,
    accountFeatures: sortByDisplayLabel([...accountFeatures]),
    eligibilityCriteria: sortByDisplayLabel([...eligibilityCriteria]),
    publishedDetails: [...publishedDetails.values()].sort((a, b) =>
      a.label.localeCompare(b.label, undefined, { sensitivity: 'base', numeric: true })),
  };
}
