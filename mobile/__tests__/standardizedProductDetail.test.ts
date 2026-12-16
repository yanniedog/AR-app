import { selectProfileRows } from '../src/data/profileSelection';
import { EMPTY_PROFILE } from '../src/data/profile';
import { assessAccess } from '../src/data/access';
import { detailsDisplayIdentity, detailsOnlyCatalogue } from '../src/data/detailsCatalogue';
import { productDetailSearchText } from '../src/data/detailSearch';
import { productEligibilityTypes } from '../src/data/eligibility';
import { productFeatureTypes, productHasAllFeatures } from '../src/data/featuresCore';
import { hasUnspecifiedMortgageLvr } from '../src/data/accountClass';
import { lvrRangeForRow, matchesLvrRow } from '../src/data/lvrRange';
import { mortgageHeadlineFacts } from '../src/components/product/ProductDetailParts';
import { iterateExternalAuditLinks } from '../src/lib/externalLinkInventory';
import { prepareFactDocumentActions, productDocumentActions } from '../src/data/productDocuments';
import { isBroadlyAvailable, isConditionalDepositRate } from '../src/data/rateClassification';
import { scopedRateConditions } from '../src/data/rateConditions';
import { buildRateReceipt } from '../src/data/rateReceipt';
import { scopedFinancialConditionFacts } from '../src/data/scopedFinancialConditionFacts';
import { getStandardizedDetail, standardizedFactSearchTokens, standardizedFactToNormalized } from '../src/data/standardizedProductDetail';
import { bindVerifiedDetails, verifiedDetailsSha } from '../src/data/detailsIdentity';
import { normalizeCoreWithIntegrity } from '../src/data/sectionIntegrity';
import { revisionManifest } from '../testUtils/payloadRevision';
import { auditRenderedProductDetails } from '../src/lib/appHealth/renderedGaps';
import {
  standardizedFeeCap,
  standardizedFeeDiscounts,
  uiProductFactValue,
  uiStandardizedProductFact,
} from '../src/lib/productUiFacts';
import { productWebUrl } from '../src/components/product/ProductPageLink';
import type {
  DetailsPayload,
  Manifest,
  ProductDetail,
  RateRow,
  StandardizedProductDetail,
} from '../src/types';

const SOURCE_SHA = 'a'.repeat(64);

