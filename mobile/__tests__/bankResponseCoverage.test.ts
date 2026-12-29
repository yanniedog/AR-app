import { bankResponseCoverage, evaluateBankResponseCoverage } from '../src/lib/appHealth/bankResponseCoverage';
import { publicBankResponseCoverage } from '../src/lib/appHealth/publicBankResponseCoverage';
import { buildCompactBankResponseWindows } from '../src/data/bankResponseModel';
import { uiBankResponseReason, uiBankResponseMove, uiBankResponseTiming } from '../src/lib/chartUiCopy';
import { passiveAuditCheckKey } from '../src/lib/passiveAuditCache';
import { APP_HEALTH_CHECK_CODES, APP_HEALTH_EXPECTED_CHECK_IDS } from '../src/lib/appHealth/types';
import { toPublicAppHealthReport, finalizeAppHealthReport } from '../src/lib/appHealth/report';
import type { BankInsightsPayload } from '../src/data/bankInsightsTypes';
import type { RbaCalendar } from '../src/data/rbaCalendar';
import type { CorePayload } from '../src/types';
import { bankHistoryPairKey } from '../src/data/sectionIntegrity';
import { normalizeBankInsightsPayload } from '../src/data/bankInsights';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { manifest as selectedRateManifest } from '../test-support/selected-rate/28.json';
import { makePerformanceAuditReport } from '../__fixtures__/performanceAuditReport';
import { createDeidentifiedDiagnosticsShare } from '../src/lib/diagnosticsEnvelope';

function decodeRows(metrics: Record<string, unknown>) {
  const schema = JSON.parse(metrics.bankResponseRowSchema as string);
  return JSON.parse(metrics.bankResponseRows as string).map((cells: number[] | null) => cells === null ? { invalid: true } : {
    bank: schema.banks[cells[0]], section: schema.sections[cells[1]],
    decisionDate: schema.windows[cells[2]][0], windowEnd: schema.windows[cells[2]][1],
    sourceReason: schema.reasons[cells[3]], displayReason: schema.reasons[cells[4]], missingDays: cells[5],
    ...Object.fromEntries(schema.flags.map((key: string, index: number) => [key, Boolean(cells[6] & (1 << index))])),
  });
}

function fixture() {
  const series = { median: [0.04, 0.04, 0.04, 0.04], best: [0.045, 0.045, 0.045, 0.045], count: [2, 2, 2, 2] };
  const source: BankInsightsPayload = { schema_version: 1, run_date: '2026-11-05',
    run_dates: ['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05'],
    banks: { 'Private Bank': { Savings: series, Mortgage: series, TD: series } }, events: [], eventLedgerComplete: true };
  const calendar: RbaCalendar = { timezone: 'Australia/Sydney', schedule: [], decisions: [
    { date: '2026-11-03', effective: null, rate: 4.85, delta_bps: 25, outcome: 'hike' },
    { date: '2026-11-05', effective: null, rate: 4.85, delta_bps: 0, outcome: 'hold' },
  ] };
  const core = { run_date: source.run_date, sections: { Mortgage: { rates: [] }, Savings: { rates: [] }, TD: { rates: [] } } } as unknown as CorePayload;
  return { source, calendar, core, snapshot: { source: 'cache' as const, core, manifest: null } };
}

test('the declared audit includes exhaustive bank response evidence for every section and decision, including holds', () => {
  const f = fixture();
  const coverage = bankResponseCoverage(f.source, f.source, f.calendar, f.core)!;
  expect(APP_HEALTH_EXPECTED_CHECK_IDS).toContain(APP_HEALTH_CHECK_CODES.BANK_RESPONSE_COVERAGE);
  expect(coverage.rows).toHaveLength(6);
  expect(coverage.windows).toBe(2); // Unique RBA windows, with all three sections retained.
  expect(coverage.rows.every(row => row.displayReason === 'no-recorded-move')).toBe(true);
  const check = evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage });
  expect(check).toMatchObject({ status: 'pass', metrics: { checked: 6, noRecordedMove: 6, knownMoves: 0,
    unknownMoves: 0, unknownTiming: 0, coverageComplete: true, renderedCoverageVerified: false } });
  const row = buildCompactBankResponseWindows(f.source, f.calendar, 'Savings')[0].rows[0];
  expect(row.movePp).toBeNull(); // Absence of an event is never invented as a zero move.
  expect(uiBankResponseReason(row.evidence.reason)).toBe('No recorded move');
  expect(uiBankResponseMove(row)).toBe('No recorded move');
  expect(uiBankResponseTiming(row)).toBe('—');
});

