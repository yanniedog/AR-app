import placeholders from './fixtures/published-descriptive-placeholders-20260915.json';
import retainedBankRates from './fixtures/public_rates/history-rich-producer-6d33142.json';
import type { HistoricalBankRateCatalogue } from '../src/data/historicalBankRateCatalogueWire';
import {
  buildNegotiationBrief,
  buildNegotiationBriefCooperatively,
  buildRateReceipt,
  officialReceiptSources,
  rateReceiptShareText,
} from '../src/data/rateReceipt';
import { EMPTY_USER_RATE_SCENARIO, normalizeUserRateScenario } from '../src/data/userRateScenario';
import type { ProductDetail, RateRow, StandardizedProductDetail, StandardizedProductFact } from '../src/types';

function row(overrides: Partial<RateRow> = {}): RateRow {
  return {
    provider: 'Example Bank',
    product_key: 'example|loan',
    product_id: 'HL-1',
    product_name: 'Clear Variable Loan',
    rate: '0.055',
    comparison_rate: '0.057',
    rate_index: 4,
    rate_type: 'VARIABLE',
    ribbon_rate_structure: 'VARIABLE',
    ribbon_repayment_type: 'PRINCIPAL_AND_INTEREST',
    lvr_tier: 'LVR_70_80',
    loan_purpose: 'OWNER_OCCUPIED',
    account_class: 'standard',
    last_updated: '2026-08-03T04:30:00Z',
    ...overrides,
  };
}

const detail: ProductDetail = {
  eligibility: [{ name: 'Minimum age', value: '18', info: 'Australian resident' }],
  constraints: [{ label: 'MIN_LIMIT', value: '$150,000' }],
  fees: [{ name: 'Annual fee', value: '$0' }],
  links: {
    overview: 'https://examplebank.test/products/clear#rates',
    eligibility: 'https://examplebank.test/products/clear/eligibility',
    terms: 'http://examplebank.test/insecure',
  },
};

