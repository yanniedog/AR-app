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

const admittedIdentity = {
  provider: 'Bank',
  productId: 'product',
  productCategory: 'RESIDENTIAL_MORTGAGES',
  name: 'Loan',
  accountClass: 'standard' as const,
};
const admittedAccess = {
  status: 'open' as const,
  categories: [] as [],
  verify: false,
  structuredConfirmed: true,
  broadlyAvailable: true,
};

test('partial standardized v2 falls back per kind to legacy rows', () => {
  const detail: ProductDetail = {
    fees: [{ label: 'ANNUAL_FEE', amount: 99 }],
    features: [{ label: 'OFFSET', value: 'true' }],
    standardized: {
      schemaVersion: 2,
      identity: admittedIdentity,
      access: admittedAccess,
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

test('admitted standardized v2 returns all four groups and ignores legacy rows', () => {
  const detail: ProductDetail = {
    fees: [{ label: 'ANNUAL_FEE', amount: 1 }],
    features: [{ label: 'OTHER', info: 'legacy feature' }],
    eligibility: [{ label: 'MIN_AGE', value: '16' }],
    constraints: [{ label: 'MAX_LVR', value: '95' }],
    facts: [
      { id: 'legacy-fee', kind: 'fee', canonicalKey: 'ANNUAL_FEE', value: 1, unit: 'AUD' },
      { id: 'legacy-feature', kind: 'feature', canonicalKey: 'OTHER', value: true },
      { id: 'legacy-elig', kind: 'eligibility', canonicalKey: 'MIN_AGE', value: 16, unit: 'year' },
      { id: 'legacy-constraint', kind: 'constraint', canonicalKey: 'MAX_LVR', value: 95, unit: 'percent' },
    ],
    standardized: {
      schemaVersion: 2,
      identity: admittedIdentity,
      access: admittedAccess,
      links: {},
      documents: [],
      filterFacets: {
        featureKeys: ['feature.OFFSET'],
        eligibilityKeys: ['eligibility.MIN_AGE'],
        constraintKeys: ['constraint.MAX_LVR'],
      },
      facts: [
        {
          id: 'std-fee',
          canonicalKey: 'fee.annual',
          kind: 'fee',
          label: 'Annual fee',
          labelStatus: 'reviewed',
          valueType: 'money',
          value: '120',
          unit: 'AUD',
          fee: { amountStatus: 'fixed', method: 'fixed', isAnnual: true, isUpfront: false },
          conditionStatus: 'none',
          evidenceState: 'observed',
        },
        {
          id: 'std-feature',
          canonicalKey: 'feature.OFFSET',
          kind: 'feature',
          label: 'Offset account',
          labelStatus: 'reviewed',
          valueType: 'boolean',
          value: true,
          conditionStatus: 'none',
          evidenceState: 'observed',
        },
        {
          id: 'std-elig',
          canonicalKey: 'eligibility.MIN_AGE',
          kind: 'eligibility',
          label: 'Minimum age',
          labelStatus: 'reviewed',
          valueType: 'decimal',
          value: '18',
          unit: 'years',
          conditionStatus: 'none',
          evidenceState: 'observed',
        },
        {
          id: 'std-constraint',
          canonicalKey: 'constraint.MAX_LVR',
          kind: 'constraint',
          label: 'Maximum LVR',
          labelStatus: 'reviewed',
          valueType: 'range',
          range: { max: '80', maxInclusive: true },
          unit: 'percent',
          conditionStatus: 'none',
          evidenceState: 'observed',
        },
      ],
    },
  };
  const groups = publishedAttributeGroups(detail);
  expect(groups.fees).toEqual({ standardizedFacts: [detail.standardized!.facts[0]] });
  expect(groups.features).toEqual({ standardizedFacts: [detail.standardized!.facts[1]] });
  expect(groups.eligibility).toEqual({ standardizedFacts: [detail.standardized!.facts[2]] });
  expect(groups.constraints).toEqual({ standardizedFacts: [detail.standardized!.facts[3]] });
  expect(groups.fees.items).toBeUndefined();
  expect(groups.features.normalizedFacts).toBeUndefined();
});
