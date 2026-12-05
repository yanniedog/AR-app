import {
  observationDay,
  rateObservationChips,
} from '../src/data/rateObservationChips';
import { freshnessDeadlineUtc } from '../src/data/displayEvidence';
import { CURRENT_V1_APP_HEALTH_SOURCE_CONTRACT } from '../src/lib/appHealth/sourceContract';

test('observationDay keeps valid calendar days and rejects invalid ones', () => {
  expect(observationDay('2026-12-05')).toBe('2026-12-05');
  expect(observationDay('2026-12-05T14:30:00Z')).toBe('2026-12-05');
  expect(observationDay('2026-02-31')).toBeNull();
  expect(observationDay(null)).toBeNull();
});

test('prefers row last_updated over payload run_date for the observed chip', () => {
  const model = rateObservationChips({
    lastUpdated: '2026-11-01T08:00:00Z',
    runDate: '2026-12-05',
    source: 'remote',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.observedDay).toBe('2026-11-01');
  expect(model.status).toBeNull();
  expect(model.accessibilityLabel).toContain('Observed');
  expect(model.accessibilityLabel).toContain('1 Nov 2026');
});

test('falls back to run_date and marks schedule overdue as Stale', () => {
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

test('cached offline and sample sources surface status chips without prose', () => {
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'cache',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('cached');
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'sample',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('sample');
  expect(rateObservationChips({
    runDate: '2026-12-05',
    source: 'cache',
    offline: true,
    now: new Date('2026-12-05T10:00:00+11:00'),
  }).status).toBe('offline');
});

test('unknown observation date stays Unknown without inventing a day', () => {
  const model = rateObservationChips({
    source: 'remote',
    offline: false,
    now: new Date('2026-12-05T10:00:00+11:00'),
  });
  expect(model.observedDay).toBeNull();
  expect(model.dateLabel).toBe('Unknown');
  expect(model.status).toBe('unavailable');
});
