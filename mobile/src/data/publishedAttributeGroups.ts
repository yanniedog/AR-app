import { normalizedProductFacts } from './productFacts';
import { getStandardizedDetail, isValidStandardizedFact } from './standardizedProductDetail';
import { mergeLegacyDetailItems } from '../lib/productUiFacts';
import type { DetailItem, NormalizedProductFact, ProductDetail, StandardizedProductFact } from '../types';

export type PublishedAttributeBundle = {
  items?: DetailItem[];
  normalizedFacts?: readonly NormalizedProductFact[];
  standardizedFacts?: readonly StandardizedProductFact[];
};

export type PublishedAttributeGroups = {
  fees: PublishedAttributeBundle;
  features: PublishedAttributeBundle;
  eligibility: PublishedAttributeBundle;
  constraints: PublishedAttributeBundle;
};

/** One published attribute stack for product, details-only and compare surfaces. */
export function publishedAttributeGroups(
  detail: ProductDetail | null | undefined,
  descriptiveDetail: ProductDetail | null | undefined = detail,
): PublishedAttributeGroups {
  const standardized = getStandardizedDetail(descriptiveDetail);
  if (standardized) {
    const byKind = (kind: 'fee' | 'feature' | 'eligibility' | 'constraint'): PublishedAttributeBundle => ({
      standardizedFacts: standardized.facts.filter((fact) => isValidStandardizedFact(fact) && fact.kind === kind),
    });
    return {
      fees: byKind('fee'),
      features: byKind('feature'),
      eligibility: byKind('eligibility'),
      constraints: byKind('constraint'),
    };
  }
  const facts = normalizedProductFacts(descriptiveDetail);
  const featureFacts = facts.filter((fact) => fact.kind === 'feature');
  const eligibilityFacts = facts.filter((fact) => fact.kind === 'eligibility');
  const constraintFacts = facts.filter((fact) => fact.kind === 'constraint');
  return {
    fees: {
      items: detail?.fees,
      normalizedFacts: detail?.fees?.length ? undefined : facts.filter((fact) => fact.kind === 'fee'),
    },
    features: {
      items: mergeLegacyDetailItems(detail?.features, featureFacts, 'Features'),
      normalizedFacts: featureFacts,
    },
    eligibility: {
      items: mergeLegacyDetailItems(detail?.eligibility, eligibilityFacts, 'Eligibility'),
      normalizedFacts: eligibilityFacts,
    },
    constraints: {
      items: mergeLegacyDetailItems(detail?.constraints, constraintFacts, 'Constraints'),
      normalizedFacts: constraintFacts,
    },
  };
}
