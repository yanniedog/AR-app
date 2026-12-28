import { bankEventWindowCovered, type BankInsightsPayload } from './bankInsightsTypes';
import type { RbaCalendar } from './rbaCalendar';
import type { SectionKey } from '../types';

const DAY = 86_400_000;
const WINDOW = 28;
const SIGNAL_BPS = 5;
type Direction = 'hike' | 'cut';
export type Amount = 'Full' | 'Near full' | 'Partial' | 'Above full' | 'Opposite direction' | 'No material change';
export interface BankBehaviour {
  provider: string;
  decisions: number;
  latestDecision: string;
  decisionDates: string[];
  eligibleDecisionDates: string[];
  observedThrough: string | null;
  responses: number;
  days: number | null;
  percent: number;
  amount: Amount;
  rank: number | null;
}

function median(values: number[]) {
  values.sort((a, b) => a - b);
  const mid = Math.floor(values.length / 2);
  return values.length % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2;
}

// Each daily event compares like products. Weight moving products by their share
// of matched products so a single repriced offer does not represent a whole bank.
// Zero means no recorded material move. Product changes below 5bp are unobserved.
export function rankBankBehaviour(payload: BankInsightsPayload, calendar: RbaCalendar, section: SectionKey, direction: Direction): BankBehaviour[] {
  const dates = new Map(payload.run_dates.map((date, index) => [date, index]));
  const events = new Map<string, Map<string, number>>();
  for (const event of payload.events) {
    if (event.section !== section) continue;
    let days = events.get(event.provider);
    if (!days) events.set(event.provider, days = new Map());
    const change = event.avg_bps * event.moved / event.total;
    days.set(event.date, days.has(event.date) ? NaN : change);
  }
  const rows: BankBehaviour[] = [];
  const decisions = calendar.decisions.filter(d => d.delta_bps !== 0).sort((a, b) => a.date.localeCompare(b.date));
  const available = decisions.flatMap((d, index) => {
    if (d.outcome !== direction || !dates.has(d.date)) return [];
    const start = Date.parse(d.date + 'T00:00:00Z');
    const days = Array.from({ length: WINDOW + 1 }, (_, i) => new Date(start + (i - 1) * DAY).toISOString().slice(0, 10));
    const observedDays = days.filter(date => date <= payload.run_date);
    if (observedDays.length < 3) return [];
    const end = observedDays[observedDays.length - 1];
    if (!bankEventWindowCovered(payload, d.date, end)) return [];
    if (decisions[index + 1]?.date <= end || calendar.schedule.some(m => m.date >= d.date && m.date <= end && !calendar.decisions.some(result => result.date === m.date))) return [];
    const indices = observedDays.map(date => dates.get(date) ?? -1);
    return indices.includes(-1) ? [] : [{ indices, days: observedDays, ongoing: observedDays.length <= WINDOW, delta: Math.abs(d.delta_bps) * (direction === 'hike' ? 1 : -1) }];
  });
  // Compare banks over the same horizon. An incomplete current decision is
  // displayed separately only while no closed period is available.
  const closed = available.filter(p => !p.ongoing);
  const periods = closed.length ? closed : available.filter(p => p.ongoing).slice(-1);
  const observedThrough = periods[0]?.ongoing ? payload.run_date : null;
  for (const [provider, sections] of Object.entries(payload.banks)) {
    const series = sections[section];
    if (!series) continue;
    const times: number[] = [];
    const amounts: number[] = [];
    let latestDecision = '';
    const decisionDates: string[] = [];
    for (const { indices, days, delta } of periods) {
      if (!indices.every(i => Number.isSafeInteger(series.count[i]) && Number(series.count[i]) > 0 && Number.isFinite(series.median[i]))) continue;
      let net = 0, previous = 0, delay = WINDOW;
      for (let i = 1; i < days.length; i++) {
        net += (events.get(provider)?.get(days[i]) ?? 0) * Math.sign(delta);
        if (previous >= SIGNAL_BPS && net >= SIGNAL_BPS && delay === WINDOW) delay = i - 2;
        previous = net;
      }
      if (!Number.isFinite(net)) continue;
      latestDecision = days[1];
      decisionDates.push(latestDecision);
      times.push(delay);
      amounts.push(net * 100 / Math.abs(delta));
    }
    if (!times.length) continue;
    // A censored response has no known delay. Only publish a typical delay if
    // both middle observations fall inside the observation period.
    const responses = times.filter(t => t < WINDOW).length;
    const days = responses > times.length / 2 ? median(times) : null;
    const percent = Math.round(median(amounts));
    const amount = percent === 0 ? 'No material change' : percent < 0 ? 'Opposite direction'
      : percent === 100 ? 'Full' : Math.abs(percent - 100) <= 4 ? 'Near full' : percent > 100 ? 'Above full' : 'Partial';
    rows.push({ provider, latestDecision, decisionDates, eligibleDecisionDates: periods.map(period => period.days[1]), observedThrough, decisions: times.length, responses, days, percent, amount, rank: null });
  }
  rows.sort((a, b) => (a.days ?? Infinity) - (b.days ?? Infinity) || a.provider.localeCompare(b.provider));
  rows.forEach((row, i) => {
    if (row.days !== null) row.rank = i > 0 && rows[i - 1].days === row.days ? rows[i - 1].rank : i + 1;
  });
  return rows;
}

let cached: { payload: BankInsightsPayload; calendar: RbaCalendar; sections: Map<SectionKey, ReturnType<typeof bothDirections>> } | undefined;
function bothDirections(payload: BankInsightsPayload, calendar: RbaCalendar, section: SectionKey) {
  return { hike: rankBankBehaviour(payload, calendar, section, 'hike'), cut: rankBankBehaviour(payload, calendar, section, 'cut') };
}

/** Share the same edition-backed rankings between Market and every offer detail. */
export function bankBehaviourForSection(payload: BankInsightsPayload, calendar: RbaCalendar, section: SectionKey) {
  if (cached?.payload !== payload || cached.calendar !== calendar) cached = { payload, calendar, sections: new Map() };
  let result = cached.sections.get(section);
  if (!result) {
    result = bothDirections(payload, calendar, section);
    cached.sections.set(section, result);
  }
  return result;
}
