import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import {
  buildMarketChangesShareReceipt,
  marketChangesShareText,
  marketChangesWindowShareText,
} from '../src/data/marketChangesShareReceipt';
import { uiDate } from '../src/lib/uiCopy';

const payload: BankInsightsPayload = {
  schema_version: 1,
  run_date: '2026-12-07',
  run_dates: ['2026-12-01', '2026-12-04', '2026-12-07'],
  banks: {},
  events: [
    {
      date: '2026-12-07',
      provider: 'Easy Street',
      section: 'Mortgage',
      dir: 'cut',
      moved: 2,
      total: 8,
      avg_bps: -55,
    },
    {
      date: '2026-12-04',
      provider: 'Police CU',
      section: 'Mortgage',
      dir: 'hike',
      moved: 3,
      total: 10,
      avg_bps: 40,
    },
    {
      date: '2026-11-20',
      provider: 'Old Bank',
      section: 'Mortgage',
      dir: 'hike',
      moved: 1,
      total: 4,
      avg_bps: 10,
    },
    {
      date: '2026-12-06',
      provider: 'BOQ',
      section: 'Savings',
      dir: 'hike',
      moved: 1,
      total: 5,
      avg_bps: 5,
    },
  ],
  eventLedgerComplete: true,
};

describe('market changes share receipt', () => {
  test('builds 7-day pulse facts and dated events for the active section', () => {
    const receipt = buildMarketChangesShareReceipt(payload, 'Mortgage');
    expect(receipt).toMatchObject({
      version: 1,
      sourceDate: '2026-12-07',
      windowStart: '2026-11-30',
      windowEnd: '2026-12-07',
      windowDays: 7,
      section: 'Mortgage',
      eventLedgerComplete: true,
      eventTotal: 2,
    });
    expect(receipt.pulse.banksMoved).toBe(2);
    expect(receipt.pulse.banksUp).toBe(1);
    expect(receipt.pulse.banksDown).toBe(1);
    expect(receipt.events.map((event) => event.provider)).toEqual(['Easy Street', 'Police CU']);
    expect(receipt.events.some((event) => event.provider === 'Old Bank')).toBe(false);
    expect(receipt.events.some((event) => event.provider === 'BOQ')).toBe(false);
  });

  test('formats banks, Δ counts and source date without prose', () => {
    const text = String(marketChangesWindowShareText(payload, 'Mortgage'));
    expect(text).toContain('Changes');
    expect(text).toContain('Home loans');
    expect(text).toContain(String(uiDate('2026-12-07')));
    expect(text).toContain('Banks');
    expect(text).toContain('Increase');
    expect(text).toContain('Decrease');
    expect(text).toContain('Easy Street');
    expect(text).toContain('Average');
    expect(text).toContain(`Source: ${String(uiDate('2026-12-07'))}`);
    expect(text.toLowerCase()).not.toContain('journal');
    expect(text.toLowerCase()).not.toContain('digest');
  });

  test('marks incomplete ledgers Partial and reports omitted events', () => {
    const manyEvents = Array.from({ length: 10 }, (_, index) => ({
      date: '2026-12-07',
      provider: `Bank ${index}`,
      section: 'Mortgage' as const,
      dir: 'hike' as const,
      moved: 1,
      total: 2,
      avg_bps: 5,
    }));
    const incomplete: BankInsightsPayload = {
      ...payload,
      eventLedgerComplete: false,
      events: manyEvents,
    };
    const receipt = buildMarketChangesShareReceipt(incomplete, 'Mortgage');
    expect(receipt.eventLedgerComplete).toBe(false);
    expect(receipt.eventTotal).toBe(10);
    expect(receipt.events).toHaveLength(8);
    const text = String(marketChangesShareText(receipt));
    expect(text).toContain('Partial');
    expect(text).toContain('Omitted');
    expect(text).toContain('2');
  });

  test('rejects an incomplete catalogue run_date', () => {
    expect(() => buildMarketChangesShareReceipt({
      ...payload,
      run_date: '2026-02-30',
    }, null)).toThrow(/run_date/);
  });

  test('all-sections receipt keeps mixed section events inside the window', () => {
    const receipt = buildMarketChangesShareReceipt(payload, null);
    expect(receipt.section).toBeNull();
    expect(receipt.events.map((event) => event.provider).sort()).toEqual([
      'BOQ',
      'Easy Street',
      'Police CU',
    ]);
    expect(String(marketChangesShareText(receipt))).toContain('Savings');
  });
});