describe('rate receipt', () => {
  test('reviewed lowercase deposit enums retain their meaning in visible and shared receipt facts', () => {
    const receipt = buildRateReceipt({ row: row({ account_type: 'savings', account_class: 'standard', interest_payment: 'annually', ribbon_deposit_kind: 'basic' }), section: 'Savings', evidenceDate: '2026-10-15' });
    for (const [label, value] of [['Account type', 'Savings'], ['Account class', 'Standard'], ['Interest paid', 'Annually'], ['Tier', 'Basic']]) {
      expect(receipt.tier).toContainEqual({ label, value });
      expect(rateReceiptShareText(receipt)).toContain(`${label}: ${value}`);
    }
    const unreviewed = buildRateReceipt({ row: row({ account_type: 'Here is an explanatory source paragraph.' }), section: 'Savings', evidenceDate: '2026-10-15' });
    expect(rateReceiptShareText(unreviewed)).not.toContain('Here is an explanatory source paragraph.');
    expect(unreviewed.tier).toContainEqual({ label: 'Account type', value: 'Unknown' });
  });
  test('public share facts retain exact identity, known fees and sources without source prose', () => {
    const receipt = buildRateReceipt({ row: row(), section: 'Mortgage', evidenceDate: '2026-08-04', detail: {
      ...detail, fees: [{ name: 'Annual fee', value: '$0', info: 'With package' }],
      features: [{ name: 'Marketing', info: 'This paragraph must never appear in sharing.' }],
    } });
    const text = rateReceiptShareText(receipt);
    expect(text).toContain('Example Bank · Clear Variable Loan · Rate index: 4');
    expect(text).toContain('Advertised: 5.50%'); expect(text).toContain('Comparison: 5.70%');
    expect(text).toContain('Annual fee: $0 · Conditions: Unverified');
    expect(text).not.toContain('With package');
    expect(text).toContain('https://examplebank.test/products/clear');
    expect(text).toContain('Eligibility unverified'); expect(text).toContain('Fees unverified');
    expect(text).not.toContain('paragraph'); expect(text).not.toContain('Marketing');
  });
  test('captures an exact dated tier, conditions, fees and safe official evidence', () => {
    const receipt = buildRateReceipt({
      row: row(),
      section: 'Mortgage',
      evidenceDate: '2026-08-04',
      detail,
    });

    expect(receipt).toMatchObject({
      version: 1,
      productKey: 'example|loan',
      rateIndex: 4,
      evidenceDate: '2026-08-04',
      sourceUpdatedAt: '2026-08-03T04:30:00Z',
      advertisedRate: '5.50%',
      comparisonRate: '5.70%',
      cohort: 'standard',
    });
    expect(receipt.tier).toEqual(expect.arrayContaining([
      { label: 'Rate index', value: '4' },
      { label: 'Listed LVR', value: '>70.0%–80.0%' },
    ]));
    expect(receipt.conditions).toEqual(expect.arrayContaining([
      { label: 'Minimum age', value: '18 years · Australian resident' },
      { label: 'Minimum limit', value: '$150k' },
    ]));
    expect(receipt.fees).toContainEqual({ label: 'Annual fee', value: '$0' });
    expect(receipt.officialSources.map((source) => source.kind)).toEqual(['overview', 'eligibility']);
    expect(receipt.officialSources[0].url).toBe('https://examplebank.test/products/clear');
  });

  test('accepts only unique HTTPS official links and records missing evidence honestly', () => {
    expect(officialReceiptSources({
      overview: 'https://bank.test/product',
      eligibility: 'https://bank.test/product',
      fees: 'javascript:alert(1)',
      terms: 'http://bank.test/terms',
    })).toEqual([
      { kind: 'overview', label: 'Product', url: 'https://bank.test/product', hostname: 'bank.test' },
    ]);

    const receipt = buildRateReceipt({
      row: row({ ongoing_rate: '0', ribbon_deposit_kind: 'bonus', rate_type: 'BONUS' }),
      section: 'Savings',
      evidenceDate: '2026-08-04',
    });
    expect(receipt.ongoingRate).toBe('0%');
    expect(receipt.facts).toEqual(expect.arrayContaining([{ kind: 'source', state: 'unavailable' }, { kind: 'detailed-eligibility', state: 'unavailable' }]));
  });
});

