import type { CompactBankResponseRow, CompactBankResponseWindow } from '../src/data/bankResponseModel';
import {
  bankResponseShareText,
  bankResponseWindowShareText,
  buildBankResponseShareReceipt,
} from '../src/data/bankResponseShareReceipt';
import type { BankResponseReason } from '../src/data/bankResponseEvidence';
import { uiDate } from '../src/lib/uiCopy';

function evidence(reason: BankResponseReason, verified = false): CompactBankResponseRow['evidence'] {
  return {
    reason,
    observedDays: reason === 'history-gap' ? 6 : 8,
    missingDays: reason === 'history-gap' ? 2 : 0,
    baselineAvailable: reason !== 'missing-baseline',
    firstMoveVerified: verified,
  };
}

function moved(provider: string, movePp: number, daysAfter: number, verified = true): CompactBankResponseRow {
  return {
    provider,
    movePp,
    daysAfter,
    direction: movePp < 0 ? 'cut' : 'hike',
    evidence: evidence('recorded-move', verified),
  };
}

const window: CompactBankResponseWindow = {
  decision: { date: '2026-05-10', effective: '2026-05-11', rate: 4.1, delta_bps: -25, outcome: 'cut' },
  observationStart: '2026-05-10',
  observedThrough: '2026-05-20',
  windowEnd: '2026-05-20',
  open: false,
  partialHistory: false,
  rows: [
    moved('Alpha', -0.25, 0),
    moved('Beta', -0.15, 2, false),
    {
      provider: 'Gamma',
      movePp: null,
      daysAfter: null,
      direction: null,
      evidence: evidence('no-recorded-move'),
    },
    {
      provider: 'Delta',
      movePp: null,
      daysAfter: null,
      direction: null,
      evidence: evidence('filtered-history'),
    },
  ],
};

