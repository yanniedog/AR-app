import type { BonusBank } from './bonusEvidence';

/** Local what-if estimates only. Amounts in integer AUD cents, rates in
 * thousandths of one percentage point. Keep cash in transit independent
 * of the savings principal. Neither a transfer nor an estimate is executed. */
export function amountUnits(text: string, digits = 2, max = 100_000_000): number | null {
  const raw = text.trim();
  const valid = /^(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})(?:\.\d+)?$/.test(raw);
  if (!valid) return null;
  const [whole, frac = ''] = raw.replace(/,/g, '').split('.');
  if (frac.length > digits) return null;
  const units = Number(whole) * 10 ** digits + Number(frac.padEnd(digits, '0'));
  return Number.isSafeInteger(units) && units <= max * 10 ** digits ? units : null;
}

function interest(principal: number, rate: number, days: number) {
  // Exact integer arithmetic through the final half-cent, including the
  // largest allowed principal. Split before multiplying by the day count.
  const denominator = 36_500_000;
  const product = principal * rate;
  return Math.floor(product / denominator) * days + Math.round((product % denominator) * days / denominator);
}

export type SwitchInputs = Record<'balance' | 'current' | 'target' | 'open' | 'move' | 'switchFee' |
  'close' | 'oldMonthly' | 'newMonthly' | 'lostDays', string>;

export function switchEstimate(values: SwitchInputs) {
  const balance = amountUnits(values.balance);
  const current = amountUnits(values.current, 3, 100);
  const target = amountUnits(values.target, 3, 100);
  const open = amountUnits(values.open), move = amountUnits(values.move);
  const change = amountUnits(values.switchFee), close = amountUnits(values.close);
  const from = amountUnits(values.oldMonthly), to = amountUnits(values.newMonthly);
  const lostDays = amountUnits(values.lostDays, 0, 365);
  if (!balance || current == null || target == null || open == null || move == null || change == null ||
      close == null || from == null || to == null || lostDays == null) return null;
  const once = open + move + change + close;
  const keep = interest(balance, current, 365);
  const gross = interest(balance, target, 365) - keep;
  const lost = interest(balance, target, 365) - interest(balance, target, 365 - lostDays);
  const recurring = (to - from) * 12;
  const series = Array.from({ length: 13 }, (_, month) => {
    const days = Math.round(365 * month / 12);
    return interest(balance, target, Math.max(0, days - lostDays))
      - interest(balance, current, days) - once - (to - from) * month;
  });
  // Report sustained recovery at month ends, not a transient crossing.
  let recovery: number | null = null;
  for (let m = 12; m >= 1 && series[m]! >= 0; m--) recovery = m;
  // Smallest enterable annual rate that actually recovers all costs,
  // using exactly the same final-cent rounding as the month-end trace.
  const needed = keep + once + recurring;
  let lo = 0, hi = 100_001;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (interest(balance, mid, 365 - lostDays) >= needed) hi = mid;
    else lo = mid + 1;
  }
  return { once, recurring, lost, gross, series, net: series[12]!, recovery,
    rateFloor: lo > 100_000 ? null : lo, current, target, components: [open, move, change, close] };
}

/** Compare every possible placement of n missed reward months, without
 * making the user specify which months. Only the earning days of each
 * month matter for a constant balance. Count the initial delay once. */
export function missedBonusRange(values: SwitchInputs, floor: string) {
  const result = switchEstimate(values);
  const balance = amountUnits(values.balance);
  const delay = amountUnits(values.lostDays, 0, 365);
  const rate = amountUnits(values.target, 3, 100);
  const base = amountUnits(floor, 3, 100);
  if (!result || !balance || delay == null || rate == null || base == null || base > rate) return null;
  const after = (month: number) => Math.max(0, Math.round(365 * month / 12) - delay);
  const months = Array.from({ length: 12 }, (_, n) => after(n + 1) - after(n)).sort((a, b) => a - b);
  const full = interest(balance, rate, after(12));
  const net = (missedDays: number) => {
    // Round combined interest once. Retain exact integer products even
    // for a $100m principal at the input ceiling of 100 percent.
    const denominator = 36_500_000;
    const atBonus = balance * rate, atBase = balance * base;
    const bonusDays = after(12) - missedDays;
    const cents = Math.floor(atBonus / denominator) * bonusDays + Math.floor(atBase / denominator) * missedDays
      + Math.round(((atBonus % denominator) * bonusDays + (atBase % denominator) * missedDays) / denominator);
    return result.net - full + cents;
  };
  let shortest = 0, longest = 0;
  const range = Array.from({ length: 13 }, (_, n) => {
    if (n) {
      shortest += months[n - 1]!;
      longest += months[12 - n]!;
    }
    return { low: net(longest), high: net(shortest) };
  });
  const possible = range.findIndex(m => m.low < 0);
  const certain = range.findIndex(m => m.high < 0);
  return { range, possible, certain };
}

export type BonusStop = {
  key: string;
  bank: BonusBank;
  minimum: number;
  cap: number;
  balance: number;
  bonus: number;
  costs: number;
  lag: 0 | 1;
  early: boolean;
  confirmed: boolean;
};

