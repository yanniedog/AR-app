import {
  bankFavourabilityRanking,
  DEFAULT_FAVOURABILITY_WINDOW_DAYS,
} from '../src/data/bankFavourability';
import type { BankInsightsPayload } from '../src/data/bankInsights';

function mortgagePayload(): BankInsightsPayload {
  return {
    schema_version: 1,
    run_date: '2026-06-01',
    run_dates: ['2026-03-01', '2026-04-01', '2026-05-01', '2026-06-01'],
    banks: {
      EarlyCutter: {
        Mortgage: {
          median: [0.06, 0.055, 0.055, 0.055],
          best: [0.055, 0.05, 0.05, 0.05],
          count: [10, 10, 10, 10],
        },
      },
      LateCutter: {
        Mortgage: {
          median: [0.06, 0.06, 0.06, 0.055],
          best: [0.055, 0.055, 0.055, 0.05],
          count: [10, 10, 10, 10],
        },
      },
      QuietHigh: {
        Mortgage: {
          median: [0.065, 0.065, 0.065, 0.065],
          best: [0.06, 0.06, 0.06, 0.06],
          count: [4, 4, 4, 4],
        },
      },
    },
    events: [
      {
        date: '2026-04-01',
        provider: 'EarlyCutter',
        section: 'Mortgage',
        dir: 'cut',
        moved: 10,
        total: 10,
        avg_bps: -50,
      },
      {
        date: '2026-06-01',
        provider: 'LateCutter',
        section: 'Mortgage',
        dir: 'cut',
        moved: 10,
        total: 10,
        avg_bps: -50,
      },
    ],
  };
}

function savingsPayload(): BankInsightsPayload {
  return {
    schema_version: 1,
    run_date: '2026-06-01',
    run_dates: ['2026-03-01', '2026-04-01', '2026-05-01', '2026-06-01'],
    banks: {
      EarlyHiker: {
        Savings: {
          median: [0.04, 0.045, 0.045, 0.045],
          best: [0.042, 0.047, 0.047, 0.047],
          count: [5, 5, 5, 5],
        },
      },
      LateHiker: {
        Savings: {
          median: [0.04, 0.04, 0.04, 0.045],
          best: [0.042, 0.042, 0.042, 0.047],
          count: [5, 5, 5, 5],
        },
      },
      FlatLow: {
        Savings: {
          median: [0.035, 0.035, 0.035, 0.035],
          best: [0.036, 0.036, 0.036, 0.036],
          count: [3, 3, 3, 3],
        },
      },
    },
    events: [
      {
        date: '2026-04-01',
        provider: 'EarlyHiker',
        section: 'Savings',
        dir: 'hike',
        moved: 5,
        total: 5,
        avg_bps: 50,
      },
      {
        date: '2026-06-01',
        provider: 'LateHiker',
        section: 'Savings',
        dir: 'hike',
        moved: 5,
        total: 5,
        avg_bps: 50,
      },
    ],
  };
}

describe('bankFavourabilityRanking', () => {
  test('defaults to a 90-day window constant', () => {
    expect(DEFAULT_FAVOURABILITY_WINDOW_DAYS).toBe(90);
  });

  test('returns empty for missing payload', () => {
    expect(bankFavourabilityRanking(null, 'Mortgage')).toEqual([]);
  });

  test('mortgage: lower for longer ranks ahead of a late cut', () => {
    const rows = bankFavourabilityRanking(mortgagePayload(), 'Mortgage', 120);
    expect(rows.map((row) => row.provider)).toEqual([
      'EarlyCutter',
      'LateCutter',
      'QuietHigh',
    ]);
    expect(rows[0]!.rank).toBe(1);
    expect(rows[0]!.score).toBeGreaterThan(rows[1]!.score);
    expect(rows[0]!.levelBpsDays).toBeGreaterThan(rows[1]!.levelBpsDays);
    expect(rows[0]!.medianFavourableDelayDays).toBeLessThan(
      rows[1]!.medianFavourableDelayDays ?? Number.POSITIVE_INFINITY,
    );
    expect(rows[0]!.netCustomerBps).toBeGreaterThan(0);
    expect(rows[2]!.score).toBeLessThan(0);
  });

  test('savings: higher sooner ranks ahead of a late hike', () => {
    const rows = bankFavourabilityRanking(savingsPayload(), 'Savings', 120);
    expect(rows.map((row) => row.provider)).toEqual([
      'EarlyHiker',
      'LateHiker',
      'FlatLow',
    ]);
    expect(rows[0]!.score).toBeGreaterThan(rows[1]!.score);
    expect(rows[0]!.favourableEvents).toBe(1);
    expect(rows[2]!.score).toBeLessThan(rows[1]!.score);
  });

  test('equal scores share a dense rank start for the next distinct score', () => {
    const payload: BankInsightsPayload = {
      schema_version: 1,
      run_date: '2026-06-01',
      run_dates: ['2026-05-01', '2026-06-01'],
      banks: {
        Alpha: {
          TD: {
            median: [0.04, 0.04],
            best: [0.041, 0.041],
            count: [2, 2],
          },
        },
        Beta: {
          TD: {
            median: [0.04, 0.04],
            best: [0.041, 0.041],
            count: [2, 2],
          },
        },
        Gamma: {
          TD: {
            median: [0.05, 0.05],
            best: [0.051, 0.051],
            count: [2, 2],
          },
        },
      },
      events: [],
    };
    const rows = bankFavourabilityRanking(payload, 'TD', 60);
    expect(rows[0]!.provider).toBe('Gamma');
    expect(rows[0]!.rank).toBe(1);
    expect(rows[1]!.rank).toBe(2);
    expect(rows[2]!.rank).toBe(2);
    expect(rows[1]!.score).toBe(rows[2]!.score);
  });

  test('uses real event magnitude and share, never invented rows', () => {
    const payload = mortgagePayload();
    const rows = bankFavourabilityRanking(payload, 'Mortgage', 120);
    const early = rows.find((row) => row.provider === 'EarlyCutter')!;
    expect(early.moveBpsDays).toBeGreaterThan(0);
    expect(early.favourableEvents).toBe(1);
    expect(early.adverseEvents).toBe(0);
    expect(rows.every((row) => payload.banks[row.provider])).toBe(true);
  });
});