test('filtered snapshots retain the source cause and warn instead of passing a loaded list', () => {
  const f = fixture();
  f.source.events.push({ date: '2026-11-04', provider: 'Private Bank', section: 'Savings', dir: 'hike', moved: 1, total: 2, avg_bps: 25 });
  const projected = { ...f.source, events: [], banks: { 'Private Bank': { Savings: {
    median: [null, null, null, 0.04], best: [null, null, null, 0.045], count: [null, null, null, 1],
  } } } };
  const evidence = bankResponseCoverage(f.source, projected, f.calendar, f.core)!;
  expect(evidence.rows.find(row => row.section === 'Savings' && row.decisionDate === '2026-11-03'))
    .toMatchObject({ sourceReason: 'recorded-move', displayReason: 'filtered-history', moveKnown: false });
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: evidence }))
    .toMatchObject({ status: 'warn', metrics: { coverageComplete: false, filteredHistory: 6 } });
  expect(buildCompactBankResponseWindows(projected, f.calendar, 'Savings', f.source)[0].rows[0].evidence.reason)
    .toBe('filtered-history');
});

test('missing baseline, missing daily observations and absent banks stay distinct; a later event is not verified as the first', () => {
  const f = fixture();
  f.source.banks['Private Bank'].Savings!.count[0] = null;
  f.source.banks.Gap = { Savings: { median: [0.04, null, 0.04, 0.04], best: [0.04, null, 0.04, 0.04], count: [1, null, 1, 1] } };
  f.source.banks.Absent = { Savings: { median: [null, null, null, null], best: [null, null, null, null], count: [null, null, null, null] } };
  f.source.events.push({ date: '2026-11-04', provider: 'Gap', section: 'Savings', dir: 'hike', moved: 1, total: 1, avg_bps: 25 });
  const rows = bankResponseCoverage(f.source, f.source, f.calendar, f.core)!.rows.filter(row => row.decisionDate === '2026-11-03');
  expect(rows.find(row => row.provider === 'Private Bank' && row.section === 'Savings')).toMatchObject({ displayReason: 'missing-baseline' });
  expect(rows.find(row => row.provider === 'Gap')).toMatchObject({ displayReason: 'history-gap', missingDays: 1, moveKnown: true, firstMoveVerified: false });
  expect(rows.find(row => row.provider === 'Absent')).toMatchObject({ displayReason: 'missing-history', displayed: false });
});

test('stale assets fail and unloaded calendar/source never become a zero-gap pass', () => {
  const f = fixture();
  expect(bankResponseCoverage(f.source, f.source, null, f.core)).toBeNull();
  expect(evaluateBankResponseCoverage(f.snapshot)).toMatchObject({ status: 'unavailable', metrics: { coverageComplete: false } });
  f.core.run_date = '2026-11-06';
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: bankResponseCoverage(f.source, f.source, f.calendar, f.core) }))
    .toMatchObject({ status: 'fail', metrics: { runMatches: false, coverageComplete: false } });
});

test('a stale projected snapshot cannot certify a longer current observation window', () => {
  const f = fixture();
  f.calendar.decisions = f.calendar.decisions.slice(0, 1);
  const projected = { ...f.source, run_date: '2026-11-04', run_dates: f.source.run_dates.slice(0, 3) };
  const coverage = bankResponseCoverage(f.source, projected, f.calendar, f.core)!;
  expect(coverage.runMatches).toBe(false);
  expect(coverage.rows.every(row => !row.displayed)).toBe(true);
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage }))
    .toMatchObject({ status: 'fail', metrics: { coverageComplete: false, noRecordedMove: 0 } });
});