function makeStandardizedDetail(overrides: Partial<StandardizedProductDetail> = {}): StandardizedProductDetail {
  return {
    schemaVersion: 2,
    identity: {
      provider: 'Test Bank',
      productId: 'prod-1',
      productCategory: 'RESIDENTIAL_MORTGAGES',
      dataset: 'Mortgage',
      name: 'Everyday Home Loan',
      accountClass: 'standard',
      lastUpdated: '2026-12-01',
      description: 'Flexible home loan with offset.',
    },
    access: {
      status: 'open',
      categories: [],
      verify: false,
      structuredConfirmed: true,
      broadlyAvailable: true,
    },
    links: {
      productPageUrl: 'https://up.com.au/home-loans',
      overview: 'https://up.com.au/',
      fees: 'https://up.com.au/home-loans/fees',
    },
    documents: [
      {
        id: 'doc_1',
        url: 'https://up.com.au/docs/fees.pdf',
        finalUrl: 'https://up.com.au/docs/fees-v2.pdf',
        contentSha256: 'd'.repeat(64),
        page: 3,
        specificity: 'exact-product',
        relevance: 'verified',
        verification: 'captured',
        label: 'Fee schedule',
      },
      {
        id: 'doc_bg',
        url: 'https://up.com.au/docs/general.pdf',
        specificity: 'background',
        relevance: 'candidate',
        verification: 'declared-reference',
        label: 'General terms',
      },
    ],
    facts: [
      {
        id: 'f1a2b3c4d5e6',
        canonicalKey: 'fee.annual_package',
        kind: 'fee',
        sourceType: 'ANNUAL',
        label: 'Annual package fee',
        labelStatus: 'reviewed',
        valueType: 'money',
        value: '395',
        unit: 'AUD',
        cadence: 'P1Y',
        fee: {
          category: 'ANNUAL',
          isAnnual: true,
          isUpfront: false,
          amountStatus: 'fixed',
          method: 'fixed',
          cap: { amount: '500', currency: 'AUD', period: 'P1Y' },
          discounts: [{ discountType: 'BUNDLE', amount: '100' }],
        },
        documentIds: ['doc_1', 'doc_bg'],
        conditionStatus: 'none',
        evidenceState: 'observed',
      },
      {
        id: 'f2a2b3c4d5e6',
        canonicalKey: 'fee.other_misc',
        kind: 'fee',
        sourceType: 'OTHER',
        label: 'Custom raw lender fee',
        labelStatus: 'generic',
        occurrenceCount: 2,
        valueType: 'money',
        value: '25',
        unit: 'AUD',
        fee: {
          isAnnual: false,
          isUpfront: true,
          amountStatus: 'fixed',
          method: 'fixed',
        },
        conditionStatus: 'none',
        evidenceState: 'observed',
      },
      {
        id: 'f3a2b3c4d5e6',
        canonicalKey: 'feature.offset',
        kind: 'feature',
        sourceType: 'OFFSET',
        label: 'Offset account',
        labelStatus: 'reviewed',
        valueType: 'boolean',
        presenceOnly: true,
        conditionStatus: 'none',
        evidenceState: 'observed',
      },
      {
        id: 'f4a2b3c4d5e6',
        canonicalKey: 'eligibility.residency',
        kind: 'eligibility',
        sourceType: 'RESIDENCY',
        label: 'Residency',
        labelStatus: 'reviewed',
        valueType: 'enum',
        enumValues: ['AU_CITIZEN', 'AU_PERMANENT_RESIDENT', 'NZ_CITIZEN'],
        enumCombinator: 'any',
        applicantRole: 'alternative',
        conditionStatus: 'none',
        evidenceState: 'observed',
      },
      {
        id: 'f5a2b3c4d5e6',
        canonicalKey: 'constraint.max_lvr',
        kind: 'constraint',
        sourceType: 'MAX_LVR',
        label: 'Maximum LVR',
        labelStatus: 'reviewed',
        valueType: 'range',
        range: { max: '80', maxInclusive: true },
        unit: 'percent',
        conditionStatus: 'none',
        evidenceState: 'observed',
      },
      {
        id: 'abcdef123456',
        canonicalKey: 'condition.rate.lvr',
        kind: 'condition',
        label: 'LVR band',
        labelStatus: 'reviewed',
        valueType: 'text',
        value: 'For LVR up to 80%',
        scope: {
          rateFamily: 'lending',
          rateIndices: [1],
          tierSourcePointer: '/lendingRates/0/tiers/0',
        },
        parsedCondition: {
          kind: 'lvr_range',
          subject: 'lvr',
          unit: 'percent',
          upper: { value: 80, inclusive: true },
        },
        conditionStatus: 'parsed',
        evidenceState: 'observed',
        provenance: {
          rateSourcePointer: '/lendingRates/0',
          tierSourcePointer: '/lendingRates/0/tiers/0',
          sourcePointer: '/lendingRates/0/tiers/0/additionalInfo',
          sourcePathBasis: 'raw-cdr',
        },
      },
      {
        id: 'fedcba654321',
        canonicalKey: 'condition.rate.winner',
        kind: 'condition',
        label: 'Winner rate disclosure',
        labelStatus: 'reviewed',
        valueType: 'text',
        value: 'Award winning product',
        scope: {
          rateFamily: 'lending',
          rateIndices: [1],
        },
        parsedCondition: {
          kind: 'winner_rate',
          subject: 'rate_eligibility',
          unit: 'none',
        },
        conditionStatus: 'unparsed',
        evidenceState: 'conditional',
        provenance: {
          rateSourcePointer: '/lendingRates/0',
          sourcePointer: '/lendingRates/0/additionalInfo',
        },
      },
    ],
    filterFacets: {
      featureKeys: ['OFFSET', 'REDRAW'],
      eligibilityKeys: ['RESIDENCY'],
      constraintKeys: ['MAX_LVR'],
    },
    sourceProvenance: {
      sourceSha256: SOURCE_SHA,
    },
    ...overrides,
  };
}

function makeRow(overrides: Partial<RateRow> = {}): RateRow {
  return {
    provider: 'Test Bank',
    product_id: 'prod-1',
    product_key: 'Test Bank::prod-1',
    product_name: 'Everyday Home Loan',
    rate: '5.79',
    rate_type: 'VARIABLE',
    rate_index: 1,
    rate_structure: 'VARIABLE',
    account_class: 'standard',
    broadly_available: true,
    has_lender_website: true,
    lvr_min: 60,
    lvr_min_inclusive: false,
    lvr_max: 80,
    lvr_max_inclusive: true,
    lvr_tier: 'lvr_unspecified',
    ...overrides,
  };
}

