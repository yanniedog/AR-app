import {
  computeChanges,
  hrefFromNotificationData,
  notificationDataFromMessage,
  productDeepLink,
  searchDeepLink,
} from '../src/data/notifications';
import type { CorePayload, RateRow } from '../src/types';
import { setSuitabilityAllowed } from '../src/data/suitabilityGate';
import { makeSavedRateRef } from '../src/data/savedRates';

const mk = (over: Partial<RateRow>): RateRow => ({
  provider: 'Bank A',
  product_key: 'k',
  product_name: 'Product',
  rate: '0.05',
  ...over,
});

function core(rate: string, rbaRate = 4.35, rbaDate = '2026-05-06'): CorePayload {
  return {
    schema_version: 1,
    run_date: '2026-05-19',
    sections: {
      Mortgage: { rates: [mk({ product_key: 'A|1', rate })], ribbon: emptyRibbon() },
      Savings: { rates: [], ribbon: emptyRibbon() },
      TD: { rates: [], ribbon: emptyRibbon() },
    },
    brands: {},
    rba: [
      { date: '2026-03-18', rate: 4.1 },
      { date: rbaDate, rate: rbaRate },
    ],
  };
}

function nextCore(rate: string): CorePayload {
  return { ...core(rate), run_date: '2026-05-20' };
}

function emptyRibbon() {
  return {
    counts: { rates: 0, products: 0, providers: 0 },
    range: { min: null, max: null, mean: null, median: null },
    providers: [],
  };
}