test.each([undefined, {}, [{ provider: 'Private Bank', date: 'invalid' }]])('normalization retains incomplete event-ledger evidence for %j', events => {
  const f = fixture();
  const normalized = normalizeBankInsightsPayload({ ...f.source, events })!;
  expect(normalized.eventLedgerComplete).toBe(false);
  const cached = normalizeBankInsightsPayload(JSON.parse(JSON.stringify(normalized)), { fromCache: true })!;
  expect(cached.eventLedgerComplete).toBe(false);
  const check = evaluateBankResponseCoverage({ ...f.snapshot,
    bankResponseCoverage: bankResponseCoverage(cached, cached, f.calendar, f.core) });
  expect(check).toMatchObject({ status: 'warn', metrics: { coverageComplete: false, unverifiedEvents: 6, noRecordedMove: 0 } });
});

test('actual markerless published history refuses unversioned input as cache and stays incomplete through normalization', () => {
  const bytes = readFileSync(join(__dirname, '../test-support/selected-rate/28-bank-history.json.gz'));
  const asset = selectedRateManifest.files.bank_history;
  expect(bytes.length).toBe(asset.bytes);
  expect(createHash('sha256').update(bytes).digest('hex')).toBe(asset.sha256);
  expect(asset.sha256).toBe('e28a95ba7c73fee18dc17726cc8fa12743cfe371770fa2813f3182111dbb40fc');
  const published = JSON.parse(gunzipSync(bytes).toString('utf8'));
  expect(published.run_date).toBe(selectedRateManifest.run_date);
  expect(Object.hasOwn(published, 'eventLedgerComplete')).toBe(false);
  expect(normalizeBankInsightsPayload(published, { fromCache: true })).toBeNull();
  const source = normalizeBankInsightsPayload(published)!;
  expect(source.eventLedgerComplete).toBe(false);
  expect(source.eventLedgerNormalizationVersion).toBe(1);
  const cached = normalizeBankInsightsPayload(JSON.parse(JSON.stringify(source)), { fromCache: true })!;
  expect(cached.eventLedgerComplete).toBe(false);
  expect(cached.banks).toEqual(source.banks);
  expect(cached.events).toEqual(JSON.parse(JSON.stringify(source.events)));
});

test.each(['false', 0, 1, null, {}])('a malformed explicit ledger marker stays incomplete (%j)', eventLedgerComplete => {
  const f = fixture();
  expect(normalizeBankInsightsPayload({ ...f.source, eventLedgerComplete })!.eventLedgerComplete).toBe(false);
});

test('explicit zero-product series survives normalization without inventing rate values', () => {
  const f = fixture();
  const normalized = normalizeBankInsightsPayload({ ...f.source, banks: { Bank: { Savings: {
    median: [null, null, null, null], best: [null, null, null, null], count: [0, 0, 0, 0],
  } } } })!;
  expect(normalized.banks.Bank.Savings!.median.every(value => value === null)).toBe(true);
  const coverage = bankResponseCoverage(normalized, normalized, f.calendar, f.core)!;
  expect(coverage.rows.every(row => row.displayReason === 'no-products')).toBe(true);
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage }).metrics.coverageComplete).toBe(true);
});

test.each([[null, null], [0, 2], [3, 2], [0.5, 2], [1, 1.5]])('normalization cannot erase invalid event count evidence (%s/%s)', (moved, total) => {
  const f = fixture();
  const normalized = normalizeBankInsightsPayload({ ...f.source, events: [{
    date: '2026-11-04', provider: 'Private Bank', section: 'Savings', dir: 'hike', avg_bps: 25, moved, total,
  }] })!;
  expect(normalized.events).toHaveLength(1); // Preserve the old measured event; do not certify its ledger.
  expect(normalized.eventLedgerComplete).toBe(false);
  const cached = normalizeBankInsightsPayload(JSON.parse(JSON.stringify(normalized)), { fromCache: true })!;
  const row = buildCompactBankResponseWindows(cached, f.calendar, 'Savings')[1].rows[0];
  expect(row).toMatchObject({ movePp: 0.25, evidence: { reason: 'unverified-events', firstMoveVerified: false } });
  expect(evaluateBankResponseCoverage({ ...f.snapshot,
    bankResponseCoverage: bankResponseCoverage(cached, cached, f.calendar, f.core) }).metrics.coverageComplete).toBe(false);
});