describe('standardized product detail v2 support', () => {
  test('getStandardizedDetail validates schemaVersion 2 and rejects malformed shapes', () => {
    const valid: ProductDetail = { standardized: makeStandardizedDetail() };
    expect(getStandardizedDetail(valid)).not.toBeNull();
    expect(getStandardizedDetail({ standardized: { schemaVersion: 1 } as unknown as StandardizedProductDetail })).toBeNull();
    expect(getStandardizedDetail({ standardized: { schemaVersion: 2 } as unknown as StandardizedProductDetail })).toBeNull();
  });

  test('observed boolean features without units match only explicit saved requirements', () => {
    const features = ['CARD_ACCESS', 'NPP_PAYID', 'UNLIMITED_TXNS', 'BILL_PAYMENT'];
    const profile = { ...EMPTY_PROFILE, accountFeatures: features, depositKinds: ['base'] };
    const row = makeRow({ product_key: 'bankWAW|S18_Inactive', ribbon_deposit_kind: 'base' });
    const template = makeStandardizedDetail().facts[2]!;
    const facts = features.map((sourceType, i) => ({ ...template, sourceType, id: 'feature-' + i,
      canonicalKey: 'feature.' + sourceType.toLowerCase(), value: true }));
    const select = (index: number, change: Partial<typeof template>, duplicate = false) => {
      const variant = { ...facts[index]!, ...change };
      const standardized = makeStandardizedDetail({ facts: duplicate
        ? [...facts, { ...variant, id: 'extra-variant' }]
        : facts.map((fact, i) => i === index ? variant : fact) });
      const detail = { standardized };
      expect(getStandardizedDetail(detail)).not.toBeNull();
      return selectProfileRows([row], profile, 'Savings', { [row.product_key]: detail });
    };
    expect(select(0, {})).toEqual([row]);
    const parsedCondition = { kind: 'balance_range', subject: 'balance', unit: 'AUD',
      lower: { value: 1000, inclusive: true } } as const;
    for (const i of features.keys()) {
      expect(select(i, { value: false })).toEqual([]);
      expect(select(i, { value: undefined })).toEqual([]);
      expect(select(i, { value: 'true' })).toEqual([]);
      expect(select(i, { evidenceState: 'unverified' })).toEqual([]);
      expect(select(i, { conditionStatus: 'unparsed' })).toEqual([]);
      expect(select(i, { condition: 'Membership required', conditionStatus: 'conditional' })).toEqual([]);
      expect(select(i, { unit: 'count' })).toEqual([]);
      expect(select(i, { parsedCondition })).toEqual([]);
      for (const duplicate of [false, true]) {
        expect(select(i, { unit: 'boolean', parsedCondition }, duplicate)).toEqual([]);
        expect(select(i, { unit: 'boolean', evidenceState: 'unverified' }, duplicate)).toEqual([]);
        expect(select(i, { unit: 'boolean', evidenceState: 'conditional' }, duplicate)).toEqual([]);
      }
    }
  });

  test('malformed nested data, missing account class, duration units and lvr_min above 100 are rejected or preserved', () => {
    const clone = () => JSON.parse(JSON.stringify(makeStandardizedDetail())) as StandardizedProductDetail;
    const noClass = clone(); delete (noClass.identity as { accountClass?: string }).accountClass;
    expect(getStandardizedDetail({ standardized: noClass })).toBeNull();
    const badScope = clone(); (badScope.facts[2] as { scope?: unknown }).scope = { appliesTo: 'STAFF' };
    expect(getStandardizedDetail({ standardized: badScope })).toBeNull();
    const badFee = clone(); (badFee.facts[0] as { fee?: unknown }).fee = { amountStatus: 'bogus', method: 'fixed' };
    expect(getStandardizedDetail({ standardized: badFee })).toBeNull();
    expect(getStandardizedDetail({ standardized: clone() })).not.toBeNull();
    expect(lvrRangeForRow({ lvr_min: 101 })).toBeNull();
    const duration = standardizedFactToNormalized({ ...makeStandardizedDetail().facts[2], unit: 'duration', valueType: 'duration', value: 'P1Y' });
    expect(duration.unit).toBe('duration');
  });

  test('access, broad availability, deposit structure, and numeric LVR bounds fast-path cleanly', () => {
    const restricted = makeStandardizedDetail({
      access: {
        status: 'restricted',
        categories: ['staff'],
        verify: false,
        structuredConfirmed: true,
        broadlyAvailable: false,
      },
    });
    const detail: ProductDetail = { standardized: restricted };
    const access = assessAccess('Everyday Home Loan', detail, 'Test Bank');
    expect(access.restricted).toBe(true);
    expect(access.categories).toEqual(['staff']);
    expect(isBroadlyAvailable(makeRow(), detail)).toBe(false);
    expect(isBroadlyAvailable(makeRow({ broadly_available: false }), null)).toBe(false);
    expect(isBroadlyAvailable(makeRow({ broadly_available: true }), null)).toBe(true);

    const row = makeRow();
    const lvr = lvrRangeForRow(row);
    expect(lvr).toEqual({ lo: 60, hi: 80, inclusive: false });
    expect(hasUnspecifiedMortgageLvr(row)).toBe(false);
    expect(matchesLvrRow(row, ['lvr_60-80%'])).toBe(true);
    expect(matchesLvrRow(row, ['lvr_85-90%'])).toBe(false);
    expect(isConditionalDepositRate(makeRow({ rate_structure: 'INTRODUCTORY', ribbon_rate_structure: undefined }))).toBe(true);
  });

  test('filterFacets, search tokens, and detailsDisplayIdentity use standardized fields', () => {
    const detail: ProductDetail = { standardized: makeStandardizedDetail() };
    expect(productFeatureTypes(detail)).toEqual(new Set(['OFFSET', 'REDRAW']));
    expect(productHasAllFeatures('Test Bank::prod-1', ['OFFSET'], { 'Test Bank::prod-1': detail })).toBe(true);
    expect(productEligibilityTypes(detail)).toEqual(new Set(['RESIDENCY', 'MAX_LVR']));
    expect(standardizedFactSearchTokens(detail)).toEqual(expect.arrayContaining(['Offset account', 'Flexible home loan with offset.', 'AU_CITIZEN']));
    expect(productDetailSearchText(detail)).toContain('offset account');
    expect(detailsDisplayIdentity(detail)).toEqual({
      name: 'Everyday Home Loan',
      provider: 'Test Bank',
      productCategory: 'RESIDENTIAL_MORTGAGES',
    });
    const ribbon = { counts: { rates: 0, products: 0, providers: 0 }, range: { min: null, max: null, mean: null, median: null }, providers: [] };
    expect(detailsOnlyCatalogue({
      schema_version: 1,
      run_date: '2026-12-01',
      brands: {},
      rba: [],
      sections: {
        Mortgage: { rates: [], ribbon },
        Savings: { rates: [], ribbon },
        TD: { rates: [], ribbon },
      },
    }, {
      schema_version: 1,
      run_date: '2026-12-01',
      products: { 'Test Bank::prod-1': detail },
    }).length).toBe(1);
  });

  test('standardized documents resolve via documentIds and productPageUrl is preferred', () => {
    const std = makeStandardizedDetail();
    const detail: ProductDetail = { standardized: std };
    const actions = productDocumentActions(detail);
    expect(actions.map(a => a.document.sourcePath)).toEqual(['doc_1', 'doc_bg']);
    expect(actions[0].url).toBe('https://up.com.au/docs/fees-v2.pdf');

    const linkLookup = prepareFactDocumentActions(detail);
    const feeFact = std.facts[0];
    expect(linkLookup(feeFact).map(a => a.document.sourcePath)).toEqual(['doc_1']);
    expect(productWebUrl(std.links, std.links.productPageUrl!)).toBe('https://up.com.au/home-loans');
  });

  test('uiStandardizedProductFact formats fees, caps, discounts, residency enums, generic labels, and percent LVR', () => {
    const std = makeStandardizedDetail();
    const annualUi = uiStandardizedProductFact(std.facts[0]);
    expect(annualUi.label).toBe('Annual package fee · Annual fee');
    expect(uiProductFactValue(annualUi)).toContain('$395');
    expect(standardizedFeeCap(std.facts[0])).toContain('$500');
    expect(standardizedFeeDiscounts(std.facts[0]).length).toBe(1);

    const genericFeeUi = uiStandardizedProductFact(std.facts[1]);
    expect(genericFeeUi.label).toBe('Other fee · 2');
    expect(genericFeeUi.label).not.toContain('Custom raw lender fee');

    const residencyUi = uiStandardizedProductFact(std.facts[3]);
    expect(residencyUi.scope).toContain('Alternative');
    expect(uiProductFactValue(residencyUi)).toBe('Australian citizen, Australian permanent resident or NZ citizen');

    const lvrUi = uiStandardizedProductFact(std.facts[4]);
    expect(uiProductFactValue(lvrUi)).toBe('≤80.0%');
  });

  test('mortgageHeadlineFacts and iterateExternalAuditLinks use standardized fields', () => {
    const row = makeRow();
    const detail: ProductDetail = { standardized: makeStandardizedDetail() };
    const headline = mortgageHeadlineFacts(detail, row);
    expect(headline).toEqual([
      expect.objectContaining({ label: 'Annual fee', value: expect.stringContaining('$395') }),
      expect.objectContaining({ label: 'Upfront fee', value: expect.stringContaining('$25') }),
      expect.objectContaining({ label: 'Offset account', value: 'Yes' }),
    ]);

    const links = [...iterateExternalAuditLinks({
      details: { schema_version: 1, run_date: '2026-12-01', products: { [row.product_key]: detail } },
    })];
    expect(links.map(l => l.url)).toContain('https://up.com.au/home-loans');
    expect(links.map(l => l.url)).toContain('https://up.com.au/docs/fees-v2.pdf');
  });

  test('scopedRateConditions and scopedFinancialConditionFacts consume v2 parsedCondition and rateIndices', () => {
    const row = makeRow();
    const detail: ProductDetail = { standardized: makeStandardizedDetail() };
    const ribbon = { counts: { rates: 0, products: 0, providers: 0 }, range: { min: null, max: null, mean: null, median: null }, providers: [] };
    const manifest: Manifest = { ...revisionManifest(1), run_date: '2026-12-01' };
    const { core, integrity: coreIntegrity } = normalizeCoreWithIntegrity({
      schema_version: 1,
      run_date: '2026-12-01',
      brands: {},
      rba: [],
      sections: {
        Mortgage: { rates: [row], ribbon },
        Savings: { rates: [], ribbon },
        TD: { rates: [], ribbon },
      },
    }, { coreSha256: manifest.files.core.sha256 });
    const details: DetailsPayload = bindVerifiedDetails({
      schema_version: 1,
      run_date: '2026-12-01',
      detail_schema_version: 2,
      products: { [row.product_key]: detail },
    }, manifest.files.details.sha256);

    expect(verifiedDetailsSha(details)).toBe(manifest.files.details.sha256);
    const scoped = scopedRateConditions(core.sections.Mortgage.rates[0], 'Mortgage', { core, details, manifest, coreIntegrity });
    expect(scoped.status).toBe('available');
    expect(scoped.entries).toHaveLength(2);
    expect(scoped.entries[0].conditionStatus).toBe('parsed');

    const conditionFacts = scopedFinancialConditionFacts(scoped);
    expect(conditionFacts.state).toBe('admitted');
    expect(conditionFacts.facts).toEqual([
      expect.objectContaining({
        kind: 'published-lvr-range',
        unit: 'percent',
        upper: { state: 'known', value: 80, inclusive: true },
      }),
    ]);
    expect(conditionFacts.unresolved).toHaveLength(1);

    const receipt = buildRateReceipt({
      row: core.sections.Mortgage.rates[0],
      section: 'Mortgage',
      evidenceDate: '2026-12-01',
      detail,
      rateConditionContext: { core, details, manifest, coreIntegrity },
    });
    expect(receipt.fees.length).toBe(2);
    expect(receipt.conditions.length).toBeGreaterThanOrEqual(2);
    expect(receipt.facts.some(f => f.kind === 'detailed-eligibility')).toBe(false);

    const renderedAudit = auditRenderedProductDetails(details.products, manifest);
    expect(renderedAudit.sourceDuplicateItemsRemoved).toBe(0);
    expect(renderedAudit.renderedOtherLabels).toBe(1);
    expect(renderedAudit.feeListsWithoutAnnualFee).toBe(0);
    expect(renderedAudit.feeListsWithoutUpfrontFee).toBe(0);
  });
});