describe('local negotiation brief', () => {
  test('uses explicit mortgage inputs and Standard-only observed comparables', () => {
    const selected = row({ rate: '0.05', comparison_rate: '0.052' });
    const receipt = buildRateReceipt({
      row: selected,
      section: 'Mortgage',
      evidenceDate: '2026-08-04',
      detail,
    });
    const scenario = normalizeUserRateScenario({
      mortgage: {
        mode: 'refi',
        propertyValue: '800000',
        loanBalance: '500000',
        currentRate: '6.00',
        years: '25',
      },
    });
    const brief = buildNegotiationBrief({
      receipt,
      scenario,
      sectionRows: [
        selected,
        row({ rate_index: 8, rate: '0.048' }),
        row({ product_key: 'best|1', product_name: 'Best standard', provider: 'Alpha', rate: '0.049' }),
        row({ product_key: 'other|1', product_name: 'Other standard', provider: 'Beta', rate: '0.054' }),
        row({ product_key: 'restricted|1', product_name: 'Staff loan', provider: 'Gamma', rate: '0.01', account_class: 'non_standard' }),
      ],
    });

    expect(brief.scenario).toEqual(expect.arrayContaining([
      { label: 'Your rate scenario', value: 'Refinancing' },
      { label: 'Loan amount', value: '$500k' },
      { label: 'Current entered rate', value: '6.00%' },
    ]));
    expect(brief.comparables.map((item) => item.productKey)).toEqual(['best|1', 'other|1']);
    expect(brief.comparables.some((item) => item.productKey === selected.product_key)).toBe(false);
    expect(brief.comparables.some((item) => item.productKey === 'restricted|1')).toBe(false);
    expect(brief.illustration).toMatchObject({
      balance: 500000,
      currentRate: '6.00%',
      selectedRate: '5.00%',
      annualDifference: 5000,
      direction: 'lower-cost',
    });
    expect(brief.illustration?.monthlyDifference).toBeCloseTo(416.67, 1);
    expect(brief.facts).toContainEqual({ kind: 'comparables', state: 'unmatched' });
    expect(brief.facts).toContainEqual({ kind: 'privacy', state: 'local-only' });
  });

  test('does not treat a variable mortgage loan term as a fixed rate period', () => {
    const selected = row({ term: 'P30Y', term_months: 360 });
    const receipt = buildRateReceipt({
      row: selected,
      section: 'Mortgage',
      evidenceDate: '2026-08-04',
    });
    const scenario = normalizeUserRateScenario({
      mortgage: {
        mode: 'refi',
        loanBalance: '500000',
        currentRate: '6.00',
      },
    });
    const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });

    expect(receipt.ratePeriodMonths).toBeNull();
    expect(brief.illustration).toMatchObject({
      annualDifference: 2500,
      periodDifference: 2500,
      periodLabel: 'per year',
    });
    expect(brief.illustration?.monthlyDifference).toBeCloseTo(208.33, 1);
  });

  test('bounds a published fixed mortgage illustration at the entered remaining term', () => {
    const catalogue = retainedBankRates as unknown as HistoricalBankRateCatalogue;
    const tier = catalogue.sections.Mortgage.find(({ row }) => row.provider === 'Bank of Melbourne' && row.rate_type === 'FIXED')!;
    const [start, , [publishedRate]] = tier.spans[0];
    const selected = { ...tier.row, rate: String(publishedRate / 100) };
    const receipt = buildRateReceipt({ row: selected, section: 'Mortgage', evidenceDate: catalogue.run_dates[start] });
    const mortgage = { mode: 'refi' as const, loanBalance: '500000', currentRate: '8.00' };
    const shorter = buildNegotiationBrief({ receipt, sectionRows: [selected], scenario: normalizeUserRateScenario({ mortgage: { ...mortgage, years: '0.5' } }) });
    const longer = buildNegotiationBrief({ receipt, sectionRows: [selected], scenario: normalizeUserRateScenario({ mortgage: { ...mortgage, years: '2' } }) });
    expect(receipt.ratePeriodMonths).toBe(12);
    expect(shorter.illustration).toMatchObject({ periodDifference: 2_650, periodLabel: '6 months · Remaining term', monthlyDifference: null });
    expect(longer.illustration).toMatchObject({ periodDifference: 5_300, periodLabel: '12 months · Published period', monthlyDifference: null });
    const invalid = buildNegotiationBrief({ receipt, sectionRows: [selected], scenario: normalizeUserRateScenario({ mortgage: { ...mortgage, years: '0' } }) });
    expect(invalid.illustration).toBeNull();
  });

  test('models a deposit improvement and avoids inventing a monthly TD return', () => {
    const selected = row({
      product_key: 'td|1',
      product_name: '12 Month TD',
      rate: '0.05',
      comparison_rate: undefined,
      ribbon_deposit_kind: 'fixed',
      term: 'P1Y',
    });
    const receipt = buildRateReceipt({
      row: selected,
      section: 'TD',
      evidenceDate: '2026-08-04',
    });
    const scenario = normalizeUserRateScenario({
      termDeposit: { balance: '100000', currentRate: '4.00' },
    });
    const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });

    expect(brief.illustration).toMatchObject({
      annualDifference: 1000,
      periodDifference: 1000,
      periodLabel: '12 months · at maturity',
      monthlyDifference: null,
      direction: 'higher-return',
    });
    expect(brief.illustration?.exclusions).toContain('maturity-instructions');
  });

  test('bounds TD and introductory illustrations to their published period', () => {
    const scenario = normalizeUserRateScenario({
      termDeposit: { balance: '100000', currentRate: '4.00' },
      savings: { balance: '100000', currentRate: '4.00' },
    });
    const tdRow = row({ product_key: 'td|3m', rate: '0.05', term: 'P3M' });
    const tdReceipt = buildRateReceipt({ row: tdRow, section: 'TD', evidenceDate: '2026-08-04' });
    const tdBrief = buildNegotiationBrief({ receipt: tdReceipt, scenario, sectionRows: [tdRow] });
    expect(tdBrief.illustration).toMatchObject({
      annualDifference: 1000,
      periodDifference: 250,
      periodLabel: '3 months · at maturity',
      monthlyDifference: null,
    });

    const introRow = row({ product_key: 'save|intro', rate: '0.05', rate_type: 'INTRODUCTORY', term: 'P3M' });
    const introReceipt = buildRateReceipt({ row: introRow, section: 'Savings', evidenceDate: '2026-08-04' });
    const introBrief = buildNegotiationBrief({ receipt: introReceipt, scenario, sectionRows: [introRow] });
    expect(introBrief.illustration).toMatchObject({
      periodDifference: 250,
      periodLabel: '3 months · Published period',
      monthlyDifference: null,
    });
  });

  test('suppresses TD dollars when no reliable term was published', () => {
    const selected = row({ product_key: 'td|unknown', rate: '0.05', term: undefined, term_months: undefined });
    const receipt = buildRateReceipt({ row: selected, section: 'TD', evidenceDate: '2026-08-04' });
    const scenario = normalizeUserRateScenario({ termDeposit: { balance: '100000', currentRate: '4.00' } });
    expect(buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] }).illustration).toBeNull();
  });

  test('does not fabricate a personal illustration without an explicit scenario', () => {
    const receipt = buildRateReceipt({
      row: row(),
      section: 'Mortgage',
      evidenceDate: '2026-08-04',
      detail,
    });
    const brief = buildNegotiationBrief({
      receipt,
      scenario: EMPTY_USER_RATE_SCENARIO,
      sectionRows: [row()],
    });
    expect(brief.scenario).toEqual([]);
    expect(brief.illustration).toBeNull();
  });

  test('uses the broad-availability gate for comparable mortgage rates', () => {
    const selected = row({ product_key: 'selected|loan', rate: '0.05' });
    const open = row({ product_key: 'open|loan', provider: 'Open Bank', rate: '0.051' });
    const staff = row({ product_key: 'staff|loan', product_name: 'Staff Home Loan', rate: '0.01' });
    const firstHomeOnly = row({ product_key: 'gated|loan', product_name: 'Variable Home Loan', rate: '0.02' });
    const receipt = buildRateReceipt({
      row: selected,
      section: 'Mortgage',
      evidenceDate: '2026-08-04',
    });
    const brief = buildNegotiationBrief({
      receipt,
      scenario: EMPTY_USER_RATE_SCENARIO,
      sectionRows: [selected, open, staff, firstHomeOnly],
      detailsProducts: {
        [firstHomeOnly.product_key]: {
          eligibility: [{ info: 'This loan is only available for first home buyers' }],
        },
      },
    });

    expect(brief.comparables.map((item) => item.productKey)).toEqual([open.product_key]);
    expect(brief.cohortSummary).toMatch(/^2 rates/);
  });

  test('does not call bonus or introductory savings tiers broadly available', () => {
    const selected = row({
      product_key: 'selected|save',
      comparison_rate: undefined,
      ribbon_deposit_kind: 'base',
      rate: '0.04',
    });
    const open = row({
      product_key: 'open|save',
      comparison_rate: undefined,
      ribbon_deposit_kind: 'base',
      rate: '0.041',
    });
    const bonus = row({
      product_key: 'bonus|save',
      comparison_rate: undefined,
      ribbon_deposit_kind: 'bonus',
      rate_type: 'BONUS',
      ongoing_rate: '0.01',
      rate: '0.06',
    });
    const receipt = buildRateReceipt({ row: selected, section: 'Savings', evidenceDate: '2026-08-04' });
    const brief = buildNegotiationBrief({
      receipt,
      scenario: EMPTY_USER_RATE_SCENARIO,
      sectionRows: [selected, open, bonus],
    });

    expect(brief.comparables.map((item) => item.productKey)).toEqual([open.product_key]);
    expect(brief.cohortSummary).toMatch(/^2 rates/);
    expect(brief.facts.filter((fact) => fact.kind === 'eligibility')).toHaveLength(1);
    expect(brief.facts.filter((fact) => fact.kind === 'costs')).toHaveLength(1);
  });
});

