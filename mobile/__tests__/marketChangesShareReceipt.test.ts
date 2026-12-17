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
      windowStart: '2026-12-01',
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

  test('includes exactly seven calendar days, excluding the baseline and later or invalid events', () => {
    const move = (date: string, provider: string) => ({ ...payload.events[0]!, date, provider });
    const ledger = { ...payload, run_date: '2026-12-09',
      run_dates: ['2026-11-30', ...Array.from({ length: 7 }, (_, n) => '2026-12-0' + (n + 1))],
      events: [move('2026-11-30', 'Old'), move('2026-12-01', 'First'), move('2026-12-07', 'Last'),
        move('2026-12-08', 'Future'), move('2026-12-04T08:00', 'Bad date'), move('2026-12-05', '')],
    };
    const receipt = buildMarketChangesShareReceipt(ledger, 'Mortgage');
    expect(receipt).toMatchObject({ windowStart: '2026-12-01', windowEnd: '2026-12-07',
      sinceDate: '2026-12-01', eventTotal: 2, pulse: { windowComplete: true, banksMoved: 2, banksDown: 2 } });
    expect(receipt.events.map(e => e.provider)).toEqual(['Last', 'First']);
    expect(String(marketChangesShareText(receipt))).not.toContain('Partial');
    expect(buildMarketChangesShareReceipt(ledger, 'Mortgage', 1)).toMatchObject({
      windowStart: '2026-12-07', windowEnd: '2026-12-07', eventTotal: 1, pulse: { banksMoved: 1 },
    });
    expect(() => buildMarketChangesShareReceipt(ledger, 'Mortgage', 0)).toThrow();
    expect(() => buildMarketChangesShareReceipt(ledger, 'Mortgage', 1.5)).toThrow();
    for (const missing of ['2026-11-30', '2026-12-03']) {
      const partial = { ...ledger, run_dates: ledger.run_dates.filter(date => date !== missing), events: [] };
      const text = String(marketChangesWindowShareText(partial, 'Mortgage'));
      expect(text).toContain('Partial');
      expect(text).toContain('Banks · Unavailable');
      expect(text).not.toContain('Banks · 0');
    }
    expect(String(marketChangesWindowShareText({ ...ledger, events: [] }, 'Mortgage'))).toContain('Banks · 0');
  });

  test('formats banks, Δ counts and source date without prose', () => {
    const text = String(marketChangesWindowShareText(payload, 'Mortgage'));
    expect(text).toContain('Changes');
    expect(text).toContain('Partial');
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
