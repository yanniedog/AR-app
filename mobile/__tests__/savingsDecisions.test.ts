import { amountUnits, bestCycle, switchEstimate, type BonusStop } from '../src/data/savingsDecisions';
import { bonusTemplate } from '../src/data/bonusEvidence';
import { rateConditionId } from '../src/data/rateConditions';
import { movementDays } from '../src/components/market/MovementCalendar';
import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import type { ProductDetail, RateRow } from '../src/types';
import bundles from './fixtures/linked-bonus-2026-12-16-r000002.json';

const start = '2026-12-16';
const input = { reserve: 200_000, limit: 200_000, fee: 100, days: 2, reserveRate: 5000 };
const a: BonusStop = { bank: 'gsb', key: 'a', minimum: 200_000, cap: 10_000_000, balance: 1_000_000,
  bonus: 5250, costs: 0, confirmed: true, early: true, lag: 0 };
const b: BonusStop = { ...a, bank: 'boq', key: 'b', minimum: 100_000, lag: 1, early: false, bonus: 5000 };

test('preserves one reserve, all transfer legs and separate earning periods across December', () => {
  const plan = bestCycle([b, a], input, start)!.best!;
  expect(plan).toMatchObject({ legs: 3, cash: 200_000, fees: 300, out: '2027-01-01', back: '2027-01-07' });
  expect(plan.schedule[0]).toMatchObject({ key: 'a', arrival: '2027-01-03', deadline: '2027-01-30',
    earning: '2027-01-01', gain: 4459 });
  expect(plan.schedule[1]).toMatchObject({ key: 'b', arrival: '2027-01-05', deadline: '2027-01-31',
    earning: '2027-02-01', gain: 3836 });
  expect(plan.lost).toBe(164);
  expect(plan.net).toBe(4459 + 3836 - 300 - 164);
  const slower = bestCycle([b, a], { ...input, days: 3 }, start)!.best!;
  expect(slower.gross).toBe(plan.gross);
  expect(slower.lost).toBeGreaterThan(plan.lost);
  expect(slower.net).toBeLessThan(plan.net);
});

test('omits uneconomic stops, avoids duplicate banks, honours limits, and considers no action', () => {
  expect(bestCycle([a, { ...b, balance: 100 }], input, start)!.best!.schedule.map(s => s.key)).toEqual(['a']);
  expect(bestCycle([a, { ...b, bank: a.bank }], input, start)!.best!.legs).toBe(2);
  expect(bestCycle([a, b], { ...input, limit: 100_000 }, start)!.best!.cash).toBe(100_000);
  expect(bestCycle([a], { ...input, reserve: 199_999 }, start)!.best).toBeNull();
  expect(bestCycle([a, b], { ...input, fee: 5000 }, start)!.keep).toBe(true);
  expect(bestCycle([a, b], input, start)!.keep).toBe(false);
  expect(bestCycle([a, { ...b, costs: 3800 }], input, start)!.best!.schedule.map(s => s.key)).toEqual(['a']);
  expect(bestCycle([a, { ...b, costs: 300 }], input, start)!.best!.net).toBe(7531);
  expect(bestCycle([a], { ...input, days: 14 }, '2027-01-02')!.best).toBeNull();
  expect(bestCycle([a], { ...input, days: 14 }, '2028-01-02')!.best?.back).toBe('2028-02-29');
  expect(bestCycle([{ ...a, confirmed: false }, { ...b, balance: b.cap + 1 }], input, start)!.best).toBeNull();
  expect(bestCycle([a], { ...input, days: 0 }, start)).toBeNull();
  expect(bestCycle([a], input, '2026-02-29')).toBeNull();
});

test('switch calculation includes every one-off, ongoing fees and uninvested days exactly once', () => {
  const values = { balance: '10,000', current: '4', target: '5', oldMonthly: '1', newMonthly: '2',
    open: '10', move: '5', forfeit: '0', switchFee: '7', close: '3', lostDays: '2' };
  expect(switchEstimate(values)).toMatchObject({ once: 2500, gross: 10000, recurring: 1200, lost: 274, net: 6026, recovery: 4 });
  expect(switchEstimate({ ...values, forfeit: '60.27' })).toMatchObject({
    once: 8527, components: [1000, 500, 700, 300, 6027], net: -1, recovery: null,
  });
  expect(switchEstimate({ ...values, target: '3' })!.recovery).toBeNull();
  for (const field of Object.keys(values)) expect(switchEstimate({ ...values, [field]: '' })).toBeNull();
  expect(amountUnits('0.01')).toBe(1);
  expect(amountUnits('0.005', 3)).toBe(5);
  for (const text of ['1,50', '1,2,3', '-1', '1e5', 'NaN', '1.001']) expect(amountUnits(text)).toBeNull();
});

