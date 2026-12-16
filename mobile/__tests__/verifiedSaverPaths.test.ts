import { bestCycle, switchEstimate, type BonusStop } from '../src/data/savingsDecisions';
import { bonusTemplate, type DecisionDetail } from '../src/data/bonusEvidence';
import { productGuide } from '../src/data/disclosureGuide';
import type { RateRow } from '../src/types';
import paths from './fixtures/saver-paths-2026-12-16.json';
import registry from '../src/data/disclosureSources.json';

const date = '2026-12-16';
const input = { reserve: 200000, limit: 200000, fee: 100, days: 2, reserveRate: 4000 };
const a: BonusStop = { key: 'a', bank: 'mystate', minimum: 2000, cap: 50000000, balance: 1000000,
  bonus: 5000, costs: 0, lag: 0, early: false, confirmed: true };
const b: BonusStop = { ...a, key: 'b', bank: 'geelong', minimum: 20000, cap: 24999999 };

test('the two saver paths require the reviewed exact tier and unchanged identity', () => {
  for (const item of paths) {
    const row = item.row as RateRow, detail = item.detail as unknown as DecisionDetail;
    const rule = bonusTemplate(row, detail);
    expect(rule?.minimum).toBe(row.provider === 'MyState Bank' ? 2000 : 20000);
    expect(bonusTemplate({ ...row, rate_index: 1 }, detail)).toBeNull();
    expect(bonusTemplate({ ...row, balance_max: '250000' }, detail)).toBeNull();
    expect(bonusTemplate(row, { ...detail, eligibility: [] })).toBeNull();
    expect(bonusTemplate(row, { ...detail, decisionGuide: { ...detail.decisionGuide!, conflict: true } })).toBeNull();
    expect(bonusTemplate(row, { ...detail, decisionGuide: { ...detail.decisionGuide!,
      context: { source: 'description', signals: [], depositCents: [], withdrawalLimits: [0] },
    } })).toBeNull();
    expect(productGuide(detail, row, 'Savings', date, date)?.rule?.deposit).toBe(rule?.minimum);
    expect(productGuide({ ...detail, displayIdentity: { provider: 'Unknown' } }, row, 'Savings', date, date)).toBeNull();
    const foreign = { ...detail, standardized: { ...detail.standardized!,
      identity: { ...detail.standardized!.identity, provider: 'Different bank' } } };
    expect(productGuide(foreign, row, 'Savings', date, date)).toBeNull();
    expect(productGuide(detail, row, 'Savings', '2025-01-01', date)).toBeNull();
    expect(productGuide(detail, row, 'Savings', date, '2027-02-15')).toBeNull();
    const untrusted = { ...detail, decisionGuide: { ...detail.decisionGuide!,
      productRule: { ...detail.decisionGuide!.productRule!, url: 'https://untrusted.invalid/' } } };
    expect(productGuide(untrusted, row, 'Savings', date, date)).toBeNull();
    expect(productGuide({ ...detail, decisionGuide: undefined }, row, 'Savings', date, date)).toBeNull();
  }
});

test('a product-level withdrawal restriction cannot become a transfer template', () => {
  for (const [key, rule] of Object.entries(registry.rules)) {
    if (!('withdrawals' in rule)) continue;
    const [provider, product_id, category, product_name] = key.split('|');
    const row = { provider, product_id, product_name, product_key: key, rate_index: 1 } as RateRow;
    const detail = { links: { overview: rule.overview }, standardized: {
      productKey: key, schemaVersion: 2, links: { overview: rule.overview },
      identity: { provider, productId: product_id, name: product_name, productCategory: category, dataset: 'Savings', isTailored: false },
    } } as unknown as DecisionDetail;
    const review = 'reviewed' in rule ? rule.reviewed : date;
    expect(productGuide(detail, row, 'Savings', review, review)?.rule?.withdrawals).toBe(rule.withdrawals);
    if (review > date) {
      expect(productGuide(detail, row, 'Savings', date, review)).toBeNull();
      expect(productGuide(detail, row, 'Savings', review, review)?.rule).toMatchObject({
        deposit: 20000, withdrawals: 0, cap: 100000000, memberLimit: 1,
      });
    }
    expect(bonusTemplate(row, detail)).toBeNull();
    const missing = productGuide({ ...detail, links: {} }, row, 'Savings', date, date);
    expect(missing?.rule).toBeUndefined();
    // A general directory can still be opened, never as an account rule.
    if (provider === 'bankWAW') expect(missing).toEqual({ library: registry.libraries.bankWAW.all });
    else expect(missing).toBeNull();
  }
});

test('internal exit has its own settlement, cost and overnight exposure before the next bank', () => {
  const plan = bestCycle([a, b], input, date)!.best!;
  expect(plan).toMatchObject({ cash: 20000, legs: 4, fees: 400, out: '2027-01-01', back: '2027-01-09', spareDays: 22,
    lost: 18, schedule: [{ arrival: '2027-01-03', via: '2027-01-05' }, { arrival: '2027-01-07' }] });
  expect(plan.net).toBe(plan.gross - 418);
  expect(bestCycle([a], { ...input, days: 11 }, date)!.best).toBeNull();
  expect(bestCycle([b], { ...input, days: 11 }, date)!.best!.legs).toBe(2);
  expect(bestCycle([a, { ...b, balance: b.cap - 19999 }], input, date)!.widest!.cash).toBe(2000);
  const separate = bestCycle([{ ...a, balance: a.cap - 3000 }, b], input, date)!.widest!;
  expect(separate.schedule.map(s => [s.amount, s.via, s.returnOn])).toEqual([
    [2000, '2027-01-05', '2027-01-07'], [20000, undefined, '2027-01-11'],
  ]);
  expect(separate).toMatchObject({ trips: 2, legs: 5, fees: 500 });
  expect(bestCycle([{ ...a, balance: a.cap - 3000 }, b], { ...input, days: 7 }, date)!.widest!.schedule).toHaveLength(1);
  expect(bestCycle([a, { ...b, costs: 5000 }], input, date)!.widest!.schedule).toHaveLength(2);
  expect(bestCycle([a, { ...b, costs: 5000 }], input, date)!.best!.schedule).toHaveLength(1);
  expect(bestCycle([a, { ...b, costs: 10000 }], input, date)!.widest!.schedule).toHaveLength(1);
  expect(bestCycle([{ ...b, costs: 10000 }], input, date)!.widest).toBeNull();
});

test('required rate is the smallest enterable rate after all charges, even with delayed settlement', () => {
  const values = { current: '4', target: '5', open: '10', move: '5', switchFee: '7', close: '3', forfeit: '0',
    oldMonthly: '1', newMonthly: '2', lostDays: '2', balance: '10000' };
  const floor = switchEstimate(values)!.rateFloor!;
  const net = (rate: number) => switchEstimate({ ...values, target: String(rate / 1000) })!.net;
  expect(net(floor)).toBeGreaterThanOrEqual(0);
  expect(net(floor - 1)).toBeLessThan(0);
  expect(switchEstimate({ ...values, lostDays: '365' })!.rateFloor).toBeNull();
  expect(switchEstimate({ ...values, oldMonthly: '50' })!.rateFloor).toBe(0);
});
