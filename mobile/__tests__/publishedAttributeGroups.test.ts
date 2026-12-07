import { publishedAttributeGroups } from '../src/data/publishedAttributeGroups';
import type { ProductDetail } from '../src/types';

test('legacy attribute groups prefer rich fees and merge leftover features', () => {
  const detail: ProductDetail = {
    fees: [{ label: 'ANNUAL_FEE', amount: 120 }],
    features: [{ label: 'OTHER', info: 'Legacy only' }],
    facts: [
      { id: 'fee-dup', kind: 'fee', canonicalKey: 'ANNUAL_FEE', value: 120, unit: 'AUD' },
      { id: 'feature-1', kind: 'feature', canonicalKey: 'OFFSET', value: true },
      { id: 'elig-1', kind: 'eligibility', canonicalKey: 'MIN_AGE', value: 18, unit: 'year' },
    ],
  };
  const groups = publishedAttributeGroups(detail);
  expect(groups.fees.items).toEqual(detail.fees);
  expect(groups.fees.normalizedFacts).toBeUndefined();
  expect(groups.features.normalizedFacts?.map(fact => fact.id)).toEqual(['feature-1']);
  expect(groups.features.items?.some(item => item.label === 'OTHER')).toBe(true);
  expect(groups.eligibility.normalizedFacts?.map(fact => fact.id)).toEqual(['elig-1']);
});

test('normalized fees fill Fees when CDR fees are absent', () => {
  const detail: ProductDetail = {
    facts: [{ id: 'fee-1', kind: 'fee', canonicalKey: 'UPFRONT', value: 250, unit: 'AUD' }],
  };
  const groups = publishedAttributeGroups(detail);
  expect(groups.fees.items).toBeUndefined();
  expect(groups.fees.normalizedFacts?.map(fact => fact.id)).toEqual(['fee-1']);
});

test('partial standardized v2 falls back per kind to legacy rows', () => {
  const detail: ProductDetail = {
    fees: [{ label: 'ANNUAL_FEE', amount: 99 }],
    features: [{ label: 'OFFSET', value: 'true' }],
    standardized: {
      schemaVersion: 2,
      identity: {
        provider: 'Bank',
        productId: 'product',
        productCategory: 'RESIDENTIAL_MORTGAGES',
        name: 'Loan',
        accountClass: 'standard',
      },
      access: {
        status: 'open',
        categories: [],
        verify: false,
        structuredConfirmed: true,
        broadlyAvailable: true,
      },
      links: {},
      documents: [],
      filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
      facts: [{
        id: 'std-feature',
        canonicalKey: 'feature.OFFSET',
        kind: 'feature',
        label: 'Offset account',
        labelStatus: 'reviewed',
        valueType: 'boolean',
        value: true,
        conditionStatus: 'none',
        evidenceState: 'observed',
      }],
    },
  };
  const groups = publishedAttributeGroups(detail);
  expect(groups.features.standardizedFacts?.map(fact => fact.id)).toEqual(['std-feature']);
  expect(groups.fees.standardizedFacts).toBeUndefined();
  expect(groups.fees.items).toEqual(detail.fees);
});
