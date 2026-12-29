import type { SectionKey } from '../types';
import type { BankInsightsPayload } from './bankInsightsTypes';
import type { RbaCalendar } from './rbaCalendar';
import type { BehaviourDirection } from './customerBankBehaviour';

/** An explicit recorded daily event, never a complete RBA response or missing=zero inference. */
export function observedBehaviourWindow(payload: BankInsightsPayload, calendar: RbaCalendar, section: SectionKey, direction: BehaviourDirection) {
  const day = 86_400_000;
  const decisions = calendar.decisions.filter(d => d.date <= payload.run_date && d.outcome === direction && d.delta_bps !== 0)
    .sort((a,b) => b.date.localeCompare(a.date));
  const decision = decisions[0]?.date;
  if (!decision) return null;
  const limit = new Date(Date.parse(decision + 'T00:00:00Z') + 27 * day).toISOString().slice(0,10);
  const next = [...calendar.decisions, ...calendar.schedule].map(d => d.date).filter(d => d > decision).sort()[0];
  const beforeNext = next ? new Date(Date.parse(next + 'T00:00:00Z') - day).toISOString().slice(0,10) : limit;
  const through = [payload.run_date, limit, beforeNext].sort()[0];
  if (through < decision) return null;
  const dates = new Set(payload.run_dates);
  const counts = new Map<string, number>();
  for (const event of payload.events) if (event.section === section && event.date >= decision && event.date <= through) {
    const key = JSON.stringify([event.provider,event.date]);
    counts.set(key,(counts.get(key) ?? 0)+1);
  }
  const events = payload.events.filter(event => event.section === section && event.date >= decision && event.date <= through &&
    dates.has(event.date) && dates.has(new Date(Date.parse(event.date+'T00:00:00Z')-day).toISOString().slice(0,10)) &&
    counts.get(JSON.stringify([event.provider,event.date])) === 1 && !!payload.banks[event.provider]?.[section] &&
    Number.isSafeInteger(event.total) && Number.isSafeInteger(event.moved) && event.total >= event.moved && event.moved > 0 &&
    Number.isFinite(event.avg_bps) && event.avg_bps !== 0)
    .map(event => ({ ...event, days: Math.round((Date.parse(event.date+'T00:00:00Z')-Date.parse(decision+'T00:00:00Z'))/day),
      benefit: (section === 'Mortgage' ? -1 : 1) * event.avg_bps, key: JSON.stringify([event.provider,event.date]) }));
  return { decision, through, events, providers: new Set(events.map(event=>event.provider)).size,
    days: Math.round((Date.parse(through+'T00:00:00Z')-Date.parse(decision+'T00:00:00Z'))/day) };
}
export type ObservedBehaviourWindow = ReturnType<typeof observedBehaviourWindow>;