test.each([0, 1.5])('contradictory or fractional product counts cannot establish complete daily observations (%s)', count => {
  const f = fixture();
  f.source.banks['Private Bank'].Savings = { median: [0.04, 0.04, 0.04, 0.04], best: [0.04, 0.04, 0.04, 0.04], count: [count, count, count, count] };
  const check = evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: bankResponseCoverage(f.source, f.source, f.calendar, f.core) });
  expect(check.metrics.coverageComplete).toBe(false);
  expect(check.metrics.noProducts).toBe(0);
});

test('quarantined history is distinct from selected-product exclusions', () => {
  const f = fixture();
  const evidence = bankResponseCoverage(f.source, { ...f.source, banks: {} }, f.calendar, f.core,
    new Set([bankHistoryPairKey('Private Bank', 'Savings')]))!;
  expect(evidence.rows.filter(row => row.section === 'Savings').every(row => row.displayReason === 'quarantined-history')).toBe(true);
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: evidence })).toMatchObject({
    status: 'warn', metrics: { quarantinedHistory: 2, filteredHistory: 4, coverageComplete: false },
  });
});

test('the passive cache changes with projected or source evidence on the same publication date', () => {
  const f = fixture();
  const snapshot = { ...f.snapshot, bankResponseCoverage: bankResponseCoverage(f.source, f.source, f.calendar, f.core) };
  const before = passiveAuditCheckKey(snapshot, '1', APP_HEALTH_CHECK_CODES.BANK_RESPONSE_COVERAGE);
  snapshot.bankResponseCoverage!.rows[0].displayReason = 'filtered-history';
  expect(passiveAuditCheckKey(snapshot, '1', APP_HEALTH_CHECK_CODES.BANK_RESPONSE_COVERAGE)).not.toBe(before);
});

test('removed source events remain filtered even when every projected daily observation remains available', () => {
  const f = fixture();
  f.source.events.push({ date: '2026-11-04', provider: 'Private Bank', section: 'Savings', dir: 'hike', moved: 1, total: 2, avg_bps: 25 });
  const projected = { ...f.source, events: [] };
  const coverage = bankResponseCoverage(f.source, projected, f.calendar, f.core)!;
  expect(coverage.rows.find(row => row.section === 'Savings' && row.decisionDate === '2026-11-03'))
    .toMatchObject({ sourceReason: 'recorded-move', displayReason: 'filtered-history', missingDays: 0, baselineAvailable: true, moveKnown: false });
  expect(evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage }).metrics.coverageComplete).toBe(false);
});

test('event-only providers retain the known move without claiming verified first-move history', () => {
  const f = fixture();
  f.source.events.push({ date: '2026-11-04', provider: 'Event Only', section: 'Savings', dir: 'hike', moved: 1, total: 1, avg_bps: 25 });
  const row = buildCompactBankResponseWindows(f.source, f.calendar, 'Savings')[1].rows.find(row => row.provider === 'Event Only');
  expect(row).toMatchObject({ movePp: 0.25, daysAfter: 1, evidence: { reason: 'missing-history', firstMoveVerified: false } });
  // Verification is a separate badge on the row; the formatters carry only the move and timing.
  expect(uiBankResponseMove(row!)).toContain('0.25');
  expect(uiBankResponseMove(row!)).not.toContain('Unverified');
  expect(uiBankResponseTiming(row!)).not.toContain('Unverified');
  const verified = { ...row!, evidence: { ...row!.evidence, firstMoveVerified: true, reason: 'recorded-move' as const } };
  expect(uiBankResponseMove(verified)).not.toContain('Unverified');
  expect(uiBankResponseTiming(verified)).not.toContain('Unverified');
  const coverage = bankResponseCoverage(f.source, f.source, f.calendar, f.core)!;
  expect(coverage.rows.find(row => row.provider === 'Event Only' && row.decisionDate === '2026-11-03'))
    .toMatchObject({ moveKnown: true, timingKnown: true, firstMoveVerified: false, displayReason: 'missing-history' });
});

