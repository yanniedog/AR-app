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
    eventLedgerComplete: true,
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
    eventLedgerComplete: true,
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
    const payload = mortgagePayload();
    expect(bankFavourabilityRanking(payload, 'Mortgage')).toEqual(
      bankFavourabilityRanking(payload, 'Mortgage', 90),
    );
  });

  test('returns empty for missing payload', () => {
    expect(bankFavourabilityRanking(null, 'Mortgage')).toEqual([]);
  });

  test('refuses unsorted or duplicate run dates so rates stay date-aligned', () => {
    const payload = mortgagePayload();
    expect(
      bankFavourabilityRanking(
        { ...payload, run_dates: ['2026-06-01', '2026-03-01', '2026-04-01', '2026-05-01'] },
        'Mortgage',
        120,
      ),
    ).toEqual([]);
    expect(
      bankFavourabilityRanking(
        { ...payload, run_dates: ['2026-03-01', '2026-04-01', '2026-04-01', '2026-06-01'] },
        'Mortgage',
        120,
      ),
    ).toEqual([]);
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

  test('adverse moves later hurt less for mortgages and savings', () => {
    const mortgage: BankInsightsPayload = {
      schema_version: 1,
      run_date: '2026-06-01',
      run_dates: ['2026-03-01', '2026-04-01', '2026-05-01', '2026-06-01'],
      eventLedgerComplete: true,
      banks: {
        EarlyHike: {
          Mortgage: {
            median: [0.05, 0.055, 0.055, 0.055],
            best: [0.048, 0.053, 0.053, 0.053],
            count: [6, 6, 6, 6],
          },
        },
        LateHike: {
          Mortgage: {
            median: [0.05, 0.05, 0.05, 0.055],
            best: [0.048, 0.048, 0.048, 0.053],
            count: [6, 6, 6, 6],
          },
        },
      },
      events: [
        {
          date: '2026-04-01',
          provider: 'EarlyHike',
          section: 'Mortgage',
          dir: 'hike',
          moved: 6,
          total: 6,
          avg_bps: 50,
        },
        {
          date: '2026-06-01',
          provider: 'LateHike',
          section: 'Mortgage',
          dir: 'hike',
          moved: 6,
          total: 6,
          avg_bps: 50,
        },
      ],
    };
    const mortgageRows = bankFavourabilityRanking(mortgage, 'Mortgage', 120);
    expect(mortgageRows[0]!.provider).toBe('LateHike');
    expect(mortgageRows[0]!.moveBpsDays).toBeGreaterThan(mortgageRows[1]!.moveBpsDays);

    const savings: BankInsightsPayload = {
      schema_version: 1,
      run_date: '2026-06-01',
      run_dates: ['2026-03-01', '2026-04-01', '2026-05-01', '2026-06-01'],
      eventLedgerComplete: true,
      banks: {
        EarlyCut: {
          Savings: {
            median: [0.045, 0.04, 0.04, 0.04],
            best: [0.047, 0.042, 0.042, 0.042],
            count: [4, 4, 4, 4],
          },
        },
        LateCut: {
          Savings: {
            median: [0.045, 0.045, 0.045, 0.04],
            best: [0.047, 0.047, 0.047, 0.042],
            count: [4, 4, 4, 4],
          },
        },
      },
      events: [
        {
          date: '2026-04-01',
          provider: 'EarlyCut',
          section: 'Savings',
          dir: 'cut',
          moved: 4,
          total: 4,
          avg_bps: -50,
        },
        {
          date: '2026-06-01',
          provider: 'LateCut',
          section: 'Savings',
          dir: 'cut',
          moved: 4,
          total: 4,
          avg_bps: -50,
        },
      ],
    };
    const savingsRows = bankFavourabilityRanking(savings, 'Savings', 120);
    expect(savingsRows[0]!.provider).toBe('LateCut');
    expect(savingsRows[0]!.moveBpsDays).toBeGreaterThan(savingsRows[1]!.moveBpsDays);
  });

  test('ranks on unrounded scores so close values do not collapse', () => {
    const payload: BankInsightsPayload = {
      schema_version: 1,
      run_date: '2026-06-10',
      run_dates: ['2026-06-01', '2026-06-10'],
      banks: {
        Alpha: {
          Mortgage: {
            median: [0.05001, 0.05001],
            best: [0.049, 0.049],
            count: [4, 4],
          },
        },
        Beta: {
          Mortgage: {
            median: [0.05002, 0.05002],
            best: [0.049, 0.049],
            count: [4, 4],
          },
        },
        Gamma: {
          Mortgage: {
            median: [0.06, 0.06],
            best: [0.055, 0.055],
            count: [4, 4],
          },
        },
      },
      events: [],
    };
    const rows = bankFavourabilityRanking(payload, 'Mortgage', 30);
    expect(rows[0]!.provider).toBe('Alpha');
    expect(rows[1]!.provider).toBe('Beta');
    expect(rows[0]!.rank).toBe(1);
    expect(rows[1]!.rank).toBe(2);
    expect(rows[0]!.score).not.toBe(rows[1]!.score);
  });

  test('ignores move events when the event ledger is incomplete', () => {
    const complete = mortgagePayload();
    const incomplete = { ...complete, eventLedgerComplete: false };
    const withMoves = bankFavourabilityRanking(complete, 'Mortgage', 120);
    const levelOnly = bankFavourabilityRanking(incomplete, 'Mortgage', 120);
    expect(withMoves[0]!.moveBpsDays).toBeGreaterThan(0);
    expect(levelOnly.every((row) => row.moveBpsDays === 0)).toBe(true);
    expect(levelOnly.every((row) => row.favourableEvents === 0)).toBe(true);
  });

  test.each([
    [0.07, 0.05, 0.06, 0.05, 0.08],
    [0.06, 0.04, 0.06, 0.08],
    [0.05, 0.05],
    [0.06],
  ].map(rates => ({ rates })))('peer median excludes only the bank being ranked for $rates', ({ rates }) => {
    const payload: BankInsightsPayload = {
      ...mortgagePayload(),
      run_dates: ['2026-05-31', '2026-06-01'],
      banks: Object.fromEntries(rates.map((rate, i) => [String(i), {
        Mortgage: { median: [rate, rate], best: [rate, rate], count: [1, 1] },
      }])),
      events: [],
    };
    const rows = bankFavourabilityRanking(payload, 'Mortgage');
    expect(rows).toHaveLength(rates.length === 1 ? 0 : rates.length);
    for (const row of rows) {
      const index = Number(row.provider);
      const peers = rates.filter((_, i) => i !== index).sort((a, b) => a - b);
      const median = (peers[Math.floor((peers.length - 1) / 2)]! + peers[Math.floor(peers.length / 2)]!) / 2;
      expect(row.score).toBeCloseTo((median - rates[index]!) * 10_000, 9);
    }
  });

  test('a sole observation falls back to the next date, excluding the new rate on that date', () => {
    const payload: BankInsightsPayload = {
      ...mortgagePayload(),
      run_dates: ['2026-05-31', '2026-06-01'],
      banks: {
        A: { Mortgage: { median: [0.05, 0.08], best: [0.05, 0.08], count: [1, 1] } },
        B: { Mortgage: { median: [null, 0.06], best: [null, 0.06], count: [null, 1] } },
      },
      events: [],
    };
    expect(bankFavourabilityRanking(payload, 'Mortgage')).toMatchObject([
      { provider: 'A', observationDays: 1, levelBpsDays: 100 },
    ]);
  });

  test('excludes snapshot-only providers without comparable history', () => {
    const payload: BankInsightsPayload = {
      schema_version: 1,
      run_date: '2026-06-01',
      run_dates: ['2026-05-01', '2026-06-01'],
      banks: {
        SnapshotOnly: {
          Mortgage: {
            median: [null, 0.08],
            best: [null, 0.075],
            count: [null, 3],
          },
        },
        ObservedLow: {
          Mortgage: {
            median: [0.06, 0.06],
            best: [0.055, 0.055],
            count: [8, 8],
          },
        },
        PeerBank: {
          Mortgage: {
            median: [0.062, 0.062],
            best: [0.057, 0.057],
            count: [5, 5],
          },
        },
      },
      events: [],
    };
    const rows = bankFavourabilityRanking(payload, 'Mortgage', 60);
    expect(rows.map((row) => row.provider)).toEqual(['ObservedLow', 'PeerBank']);
    expect(rows.every((row) => row.observationDays > 0)).toBe(true);
    expect(rows.some((row) => row.provider === 'SnapshotOnly')).toBe(false);
  });
});
