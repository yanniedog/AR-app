import { rankBankBehaviour } from '../src/data/bankBehaviourRanking';
import type { BankInsightsPayload, BankRateEvent } from '../src/data/bankInsightsTypes';
import type { RbaCalendar } from '../src/data/rbaCalendar';

const dates = Array.from({ length: 29 }, (_, n) => new Date(Date.UTC(2026, 3, n + 1)).toISOString().slice(0, 10));
const series = { median: dates.map(() => 0.05), count: dates.map(() => 4), best: dates.map(() => 0.06) };
const base: BankInsightsPayload = {
  schema_version: 1, run_dates: dates, run_date: dates[28], eventLedgerComplete: true,
  banks: Object.fromEntries(['Alpha', 'Beta', 'Gamma', 'Flat'].map(name => [name, { Savings: series }])),
  events: [],
};
const calendar: RbaCalendar = { timezone: 'Australia/Sydney', schedule: [], decisions: [
  { date: dates[1], effective: dates[2], rate: 4, outcome: 'cut', delta_bps: -25 },
] };
function move(provider: string, day: number, avg_bps: number, moved = 4): BankRateEvent {
  return { provider, section: 'Savings', date: dates[day], dir: avg_bps < 0 ? 'cut' : 'hike', avg_bps, moved, total: 4 };
}
test('compares cut timing and net magnitude including unchanged accounts and tied delays', () => {
  const data = { ...base, events: [move('Alpha', 1, -25), move('Beta', 1, -25, 2), move('Gamma', 6, -40)] };
  expect(rankBankBehaviour(data, calendar, 'Savings', 'cut').map(r => [r.provider, r.rank, r.days, r.percent, r.amount])).toEqual([
    ['Alpha', 1, 0, 100, 'Full'], ['Beta', 1, 0, 50, 'Partial'], ['Gamma', 3, 5, 160, 'Above full'], ['Flat', null, null, 0, 'No material change'],
  ]);
  expect(rankBankBehaviour(data, calendar, 'Savings', 'hike')).toEqual([]);
});
test('removes a one-day reversal from timing and keeps the opposite-direction amount', () => {
  const data = { ...base, events: [move('Alpha', 1, -25), move('Alpha', 2, 40)] };
  expect(rankBankBehaviour(data, calendar, 'Savings', 'cut').find(r => r.provider === 'Alpha')).toMatchObject({
    amount: 'Opposite direction', days: null, percent: -60, decisions: 1, responses: 0,
  });
});
test('excludes missing baselines, interrupted windows, pending decisions and incomplete ledgers', () => {
  expect(rankBankBehaviour({ ...base, run_dates: dates.slice(1) }, calendar, 'Savings', 'cut')).toEqual([]);
  expect(rankBankBehaviour({ ...base, run_dates: dates.filter((_, i) => i !== 10) }, calendar, 'Savings', 'cut')).toEqual([]);
  expect(rankBankBehaviour({ ...base, eventLedgerComplete: false }, calendar, 'Savings', 'cut')).toEqual([]);
  expect(rankBankBehaviour(base, { ...calendar, schedule: [{ date: dates[10], announce_utc: '' }] }, 'Savings', 'cut')).toEqual([]);
});
test('normalizes historical cut magnitudes from the recorded outcome', () => {
  const data = { ...base, events: [move('Alpha', 1, -25)] };
  const legacy = { ...calendar, decisions: calendar.decisions.map(d => ({ ...d, delta_bps: 25 })) };
  expect(rankBankBehaviour(data, legacy, 'Savings', 'cut')).toEqual(rankBankBehaviour(data, calendar, 'Savings', 'cut'));
});