test('reviewed first tier is unavailable if the source wording, cap or inventory changes', () => {
  const product_key = 'Great Southern Bank|2000-3100|TRANS_AND_SAVINGS_ACCOUNTS|Home Saver';
  const row = { product_key, product_id: '2000-3100', provider: 'Great Southern Bank', product_name: 'Home Saver',
    account_class: 'standard', rate_index: 1, rate_type: 'BONUS', ribbon_deposit_kind: 'bonus', rate: '0.0525',
    balance_min: '1', balance_max: '100000',
    term: 'Receive bonus interest on balances up to $100,000 when you deposit $2,000 or more each month into your Everyday Edge Account from a non-Great Southern Bank account and make five or more Visa Debit Card purchases.' } as RateRow;
  const detail = { standardized: { schemaVersion: 2, productKey: product_key, identity: { productId: row.product_id, accountClass: 'standard' },
    facts: [], links: { terms: 'https://www.greatsouthernbank.com.au/gitc' } },
    links: { terms: 'https://www.greatsouthernbank.com.au/gitc' }, eligibility: [{ label: 'MIN_AGE', value: '18' }] } as unknown as ProductDetail;
  expect(bonusTemplate(row, detail)?.minimum).toBe(200000);
  expect(bonusTemplate({ ...row, term: row.term + ' Net growth required.' }, detail)).toBeNull();
  expect(bonusTemplate({ ...row, balance_max: '100001' }, detail)).toBeNull();
  expect(bonusTemplate(row, { ...detail, decisionFacts: { version: 1, coverage: {}, feeRefs: {}, bonus: [] } })).toBeNull();
});

test('both bundled savers match their exact disclosures but share one issuer', () => {
  const stops = bundles.map(({ row, detail }) => {
    const product = detail as unknown as ProductDetail;
    const rule = bonusTemplate(row, product)!;
    expect(rule).toMatchObject({ cap: 10_000_000, minimum: 50_000 });
    expect(bonusTemplate({ ...row, balance_max: '50000' }, product)).toBeNull();
    return { ...a, key: row.product_key, bank: rule.bank, minimum: rule.minimum, early: false };
  });
  expect(bestCycle(stops, input, start)?.best?.schedule).toHaveLength(1);
  expect(bestCycle([...stops, a, b], input, start)?.best?.schedule).toHaveLength(3);
});

test.each(bundles)('rejects v2 clause drift without pinning prices, generated IDs or source dates for $row.product_name', ({ row, detail }) => {
  const standard = detail.standardized;
  const facts = standard.facts;
  const first = facts[0]!;
  const check = (changed: unknown) => bonusTemplate(row, { ...detail, standardized: { ...standard, facts: changed } } as unknown as ProductDetail);
  expect(check([...facts, { ...first, id: 'aaaa1111bbbb', value: 'Net balance must grow' }])).toBeNull();
  expect(check([{ ...first, condition: 'Net balance must grow' }, ...facts.slice(1)])).toBeNull();
  expect(check([{ ...first, scope: { ...first.scope, rateIndices: [2, 3] } }, ...facts.slice(1)])).toBeNull();
  expect(check([{ ...first, provenance: { ...first.provenance, rateSourcePointer: '/data/depositRates/2' } }, ...facts.slice(1)])).toBeNull();
  expect(check([{ ...first, parsedCondition: { kind: 'balance', lower: { value: '1000' } } }, ...facts.slice(1)])).toBeNull();
  expect(check([null, ...facts.slice(1)])).toBeNull();
  expect(check([])).toBeNull();
  const sourceSha256 = 'e'.repeat(64);
  const next = { ...detail, rateConditions: { ...detail.rateConditions, sourceSha256,
    entries: detail.rateConditions.entries.map(e => ({ ...e, id: rateConditionId(sourceSha256, e.sourcePointer) })) } };
  expect(bonusTemplate(row, next as unknown as ProductDetail)).toBeNull();
  const refreshed = { ...next, standardized: { ...standard, sourceProvenance: { sourceSha256 },
    facts: facts.map((fact, i) => ({ ...fact, id: 'new-id-' + i,
      scope: { rateIndices: fact.scope.rateIndices, rateFamily: fact.scope.rateFamily } })) } };
  expect(bonusTemplate({ ...row, rate: '0.04', last_updated: '2026-12-17T01:00:00Z' },
    refreshed as unknown as ProductDetail)?.minimum).toBe(50_000);
});

test('daily view distinguishes missing evidence, zero moves, mixed directions and other sections', () => {
  const payload = { schema_version: 1, run_date: '2026-12-16', run_dates: ['2026-12-15', '2026-12-16'],
    banks: {}, events: [{ section: 'Savings', date: '2026-12-15', provider: 'A', dir: 'hike' },
      { section: 'Savings', date: '2026-12-15', provider: 'A', dir: 'cut' },
      { section: 'TD', date: '2026-12-16', provider: 'B', dir: 'cut' }] } as BankInsightsPayload;
  expect(movementDays(payload, 'Savings').slice(-3)).toMatchObject([
    { known: false }, { known: true, mixed: 1, complete: false }, { known: false },
  ]);
  expect(movementDays({ ...payload, eventLedgerComplete: true }, 'Savings').at(-1))
    .toMatchObject({ known: true, up: 0, down: 0, mixed: 0 });
  expect(movementDays({ ...payload, run_dates: ['2026-02-31'] }, 'Savings')).toEqual([]);
});