test('published label-only eligibility survives descriptive placeholder suppression in receipts', () => {
  const eligibility = placeholders.items.filter(i => i.kind === 'eligibility').map(i => i.item);
  expect(eligibility.length).toBeGreaterThan(0);
  const original = JSON.stringify(eligibility);
  const receipt = buildRateReceipt({ row: row(), section: 'Mortgage', evidenceDate: '2026-09-15', detail: { eligibility } });
  expect(receipt.conditions).toHaveLength(eligibility.length);
  for (const fact of receipt.conditions) { expect(fact.label).toBeTruthy(); expect(fact.value).not.toMatch(/\bnull\b/i); }
  expect(JSON.stringify(eligibility)).toBe(original);
  const explicit = buildRateReceipt({ row: row(), section: 'Mortgage', evidenceDate: '2026-09-15', detail: { constraints: [{ label: 'Zero', value: 0 }, { label: 'False', value: 'false' }] } });
  expect(explicit.conditions.map(fact => fact.value)).toEqual(['0', 'No']);
});

test.each(['Mortgage', 'Savings', 'TD'] as const)('cooperative %s brief preserves cohort, median and exact comparable tiers', async section => {
  const selected = row();
  const rows = Array.from({ length: 1200 }, (_, i) => row({ product_key: `product-${i % 150}`,
    rate_index: i, rate: String(0.02 + (i % 20) / 1000), account_class: i % 7 === 0 ? 'restricted' : 'standard' }));
  const input = { receipt: buildRateReceipt({ row: selected, section, evidenceDate: '2026-11-18' }),
    scenario: EMPTY_USER_RATE_SCENARIO, sectionRows: rows };
  const original = JSON.stringify(rows);
  const yieldControl = jest.fn(async () => {});
  expect(await buildNegotiationBriefCooperatively(input, { yieldControl })).toEqual(buildNegotiationBrief(input));
  expect(yieldControl.mock.calls.length).toBeGreaterThan(1);
  expect(JSON.stringify(rows)).toBe(original);
  let cancelled = false;
  expect(await buildNegotiationBriefCooperatively(input, { cancelled: () => cancelled,
    yieldControl: async () => { cancelled = true; } })).toBeNull();
});