describe('computeChanges', () => {
  test('no previous payload -> no messages', () => {
    expect(computeChanges(null, core('0.05'), [], 5)).toEqual([]);
  });

  test('best-rate move beyond threshold notifies', () => {
    const msgs = computeChanges(core('0.0579'), nextCore('0.0574'), [], 5);
    expect(msgs.length).toBeGreaterThanOrEqual(1);
    expect(msgs[0].title).toContain('Home loans');
  });

  test('compares previous best rates using the suitability of that edition', () => {
    const previous = core('0.05');
    previous.sections.Mortgage.rates.push(mk({ product_key: 'removed', rate: '0.04' }));
    setSuitabilityAllowed(new Set(['A|1']));
    try {
      expect(computeChanges(previous, nextCore('0.05'), [], 5)).toContainEqual(expect.objectContaining({
        body: expect.stringContaining('4.00% → 5.00%'),
      }));
    } finally {
      setSuitabilityAllowed(null);
    }
  });

  test('standard-only comparisons respect edition-specific allowlists when details are absent', () => {
    const previous = core('0.05');
    const current = nextCore('0.04');
    expect(computeChanges(previous, current, [], 5, [], null, null, 'base', 'comparison',
      { previous: new Set(['A|1']), current: new Set() })).toEqual([]);
    expect(computeChanges(previous, current, [], 5, [], null, null, 'base', 'comparison',
      { previous: new Set(['A|1']), current: new Set(['A|1']) })).toHaveLength(1);
  });

  test('move below threshold is ignored', () => {
    expect(computeChanges(core('0.0576'), nextCore('0.0574'), [], 5)).toEqual([]);
  });

  test.each(['2026-05-18', '2026-05-19', '2026-05-21', '2026-05-32'])(
    'daily alerts require a valid next date, received %s', run_date => {
      expect(computeChanges(core('0.0579'), { ...core('0.0574'), run_date }, ['A|1'], 5)).toEqual([]);
    },
  );

  test('RBA changes survive an edition gap independently of daily rate alerts', () => {
    const before = core('0.05', 4.35, '2026-05-06');
    const after = { ...core('0.04', 4.6, '2026-06-10'), run_date: '2026-06-11' };
    expect(computeChanges(before, after, ['A|1'], 5)).toEqual([
      expect.objectContaining({ rbaAlert: { date: '2026-06-10', rate: 4.6, previousRate: 4.35 } }),
    ]);
  });

  test('RBA change notifies', () => {
    const before = core('0.05', 4.35, '2026-05-06');
    const after = core('0.05', 4.6, '2026-06-10');
    const msgs = computeChanges(before, after, [], 5);
    expect(msgs.some((m) => m.title.includes('RBA'))).toBe(true);
  });

  test('RBA date-only change (same rate) is ignored', () => {
    const before = core('0.05', 4.35, '2026-05-06');
    const after = core('0.05', 4.35, '2026-06-10');
    const msgs = computeChanges(before, after, [], 5);
    expect(msgs.some((m) => m.title.includes('RBA'))).toBe(false);
  });

  test('RBA hold notifies and links to hold-capable decision history', () => {
    const before = core('0.05', 4.35, '2026-05-06');
    before.rba_holds = ['2026-06-16'];
    const after = core('0.05', 4.35, '2026-05-06');
    after.rba_holds = ['2026-06-16', '2026-08-11'];
    const msgs = computeChanges(before, after, [], 5);
    expect(msgs).toContainEqual(expect.objectContaining({
      title: 'RBA cash rate held',
      body: 'Held: 4.35%',
      href: 'arrates://rba',
    }));
  });

  test('RBA hold uses the rate applicable on the hold date', () => {
    const before = core('0.05', 4.35, '2026-05-06');
    before.rba_holds = [];
    const after = core('0.05', 4.6, '2026-09-30');
    after.rba = [
      { date: '2026-05-06', rate: 4.35 },
      { date: '2026-09-30', rate: 4.6 },
    ];
    after.rba_holds = ['2026-08-11'];
    const hold = computeChanges(before, after, [], 5)
      .find((message) => message.title === 'RBA cash rate held');
    expect(hold?.body).toBe('Held: 4.35%');
  });

  test('watchlisted product change notifies', () => {
    const msgs = computeChanges(core('0.0579'), nextCore('0.0574'), ['A|1'], 5);
    expect(msgs.some((m) => m.body.includes('→'))).toBe(true);
  });

  test('mortgage watchlist alerts follow comparison rate by default', () => {
    const before = core('0.0600');
    const after = nextCore('0.0600');
    before.sections.Mortgage.rates[0].comparison_rate = '0.0650';
    after.sections.Mortgage.rates[0].comparison_rate = '0.0640';
    expect(computeChanges(before, after, ['A|1'], 5).some((m) => m.body.includes('→'))).toBe(true);
  });

  test('mortgage watchlist does not announce an advertised move when comparison is unchanged', () => {
    const before = core('0.0600');
    const after = nextCore('0.0550');
    before.sections.Mortgage.rates[0].comparison_rate = '0.0650';
    after.sections.Mortgage.rates[0].comparison_rate = '0.0650';
    expect(computeChanges(before, after, ['A|1'], 5)).toEqual([]);
  });

  test.each([
    ['starts', undefined, '0.0650'],
    ['stops', '0.0650', undefined],
  ])('mortgage comparison-rate publication %s without creating a false rate move', (_label, oldComparison, newComparison) => {
    const before = core('0.0600');
    const after = nextCore('0.0600');
    before.sections.Mortgage.rates[0].comparison_rate = oldComparison;
    after.sections.Mortgage.rates[0].comparison_rate = newComparison;
    expect(computeChanges(before, after, ['A|1'], 5)).toEqual([]);
  });

  function multiRowCore(rates: { rate_index: number; rate: string }[], run_date = '2026-05-19'): CorePayload {
    return {
      schema_version: 1,
      run_date,
      sections: {
        Mortgage: { rates: rates.map((r) => mk({ product_key: 'M|1', term_months: r.rate_index * 12, ...r })), ribbon: emptyRibbon() },
        Savings: { rates: [], ribbon: emptyRibbon() },
        TD: { rates: [], ribbon: emptyRibbon() },
      },
      brands: {},
      rba: [{ date: '2026-05-06', rate: 4.35 }],
    };
  }

  test('watchlist matches rows by rate_index (catches non-first row change)', () => {
    const before = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0700' },
    ]);
    const after = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0650' },
    ], '2026-05-20');
    expect(computeChanges(before, after, ['M|1'], 5).some((m) => m.body.includes('→'))).toBe(true);
  });

  test('exact saved rate ignores changes to sibling variants', () => {
    const before = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0700' },
    ]);
    const after = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0650' },
    ], '2026-05-20');
    const exact = makeSavedRateRef(before.sections.Mortgage.rates[0]);
    expect(computeChanges(before, after, [exact], 5)).toEqual([]);
  });

  test('watchlist message includes productKey for tap routing', () => {
    const msgs = computeChanges(core('0.0579'), nextCore('0.0574'), ['A|1'], 5);
    const hit = msgs.find((m) => m.productKey === 'A|1');
    expect(hit?.productKey).toBe('A|1');
  });

  test('existing exact saved refs fail closed when the canonical tier is alert-ineligible', () => {
    const before = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0500' },
    ]);
    const after = multiRowCore([
      { rate_index: 1, rate: '0.0550' },
      { rate_index: 2, rate: '0.0500' },
    ], '2026-05-20');
    const exact = makeSavedRateRef(before.sections.Mortgage.rates[0]);
    before.sections.Mortgage.rates[0].exact_alert_eligible = false;
    after.sections.Mortgage.rates[0].exact_alert_eligible = false;
    expect(computeChanges(before, after, [exact], 5)).toEqual([]);
  });

  test('watchlist requires unambiguous matching terms even if an index is recycled', () => {
    const before = core('0.06'), after = nextCore('0.05');
    after.sections.Mortgage.rates[0].term_months = 24;
    expect(computeChanges(before, after, ['A|1'], 5).some(m => m.productKey)).toBe(false);
    delete after.sections.Mortgage.rates[0].term_months;
    after.sections.Mortgage.rates.push({ ...after.sections.Mortgage.rates[0], rate_index: 7 });
    expect(computeChanges(before, after, ['A|1'], 5).some(m => m.productKey)).toBe(false);
  });

  test('watchlist ignores pure row-order changes', () => {
    const before = multiRowCore([
      { rate_index: 1, rate: '0.0600' },
      { rate_index: 2, rate: '0.0700' },
    ]);
    const after = multiRowCore([
      { rate_index: 2, rate: '0.0700' },
      { rate_index: 1, rate: '0.0600' },
    ], '2026-05-20');
    expect(computeChanges(before, after, ['M|1'], 5)).toEqual([]);
  });
});

