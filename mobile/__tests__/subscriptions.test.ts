import { setSuitabilityAllowed } from '../src/data/suitabilityGate';
import { computeChanges } from '../src/data/notifications';
import { makeSavedRateRef } from '../src/data/savedRates';
import {
  addSubscription,
  buildSearchLabel,
  computeSubscriptionChanges,
  isProductSubscribed,
  makeProductSubscription,
  findSearchSubscription,
  makeSearchSubscription,
  migrateProductSubscriptionAliases,
  normalizeFilterSnapshot,
  refreshProductSubscriptionLabels,
  removeSubscription,
  rowsForSearchSubscription,
  savedRatesWithAlerts,
} from '../src/data/subscriptions';
import type { CorePayload, RateRow } from '../src/types';

const mk = (over: Partial<RateRow>): RateRow => ({
  provider: 'Bank A',
  product_key: 'A|1',
  product_name: 'Home loan',
  rate: '0.05',
  rate_index: 1,
  rate_type: 'VARIABLE',
  taxonomy_path: 'HOME_LOAN.OO.PI.VARIABLE.LVR_70_80',
  ...over,
});

function emptyRibbon() {
  return {
    counts: { rates: 0, products: 0, providers: 0 },
    range: { min: null, max: null, mean: null, median: null },
    providers: [],
  };
}

function core(rows: RateRow[], run_date = '2026-05-19'): CorePayload {
  return {
    schema_version: 1,
    run_date,
    sections: {
      Mortgage: { rates: rows, ribbon: emptyRibbon() },
      Savings: { rates: [], ribbon: emptyRibbon() },
      TD: { rates: [], ribbon: emptyRibbon() },
    },
    brands: {},
    rba: [{ date: '2026-05-06', rate: 4.35 }],
  };
}

describe('subscription CRUD', () => {
  test('add dedupes by id', () => {
    const sub = makeProductSubscription(mk({}), 1);
    expect(addSubscription(addSubscription([], sub), sub)).toHaveLength(1);
  });

  test('product subscribed checks rate_index', () => {
    const row = mk({ product_key: 'P|1', rate_index: 2 });
    const list = addSubscription([], makeProductSubscription(row, 2));
    expect(isProductSubscribed(list, 'P|1', 2)).toBe(true);
  });
  test('product subscribed handles null rateIndex independently per product', () => {
    const row1 = mk({ product_key: 'P|1' });
    const list = addSubscription([], makeProductSubscription(row1, null));
    expect(isProductSubscribed(list, 'P|1', null)).toBe(true);
    expect(isProductSubscribed(list, 'P|2', null)).toBe(false);
    expect(isProductSubscribed(list, 'P|1', 0)).toBe(false);
  });

  test('removeSubscription removes product subscription', () => {
    const row = mk({ product_key: 'P|1', rate_index: 2 });
    const sub = makeProductSubscription(row, 2);
    const withSub = addSubscription([], sub);
    const withoutSub = removeSubscription(withSub, sub.id);
    expect(isProductSubscribed(withoutSub, 'P|1', 2)).toBe(false);
    expect(withoutSub).toHaveLength(0);
  });

  test('saved tiers are notification sources only while their exact alert is enabled', () => {
    const exactRow = mk({ product_key: 'P|1', rate_index: 2 });
    const otherRow = mk({ product_key: 'P|2', rate_index: 3 });
    const saved = [makeSavedRateRef(exactRow, 'rate'), makeSavedRateRef(otherRow, 'rate')];
    const alert = makeProductSubscription(exactRow, 2);

    expect(savedRatesWithAlerts(saved, [alert])).toEqual([saved[0]]);
    expect(savedRatesWithAlerts(saved, removeSubscription([alert], alert.id))).toEqual([]);
  });

  test('computeSubscriptionChanges silent when rate unchanged', () => {
    const row = mk({ product_key: 'P|1', rate_index: 0, rate: '0.05' });
    const before = core([row]);
    const after = core([{ ...row, rate: '0.05' }], '2026-05-20');
    const subs = addSubscription([], makeProductSubscription(row, 0));
    expect(computeSubscriptionChanges(before, after, subs, 5)).toEqual([]);
  });

  test('migrates product-wide aliases and drops unauthenticated exact subscriptions', () => {
    const productWide = makeProductSubscription(mk({ product_key: 'OLD|HOME' }), null);
    const exact = makeProductSubscription(mk({ product_key: 'OLD|HOME', rate_index: 7 }), 7);
    const search = makeSearchSubscription({
      section: 'Mortgage',
      path: [],
      hierarchyScoped: false,
      query: '',
      filters: normalizeFilterSnapshot({
        providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [],
        depositKinds: [], interestPayments: [], accountFeatures: [], eligibilityCriteria: [],
        includeNonStandard: false,
      }),
    });
    const migrated = migrateProductSubscriptionAliases(
      [productWide, exact, search],
      new Map([['OLD|HOME', { productKey: 'product:v1:canonical' }]]),
    );

    expect(migrated.subscriptions).toEqual([
      {
        ...productWide,
        id: 'product:product:v1:canonical:all',
        productKey: 'product:v1:canonical',
      },
      search,
    ]);
    expect(migrated.droppedExactSubscriptionIds).toEqual([exact.id]);
  });

});