test('public aliases survive bank insertion order and malformed complete claims remain invalid', () => {
  const f = fixture();
  f.source.banks.Other = f.source.banks['Private Bank'];
  const check = evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: bankResponseCoverage(f.source, f.source, f.calendar, f.core) });
  const original = decodeRows(publicBankResponseCoverage(check));
  const evidence = check.localEvidence!.bankResponseCoverage as ReturnType<typeof bankResponseCoverage>;
  const reordered = publicBankResponseCoverage({ ...check, localEvidence: { bankResponseCoverage: { ...evidence, rows: [...evidence!.rows].reverse() } } });
  expect(decodeRows(reordered).reverse()).toEqual(original);
  expect(publicBankResponseCoverage({ ...check, metrics: { ...check.metrics, checked: 0 },
    localEvidence: { bankResponseCoverage: { ...evidence, rows: [] } } }).bankResponseEvidenceInvalid).toBe(true);
  expect(publicBankResponseCoverage({ ...check, localEvidence: { bankResponseCoverage: {
    ...evidence, rows: evidence!.rows.map(row => ({ ...row, missingDays: 1 })),
  } } }).bankResponseEvidenceInvalid).toBe(true);
  for (const displayReason of ['no-recorded-move', 'no-products']) {
    for (const key of ['moveKnown', 'timingKnown']) expect(publicBankResponseCoverage({ ...check,
      localEvidence: { bankResponseCoverage: { ...evidence,
        rows: evidence!.rows.map(row => ({ ...row, displayReason, [key]: true })),
      } } }).bankResponseEvidenceInvalid).toBe(true);
  }
});

test('public diagnostics keep every bank/window cause with stable aliases and reject malformed nested records', () => {
  const f = fixture();
  const check = evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: bankResponseCoverage(f.source, f.source, f.calendar, f.core) });
  const report = finalizeAppHealthReport({ sessionId: 'private', mode: 'local', startedAt: '', finishedAt: '',
    checks: [check], plannedCheckIds: [check.id] });
  const exported = toPublicAppHealthReport(report);
  expect(JSON.stringify(exported)).not.toContain('Private Bank');
  const rows = decodeRows(exported.checks[0].metrics);
  expect(rows).toHaveLength(6);
  expect(new Set(rows.map((row: { bank: string }) => row.bank)).size).toBe(1);
  expect(rows[0]).toMatchObject({ bank: 'bank-1', sourceReason: 'no-recorded-move', displayReason: 'no-recorded-move' });
  const malformed = publicBankResponseCoverage({ ...check, localEvidence: { bankResponseCoverage: { rows: [
    { provider: 'secret', section: 'private', sourceReason: 'private' }, 'private',
  ] } } });
  expect(malformed).toMatchObject({ bankResponseInvalidRows: 2, bankResponseEvidenceInvalid: true });
  expect(JSON.stringify(malformed)).not.toContain('private');
});

test('a full provider/window breakdown fits the OS share budget without dropping rows', () => {
  const f = fixture();
  const series = f.source.banks['Private Bank'];
  f.source.banks = Object.fromEntries(Array.from({ length: 110 }, (_, index) => [`Bank ${index}`, series]));
  f.calendar.decisions = f.source.run_dates.map(date => ({ ...f.calendar.decisions[0], date }));
  const coverage = bankResponseCoverage(f.source, f.source, f.calendar, f.core)!;
  expect(coverage.rows).toHaveLength(1320);
  const check = evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage });
  const report = makePerformanceAuditReport('complete-bank-breakdown');
  report.appHealth = finalizeAppHealthReport({ sessionId: report.sessionId, mode: 'local',
    startedAt: report.startedAt, finishedAt: report.finishedAt, checks: [check], plannedCheckIds: [check.id] });
  const share = createDeidentifiedDiagnosticsShare(report);
  const exported = JSON.parse(share.body).appHealth.checks[0].metrics;
  const retained = decodeRows(exported);
  expect(retained).toHaveLength(1320);
  expect(retained.map((row: any) => [row.section, row.decisionDate, row.sourceReason, row.displayReason, row.missingDays]))
    .toEqual(coverage.rows.map(row => [row.section, row.decisionDate, row.sourceReason, row.displayReason, row.missingDays]));
});

