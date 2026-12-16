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
  'close' | 'forfeit' | 'oldMonthly' | 'newMonthly' | 'lostDays', string>;

/** Gross interest only, available before the fee inputs are complete. */
export function grossDifference(values: Pick<SwitchInputs, 'balance' | 'current' | 'target'>) {
  const balance = amountUnits(values.balance);
  const current = amountUnits(values.current, 3, 100);
  const target = amountUnits(values.target, 3, 100);
  if (!balance || current == null || target == null) return null;
  return { balance, current, target, keep: interest(balance, current, 365), move: interest(balance, target, 365) };
}

export function switchEstimate(values: SwitchInputs) {
  const balance = amountUnits(values.balance);
  const current = amountUnits(values.current, 3, 100);
  const target = amountUnits(values.target, 3, 100);
  const open = amountUnits(values.open), move = amountUnits(values.move);
  const change = amountUnits(values.switchFee), close = amountUnits(values.close);
  // Bonus already earned on the outgoing balance before the comparison
  // starts. Future missed months and settlement delay are separate.
  const forfeit = amountUnits(values.forfeit);
  const from = amountUnits(values.oldMonthly), to = amountUnits(values.newMonthly);
  const lostDays = amountUnits(values.lostDays, 0, 365);
  if (!balance || current == null || target == null || open == null || move == null || change == null ||
      close == null || forfeit == null || from == null || to == null || lostDays == null) return null;
  const once = open + move + change + close + forfeit;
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
  return { once, recurring, lost, gross, series, net: series[12]!, recovery, headroom: gross - lost - recurring,
    rateFloor: lo > 100_000 ? null : lo, current, target, components: [open, move, change, close, forfeit] };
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

const institutions = { gsb: 'gsb', boq: 'boq', me: 'boq', bcu: 'pn', pn: 'pn', geelong: 'geelong',
  mystate: 'mystate', judo: 'judo' } as const satisfies Record<BonusBank, string>;

// Each partition represents a different way to return the reserve between
// accounts. Trip order doesn't affect the cost. Visit earlier cutoffs first.
function partitions(stops: BonusStop[], visit: (trips: BonusStop[][]) => void) {
  const trips: BonusStop[][] = [];
  function add(i: number) {
    if (i === stops.length) {
      visit(trips);
      return;
    }
    const stop = stops[i];
    // A nominated-account-only saver cannot forward money to another bank.
    if (stop.bank !== 'judo') {
      for (const trip of trips) {
        if (trip[0].bank === 'judo') continue;
        trip.push(stop);
        add(i + 1);
        trip.pop();
      }
    }
    trips.push([stop]);
    add(i + 1);
    trips.pop();
  }
  add(0);
}

function cycle(trips: BonusStop[][], input: RouteInputs, start: Date) {
  const y = start.getUTCFullYear(), m = start.getUTCMonth();
  const day = (d: number) => new Date(Date.UTC(y, m, d));
  const monthDays = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  let legs = 0, exposure = 0, cash = 0;
  for (const trip of trips) {
    const amount = Math.max(...trip.map(stop => stop.minimum));
    if (amount > input.reserve || amount > input.limit) return null;
    for (const stop of trip) {
      if (stop.bank === 'judo' && (stop.balance < 100_000 || amount > 2_000_000)) return null;
      if ((stop.bank === 'geelong' || stop.bank === 'mystate' || stop.bank === 'judo') &&
          stop.balance + amount > stop.cap) return null;
    }
    // An outgoing MyState credit must first go via the linked account.
    const moves = trip.length + 1 + Number(trip.some(stop => stop.bank === 'mystate'));
    legs += moves;
    if (1 + input.days * legs > monthDays) return null;
    exposure += amount * moves * input.days;
    cash = Math.max(cash, amount);
  }
  let leg = 0;
  const settle = () => ymd(day(1 + input.days * ++leg));
  const schedule = trips.flatMap(trip => {
    const amount = Math.max(...trip.map(stop => stop.minimum));
    return trip.map((stop, i) => {
      const earningDays = new Date(Date.UTC(y, m + stop.lag + 1, 0)).getUTCDate();
      const arrival = settle();
      const via = stop.bank === 'mystate' ? settle() : undefined;
      const returnOn = i === trip.length - 1 ? settle() : undefined;
      return { ...stop, amount, arrival, via, returnOn,
        deadline: ymd(day(monthDays - Number(stop.early))),
        earning: ymd(new Date(Date.UTC(y, m + stop.lag, 1))),
        gain: interest(stop.balance, stop.bonus, earningDays) };
    });
  });
  const fees = legs * input.fee;
  const costs = schedule.reduce((sum, account) => sum + account.costs, 0);
  // Round only the total opportunity cost. Multiplying the whole cent-day
  // exposure by the rate first could exceed Number.MAX_SAFE_INTEGER.
  const divisor = 36_500_000;
  const lost = Math.floor(exposure / divisor) * input.reserveRate +
    Math.round((exposure % divisor) * input.reserveRate / divisor);
  const gross = schedule.reduce((sum, account) => sum + account.gain, 0);
  return { cash, legs, trips: trips.length, schedule, out: ymd(start), back: ymd(day(1 + input.days * legs)),
    spareDays: monthDays - 1 - input.days * legs,
    fees, costs, lost, gross, net: gross - fees - costs - lost };
}

const bounded = (n: number, max: number, min = 0) => Number.isSafeInteger(n) && n >= min && n <= max;

/** Compare every subset and split into settled trips, including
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
  const eligible = stops.filter(s => s.confirmed === true && Object.prototype.hasOwnProperty.call(institutions, s.bank) && s.key &&
    bounded(s.cap, 1e10, 1) && bounded(s.balance, s.cap, 100) &&
    bounded(s.minimum, 1e10, 1) && bounded(s.bonus, 100000, 1) && bounded(s.costs, 1e10) &&
    (s.lag === 0 || s.lag === 1) && typeof s.early === 'boolean');
  type Route = NonNullable<ReturnType<typeof cycle>>;
  const byLegs = new Map<number, Route>();
  let widest: Route | null = null;
  const rank = (result: Route) => {
    // A via account can make a shorter list cost as many transfers as a
    // longer one. Compute coverage over all subsets, before grouping by effort.
    if (result.net > 0 && (!widest || result.schedule.length > widest.schedule.length ||
        (result.schedule.length === widest.schedule.length &&
          (result.net > widest.net || (result.net === widest.net && result.legs < widest.legs))))) widest = result;
    const previous = byLegs.get(result.legs);
    if (!previous || result.net > previous.net || (result.net === previous.net && result.cash < previous.cash)) {
      byLegs.set(result.legs, result);
    }
  };
  for (let mask = 1; mask < 2 ** eligible.length; mask++) {
    const subset = eligible.filter((_, i) => mask & (1 << i));
    // Keep ME with BOQ and BCU with P&N for the one-issuer limit.
    if (new Set(subset.map(s => institutions[s.bank])).size !== subset.length ||
        new Set(subset.map(s => s.key)).size !== subset.length) continue;
    subset.sort((a, b) => Number(b.early) - Number(a.early) || a.key.localeCompare(b.key));
    partitions(subset, trips => {
      const result = cycle(trips, input, start);
      if (result) rank(result);
    });
  }
  // The best result at each level of effort. Ties across levels retain
  // the shorter plan. An infeasible length has no entry, even at zero.
  const alternatives = [...byLegs.values()].sort((a, b) => a.legs - b.legs);
  const best = alternatives.reduce<Route | null>((top, r) => !top || r.net > top.net ? r : top, null);
  return { eligible: eligible.length, best, widest: widest as Route | null, keep: !best || best.net <= 0, alternatives };
}