describe('notification deep links', () => {
  test('productDeepLink encodes key and rate index', () => {
    expect(productDeepLink('A|1', 2)).toBe('arrates://product/A%7C1?ri=2');
  });

  test('searchDeepLink carries section and query', () => {
    const url = searchDeepLink({ section: 'Mortgage', query: 'offset', subscriptionId: 'search:abc' });
    expect(url).toContain('arrates://search?');
    expect(url).toContain('section=Mortgage');
    expect(url).toContain('query=offset');
    expect(url).toContain('sub=search%3Aabc');
  });

  test('notificationDataFromMessage includes productKey', () => {
    const data = notificationDataFromMessage({
      title: 'Rate changed',
      body: 'No change',
      productKey: 'W|9',
      rateIndex: 1,
    });
    expect(data.productKey).toBe('W|9');
    expect(data.rateIndex).toBe('1');
    expect(data.url).toBe('arrates://product/W%7C9?ri=1');
  });

  test('hrefFromNotificationData resolves product payload', () => {
    const href = hrefFromNotificationData({ productKey: 'A|1', rateIndex: '2' });
    expect(href).toEqual({
      pathname: '/product/[key]',
      params: { key: 'A|1', ri: '2' },
    });
  });

  test('hrefFromNotificationData resolves arrates url', () => {
    expect(hrefFromNotificationData({ url: 'arrates://search?section=Mortgage' })).toBe(
      '/search?section=Mortgage',
    );
  });

  test('hrefFromNotificationData ignores invalid rateIndex', () => {
    const href = hrefFromNotificationData({ productKey: 'A|1', rateIndex: 'nope' });
    expect(href).toEqual({ pathname: '/product/[key]', params: { key: 'A|1' } });
  });

  test('hrefFromNotificationData returns null for empty payload', () => {
    expect(hrefFromNotificationData(null)).toBeNull();
    expect(hrefFromNotificationData({})).toBeNull();
    expect(hrefFromNotificationData({ url: 'https://example.com' })).toBeNull();
  });
});