test('incomplete source windows retain missing-history, missing-baseline and history-gap reasons when filtered', () => {
  const f = fixture();
  const gapSource = {
    ...f.source,
    banks: {
      'Missing Baseline': { Savings: { median: [null, 0.04, 0.04, 0.04], best: [null, 0.04, 0.04, 0.04], count: [null, 1, 1, 1] } },
      'History Gap': { Savings: { median: [0.04, null, 0.04, 0.04], best: [0.04, null, 0.04, 0.04], count: [1, null, 1, 1] } },
      'Missing History': { Savings: { median: [null, null, null, null], best: [null, null, null, null], count: [null, null, null, null] } },
    },
  };
  const currentOnly = (rate: number) => ({ median: [null, null, null, rate], best: [null, null, null, rate], count: [null, null, null, 1] });
  const projected = {
    ...gapSource,
    banks: {
      'Missing Baseline': { Savings: currentOnly(0.04) },
      'History Gap': { Savings: currentOnly(0.04) },
    },
  };
  const coverage = bankResponseCoverage(gapSource, projected, f.calendar, f.core)!;
  const rows = coverage.rows.filter(row => row.decisionDate === '2026-11-03' && row.section === 'Savings');
  expect(rows.find(row => row.provider === 'Missing Baseline')).toMatchObject({ sourceReason: 'missing-baseline', displayReason: 'missing-baseline' });
  expect(rows.find(row => row.provider === 'History Gap')).toMatchObject({ sourceReason: 'history-gap', displayReason: 'history-gap' });
  expect(rows.find(row => row.provider === 'Missing History')).toMatchObject({ sourceReason: 'missing-history', displayReason: 'missing-history' });
});

test('source coverage stops at the earliest removed event before a later retained event and later gap', () => {
  const f = fixture();
  const source = {
    ...f.source,
    run_dates: ['2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-06'],
    banks: {
      'Private Bank': {
        Savings: { median: [0.04, 0.04, 0.045, null, 0.05], best: [0.04, 0.04, 0.045, null, 0.05], count: [1, 1, 1, null, 1] },
      },
    },
    events: [
      { date: '2026-11-04', provider: 'Private Bank', section: 'Savings' as const, dir: 'hike' as const, moved: 1, total: 2, avg_bps: 25 },
      { date: '2026-11-06', provider: 'Private Bank', section: 'Savings' as const, dir: 'hike' as const, moved: 1, total: 1, avg_bps: 25 },
    ],
  };
  const projected = { ...source, events: [source.events[1]] };
  const coverage = bankResponseCoverage(source, projected, f.calendar, f.core)!;
  expect(coverage.rows.find(row => row.section === 'Savings' && row.decisionDate === '2026-11-03'))
    .toMatchObject({ sourceReason: 'recorded-move', displayReason: 'filtered-history' });
});

test('a recorded move requires display, timing, and verified first-move evidence', () => {
  const f = fixture();
  const coverage = bankResponseCoverage(f.source, f.source, f.calendar, f.core)!;
  const row = coverage.rows[0];
  Object.assign(row, { displayReason: 'recorded-move', displayed: true, moveKnown: true, timingKnown: false, firstMoveVerified: false });
  const evaluate = () => evaluateBankResponseCoverage({ ...f.snapshot, bankResponseCoverage: coverage });
  expect(evaluate()).toMatchObject({ status: 'warn', metrics: { coverageComplete: false, unknownTiming: 1 } });
  row.timingKnown = true;
  expect(evaluate().metrics.coverageComplete).toBe(false);
  row.firstMoveVerified = true;
  expect(evaluate().metrics.coverageComplete).toBe(true);
});
