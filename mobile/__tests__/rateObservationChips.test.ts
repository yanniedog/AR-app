import {
  observationDay,
  rateObservationChips,
} from '../src/data/rateObservationChips';
import { freshnessDeadlineUtc } from '../src/data/displayEvidence';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../src/lib/appHealth/sourceContract';

test('observationDay keeps complete supported dates and rejects malformed suffixes', () => {
  expect(observationDay('2026-12-05')).toBe('2026-12-05');
  expect(observationDay('2026-12-05T14:30:00Z')).toBe('2026-12-05');
  expect(observationDay('2026-02-31')).toBeNull();
  expect(observationDay('2026-12-05Tnot-a-time')).toBeNull();
  expect(observationDay('2026-12-05 junk')).toBeNull();
  expect(observationDay(null)).toBeNull();
});

test('Observed uses payload run_date only, never upstream last_updated', () => {
  const model = rateObservationChips({
    runDate: '2026-12-05',
    source: 'remote',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.observedDay).toBe('2026-12-05');
  expect(model.status).toBeNull();
  expect(model.dateChipLabel).toBe('Observed · 5 Dec 2026');
  expect(model.accessibilityLabel).toBe('Observed: 5 Dec 2026');
});

test('marks schedule overdue as Stale', () => {
  const nextDue = '2026-12-03T01:00:00Z';
  const overdueAfter = freshnessDeadlineUtc(nextDue, CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT.freshnessGraceMs);
  expect(overdueAfter).toBe('2026-12-04T01:00:00.000Z');
  const model = rateObservationChips({
    runDate: '2026-12-03',
    source: 'remote',
    offline: false,
    nextDueUtc: nextDue,
    now: new Date('2026-12-05T12:00:00Z'),
  });
  expect(model.observedDay).toBe('2026-12-03');
  expect(model.status).toBe('stale');
  expect(model.statusLabel).toBe('Stale');
});

test('partial coverage and asset status surface Partial instead of current', () => {
  const model = rateObservationChips({
    runDate: '2026-12-05',
    source: 'remote',
    offline: false,
    coverage: {
      providers_attempted: 10,
      providers_succeeded: 8,
      counts: { providers_partial: 1, providers_failed: 1 },
    },
    assetStatus: 'partial',
    assetReason: '1 provider observation(s) are partial; 1 provider observation(s) failed.',
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.status).toBe('partial');
  expect(model.statusLabel).toBe('Partial');
  // Header a11y keeps Partial; dense rows use Observed date only.
  expect(model.accessibilityLabel).toBe('Observed: 5 Dec 2026 · Partial');
  expect(model.rowAccessibilityLabel).toBe('Observed: 5 Dec 2026');
});

test('cached offline and sample sources surface status chips without prose', () => {
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'cache',
    offline: false,
    assetStatus: 'cached',
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('cached');
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'sample',
    offline: false,
    assetStatus: 'sample',
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('sample');
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'cache',
    offline: true,
    assetStatus: 'cached',
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('offline');
});

test('unknown observation date stays Unknown without inventing a day', () => {
  const model = rateObservationChips({
    source: 'remote',
    offline: false,
    assetStatus: 'unavailable',
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.observedDay).toBeNull();
  expect(model.dateLabel).toBe('Unknown');
  expect(model.status).toBe('unavailable');
});

test('loading asset status surfaces Loading while usable observation remains dated', () => {
  const model = rateObservationChips({
    runDate: '2026-12-05',
    source: 'cache',
    offline: false,
    assetStatus: 'loading',
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.observedDay).toBe('2026-12-05');
  expect(model.status).toBe('loading');
});
