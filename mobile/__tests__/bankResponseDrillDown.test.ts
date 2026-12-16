import { buildBankResponseDrillDown } from '../src/data/bankResponseDrillDown';
import type { CompactBankResponseWindow } from '../src/data/bankResponseModel';
import type { BankInsightsPayload } from '../src/data/bankInsights';
import type { ProductHistoryPayload } from '../src/data/productHistory';
import type { CorePayload } from '../src/types';

const window: CompactBankResponseWindow = {
  decision: { date: '2026-05-10', effective: null, rate: 3.85, delta_bps: -25, outcome: 'cut' },
  observationStart: '2026-05-10',
  observedThrough: '2026-05-20',
  windowEnd: '2026-05-20',
  open: false,
  partialHistory: false,
  rows: [],
};

const payload: BankInsightsPayload = {
  schema_version: 1,
  run_date: '2026-05-20',
  run_dates: ['2026-05-09', '2026-05-10', '2026-05-12'],
  eventLedgerComplete: true,
  banks: {},
  events: [
    {
      date: '2026-05-12',
      provider: 'Alpha',
      section: 'Mortgage',
      dir: 'cut',
      moved: 2,
      total: 2,
      avg_bps: -25,
    },
  ],
};

const history: ProductHistoryPayload = {
  schema_version: 3,
  run_date: '2026-05-20',
  run_dates: ['2026-05-09', '2026-05-10', '2026-05-12'],
  products: {
    'alpha-basic': [0.06, 0.06, 0.0575],
    'alpha-plus': [0.055, 0.055, 0.0525],
  },
};

const core = {
  run_date: '2026-05-20',
  sections: {
    Mortgage: {
      rates: [
        { provider: 'Alpha', product_key: 'alpha-basic', product_name: 'Alpha Basic', rate_index: 0, rate: 0.0575 },
        { provider: 'Alpha', product_key: 'alpha-plus', product_name: 'Alpha Plus', rate_index: 0, rate: 0.0525 },
      ],
    },
    Savings: { rates: [] },
    TD: { rates: [] },
  },
} as unknown as CorePayload;

describe('buildBankResponseDrillDown', () => {
  test('builds event bars without product history', () => {
    const model = buildBankResponseDrillDown({
      payload,
      window,
      provider: 'Alpha',
      section: 'Mortgage',
    });
    expect(model.events).toEqual([
      expect.objectContaining({ date: '2026-05-12', daysAfter: 2, moved: 2, total: 2, avgBps: -25 }),
    ]);
    expect(model.products).toEqual([]);
    expect(model.productsUnavailable).toBe(true);
  });

  test('withholds product bars when the preceding daily observation is missing', () => {
    const model = buildBankResponseDrillDown({
      payload, window, provider: 'Alpha', section: 'Mortgage', core, productHistory: history,
    });
    expect(model.productsUnavailable).toBe(true);
    expect(model.products).toEqual([]);
  });

  test('reconstructs product bars from adjacent published history', () => {
    const model = buildBankResponseDrillDown({
      payload,
      window,
      provider: 'Alpha',
      section: 'Mortgage',
      core,
      productHistory: { ...history, run_dates: ['2026-05-10', '2026-05-11', '2026-05-12'] },
    });
    expect(model.productsUnavailable).toBe(false);
    expect(model.products).toEqual([
      expect.objectContaining({
        productKey: 'alpha-basic',
        productName: 'Alpha Basic',
        daysAfter: 2,
        bps: -25,
      }),
      expect.objectContaining({
        productKey: 'alpha-plus',
        productName: 'Alpha Plus',
        daysAfter: 2,
        bps: -25,
      }),
    ]);
  });

  test('marks products unavailable when history exists but no product bars reconstruct', () => {
    const emptyCore = {
      ...core,
      sections: { Mortgage: { rates: [] }, Savings: { rates: [] }, TD: { rates: [] } },
    } as unknown as CorePayload;
    const model = buildBankResponseDrillDown({
      payload,
      window,
      provider: 'Alpha',
      section: 'Mortgage',
      core: emptyCore,
      productHistory: history,
    });
    expect(model.products).toEqual([]);
    expect(model.events.length).toBeGreaterThan(0);
    expect(model.productsUnavailable).toBe(true);
  });
});