describe('filter matching helpers', () => {
  test('rowsForSearchSubscription applies filters', () => {
    const rows = [mk({ product_key: 'A|1', provider: 'Bank A', rate_type: 'VARIABLE' })];
    const sub = makeSearchSubscription({
      section: 'Mortgage',
      path: ['OO'],
      hierarchyScoped: true,
      query: '',
      filters: normalizeFilterSnapshot({
        providers: ['Bank A'],
        rateTypes: ['VARIABLE'],
        lvrTiers: [],
        repaymentTypes: [],
        loanPurposes: [],
        depositKinds: [],
        interestPayments: [],
        accountFeatures: [],
        eligibilityCriteria: [],
        includeNonStandard: false,
      }),
    });
    expect(rowsForSearchSubscription(core(rows), sub)).toHaveLength(1);
  });

test('does not apply the installed edition to old search eligibility', () => {
    const rows = [mk({ product_key: 'A|1', provider: 'Bank A' })];
    const filters = normalizeFilterSnapshot({} as Parameters<typeof normalizeFilterSnapshot>[0]);
    const sub = makeSearchSubscription({ section: 'Mortgage', query: '', path: [], hierarchyScoped: false, filters });
    setSuitabilityAllowed(new Set(['A|1']));
    try {
      expect(rowsForSearchSubscription(core(rows), sub, { 'A|1': { eligibility: [{ label: 'STAFF' }] } })).toEqual([]);
      // null details leave the lender-page filter off so this asserts eligibility only.
      expect(rowsForSearchSubscription(core(rows), sub, null)).toEqual(rows);
      expect(rowsForSearchSubscription(core(rows), sub, null, new Set())).toEqual([]);
    } finally {
      setSuitabilityAllowed(null);
    }
  });

  test('search alerts keep the lender-page restriction unless the saved search opted out', () => {
    const rows = [mk({ product_key: 'A|1', provider: 'Bank A' }), mk({ product_key: 'B|1', provider: 'Bank B' })];
    const details = { 'A|1': { links: { overview: 'https://www.anz.com.au/personal/bank-accounts/savings-accounts/online-saver/' } }, 'B|1': { links: {} } };
    const snapshot = { providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [], depositKinds: [],
      interestPayments: [], accountFeatures: [], eligibilityCriteria: [], includeNonStandard: true };
    const sub = (filters: typeof snapshot & { includeUnlinkedProducts?: boolean }) => makeSearchSubscription({
      section: 'Mortgage', path: [], hierarchyScoped: false, query: '', filters: normalizeFilterSnapshot(filters) });
    expect(rowsForSearchSubscription(core(rows), sub(snapshot), details).map(row => row.product_key)).toEqual(['A|1']);
    expect(rowsForSearchSubscription(core(rows), sub({ ...snapshot, includeUnlinkedProducts: true }), details)).toHaveLength(2);
    expect(rowsForSearchSubscription(core(rows), sub(snapshot), null)).toHaveLength(2);
    expect(rowsForSearchSubscription(core(rows), sub(snapshot), details, null, key => key === 'B|1' ? 'https://www.anz.com.au/rates/' : undefined)).toHaveLength(2);
    expect(normalizeFilterSnapshot({ ...snapshot, includeUnlinkedProducts: true }).includeUnlinkedProducts).toBe(true);
  });

  test('saved search stores display sort without duplicating alert identity', () => {
    const input = {
      section: 'Mortgage' as const,
      path: ['OO'],
      hierarchyScoped: true,
      query: 'offset',
      sort: 'bank' as const,
      filters: normalizeFilterSnapshot({
        providers: ['Bank A'],
        rateTypes: [],
        lvrTiers: [],
        repaymentTypes: [],
        loanPurposes: [],
        depositKinds: [],
        interestPayments: [],
        accountFeatures: [],
        eligibilityCriteria: [],
        includeNonStandard: false,
      }),
    };
    const sub = makeSearchSubscription(input);
    expect(sub.sort).toBe('bank');
    expect(sub.id).toBe(makeSearchSubscription({ ...input, sort: 'rate' }).id);
  });

  test('normalizes and persists fact criteria deterministically', () => {
    const normalized = normalizeFilterSnapshot({
      providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [],
      depositKinds: [], interestPayments: [], accountFeatures: [], eligibilityCriteria: [],
      factCriteria: [
        { sourceType: 'min_age', operator: 'lte', value: 18, unit: 'year' },
        { canonicalKey: 'feature.offset', operator: 'eq', value: true, unit: 'boolean' },
      ],
      includeNonStandard: false,
    });

    expect(normalized.factCriteria).toEqual([
      { canonicalKey: 'feature.offset', operator: 'eq', value: true, unit: 'boolean' },
      { sourceType: 'MIN_AGE', operator: 'lte', value: 18, unit: 'year' },
    ]);
  });

  test('match mode is part of a saved search identity', () => {
    const base = {
      providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [],
      depositKinds: [], interestPayments: [], accountFeatures: [], eligibilityCriteria: [],
      factCriteria: [{ canonicalKey: 'feature.offset', operator: 'exists' as const }], includeNonStandard: false,
    };
    const input = { section: 'Mortgage' as const, path: [], hierarchyScoped: false, query: '', sort: 'rate' as const };
    const matching = makeSearchSubscription({ ...input, filters: normalizeFilterSnapshot(base) });
    const unknown = makeSearchSubscription({ ...input, filters: normalizeFilterSnapshot({ ...base, factMatchMode: 'unknown' }) });
    expect(unknown.id).not.toBe(matching.id);
    expect(findSearchSubscription([matching], { ...input, filters: { ...base, factMatchMode: 'unknown' } })).toBeUndefined();
    expect(findSearchSubscription([unknown], { ...input, filters: { ...base, factMatchMode: 'unknown' } })?.id).toBe(unknown.id);
  });

  test('buildSearchLabel is compact', () => {
    const label = buildSearchLabel('Mortgage', ['OO'], 'bonus', {
      providers: [],
      rateTypes: [],
      lvrTiers: [],
      repaymentTypes: [],
      loanPurposes: [],
      depositKinds: [],
      interestPayments: [],
      accountFeatures: [],
      eligibilityCriteria: [],
      includeNonStandard: false,
    });
    expect(label).toContain('Home loans');
    expect(label).toContain('bonus');
  });
});