export type RouteInputs = {
  reserve: number;
  limit: number;
  fee: number;
  days: number;
  reserveRate: number;
};

function ymd(date: Date) { return date.toISOString().slice(0, 10); }

function cycle(stops: BonusStop[], input: RouteInputs, start: Date) {
  const y = start.getUTCFullYear(), m = start.getUTCMonth();
  const day = (d: number) => new Date(Date.UTC(y, m, d));
  const monthDays = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  // MyState allows an incoming NPP credit to the saver. Money leaving the
  // saver must first reach the holder's linked MyState account. The second
  // movement incurs time and cost even when it stays at one bank.
  const legs = stops.length + 1 + Number(stops.some(s => s.bank === 'mystate'));
  const cash = Math.max(...stops.map(stop => stop.minimum));
  if (cash > input.reserve || cash > input.limit || 1 + input.days * legs > monthDays) return null;
  if (stops.some(stop => (stop.bank === 'mystate' || stop.bank === 'geelong') &&
      stop.balance + cash > stop.cap)) return null;
  let leg = 0;
  const schedule = stops.map(stop => {
    const earningDays = new Date(Date.UTC(y, m + stop.lag + 1, 0)).getUTCDate();
    const arrival = ymd(day(1 + input.days * ++leg));
    const via = stop.bank === 'mystate' ? ymd(day(1 + input.days * ++leg)) : undefined;
    return { ...stop, arrival, via,
      deadline: ymd(day(monthDays - Number(stop.early))),
      earning: ymd(new Date(Date.UTC(y, m + stop.lag, 1))),
      gain: interest(stop.balance, stop.bonus, earningDays) };
  });
  const fees = legs * input.fee;
  const costs = stops.reduce((sum, account) => sum + account.costs, 0);
  const lost = interest(cash, input.reserveRate, input.days * legs);
  const gross = schedule.reduce((sum, account) => sum + account.gain, 0);
  return { cash, legs, schedule, out: ymd(start), back: ymd(day(1 + input.days * legs)),
    spareDays: monthDays - 1 - input.days * legs,
    fees, costs, lost, gross, net: gross - fees - costs - lost };
}

const bounded = (n: number, max: number, min = 0) => Number.isSafeInteger(n) && n >= min && n <= max;

/** Compare every subset for a single pass of a constant reserve, including
 * staying put. Only distinct external institutions, one opportunity per
 * customer per issuer. Earliest cutoffs first, full settlement between legs.
 * This optimises the modelled route, not arbitrary transfers or bank approval. */
export function bestCycle(stops: BonusStop[], input: RouteInputs, asOf: string) {
  const today = new Date(asOf + 'T00:00:00Z');
  if (!Number.isFinite(today.getTime()) || ymd(today) !== asOf ||
      !bounded(input.reserve, 1e10) || !bounded(input.limit, 1e10) ||
      !bounded(input.fee, 1e10) || !bounded(input.days, 31, 1) ||
      !bounded(input.reserveRate, 100000) || stops.length > 10) return null;
  const start = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1));
  const eligible = stops.filter(s => s.confirmed === true && s.bank && s.key &&
    bounded(s.cap, 1e10, 1) && bounded(s.balance, s.cap, 100) &&
    bounded(s.minimum, 1e10, 1) && bounded(s.bonus, 100000, 1) && bounded(s.costs, 1e10) &&
    (s.lag === 0 || s.lag === 1) && typeof s.early === 'boolean');
  type Route = NonNullable<ReturnType<typeof cycle>>;
  const byLegs = new Map<number, Route>();
  let widest: Route | null = null;
  for (let mask = 1; mask < 2 ** eligible.length; mask++) {
    const subset = eligible.filter((_, i) => mask & (1 << i));
    // BCU and P&N are two divisions of Police & Nurses Limited.
    if (new Set(subset.map(s => s.bank === 'bcu' ? 'pn' : s.bank)).size !== subset.length ||
        new Set(subset.map(s => s.key)).size !== subset.length) continue;
    subset.sort((a, b) => Number(b.early) - Number(a.early) || a.key.localeCompare(b.key));
    const result = cycle(subset, input, start);
    if (!result) continue;
    // A via account can make a shorter list cost as many transfers as a
    // longer one. Compute coverage over all subsets, before grouping by effort.
    if (result.net > 0 && (!widest || result.schedule.length > widest.schedule.length ||
        (result.schedule.length === widest.schedule.length &&
          (result.net > widest.net || (result.net === widest.net && result.legs < widest.legs))))) widest = result;
    const previous = byLegs.get(result.legs);
    if (!previous || result.net > previous.net || (result.net === previous.net && result.cash < previous.cash)) {
      byLegs.set(result.legs, result);
    }
  }
  // The best result at each level of effort. Ties across levels retain
  // the shorter plan. An infeasible length has no entry, even at zero.
  const alternatives = [...byLegs.values()].sort((a, b) => a.legs - b.legs);
  const best = alternatives.reduce<Route | null>((top, r) => !top || r.net > top.net ? r : top, null);
  return { eligible: eligible.length, best, widest, keep: !best || best.net <= 0, alternatives };
}
