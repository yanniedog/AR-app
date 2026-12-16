import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { manifest } from '../test-support/selected-rate/28.json';
import { rankBankBehaviour } from '../src/data/bankBehaviourRanking';
import { normalizeBankInsightsPayload } from '../src/data/bankInsights';
import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import { createBankResponseEvidenceReader } from '../src/data/bankResponseEvidence';
import type { RbaCalendar } from '../src/data/rbaCalendar';

// The native candidate walkthrough installs this immutable November edition.
function readFixture<T>(key: 'bank_history' | 'rba_calendar'): T {
  const bytes = readFileSync(join(__dirname, '../test-support/selected-rate', '28-' + key.replace('_', '-') + '.json.gz'));
  const file = manifest.files[key];
  if (bytes.length !== file.bytes || createHash('sha256').update(bytes).digest('hex') !== file.sha256) {
    throw new Error('Candidate data differs from its pinned manifest');
  }
  return JSON.parse(gunzipSync(bytes).toString());
}

const raw = readFixture<BankInsightsPayload>('bank_history');
const calendar = readFixture<RbaCalendar>('rba_calendar');
const rankings = (payload: BankInsightsPayload) => rankBankBehaviour(payload, calendar, 'Mortgage', 'hike');
const reload = (payload: BankInsightsPayload) =>
  normalizeBankInsightsPayload(JSON.parse(JSON.stringify(payload)), { fromCache: true })!;

test('the candidate excludes October gap events and preserves the uninterrupted November rise', () => {
  expect(raw.events).toHaveLength(800);
  const source = normalizeBankInsightsPayload(raw)!;
  for (const payload of [source, reload(source)]) {
    expect(payload.eventLedgerComplete).toBe(false);
    expect(payload.excludedGapEventDates).toEqual(['2026-10-11']);
    expect(payload.events).toHaveLength(703);
    expect(payload.events.some(event => event.date === '2026-10-11')).toBe(false);
    const rows = rankings(payload);
    expect(rows).toHaveLength(78);
    // The screen counts only lenders with a measured, sustained response in its denominator.
    expect(rows.filter(row => row.rank != null)).toHaveLength(73);
    expect(rows[0]).toMatchObject({ provider: 'Border Bank', days: 0, rank: 1, decisions: 1, responses: 1,
      latestDecision: '2026-11-03', observedThrough: '2026-11-28', percent: 113, amount: 'Above full' });
    const read = createBankResponseEvidenceReader(payload);
    expect(read('Mortgage', 'Border Bank', '2026-11-03', '2026-11-28', '2026-11-03'))
      .toMatchObject({ reason: 'recorded-move', firstMoveVerified: true });
    expect(read('Mortgage', 'Border Bank', '2026-10-06', '2026-10-12', null))
      .toMatchObject({ reason: 'history-gap', firstMoveVerified: false });
  }
});

test('an incomplete source or a malformed event keeps every window unverified', () => {
  for (const input of [{ ...raw, eventLedgerComplete: false },
    { ...raw, events: [...raw.events, { ...raw.events[0], date: 'invalid' }] },
    { ...raw, events: [...raw.events, { ...raw.events[0], total: 0 }] }]) {
    const payload = normalizeBankInsightsPayload(input)!;
    expect(rankings(payload)).toEqual([]);
    expect(rankings(reload(payload))).toEqual([]);
  }
});

test('the window proof cannot be supplied by a producer or restored against an unrelated date axis', () => {
  const source = normalizeBankInsightsPayload(raw)!;
  expect(rankings(normalizeBankInsightsPayload(source)!)).toEqual([]);
  for (const dates of [undefined, [], ['2026-10-12'], ['2026-10-11', '2026-10-11']]) {
    expect(rankings(reload({ ...source, excludedGapEventDates: dates }))).toEqual([]);
  }
  const restoredFromLegacy = reload({ ...raw, eventLedgerComplete: true });
  expect(restoredFromLegacy.excludedGapEventDates).toEqual(['2026-10-11']);
  expect(rankings(restoredFromLegacy)).toEqual(rankings(source));
});