describe('computeSubscriptionChanges', () => {
  test('withholds a product subscription across a gap or a change of financial terms', () => {
    const before = core([mk({ rate: '0.0600', rate_index: 1 })]);
    const after = core([mk({ rate: '0.0550', rate_index: 1 })], '2026-05-21');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeSubscriptionChanges(before, after, [sub], 5)).toEqual([]);
    expect(computeChanges(before, after, [], 5, [sub])).toEqual([]);
    after.run_date = '2026-05-20';
    after.sections.Mortgage.rates[0].lvr_tier = 'lvr_70-80%';
    expect(computeSubscriptionChanges(before, after, [sub], 5)).toEqual([]);
  });

  test('product subscription notifies on row rate move', () => {
    const before = core([mk({ rate: '0.0600', rate_index: 1 })]);
    const after = core([mk({ rate: '0.0550', rate_index: 1 })], '2026-05-20');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeSubscriptionChanges(before, after, [sub], 5)[0].body).toContain('→');
  });

  test('mortgage product subscriptions use comparison-rate moves by default', () => {
    const before = core([mk({ rate: '0.0600', comparison_rate: '0.0650', rate_index: 1 })]);
    const after = core([mk({ rate: '0.0600', comparison_rate: '0.0640', rate_index: 1 })], '2026-05-20');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeSubscriptionChanges(before, after, [sub], 5)[0].body).toContain('→');
  });

  test('existing exact subscriptions fail closed for alert-ineligible canonical tiers', () => {
    const before = core([mk({ rate: '0.0600', rate_index: 1, exact_alert_eligible: false })]);
    const after = core([mk({ rate: '0.0550', rate_index: 1, exact_alert_eligible: false })], '2026-05-20');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeSubscriptionChanges(before, after, [sub], 5)).toEqual([]);
  });

  test('mortgage product subscriptions ignore comparison-rate availability transitions', () => {
    const before = core([mk({ rate: '0.0600', rate_index: 1 })]);
    const after = core([mk({ rate: '0.0600', comparison_rate: '0.0650', rate_index: 1 })], '2026-05-20');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeSubscriptionChanges(before, after, [sub], 5)).toEqual([]);
  });

  test('computeChanges includes subscription messages', () => {
    const before = core([mk({ rate: '0.0600', rate_index: 1 })]);
    const after = core([mk({ rate: '0.0550', rate_index: 1 })], '2026-05-20');
    const sub = makeProductSubscription(mk({}), 1);
    expect(computeChanges(before, after, [], 5, [sub]).some((m) => m.body.includes('→'))).toBe(true);
  });
});