test('brief retains exact loan arithmetic and displays LVR to three significant figures', () => {
  const selected = row();
  const receipt = buildRateReceipt({ row: selected, section: 'Mortgage', evidenceDate: '2026-11-18' });
  const scenario = normalizeUserRateScenario({ mortgage: { mode: 'refi', propertyValue: '775000', loanBalance: '650000', currentRate: '6.74', years: '25' } });
  const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });
  expect(brief.scenario).toContainEqual({ label: 'Scenario LVR', value: '83.9%' });
  expect(brief.illustration?.balance).toBe(650000);
});

test.each(['-6.74', 'invalid6.74'])('invalid entered rate %s cannot become a positive receipt illustration', currentRate => {
  const selected = row();
  const receipt = buildRateReceipt({ row: selected, section: 'Mortgage', evidenceDate: '2026-11-18' });
  const scenario = normalizeUserRateScenario({ mortgage: { mode: 'refi', propertyValue: '775000', loanBalance: '650000', currentRate } });
  const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });
  expect(brief.illustration).toBeNull();
  expect(brief.scenario).toContainEqual({ label: 'Current entered rate', value: 'Unknown' });
});

test('invalid buying input cannot borrow an old refinancing principal in a receipt', () => {
  const selected = row();
  const receipt = buildRateReceipt({ row: selected, section: 'Mortgage', evidenceDate: '2026-11-18' });
  const scenario = normalizeUserRateScenario({ mortgage: { mode: 'buy', propertyValue: 'invalid', loanBalance: '650000', currentRate: '6.74' } });
  const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });
  expect(brief.illustration).toBeNull();
  expect(brief.scenario.some(fact => fact.label === 'Loan amount')).toBe(false);
});

