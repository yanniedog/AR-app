import {
  bankEventsSinceVisit,
  countBankEventsSinceVisit,
  observedAfterLastVisit,
  sortRateRowsByRecentExactMove,
  sortRateRowsByRecentExactMoveCooperatively,
} from '../src/data/movedSinceVisit';
import type { BankRateEvent } from '../src/data/bankInsightsTypes';
import type { LastVisitState } from '../src/data/lastVisit';
import type { CorePayload, RateRow } from '../src/types';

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

  it('sorts listed rows by exact-move |bps| then newest observation day', () => {
    const largeOlder: RateRow = {
      provider: 'Alpha',
      product_key: 'alpha',
      product_name: 'Alpha Var',
      rate: '0.0600',
      rate_index: 0,
      exact_alert_eligible: true,
    };
    const smallerNewer: RateRow = {
      provider: 'Beta',
      product_key: 'beta',
      product_name: 'Beta Var',
      rate: '0.0550',
      rate_index: 1,
      exact_alert_eligible: true,
    };
    const unchanged: RateRow = {
      provider: 'Gamma',
      product_key: 'gamma',
      product_name: 'Gamma Var',
      rate: '0.0650',
      rate_index: 2,
      exact_alert_eligible: true,
    };
    const rates = [unchanged, largeOlder, smallerNewer];
    const core = {
      run_date: '2026-12-07',
      sections: {
        Mortgage: { rates },
        Savings: { rates: [] },
        TD: { rates: [] },
      },
      exact_rate_moves: {
        Mortgage: {
          alpha: { 0: ['2026-12-04', 0.055, '2026-12-05', 0.06] },
          beta: { 1: ['2026-12-06', 0.0575, '2026-12-07', 0.055] },
        },
      },
    } as unknown as CorePayload;
    const integrity = { core, coreSha256: 'test-sha' };
    expect(
      sortRateRowsByRecentExactMove(rates, core, integrity, 'Mortgage').map((row) => row.provider),
    ).toEqual(['Alpha', 'Beta', 'Gamma']);
  });

  it('cooperatively ranks the same way and cancels when asked', async () => {
    const rows: RateRow[] = Array.from({ length: 3 }, (_, index) => ({
      provider: `Bank${index}`,
      product_key: `p${index}`,
      product_name: `Product ${index}`,
      rate: '0.0500',
      rate_index: index,
      exact_alert_eligible: true,
    }));
    const core = {
      run_date: '2026-12-07',
      sections: {
        Mortgage: { rates: rows },
        Savings: { rates: [] },
        TD: { rates: [] },
      },
      exact_rate_moves: {},
    } as unknown as CorePayload;
    const integrity = { core, coreSha256: 'test-sha' };
    const ranked = await sortRateRowsByRecentExactMoveCooperatively(rows, core, integrity, 'Mortgage');
    expect(ranked?.map((row) => row.provider)).toEqual(
      sortRateRowsByRecentExactMove(rows, core, integrity, 'Mortgage').map((row) => row.provider),
    );
    expect(await sortRateRowsByRecentExactMoveCooperatively(
      rows, core, integrity, 'Mortgage', { cancelled: () => true },
    )).toBeNull();
  });
});