describe('stored product alert labels', () => {
  test('older LVR wording is refreshed while ids and search alerts are untouched', () => {
    const legacy = {
      ...makeProductSubscription(mk({ lvr_tier: 'lvr_=60%' }), 1),
      label: 'Bank A · Home loan (Variable · LVR =60%)',
    };
    const range = { ...legacy, id: 'product:A|2#1', label: 'Bank A · LVR 80 Saver (Variable · LVR 70-80%)' };
    const search = makeSearchSubscription({
      section: 'Mortgage', path: [], hierarchyScoped: false, query: 'LVR =60%',
      filters: normalizeFilterSnapshot({} as Parameters<typeof normalizeFilterSnapshot>[0]),
    });

    const refreshed = refreshProductSubscriptionLabels([legacy, range, search]);

    expect(refreshed.map((sub) => sub.label)).toEqual([
      'Bank A · Home loan (Variable · LVR ≤60.0%)',
      // Product names outside the generated suffix keep their own wording.
      'Bank A · LVR 80 Saver (Variable · LVR 70.0–80.0%)',
      search.label,
    ]);
    expect(refreshed.map((sub) => sub.id)).toEqual([legacy.id, range.id, search.id]);
    expect(refreshed[2]).toBe(search);
  });

  test('product-wide alerts keep the official product name verbatim', () => {
    const productWide = {
      ...makeProductSubscription(mk({ product_name: 'Home loan (LVR =60%)' }), null),
    };
    expect(productWide.label).toBe('Bank A · Home loan (LVR =60%)');
    expect(refreshProductSubscriptionLabels([productWide])[0].label).toBe('Bank A · Home loan (LVR =60%)');
  });

  test('current labels are returned unchanged, including the list identity', () => {
    const current = [makeProductSubscription(mk({ lvr_tier: 'lvr_=60%' }), 1)];
    expect(current[0].label).toBe('Bank A · Home loan (Variable · LVR ≤60.0%)');
    expect(refreshProductSubscriptionLabels(current)).toBe(current);
  });
});