describe('bank response share receipt', () => {
  test('builds bank, Δ bp, daysAfter and source date facts for each row', () => {
    const receipt = buildBankResponseShareReceipt(window, 'Mortgage', '2026-05-20');
    expect(receipt).toMatchObject({
      version: 1,
      decisionDate: '2026-05-10',
      decisionDeltaBps: -25,
      decisionRate: 4.1,
      section: 'Mortgage',
      sourceDate: '2026-05-20',
      observationStart: '2026-05-10',
      windowEnd: '2026-05-20',
      observedThrough: '2026-05-20',
      partialHistory: false,
      open: false,
    });
    expect(receipt.rows).toEqual([
      expect.objectContaining({
        provider: 'Alpha',
        deltaBps: -25,
        daysAfter: 0,
        sourceDate: '2026-05-10',
        status: 'full',
        unverified: false,
        evidence: expect.objectContaining({ reason: 'recorded-move' }),
      }),
      expect.objectContaining({
        provider: 'Beta',
        deltaBps: -15,
        daysAfter: 2,
        sourceDate: '2026-05-12',
        status: 'partial',
        unverified: true,
      }),
      expect.objectContaining({
        provider: 'Gamma',
        deltaBps: null,
        daysAfter: null,
        sourceDate: null,
        status: 'none',
        unverified: false,
        evidence: expect.objectContaining({ reason: 'no-recorded-move' }),
      }),
      expect.objectContaining({
        provider: 'Delta',
        deltaBps: null,
        sourceDate: null,
        status: null,
        evidence: expect.objectContaining({ reason: 'filtered-history' }),
      }),
    ]);
  });

  test('share text lists fact columns without marketing prose', () => {
    const text = bankResponseWindowShareText(window, 'Mortgage', '2026-05-20');
    expect(text).toContain('Leaderboard');
    expect(text).toContain('RBA');
    expect(text).toContain('−25.0 bps');
    expect(text).toContain('Home loans');
    expect(text).toContain(`Tracked to ${uiDate('2026-05-20')}`);
    expect(text).toContain(`Source: ${uiDate('2026-05-20')}`);
    expect(text).toContain('Response index');
    expect(text).toContain('Rank 1 · Alpha · Response index: 85');
    expect(text).toContain('Rank 2 · Beta · Response index: 58');
    expect(text).toContain(`First move: −25.0 bps · After: 0 days · Source: ${uiDate('2026-05-10')} · Full`);
    expect(text).toContain(`First move: −15.0 bps · After: 2 days · Source: ${uiDate('2026-05-12')} · Partial · Unverified`);
    expect(text).toContain('First move: No recorded move · After: — · Source: Unknown · None');
    expect(text).toContain('Delta · Response index: Unscored · First move: Filtered history');
    expect(text).not.toContain('paragraph');
    expect(text).not.toContain('Compare rates');
    expect(text).not.toContain('Download');
    expect(text).not.toContain('Here is');
  });

  test('receipt text keeps filtered-history reasons without compact rows', () => {
    const receipt = buildBankResponseShareReceipt(window, 'Mortgage', '2026-05-20');
    const text = bankResponseShareText(receipt);
    expect(text).toContain('Delta · Response index: Unscored · First move: Filtered history');
    expect(text).not.toContain('Delta · First move: No recorded move');
    expect(text).not.toContain('Delta · First move: Unknown');
  });

  test('hold decisions stay factual with Held and catalogue source date', () => {
    const hold: CompactBankResponseWindow = {
      ...window,
      decision: { date: '2026-04-01', effective: null, rate: 4.35, delta_bps: 0, outcome: 'hold' },
      observedThrough: '2026-04-15',
      windowEnd: '2026-04-15',
      rows: [moved('Alpha', 0.1, 1)],
    };
    const receipt = buildBankResponseShareReceipt(hold, 'Savings', '2026-04-15');
    const text = bankResponseShareText(receipt);
    expect(text).toContain('Held');
    expect(text).toContain('Savings');
    expect(text).toContain(`Source: ${uiDate('2026-04-15')}`);
    expect(text).toContain('Alpha · Response index: Unscored · First move: +10.0 bps · After: 1 day · Source:');
    expect(text).toContain(String(uiDate('2026-04-02')));
  });

  test('rejects a catalogue as-at that does not match the window', () => {
    expect(() => buildBankResponseShareReceipt(window, 'Mortgage', '2026-05-19'))
      .toThrow(/observedThrough/);
  });

  test('older windows share Tracked from/to boundaries separately from catalogue Source', () => {
    const older: CompactBankResponseWindow = {
      ...window,
      decision: { date: '2026-04-01', effective: null, rate: 4.35, delta_bps: 0, outcome: 'hold' },
      observationStart: '2026-04-01',
      windowEnd: '2026-05-09',
      observedThrough: '2026-05-20',
      open: false,
      partialHistory: false,
      rows: [{
        provider: 'Gamma',
        movePp: null,
        daysAfter: null,
        direction: null,
        evidence: evidence('no-recorded-move'),
      }],
    };
    const text = bankResponseWindowShareText(older, 'Mortgage', '2026-05-20');
    expect(text).toContain(`Tracked to ${uiDate('2026-05-09')}`);
    expect(text).toContain(`Source: ${uiDate('2026-05-20')}`);
    expect(text).toContain('Gamma · Response index: Unscored · First move: No recorded move');
    expect(text).not.toContain(`Tracked to ${uiDate('2026-05-20')}`);

    const partial: CompactBankResponseWindow = {
      ...older,
      observationStart: '2026-05-01',
      partialHistory: true,
      rows: [moved('Alpha', -0.1, 5)],
    };
    const partialText = bankResponseWindowShareText(partial, 'Mortgage', '2026-05-20');
    expect(partialText).toContain(`Tracked from ${uiDate('2026-05-01')}`);
    expect(partialText).toContain(`Source: ${uiDate('2026-05-20')}`);
    expect(partialText).toContain('Alpha · Response index: Unscored · First move: −10.0 bps');
    expect(partialText).toContain('Unverified');
  });
});
