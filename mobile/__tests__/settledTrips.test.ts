import { bestCycle, type BonusStop } from '../src/data/savingsDecisions';
import { bonusEvidence, bonusTemplate, type DecisionDetail } from '../src/data/bonusEvidence';
import { productGuide } from '../src/data/disclosureGuide';
import { measurementGroups, readMeasurements } from '../src/data/bonusMeasurements';
import type { RateRow } from '../src/types';
import paths from './fixtures/linked-return-paths-2026-12-16.json';

const date = '2026-12-16';
const input = { reserve: 200000, limit: 200000, fee: 100, days: 2, reserveRate: 4000 };
const me: BonusStop = { key: 'a', bank: 'me', minimum: 200000, cap: 10000000, balance: 1000000,
  bonus: 5000, costs: 0, lag: 1, early: false, confirmed: true };
const judo: BonusStop = { ...me, key: 'b', bank: 'judo', minimum: 30000, cap: 25000000, lag: 0 };
const small: BonusStop = { ...judo, bank: 'geelong', minimum: 20000, key: 'c' };

test('published linked and nominated paths bind the rate, evidence, identity and first-party source', () => {
  for (const p of paths) {
    const row = p.row as RateRow, detail = p.detail as unknown as DecisionDetail;
    const home = row.product_name === 'HomeME';
    const rule = productGuide(detail, row, 'Savings', date, date)?.rule;
    expect(rule?.deposit).toBe(home ? 200000 : 30000);
    expect(home ? rule?.spendMe : rule?.nominatedOnly).toBe(true);
    expect(bonusTemplate(row, detail)?.bank).toBe(home ? 'me' : 'judo');
    expect(bonusTemplate({ ...row, rate_index: row.rate_index! + 1 }, detail)).toBeNull();
    expect(bonusTemplate({ ...row, term: row.term + ' changed' }, detail)).toBeNull();
    expect(bonusTemplate({ ...row, balance_min: home ? '1' : '0' }, detail)).toBeNull();
    expect(bonusTemplate(row, { ...detail, links: { ...detail.links, eligibility: 'https://example.org/' } })).toBeNull();
    const changed = JSON.parse(JSON.stringify(detail)) as DecisionDetail;
    bonusEvidence(changed, row)!.measurements = [{ kind: 'withdrawals', value: 0, sources: ['term'] }];
    expect(bonusTemplate(row, changed)).toBeNull();
  }
});

test('only original source ordinals can support distinct deadline observations', () => {
  const row = paths[0].row as RateRow, detail = paths[0].detail as unknown as DecisionDetail;
  const scope = bonusEvidence(detail, row)!;
  expect(readMeasurements(scope, detail, row)).toEqual([{ kind: 'spendMeCents', value: 200000, sources: ['term'] }]);
  const run = (items: unknown) => readMeasurements({ ...scope, measurements: items }, detail, row);
  const clause = { kind: 'penultimateBankingDay', value: 0, sources: ['term'] };
  expect(measurementGroups(run([clause, { ...clause, value: 1, sources: [2] }])!)[0]).toMatchObject({
    values: [0, 1], conflict: true,
  });
  expect(run([clause, clause])).toBeNull();
  for (const patch of [{ kind: 'alien' }, { kind: '__proto__' }, { value: 2 }, { value: -1 }, { value: 0.1 },
    { sources: [] }, { sources: [1] }, { sources: [2, 2] }, { sources: ['2'] }]) {
    expect(run([{ ...clause, ...patch }])).toBeNull();
  }
  expect(readMeasurements({ ...scope, sources: ['term', 0] }, detail, row)).toBeNull();
  expect(readMeasurements({ ...scope, state: 'conflict' }, detail, row)).toEqual(scope.measurements);
  expect(readMeasurements({ ...scope, measurements: [], unparsedSources: ['term'] }, detail, row)).toEqual([]);
  expect(readMeasurements({ ...scope, measurements: [], sources: [] }, detail, row)).toBeNull();
  expect(readMeasurements({ ...scope, state: 'unscoped' }, detail, row)).toBeNull();
  expect(readMeasurements({ ...scope, state: 'unscoped' }, detail, row, true)).toEqual(scope.measurements);
  expect(readMeasurements({ ...scope, unparsedReasons: ['label'] }, detail, row)).toBeNull();
  expect(readMeasurements({ ...scope, measurements: [], unparsedSources: ['term'],
    unparsedReasons: ['unknown'] }, detail, row)).toBeNull();
  const date = { kind: 'openedBefore', value: 20210229, sources: ['term'] };
  expect(readMeasurements({ ...scope, measurements: [date] }, detail, row)).toBeNull();
  expect(readMeasurements({ ...scope, measurements: [{ ...date, value: 20210901 }] }, detail, row)).toHaveLength(1);
  for (const unparsedSources of [['term'], ['term', 'term'], [-1], 'term', null]) {
    expect(readMeasurements({ ...scope, unparsedSources }, detail, row)).toBeNull();
  }
  expect(readMeasurements({ ...scope, tierSourcePointer: '/depositRates/2/tiers/0' }, detail, row)).toBeNull();
});

test('settle both directions of each nominated transfer and charge its actual exposure', () => {
  const result = bestCycle([judo, me], input, date)!.best!;
  expect(result).toMatchObject({ cash: 200000, legs: 4, trips: 2, fees: 400, back: '2027-01-09',
    lost: Math.round((200000 + 30000) * 4 * 4000 / 36500000) });
  expect(result.schedule[0]).toMatchObject({ key: 'a', amount: 200000, arrival: '2027-01-03',
    returnOn: '2027-01-05', earning: '2027-02-01' });
  expect(result.schedule[1]).toMatchObject({ key: 'b', amount: 30000, arrival: '2027-01-07',
    returnOn: '2027-01-09', earning: '2027-01-01' });
  expect(bestCycle([judo, me], { ...input, days: 8 }, date)!.widest!.schedule).toHaveLength(1);
  for (const invalid of [{ balance: 99999 }, { balance: judo.cap - 29999 }, { confirmed: false }]) {
    expect(bestCycle([{ ...judo, ...invalid }], input, date)!.best).toBeNull();
  }
  expect(bestCycle([me, { ...judo, bank: 'boq' }], input, date)!.widest!.schedule).toHaveLength(1);
});

test('a smaller second trip can save interest even when a single pass fits', () => {
  const free = bestCycle([me, small], { ...input, fee: 0 }, date)!;
  expect(free.alternatives.map(r => r.legs)).toEqual([2, 3, 4]);
  expect(free.best!.trips).toBe(2);
  expect(free.best!.lost).toBeLessThan(free.alternatives[1]!.lost);
  expect(bestCycle([me, small], input, date)!.best!.trips).toBe(1);
  expect(bestCycle([me, small], { ...input, reserveRate: 0, fee: 0 }, date)!.best!.legs).toBe(3);
});
