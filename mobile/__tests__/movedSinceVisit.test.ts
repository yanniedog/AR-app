import {
  bankEventsSinceVisit,
  countBankEventsSinceVisit,
  countExactMovesSinceVisit,
  observedAfterLastVisit,
} from '../src/data/movedSinceVisit';
import type { RateMoves } from '../src/data/exactRateMove';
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

  it('counts exact product moves per section', () => {
    const moves: RateMoves = {
      Mortgage: {
        'bank|a': {
          0: ['2026-11-30', 0.06, '2026-12-01', 0.059],
          1: ['2026-12-01', 0.055, '2026-12-02', 0.054],
        },
        'bank|b': {
          0: ['2026-12-02', 0.05, '2026-12-03', 0.049],
        },
      },
      Savings: {
        'bank|c': {
          0: ['2026-12-01', 0.04, '2026-12-02', 0.041],
        },
      },
    };
    expect(countExactMovesSinceVisit(moves, 'Mortgage', baseline)).toBe(2);
    expect(countExactMovesSinceVisit(moves, 'Savings', baseline)).toBe(1);
    expect(countExactMovesSinceVisit(moves, 'TD', baseline)).toBe(0);
  });

  it('filters bank events after the last visit for the active sections', () => {
    const events: BankRateEvent[] = [
      { date: '2026-12-01', provider: 'ANZ', section: 'Mortgage', dir: 'cut', moved: 2, total: 10, avg_bps: -5 },
      { date: '2026-12-02', provider: 'CBA', section: 'Mortgage', dir: 'cut', moved: 3, total: 12, avg_bps: -10 },
      { date: '2026-12-03', provider: 'ING', section: 'Savings', dir: 'hike', moved: 1, total: 4, avg_bps: 5 },
    ];
    expect(countBankEventsSinceVisit(events, baseline, ['Mortgage'])).toBe(1);
    expect(bankEventsSinceVisit(events, baseline, ['Mortgage']).map((event) => event.provider)).toEqual(['CBA']);
    expect(countBankEventsSinceVisit(events, baseline)).toBe(2);
  });
});