test('known zero savings rate remains zero in a receipt illustration', () => {
  const selected = row({ account_class: 'standard', ribbon_deposit_kind: 'basic' });
  const receipt = buildRateReceipt({ row: selected, section: 'Savings', evidenceDate: '2026-11-18' });
  const scenario = normalizeUserRateScenario({ savings: { balance: '1000', currentRate: '0' } });
  const brief = buildNegotiationBrief({ receipt, scenario, sectionRows: [selected] });
  expect(brief.scenario).toContainEqual({ label: 'Current entered rate', value: '0%' });
  expect(brief.illustration?.currentRate).toBe('0%');
  expect(brief.illustration?.annualDifference).toBe(55);
});

describe('rate receipt fact condensing', () => {
  const upfront = (balanceRate: string) => ({ label: 'UPFRONT', name: 'Upfront fee', balanceRate });
  const built = buildRateReceipt({
    row: row(), section: 'Mortgage', evidenceDate: '2026-12-04',
    detail: {
      eligibility: [{ label: 'BUSINESS' }, { label: 'NATURAL_PERSON' }, { label: 'OTHER' }, { label: 'OTHER' }],
      fees: [upfront('0.055'), upfront('0.0025'), upfront('0.06'), upfront('0.055'), { label: 'UPFRONT', name: 'Upfront fee', amount: '750' }],
    } as ProductDetail,
  });

  it('collapses same-shape percentage fees into one range and keeps fixed amounts', () => {
    const upfrontFees = built.fees.filter(fact => fact.label === 'Upfront fee');
    expect(upfrontFees).toHaveLength(2);
    expect(upfrontFees[0].value).toMatch(/^0\.250% – 6\.00%.* · 4$/);
    expect(upfrontFees[1].value).toContain('$750');
  });

  it('merges applicant types and removes repeated unknown criteria', () => {
    expect(built.conditions.filter(fact => /applicants/.test(fact.label))).toEqual([{ label: 'Business applicants · Individual applicants', value: 'Conditions: Unverified' }]);
    expect(built.conditions.filter(fact => fact.label === 'Other criterion · 2')).toHaveLength(1);
  });
});

