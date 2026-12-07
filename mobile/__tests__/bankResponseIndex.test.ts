import { rankBankResponseIndex, scoreBankResponseIndex } from '../src/data/bankResponseIndex';
import type { CompactBankResponseRow, CompactBankResponseWindow } from '../src/data/bankResponseModel';
import type { BankInsightsPayload } from '../src/data/bankInsights';

function evidence(
  reason: CompactBankResponseRow['evidence']['reason'],
  verified = true,
): CompactBankResponseRow['evidence'] {
  return {
    reason,
    observedDays: 10,
    missingDays: reason === 'history-gap' ? 2 : 0,
    baselineAvailable: reason !== 'missing-baseline',
    firstMoveVerified: verified,
  };
}

function row(
  provider: string,
  movePp: number | null,
  daysAfter: number | null,
  reason: CompactBankResponseRow['evidence']['reason'] = 'recorded-move',
  verified = true,
): CompactBankResponseRow {
  return {
    provider,
    movePp,
    daysAfter,
    direction: movePp == null ? null : movePp < 0 ? 'cut' : 'hike',
    evidence: evidence(reason, verified),
  };
}

const window: CompactBankResponseWindow = {
  decision: { date: '2026-05-10', effective: '2026-05-11', rate: 3.85, delta_bps: -25, outcome: 'cut' },
  observationStart: '2026-05-10',
  observedThrough: '2026-05-24',
  windowEnd: '2026-05-24',
  open: false,
  partialHistory: false,
  rows: [],
};

const payload: Pick<BankInsightsPayload, 'events'> = {
  events: [
    {
      date: '2026-05-10',
      provider: 'FastFull',
      section: 'Mortgage',
      dir: 'cut',
      moved: 10,
      total: 10,
      avg_bps: -25,
    },
    {
      date: '2026-05-17',
      provider: 'SlowPartial',
      section: 'Mortgage',
      dir: 'cut',
      moved: 2,
      total: 8,
      avg_bps: -10,
    },
  ],
};

describe('scoreBankResponseIndex', () => {
  test('scores full same-day pass-through near the ceiling', () => {
    const scored = scoreBankResponseIndex(
      row('FastFull', -0.25, 0),
      window,
      'Mortgage',
      payload.events,
    );
    expect(scored.index).toBe(100);
    expect(scored.parts).toEqual({ alignment: 50, speed: 35, breadth: 15 });
    expect(scored.status).toBe('full');
  });

  test('penalises slow partial moves and unverified breadth', () => {
    const scored = scoreBankResponseIndex(
      row('SlowPartial', -0.1, 7, 'recorded-move', false),
      window,
      'Mortgage',
      payload.events,
    );
    expect(scored.index).toBeGreaterThan(0);
    expect(scored.index).toBeLessThan(70);
    expect(scored.parts?.alignment).toBe(20);
    expect(scored.unverified).toBe(true);
    // 15 × (2/8) × 0.5 unverified penalty
    expect(scored.parts!.breadth).toBe(1.9);
  });

  test('leaves filtered history unscored', () => {
    const scored = scoreBankResponseIndex(
      row('GapBank', null, null, 'filtered-history'),
      window,
      'Mortgage',
    );
    expect(scored.index).toBeNull();
    expect(scored.parts).toBeNull();
    expect(scored.status).toBeNull();
  });

  test('leaves moves with deficient evidence unscored even when status classifies', () => {
    for (const reason of ['history-gap', 'missing-baseline', 'filtered-history'] as const) {
      const scored = scoreBankResponseIndex(
        row('Incomplete', -0.25, 0, reason, false),
        window,
        'Mortgage',
        [
          {
            date: '2026-05-10',
            provider: 'Incomplete',
            section: 'Mortgage',
            dir: 'cut',
            moved: 10,
            total: 10,
            avg_bps: -25,
          },
        ],
      );
      expect(scored.status).toBe('full');
      expect(scored.index).toBeNull();
      expect(scored.parts).toBeNull();
    }
  });

  test('leaves partialHistory windows unscored', () => {
    const scored = scoreBankResponseIndex(
      row('LateLedger', -0.25, 0),
      { ...window, partialHistory: true, observationStart: '2026-05-12' },
      'Mortgage',
      payload.events,
    );
    expect(scored.status).toBe('full');
    expect(scored.index).toBeNull();
  });
});

describe('rankBankResponseIndex', () => {
  test('orders by Response Index and shares ranks on ties', () => {
    const ranked = rankBankResponseIndex(
      {
        ...window,
        rows: [
          row('SlowPartial', -0.1, 7),
          row('FastFull', -0.25, 0),
          row('Quiet', null, null, 'no-recorded-move'),
          row('Unknown', null, null, 'history-gap'),
          row('Twin', -0.25, 0),
        ],
      },
      'Mortgage',
      {
        events: [
          ...payload.events,
          {
            date: '2026-05-10',
            provider: 'Twin',
            section: 'Mortgage',
            dir: 'cut',
            moved: 10,
            total: 10,
            avg_bps: -25,
          },
        ],
      },
    );
    expect(ranked.map((entry) => entry.provider)).toEqual([
      'FastFull',
      'Twin',
      'SlowPartial',
      'Quiet',
      'Unknown',
    ]);
    expect(ranked[0].rank).toBe(1);
    expect(ranked[1].rank).toBe(1);
    expect(ranked[2].rank).toBe(3);
    expect(ranked[3].index).toBe(0);
    expect(ranked[4].index).toBeNull();
    expect(ranked[4].rank).toBeNull();
  });
});
