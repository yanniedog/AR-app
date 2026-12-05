import {
  bankEventsSinceVisit,
  countBankEventsSinceVisit,
  observedAfterLastVisit,
} from '../src/data/movedSinceVisit';
import type { BankRateEvent } from '../src/data/bankInsightsTypes';
import type { LastVisitState } from '../src/data/lastVisit';

const baseline: LastVisitState = {
  lastVisitAt: '2026-12-01T22:00:00.000Z',
  lastSeenRunDate: '2026-12-01',
};

describe('moved since last visit', () => {
  it('counts only observation days strictly after lastSeenRunDate', () => {
    expect(observedAfterLastVisit('2026-12-01', baseline)).toBe(false);
    expect(observedAfterLastVisit('2026-12-02', baseline)).toBe(true);
    expect(observedAfterLastVisit('2026-11-30', baseline)).toBe(false);
    expect(observedAfterLastVisit('2026-12-02', null)).toBe(false);
  });

  it('filters bank events after the last visit newest-first', () => {
    const events: BankRateEvent[] = [
      { date: '2026-12-01', provider: 'ANZ', section: 'Mortgage', dir: 'cut', moved: 2, total: 10, avg_bps: -5 },
      { date: '2026-12-03', provider: 'ING', section: 'Savings', dir: 'hike', moved: 1, total: 4, avg_bps: 5 },
      { date: '2026-12-02', provider: 'CBA', section: 'Mortgage', dir: 'cut', moved: 3, total: 12, avg_bps: -10 },
    ];
    expect(countBankEventsSinceVisit(events, baseline, ['Mortgage'])).toBe(1);
    expect(bankEventsSinceVisit(events, baseline).map((event) => `${event.date}:${event.provider}`))
      .toEqual(['2026-12-03:ING', '2026-12-02:CBA']);
    expect(bankEventsSinceVisit(events, baseline, ['Mortgage']).map((event) => event.provider))
      .toEqual(['CBA']);
  });
});