describe('standardized receipt fee scope', () => {
  const percentageFee = (
    id: string,
    value: string,
    scope: NonNullable<StandardizedProductFact['scope']>,
  ): StandardizedProductFact => ({
    id,
    canonicalKey: 'fee.upfront',
    kind: 'fee',
    sourceType: 'UPFRONT',
    label: 'Upfront fee',
    labelStatus: 'reviewed',
    valueType: 'rate',
    value,
    unit: 'fraction',
    fee: {
      category: 'UPFRONT',
      isAnnual: false,
      isUpfront: true,
      amountStatus: 'rate',
      method: 'balance_rate',
      rateBasis: 'BALANCE',
    },
    scope,
    conditionStatus: 'none',
    evidenceState: 'observed',
  });

  const standardizedDetail = (facts: StandardizedProductFact[]): ProductDetail => ({
    standardized: {
      schemaVersion: 2,
      identity: {
        provider: 'Example Bank',
        productId: 'HL-1',
        productCategory: 'RESIDENTIAL_MORTGAGES',
        dataset: 'Mortgage',
        name: 'Clear Variable Loan',
        accountClass: 'standard',
        lastUpdated: '2026-12-04',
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
      facts,
      filterFacets: { featureKeys: [], eligibilityKeys: [], constraintKeys: [] },
    } satisfies StandardizedProductDetail,
  });

  it('keeps differently scoped percentage fees separate and still ranges same-scope ones', () => {
    const receipt = buildRateReceipt({
      row: row(),
      section: 'Mortgage',
      evidenceDate: '2026-12-04',
      detail: standardizedDetail([
        percentageFee('fee-a1', '0.01', { rateIndices: [1], appliesTo: ['OWNER_OCCUPIED'] }),
        percentageFee('fee-a2', '0.03', { rateIndices: [1], appliesTo: ['OWNER_OCCUPIED'] }),
        percentageFee('fee-b1', '0.02', { rateIndices: [2], appliesTo: ['INVESTMENT'] }),
      ]),
    });
    const upfront = receipt.fees.filter(fact => fact.label === 'Upfront fee');
    expect(upfront).toHaveLength(2);
    expect(upfront.some(fact => /^1\.00% – 3\.00%/.test(fact.value) && / · 2$/.test(fact.value))).toBe(true);
    expect(upfront.some(fact => fact.value.startsWith('2.00%') && !fact.value.includes('–'))).toBe(true);
  });
});

describe('shared fact condensing', () => {
  it('condenses detail-page percentage fees and applicants in every product section', () => {
    const { condenseRateFacts, uiDetailItem, uiLegacyDetailFacts } = jest.requireActual('../src/lib/productUiFacts');
    const fees = ['0.01', '0.03', '0.02'].map(balanceRate => ({ label: 'UPFRONT', name: 'Upfront fee', balanceRate }));
    const rows = fees.map((item, index) => ({ item, fact: uiDetailItem(item, index, 'Fees'), label: 'Upfront fee' }));
    const out = condenseRateFacts(rows, (r: any) => r.fact.value, (h: any, value: string) => ({ ...h, fact: { ...h.fact, value } }));
    expect(out).toHaveLength(1);
    expect(out[0].fact.value).toMatch(/^1\.00% – 3\.00%.* · 3$/);
    const legacy = uiLegacyDetailFacts([{ label: 'BUSINESS' }, { label: 'NATURAL_PERSON' }], 'Eligibility');
    expect(legacy).toHaveLength(1);
    expect(legacy[0].value).toBe('Conditions: Unverified');
  });
});

describe('receipt condensing keeps published values', () => {
  const receiptFor = (detail: ProductDetail) => buildRateReceipt({ row: row(), section: 'Mortgage', evidenceDate: '2026-12-04', detail });
  it('keeps explicit applicant values and residency qualifiers', () => {
    const explicit = receiptFor({ eligibility: [{ label: 'BUSINESS', value: 'false' }, { label: 'NATURAL_PERSON', value: 'true' }] } as ProductDetail);
    expect(explicit.conditions.map(fact => [fact.label, fact.value])).toEqual([['Business applicants', 'No'], ['Individual applicants', 'Yes']]);
  });
  it('merges every repeated presence-only applicant row', () => {
    const repeated = receiptFor({ eligibility: [{ label: 'BUSINESS' }, { label: 'NATURAL_PERSON' }, { label: 'NATURAL_PERSON', info: 'x' }] } as ProductDetail);
    expect(repeated.conditions.filter(fact => /applicants/.test(fact.label))).toHaveLength(1);
  });
  it('never collapses distinct percentage constraints', () => {
    const lvrs = receiptFor({ constraints: ['0.8', '0.9', '0.95'].map(value => ({ label: 'MAX_LVR', value })) } as ProductDetail);
    expect(lvrs.conditions).toHaveLength(3);
  });
});
