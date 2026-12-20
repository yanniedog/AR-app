import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');

const driverUrl = pathToFileURL(path.join(dir, 'driver.mjs')).href;
const verdictUrl = pathToFileURL(path.join(dir, 'session-verdict.mjs')).href;

it('recognises the mortgage filter loading status in release run 49897083369', () => {
  // Native text nodes from 064-open-mortgage-filter-draft and its ready retry.
  const pending = { text: 'Filter · Loading', desc: '', cls: 'TextView', pkg: 'com.eyex.australianrates' };
  const ready = { text: 'Fixed', desc: '', cls: 'TextView', pkg: 'com.eyex.australianrates' };
  const code = `import { looksLoading } from ${JSON.stringify(driverUrl)};
const screens = JSON.parse(process.argv[1]);
console.log(JSON.stringify(screens.map(looksLoading)));`;
  const result = execFileSync(process.execPath, [
    '--input-type=module', '-e', code, JSON.stringify([[pending], [ready]]),
  ], { encoding: 'utf8' });
  expect(JSON.parse(result)).toEqual([true, false]);
});

function verdict(report: unknown, baseline: unknown) {
  const code = `import { computeVerdict, outcomeLine } from ${JSON.stringify(verdictUrl)};
const [report, baseline] = JSON.parse(process.argv[1]);
const v = computeVerdict(report, baseline);
console.log(JSON.stringify({ ...v, line: outcomeLine(v) }));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([report, baseline])], { encoding: 'utf8' }));
}

function errorState(nodes: unknown[]) {
  const code = `import { errorStateOf } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(errorStateOf(JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(nodes)], { encoding: 'utf8' }));
}

function nonScrollableContent(nodes: unknown[]) {
  const code = `import { nonScrollableContent } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(nonScrollableContent(JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(nodes)], { encoding: 'utf8' }));
}

function processSurvivedBoundaryProbe(beforePid: string, afterPid: string) {
  const code = `import { processSurvivedBoundaryProbe } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(processSurvivedBoundaryProbe(process.argv[1], process.argv[2])));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, beforePid, afterPid], { encoding: 'utf8' }));
}

function boundaryProbeEvidence(record: unknown, probe: unknown, beforePid: string, afterPid: string) {
  const code = `import { applyBoundaryProbeEvidence } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(applyBoundaryProbeEvidence(...JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([record, probe, beforePid, afterPid])], { encoding: 'utf8' }));
}

function boundaryProbeTimeout(configuredMs: number) {
  const code = `import { boundaryProbeTimeoutMs } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(boundaryProbeTimeoutMs(Number(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, String(configuredMs)], { encoding: 'utf8' }));
}

function combineBoundaryProbeResults(...probes: unknown[]) {
  const code = `import { combineBoundaryProbeResults } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(combineBoundaryProbeResults(...JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(probes)], { encoding: 'utf8' }));
}

function destinationReached(step: unknown, before: unknown[], after: unknown[]) {
  const code = `import { backDestination } from ${JSON.stringify(driverUrl)};
const [step, before, after] = JSON.parse(process.argv[1]);
const until = backDestination(step, before);
console.log(JSON.stringify(Boolean(until?.(after))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([step, before, after])], { encoding: 'utf8' }));
}

const step = (n: number, name: string, extra: Record<string, unknown> = {}) => ({
  n, name, session: true, alive: true, settleMs: 1200, firstContentMs: 900, responseMs: 300,
  frames: { frames: 100, janky: 10 }, visible: ['Rates'], ...extra,
});
const report = (steps: unknown[], version = '1.0.1') => ({ app: { versionName: version }, steps });

describe('real-use session verdict', () => {
  it('passes a clean session with no baseline', () => {
    const v = verdict(report([step(1, 'open app'), step(2, 'open product')]), null);
    expect(v.outcome).toBe('pass');
    expect(v.line).toContain('PASS');
  });

  it('fails on crash, ANR, stuck spinner, blank screen, dead end and step errors', () => {
    const v = verdict(report([
      step(1, 'a', { alive: false }), step(2, 'b', { anr: true }), step(3, 'c', { maxLoadingMs: 16000 }),
      step(4, 'd', { blank: true }), step(5, 'e', { error: 'not found: "Lenders"' }), step(6, 'f', { deadEnd: true }),
    ]), null);
    expect(v.outcome).toBe('fail');
    expect(v.findings.map((f: { kind: string }) => f.kind).sort()).toEqual(['anr', 'blank-screen', 'crash', 'dead-end', 'journey', 'stuck-spinner']);
  });

  it('identifies the archived v1.0.542 startup window without claiming a continuous spinner', () => {
    // Step 001-open-app from the published full/live run 49726814994.
    const launch = { n: 1, name: 'open app', session: true, alive: true, settleTimedOut: false,
      activityStartMs: 3249, firstContentMs: 16376, responseMs: 7978, maxLoadingMs: 17780 };
    const v = verdict(report([launch], '1.0.542'), null);
    expect(v.outcome).toBe('attention');
    expect(v.findings).toContainEqual(expect.objectContaining({
      kind: 'stuck-spinner',
      text: '17.8 s loading capture window · loading duration unverified on "open app"',
    }));
  });

  it('fails when the app shows rates older than the newest published payload', () => {
    const base = report([step(1, 'open app')]);
    const stale = verdict({ ...base, freshness: { shown: '2026-11-22', latest: '2026-11-26' } }, null);
    expect(stale.outcome).toBe('fail');
    expect(stale.findings.map((f: { kind: string }) => f.kind)).toEqual(['stale-data']);
    expect(stale.findings[0].text).toBe('Data date 2026-11-22 · Latest 2026-11-26');
    const none = verdict({ ...base, freshness: { shown: null, latest: '2026-11-26' } }, null);
    expect(none.outcome).toBe('attention');
    expect(none.findings[0]).toMatchObject({ kind: 'stale-data', severity: 'friction' });
    const current = verdict({ ...base, freshness: { shown: '2026-11-26', latest: '2026-11-26' } }, null);
    expect(current.outcome).toBe('pass');
  });

  it('reports missing spinner evidence separately from a verified stuck spinner', () => {
    const unverified = step(1, 'leave removed product', { maxLoadingMs: 0, loadingUnverifiedMs: 18000, failedUiDumps: 1 });
    const v = verdict(report([unverified]), null);
    expect(v.outcome).toBe('fail');
    expect(v.findings.map((f: { kind: string }) => f.kind)).toEqual(['spinner-evidence-gap']);
    const confirmed = verdict(report([{ ...unverified, maxLoadingMs: 16000 }]), null);
    expect(confirmed.findings.map((f: { kind: string }) => f.kind)).toEqual(['stuck-spinner']);
  });

  it('does not fail on slow absolute timings alone', () => {
    const v = verdict(report([step(1, 'open app', { settleMs: 9000, firstContentMs: 8500, responseMs: 8000, activityStartMs: 900 })]), null);
    expect(v.outcome).toBe('pass');
  });

  it('treats a recovered cold-launch spinner as friction, not a freeze', () => {
    const v = verdict(report([step(1, 'open app', {
      activityStartMs: 8000,
      responseMs: 18000,
      firstContentMs: 78000,
      maxLoadingMs: 60000,
      settleMs: 130000,
    })]), null);
    expect(v.outcome).toBe('attention');
    expect(v.findings).toEqual(expect.arrayContaining([
      expect.objectContaining({ severity: 'friction', kind: 'stuck-spinner' }),
      expect.objectContaining({ severity: 'friction', kind: 'no-content' }),
    ]));
    expect(v.findings.some((f: { severity: string }) => f.severity === 'fail')).toBe(false);
  });

  it('still fails a launch spinner that never yields content', () => {
    const stuck = verdict(report([step(1, 'open app', {
      activityStartMs: 8000,
      maxLoadingMs: 60000,
      settleTimedOut: true,
    })]), null);
    expect(stuck.outcome).toBe('fail');
    expect(stuck.findings.map((f: { kind: string }) => f.kind)).toEqual(['stuck-spinner']);
    const unsettled = verdict(report([step(1, 'open app', {
      activityStartMs: 8000,
      settleTimedOut: true,
    })]), null);
    expect(unsettled.findings.map((f: { kind: string }) => f.kind)).toEqual(['never-settled']);
  });

  it('keeps failed steps recorded after an exception in the session', () => {
    const v = verdict(report([step(1, 'ok'), step(2, 'boom', { error: 'adb failed' })]), null);
    expect(v.findings.map((f: { name: string }) => f.name)).toEqual(['boom']);
  });

  it.each([
    [{ alive: true }, 'attention'],
    [{ alive: true, error: 'still unchecked' }, 'fail'],
    [{ alive: false }, 'fail'],
  ] as const)('preserves checkbox retry evidence for %j', (result, outcome) => {
    const error = 'UI assertion failed: missing checked state';
    const first = step(1, 'PayID', { error });
    const retry = step(2, 'PayID again', { retapped: true, ...result });
    const code = `import { reconcileCheckboxRetry } from ${JSON.stringify(driverUrl)};
const [first, retry] = JSON.parse(process.argv[1]);
reconcileCheckboxRetry(first, retry);
console.log(JSON.stringify(first));`;
    const reconciled = JSON.parse(execFileSync(process.execPath, [
      '--input-type=module', '-e', code, JSON.stringify([first, retry]),
    ], { encoding: 'utf8' }));
    expect(outcome === 'attention' ? reconciled.recoveredAssertion : reconciled.error).toBe(error);
    const v = verdict(report([reconciled, retry]), null);
    expect(v.findings).toContainEqual(expect.objectContaining({ kind: 'repeated-tap' }));
    expect(v.outcome).toBe(outcome);
  });

  it('clears a late checkbox assertion without retapping', () => {
    const error = 'UI assertion failed: missing [{"label":"PayID","checked":true}], still visible []';
    const first = step(1, 'require PayID', { error });
    const code = `import { recoverLateCheckboxAssertion } from ${JSON.stringify(driverUrl)};
const [rec] = JSON.parse(process.argv[1]);
recoverLateCheckboxAssertion(rec);
console.log(JSON.stringify(rec));`;
    const recovered = JSON.parse(execFileSync(process.execPath, [
      '--input-type=module', '-e', code, JSON.stringify([first]),
    ], { encoding: 'utf8' }));
    expect(recovered.error).toBeUndefined();
    expect(recovered.recoveredAssertion).toBe(error);
    expect(recovered.lateCheckbox).toBe('late-checked');
    expect(verdict(report([recovered]), null).outcome).toBe('pass');
  });

  it('flags what frustrates people as friction, not a crash', () => {
    const v = verdict(report([
      step(1, 'slow tap', { responseMs: 3500, responseLowerBoundMs: 2500 }),
      step(2, 'empty wait', { responseMs: 400, firstContentMs: 6400 }),
      step(3, 'second tap', { retapped: true }),
      step(4, 'jumpy', { shifts: 3 }),
      step(5, 'error with action', { errorState: { text: 'Refresh failed', action: true } }),
    ]), null);
    expect(v.outcome).toBe('attention');
    expect(v.findings.map((f: { kind: string }) => f.kind).sort()).toEqual(['empty-wait', 'error-shown', 'layout-jump', 'repeated-tap']);
  });

  it('trusts explicit boundary evidence independently of a journey step name', () => {
    const current = report([
      step(1, 'verify term deposit rates', { responseMs: null, responseLowerBoundMs: 4300, scrollEndVerified: true }),
    ]);
    const baseline = report([
      step(1, 'verify term deposit rates', { responseMs: 2000, responseLowerBoundMs: null }),
    ], '1.0.0');
    for (const v of [verdict(current, null), verdict(current, baseline)]) {
      expect(v.outcome).toBe('pass');
      expect(v.findings).toEqual([]);
    }
  });

  it('flags an ignored scroll unless the driver proves the surface boundary', () => {
    const current = report([
      step(1, 'scroll rates', { responseMs: null, responseLowerBoundMs: 4300 }),
    ]);
    expect(verdict(current, null).findings).toEqual([
      expect.objectContaining({ kind: 'unresponsive', name: 'scroll rates' }),
    ]);
  });

  it('does not attribute response findings to a skipped optional control', () => {
    const current = report([
      step(1, 'show fees', { skipped: 'absent: "Show fees"', responseMs: null, responseLowerBoundMs: 4300 }),
    ]);
    const baseline = report([
      step(1, 'show fees', { responseMs: 500, responseLowerBoundMs: 500 }),
    ], '1.0.0');
    for (const v of [verdict(current, null), verdict(current, baseline)]) {
      expect(v.outcome).toBe('pass');
      expect(v.findings).toEqual([]);
    }
  });

  it('uses the measured launch response for baseline regressions', () => {
    const current = report([
      step(1, 'open app', { activityStartMs: 120, responseMs: 3500, responseLowerBoundMs: 0 }),
    ]);
    const baseline = report([
      step(1, 'open app', { activityStartMs: 100, responseMs: 500, responseLowerBoundMs: 0 }),
    ], '1.0.0');
    expect(verdict(current, baseline).findings).toEqual([
      expect.objectContaining({ kind: 'slower-response', name: 'open app' }),
    ]);
  });

  it('fails an error or empty state that offers no action, and nothing to read for 15 s', () => {
    const v = verdict(report([
      step(1, 'error', { errorState: { text: 'Something went wrong', action: false } }),
      step(2, 'empty', { responseMs: 300, firstContentMs: 16000 }),
    ]), null);
    expect(v.findings.map((f: { kind: string }) => f.kind).sort()).toEqual(['error-no-action', 'no-content']);
    expect(v.outcome).toBe('fail');
  });

  it('treats a scrolled-away refresh action as still on the screen, but not on a fresh screen', () => {
    const kinds = (steps: unknown[]) => verdict(report(steps), null).findings.map((f: { kind: string }) => f.kind);
    expect(kinds([
      step(1, 'open rba', { errorState: { text: 'Refresh failed', action: true } }),
      step(2, 'scroll rba', { errorState: { text: 'Forecast unavailable', action: false } }),
    ])).toEqual(['error-shown', 'error-shown']);
    expect(kinds([
      step(1, 'open rba', { errorState: { text: 'Refresh failed', action: true } }),
      step(2, 'open saved', { errorState: { text: 'No saved rates', action: false } }),
    ])).toEqual(['error-shown', 'error-no-action']);
    expect(kinds([
      step(1, 'scroll rba', { errorState: { text: 'Forecast unavailable', action: false } }),
    ])).toEqual(['error-no-action']);
    expect(kinds([
      step(1, 'open rba', { errorState: { text: 'Refresh failed', action: false } }),
      step(2, 'scroll rba', { errorState: { text: 'Refresh failed', action: true } }),
      step(3, 'scroll rba 2', { errorState: { text: 'Forecast unavailable', action: false } }),
    ])).toEqual(['error-no-action', 'error-shown', 'error-shown']);
  });

  it('flags a regression only against the previous build', () => {
    const base = report([step(1, 'open app', { firstContentMs: 2000 })], '1.0.0');
    const slower = verdict(report([step(1, 'open app', { firstContentMs: 5200 })]), base);
    expect(slower.outcome).toBe('attention');
    expect(slower.findings[0].kind).toBe('slower');
    const same = verdict(report([step(1, 'open app', { firstContentMs: 2600 })]), base);
    expect(same.outcome).toBe('pass');
  });

  it('flags dropped frames well above the previous build, and extreme jank outright', () => {
    const base = report([step(1, 'scroll', { frames: { frames: 100, janky: 10 } })], '1.0.0');
    expect(verdict(report([step(1, 'scroll', { frames: { frames: 100, janky: 40 } })]), base).findings[0].kind).toBe('jank');
    expect(verdict(report([step(1, 'scroll', { frames: { frames: 100, janky: 97 } })]), null).outcome).toBe('fail');
    expect(verdict(report([step(1, 'scroll', { frames: { frames: 100, janky: 80 } })]), null).outcome).toBe('pass');
    expect(verdict(report([step(1, 'scroll', { frames: { frames: 5, janky: 5 } })]), null).outcome).toBe('pass');
    // A short burst of dropped frames on a near-instant step is not sustained jank.
    expect(verdict(report([step(1, 'discard draft', { frames: { frames: 21, janky: 20 } })]), null).outcome).toBe('pass');
  });

  it('treats emulator IME inset animation jank as friction when the step still completed', () => {
    const v = verdict(report([step(1, 'search Macquarie', {
      frames: { frames: 83, janky: 79, p50: 85, p90: 150, p99: 350 },
      log: { errors: ['E/FrameTracker: force finish cuj, time out: J<IME_INSETS_ANIMATION::0@0@com.eyex.australianrates>'], warnings: 8 },
    })]), null);
    expect(v.outcome).toBe('attention');
    expect(v.findings).toEqual([
      expect.objectContaining({ severity: 'friction', kind: 'jank', name: 'search Macquarie' }),
    ]);
  });
});

describe('crawl loading summary', () => {
  const renderCoverage = (steps: unknown[]) => {
    const code = `import { renderSessionCoverage } from ${JSON.stringify(pathToFileURL(path.join(dir, 'session-verdict.mjs')).href)};
const lines = renderSessionCoverage(JSON.parse(process.argv[1]));
console.log(JSON.stringify(lines.slice(lines.findIndex(line => line.startsWith('**Loading outside')))));`;
    return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify({ steps })], { encoding: 'utf8' }));
  };

  it('reports loading in descending duration with or without a scripted session', () => {
    // Project the launch step and five long loading observations from the published
    // app-v1.0.435 full/live report on explorer/run-46440499962.
    const crawlSteps = [
      { n: 73, name: 'cold start', maxLoadingMs: 232376 },
      { n: 74, name: '/browse', maxLoadingMs: 17900 },
      { n: 75, name: '/watchlist', maxLoadingMs: 15261 },
      { n: 102, name: 'cold relaunch', maxLoadingMs: 233961 },
      { n: 103, name: 'about', maxLoadingMs: 17781 },
    ];
    const expected = [
      '**Loading outside the scripted session:** 5 capture windows of at least 15 s, 0 with incomplete hierarchy evidence',
      '',
      '- #102 cold relaunch: 234.0 s loading capture window · loading duration unverified',
      '- #73 cold start: 232.4 s loading capture window · loading duration unverified',
      '- #74 /browse: 17.9 s loading capture window · loading duration unverified',
      '- #103 about: 17.8 s loading capture window · loading duration unverified',
      '- #75 /watchlist: 15.3 s loading capture window · loading duration unverified',
      '',
    ];
    for (const steps of [crawlSteps, [{ n: 1, name: 'open app', session: true }, ...crawlSteps]]) {
      expect(renderCoverage(steps)).toEqual(expected);
    }
  });

  it('formats same-step dual evidence, ignores session loading, and truncates past eight steps', () => {
    const steps = [
      { n: 1, name: 'session step', session: true, maxLoadingMs: 99000, loadingUnverifiedMs: 99000 },
      { n: 2, name: 'fast crawl', maxLoadingMs: 14999, loadingUnverifiedMs: 14999 },
      { n: 3, name: 'dual step', maxLoadingMs: 25000, loadingUnverifiedMs: 18000 },
      { n: 4, name: 'gap only', loadingUnverifiedMs: 30000 },
      { n: 5, name: 'step five', maxLoadingMs: 22000 },
      { n: 6, name: 'step six', maxLoadingMs: 21000 },
      { n: 7, name: 'step seven', loadingUnverifiedMs: 20000 },
      { n: 8, name: 'step eight', maxLoadingMs: 19000 },
      { n: 9, name: 'step nine', maxLoadingMs: 17000 },
      { n: 10, name: 'step ten', loadingUnverifiedMs: 16000 },
      { n: 11, name: 'step eleven', maxLoadingMs: 15000 },
    ];
    expect(renderCoverage(steps)).toEqual([
      '**Loading outside the scripted session:** 6 capture windows of at least 15 s, 4 with incomplete hierarchy evidence',
      '',
      '- #4 gap only: 30.0 s without confirming that loading cleared',
      '- #3 dual step: 25.0 s loading capture window · loading duration unverified · 18.0 s without confirming that loading cleared',
      '- #5 step five: 22.0 s loading capture window · loading duration unverified',
      '- #6 step six: 21.0 s loading capture window · loading duration unverified',
      '- #7 step seven: 20.0 s without confirming that loading cleared',
      '- #8 step eight: 19.0 s loading capture window · loading duration unverified',
      '- #9 step nine: 17.0 s loading capture window · loading duration unverified',
      '- #10 step ten: 16.0 s without confirming that loading cleared',
      '- Further observations are in report.json.',
      '',
    ]);
  });
});

describe('session empty states', () => {
  const node = (text: string) => ({
    text, desc: '', id: '', cls: 'TextView', clickable: false, scrollable: false,
    selected: false, checked: false, enabled: true, pkg: 'com.eyex.australianrates',
    bounds: [10, 300, 900, 380],
  });
  const screen = {
    text: '', desc: '', id: '', cls: 'FrameLayout', clickable: false, scrollable: false,
    selected: false, checked: false, enabled: true, pkg: 'com.eyex.australianrates',
    bounds: [0, 0, 1080, 2400],
  };

  it.each(['No saved rates', 'No saved tiers'])('accepts %s as a healthy Saved state', text => {
    expect(errorState([screen, node(text), node('Saved'), node('Rates'), node('Market')])).toBeNull();
  });

  it('accepts Schedule unavailable as an RBA status fact', () => {
    expect(errorState([
      screen, node('RBA'), node('Last confirmed cash rate'), node('4.85%'),
      node('Next RBA decision'), node('Schedule unavailable'), node('Source'),
    ])).toBeNull();
  });

  it('still treats longer unavailable copy as an error state', () => {
    expect(errorState([screen, node('Forecast unavailable'), node('Rates'), node('Market')])).toEqual({
      text: 'Forecast unavailable',
      action: false,
    });
  });

  it('recognises a contentful surface with no accessibility scroll action', () => {
    const nodes = [screen, ...['Market', 'No movements', 'RBA', 'Bank rates', 'Updated today', 'Rates'].map(node)];
    expect(nonScrollableContent(nodes)).toBe(true);
    expect(nonScrollableContent([...nodes, { ...node('Movements'), scrollable: true }])).toBe(false);
  });

  it('still detects a genuine visible error in the app body', () => {
    expect(errorState([screen, node('Something went wrong'), node('Rates'), node('Market')])).toEqual({
      text: 'Something went wrong',
      action: false,
    });
  });

  it('still detects the Data unavailable overlay', () => {
    expect(errorState([screen, node('Data unavailable'), node('Rates'), node('Market')])).toEqual({
      text: 'Data unavailable',
      action: false,
    });
  });
});

describe('scroll-boundary probe liveness', () => {
  it('attributes a dead or restarted process to the scroll step', () => {
    expect(processSurvivedBoundaryProbe('1234', '1234')).toBe(true);
    expect(processSurvivedBoundaryProbe('1234', '')).toBe(false);
    expect(processSurvivedBoundaryProbe('1234', '5678')).toBe(false);
  });

  it('attributes a blank diagnostic result to the scroll step', () => {
    expect(boundaryProbeEvidence({ alive: true }, { blank: true }, '1234', '1234')).toEqual({ alive: true, blank: true });
  });

  it('preserves terminal spinner and error evidence from the boundary probe', () => {
    expect(boundaryProbeEvidence(
      { alive: true, maxLoadingMs: 400, loadingUnverifiedMs: 200 },
      {
        timedOut: true,
        maxLoadingMs: 16000,
        loadingUnverifiedMs: 15000,
        errorState: { text: 'Data unavailable', action: false },
      },
      '1234',
      '1234',
    )).toEqual({
      alive: true,
      settleTimedOut: true,
      maxLoadingMs: 16000,
      loadingUnverifiedMs: 15000,
      errorState: { text: 'Data unavailable', action: false },
    });
  });

  it('allows slow diagnostic captures enough time to establish a boundary', () => {
    expect(boundaryProbeTimeout(5000)).toBe(20000);
    expect(boundaryProbeTimeout(20000)).toBe(20000);
    expect(boundaryProbeTimeout(30000)).toBe(30000);
  });

  it('retains reverse-phase spinner evidence after a healthy restore', () => {
    expect(combineBoundaryProbeResults(
      {
        nodes: [{ text: 'scrolled content' }],
        responseMs: 300,
        maxLoadingMs: 16000,
        loadingUnverifiedMs: 15000,
      },
      {
        nodes: [{ text: 'restored boundary' }],
        responseMs: 250,
        maxLoadingMs: 200,
        loadingUnverifiedMs: 0,
      },
    )).toEqual({
      nodes: [{ text: 'restored boundary' }],
      responseMs: 250,
      maxLoadingMs: 16000,
      loadingUnverifiedMs: 15000,
    });
  });
});

describe('session script', () => {
  const steps = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'session.json'), 'utf8')) as Record<string, unknown>[];

  it('cold-starts on Market, then walks rates, product, lenders, market, rba and back with human pauses', () => {
    const names = steps.map(s => s.name);
    for (const n of ['open app', 'open Rates from Market', 'open product', 'open lenders', 'open market', 'open rba', 'return to rates']) expect(names).toContain(n);
    const launch = steps.find(s => s.launch !== undefined) as Record<string, unknown>;
    expect(launch?.name).toBe('open app');
    expect(JSON.stringify(launch?.then ?? '')).toContain('Bank response');
    expect(JSON.stringify(launch?.then ?? '')).not.toContain('Hide 30-day movers');
    expect(steps.filter(s => s.launch !== undefined)).toHaveLength(1);
    for (const s of steps.slice(1)) expect(Number(s.think)).toBeGreaterThanOrEqual(800);
  });

  it('checks the Market navigation journeys before scrolling to the share control', () => {
    // Candidate run 47961975872: a failed scroll search left the top-level
    // Market controls offscreen, and reopening /market retained that offset.
    const names = steps.map(s => s.name);
    const shareIndex = names.indexOf('verify and dismiss native Market changes share');
    expect(shareIndex).toBeGreaterThan(names.indexOf('return from bank response fact sheet'));
    expect(shareIndex).toBeGreaterThan(names.indexOf('back from rba'));
    expect(names.slice(shareIndex - 3, shareIndex)).toEqual([
      'collapse market movers before sharing', 'open customer benefit ranks', 'collapse customer benefit before sharing',
    ]);
    expect(steps[shareIndex]).toMatchObject({
      scroll: true, scrollFraction: 0.25,
      tap: { id: 'market-changes-share', clickable: true },
      then: { id: 'market-changes-share', clickable: true },
    });
    expect(names.slice(shareIndex + 1)).not.toContain('return to Market overview after share');
  });

  it('asserts where each main navigation lands', () => {
    for (const n of ['open Rates from Market', 'open product', 'back to rates', 'back from lenders', 'open market', 'open rba', 'back from rba', 'return to rates']) {
      const s = steps.find(x => x.name === n) as Record<string, unknown>;
      expect(Boolean(s.then || s.gone)).toBe(true);
    }
    const ratesFromMarket = steps.find(x => x.name === 'open Rates from Market') as Record<string, unknown>;
    expect(ratesFromMarket.settleTimeoutMs).toBe(60000);
    const backFromLenders = steps.find(x => x.name === 'back from lenders') as Record<string, unknown>;
    expect(JSON.stringify(backFromLenders.gone ?? '')).toContain('Close Temporary filters');
  });
});

describe('destination settle', () => {
  const pkg = 'com.eyex.australianrates';
  const node = (text: string, extra: Record<string, unknown> = {}) => ({
    text, desc: '', id: '', cls: 'TextView', clickable: false, scrollable: false, checked: false,
    selected: false, enabled: true, pkg, bounds: [0, 0, 100, 40], ...extra,
  });

  it('accepts a newly matched destination after Back or Rates', () => {
    expect(destinationReached(
      { then: { contains: 'Temporary filters' } },
      [node('Market'), node('Bank response')],
      [node('Rates'), node('Temporary filters')],
    )).toBe(true);
  });

  it('treats a changed hierarchy as landing when tab chrome already matched then', () => {
    expect(destinationReached(
      { then: 'Saved', gone: ['No saved rates'] },
      [node('Market'), node('Saved', { cls: 'Button', clickable: true })],
      [node('Saved', { cls: 'Button', clickable: true }), node('Saved rates'), node('Choice Home Loan, Comparison rate 5.99%')],
    )).toBe(true);
    expect(destinationReached(
      { then: 'Saved', gone: ['No saved rates'] },
      [node('Market'), node('Saved', { cls: 'Button', clickable: true })],
      [node('Market'), node('Saved', { cls: 'Button', clickable: true })],
    )).toBe(false);
  });

  it('gives empty Saved Savings search a destination settle budget after IME work', () => {
    // nativeRelease on #784 twice timed out settle on this type step under slow
    // UI dumps while the same-head candidate-session passed when dumps were fast.
    const journey = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
    const emptySearch = journey.find((entry: {name: string}) => entry.name === 'narrow saved accounts to an empty search');
    expect(emptySearch).toMatchObject({
      type: 'NoMatchingSavingsAccount',
      dismissKeyboard: true,
      settleTimeoutMs: 60000,
      then: [{ contains: 'Visible rates: 0' }, { label: 'Clear search', clickable: true }],
    });
    expect(destinationReached(
      emptySearch,
      [node('Search rates or banks', { clickable: true }), node('After saved requirements:')],
      [node('Visible rates: 0'), node('Clear search', { clickable: true, cls: 'Button' })],
    )).toBe(true);
  });

  it('gives restore home loans rates a settle budget after deep-link recovery', () => {
    // After empty-search settle was fixed, nativeRelease timed out the next open
    // step under slow dumps (default 20s) even though Home loans + Comparison
    // rate were already on the final hierarchy.
    const journey = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
    expect(journey.find((entry: {name: string}) => entry.name === 'restore home loans rates')).toMatchObject({
      open: '/browse?section=Mortgage',
      settleTimeoutMs: 60000,
      then: [{ label: 'Home loans', selected: true }, { contains: ', Comparison rate', clickable: true }],
    });
  });
});

it('distinguishes live audit progress from the completed report’s coverage ratio', () => {
  // Published v1.0.452 evidence, explorer/run-46949755443.
  const captures = [
    [
      "App health audit", "100%", "Estimated time: 00:15", "Checking",
      "Elapsed: 16:19", "Checks 2,819 / 2,820", "App health audit", "2,819 / 2,820 Checks",
      "Pause", "Pause", "Cancel", "Cancel",
    ],
    [
      "Navigate up", "App health audit", "Account", "206 / 306",
      "Show Route coverage", "Route coverage", "Historical publications", "History days",
      "205", "Daily gaps", "12", "Data",
      "Available", "Rendered coverage", "Unverified", "Show",
      "Show", "Show Failure positions", "Failure positions", "Show Audit details",
      "Audit details", "Rates", "Rates", "Saved",
      "Saved", "Market", "Market",
    ],
    [
      "Rates", "Account", "Home loans", "Home loans",
      "Savings", "Savings", "Term deposits", "Term deposits",
      "NoMatchingSavingsAccount by by by by by by by by by", "Clear search", "Temporary filters", "Filter",
      "Sort · Ongoing rate", "Ongoing", "Compare", "Compare",
      "Lenders", "Lenders", "Search actions", "More",
      "Saved requirements · 5", "Scope: All screens", "Catalogue: 711 products · 98 banks · 2,098 rates", "After saved requirements: 4 products · 1 banks · 4 rates",
      "Visible rates: 0", "Show saved matches", "Show saved matches", "Edit saved requirements",
      "Edit saved requirements", "No matching products", "Rates", "Rates",
      "Saved", "Saved", "Market", "Market",
    ],
  ];
  const code = `import { auditScreenState } from ${JSON.stringify(driverUrl)};
console.log(JSON.stringify(JSON.parse(process.argv[1]).map(auditScreenState)));`;
  const states = JSON.parse(execFileSync(process.execPath,
    ['--input-type=module', '-e', code, JSON.stringify(captures)], { encoding: 'utf8' }));
  expect(states).toEqual([
    { counter: '2,819 / 2,820', results: false },
    { results: true },
    { results: false },
  ]);
});

function recordedFilterRollback() {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47593568316-filter-keyboard.json'), 'utf8'));
  const journey = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
  // The old report predates the explicit marker. Replay the expectation declared
  // by the current journey against its original measured step records.
  const steps = capture.steps.map((step: {name: string}) => ({
    ...step, expectKeyboardHidden: journey.find((action: {name: string}) => action.name === step.name)?.expectKeyboardHidden,
  }));
  return { ...capture, steps };
}

it('reports the measured keyboard reopening after filter rollback independently of display names', () => {
  const capture = recordedFilterRollback();
  const marked = capture.steps.filter((step: {expectKeyboardHidden?: boolean}) => step.expectKeyboardHidden);
  expect(marked.map((step: {n: number}) => step.n)).toEqual([50, 52]);
  // Retain the actual measured bounds, but demonstrate that changing the label
  // does not disable the explicit expectation.
  for (const step of marked) step.name = 'Renamed rollback';
  const result = verdict(capture, null);
  expect(result.findings.filter((finding: {kind: string}) => finding.kind === 'unexpected-keyboard').map((finding: {step: number}) => finding.step)).toEqual([50, 52]);
  expect(result.outcome).toBe('fail');
});

it('reports missing keyboard measurement as an evidence gap rather than a verified reopening', () => {
  const capture = recordedFilterRollback();
  // Withhold the measured fields from the original rollback captures to
  // exercise the absent-evidence contract without inventing a device result.
  for (const step of capture.steps) {
    if (step.expectKeyboardHidden) {
      delete step.keyboardMeasurement;
      delete step.keyboardBounds;
    }
  }
  const result = verdict(capture, null);
  expect(result.findings.filter((finding: {kind: string}) => finding.kind === 'keyboard-evidence-gap').map((finding: {step: number}) => finding.step)).toEqual([50, 52]);
  expect(result.findings.some((finding: {kind: string}) => finding.kind === 'unexpected-keyboard')).toBe(false);
});

describe('visible rate selection', () => {
  it('selects a fully accessible rate rather than the clipped row from run 47548052527', () => {
    const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47548052527-step54-rate-controls.json'), 'utf8'));
    const journey = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
    const action = journey.find((entry: {name: string}) => entry.name === 'open unsaved rate');
    const code = `import { findNode } from ${JSON.stringify(driverUrl)};
const [nodes, tap] = JSON.parse(process.argv[1]);
const old = findNode(nodes, { contains: ', Comparison rate ', clickable: true, index: 0 });
const picked = findNode(nodes, tap);
console.log(JSON.stringify({ old, picked, clippedOnly: findNode(nodes.slice(0, 10), tap) }));`;
    const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([capture.nodes, action.tap])], { encoding: 'utf8' }));
    // The first eight captured nodes are above the sticky header and have
    // inverted vertical bounds. Do not normalise them into tappable nodes.
    expect(capture.nodes.slice(0, 8).every((node: {bounds: number[]}) => node.bounds[3] <= node.bounds[1])).toBe(true);
    // A 30 px Comparison-rate sliver sits above the real row; both the
    // Advertised-rate minHeight selector and Comparison-rate sizing skip it.
    expect(result.old.desc).toContain('Unity Bank');
    expect(result.old.bounds).toEqual([184, 696, 584, 823]);
    expect(result.picked.desc).toContain('Unity Bank');
    expect(result.picked.bounds).toEqual([184, 696, 584, 823]);
    expect(result.clippedOnly).toBeNull();
    expect(action.then).toEqual([{ label: 'Save', clickable: true }, 'Calculate']);
  });
});

it('dismisses the search keyboard before the Saved journey that it blocked in run 47569353131', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47569353131-keyboard-transitions.json'), 'utf8'));
  const steps = capture.steps;
  expect(steps.map((step: {keyboardBounds: number[] | null}) => step.keyboardBounds)).toEqual([
    [0, 1002, 720, 1600], [0, 1002, 720, 1600], [0, 1002, 720, 1600], null,
  ]);
  expect(steps[3].error).toContain('UI assertion failed');
  const journey = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
  expect(journey.find((entry: {name: string}) => entry.name === steps[0].name)).toMatchObject({
    type: 'Macquarie', dismissKeyboard: true, then: { label: 'Clear search', clickable: true },
  });
});

it('recognises the real Android share chooser and receipt that interrupted run 47777959091', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47777959091-native-share-chooser.json'), 'utf8'));
  const code = `import { nativeShareChooserEvidence } from ${JSON.stringify(driverUrl)};
const nodes = JSON.parse(process.argv[1]);
console.log(JSON.stringify([nativeShareChooserEvidence(nodes), nativeShareChooserEvidence(nodes.filter(node => node.id !== 'content_preview_text')), nativeShareChooserEvidence(nodes.filter(node => node.id !== 'headline'))]));`;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' }));
  expect(result).toEqual([
    { package: 'com.android.intentresolver', headline: 'Sharing text', receiptVerified: true },
    { package: 'com.android.intentresolver', headline: 'Sharing text', receiptVerified: false },
    null,
  ]);
});

it('recognises the actual Market changes Sharesheet from run 47935621875 without retaining recipient data', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47935621875-native-market-share-chooser.json'), 'utf8'));
  const code = `import { nativeShareChooserEvidence } from ${JSON.stringify(driverUrl)};
const nodes = JSON.parse(process.argv[1]);
console.log(JSON.stringify([nativeShareChooserEvidence(nodes, 'market-changes'), nativeShareChooserEvidence(nodes, 'bank-response')]));`;
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' }));
  expect(result).toEqual([
    { package: 'com.android.intentresolver', headline: 'Sharing text', receiptVerified: true },
    { package: 'com.android.intentresolver', headline: 'Sharing text', receiptVerified: false },
  ]);
});


it('renders a capture-free native share return failure without inventing diagnostics', () => {
  // The real Android chooser in run 47935621875 supplies the receipt facts;
  // the failure path deliberately withholds screenshot/hierarchy/log/frame data.
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47935621875-native-market-share-chooser.json'), 'utf8'));
  const code = `import { nativeShareChooserEvidence, renderMarkdown } from ${JSON.stringify(driverUrl)};
const evidence = nativeShareChooserEvidence(JSON.parse(process.argv[1]), 'market-changes');
const name = 'verify and dismiss native Market changes share';
const step = { n: 40, name, session: true, alive: true, nativeShareEvidence: evidence,
  captureWithheld: true, error: 'Native share return screen not verified' };
console.log(renderMarkdown({ mode: 'session', steps: [step] }, { version: '1.0.521', byName: new Map([[name, { settleMs: 16 }]]) }));`;
  const markdown = execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(capture.nodes)], { encoding: 'utf8' });
  expect(markdown).toContain('step failures 1');
  expect(markdown).toContain('Native share return screen not verified');
  expect(markdown).toContain('capture withheld: return screen unverified');
  expect(markdown).not.toMatch(/undefined|NaN|CRASH|Sharing text/);
});


it('blocks every remaining real session, journey, crawl and audit step after a withheld share capture', () => {
  // Use the actual Market share receipt from released run 47935621875 and
  // the checked-in walkthrough. Only the recovery outcome is varied.
  const chooser = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '47935621875-native-market-share-chooser.json'), 'utf8'));
  const session = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'session.json'), 'utf8'));
  const journeys = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
  const shareIndex = session.findIndex((step: {nativeShare?: {kind: string}}) => step.nativeShare?.kind === 'market-changes');
  const script = [...session.slice(shareIndex), ...journeys, { open: '/search', name: '/search' }, { audit: 'live' }];
  const code = `import { executeScript, nativeShareChooserEvidence, renderMarkdown } from ${JSON.stringify(driverUrl)};
const [nodes, script] = JSON.parse(process.argv[1]);
const evidence = nativeShareChooserEvidence(nodes, 'market-changes');
const result = [];
for (const throws of [false, true]) {
  const visited = [];
  const ex = { steps: [], captureBlocked: false, run(step) {
    visited.push(step.name);
    if (visited.length !== 1) throw new Error('Unexpected subsequent execution');
    this.captureBlocked = true;
    if (throws) throw new Error('Native share return screen not verified');
    const record = { n: 1, name: step.name, alive: true, nativeShareEvidence: evidence,
      captureWithheld: true, error: 'Native share return screen not verified' };
    this.steps.push(record);
    return record;
  }};
  const coverage = await executeScript(ex, script, () => true);
  result.push({ ...coverage, visited, steps: ex.steps, markdown: renderMarkdown({mode:'full', steps:ex.steps, ...coverage}) });
}
console.log(JSON.stringify(result));`;
  const results = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([chooser.nodes, script])], { encoding: 'utf8' }));
  for (const result of results) {
    expect(result.visited).toEqual(['verify and dismiss native Market changes share']);
    expect(result.steps).toHaveLength(1);
    expect(result.steps[0]).toMatchObject({ captureWithheld: true });
    expect(result.abort.skippedSteps).toBe(script.length - 1);
    expect(Object.values(result.journeyCoverage).reduce((sum: number, v: unknown) => sum + (v as {blocked: number}).blocked, 0))
      .toBe(journeys.filter((step: {journey?: string}) => step.journey).length);
    expect(result.markdown).toContain('Run aborted: Native share return screen not verified');
  }
});

it('only reports repeated samples within the longest uninterrupted capture window', () => {
  const code = `import { createLoadingSamples } from ${JSON.stringify(driverUrl)};
    const results = ['failed', 'dialog', 'clear'].map(kind => {
      const tracker = createLoadingSamples();
      tracker.sample('loading', 0, 100);
      tracker.sample('loading', 600, 800);
      const before = tracker.metrics(800);
      tracker.sample(kind, 900, 1000);
      tracker.sample('loading', 3000, 3100);
      tracker.sample('clear', 3200, 5000);
      return [before, tracker.metrics(5000)];
    });
    console.log(JSON.stringify(results));`;
  const results = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }));
  for (const [index, [before, after]] of results.entries()) {
    expect(before).toEqual({ maxLoadingMs: 700, loadingObservedLowerBoundMs: 500, loadingUnverifiedMs: 0 });
    expect(after).toEqual({ maxLoadingMs: 1900, loadingObservedLowerBoundMs: 0, loadingUnverifiedMs: index < 2 ? 4900 : 0 });
  }
  const long = { maxLoadingMs: 18000, loadingObservedLowerBoundMs: 0 };
  const short = { maxLoadingMs: 5000, loadingObservedLowerBoundMs: 3000 };
  expect(combineBoundaryProbeResults(long, short)).toEqual(long);
  expect(boundaryProbeEvidence(short, long, '1234', '1234')).toMatchObject(long);
});

it('does not settle on the empty modal containers while saving profile features', () => {
  const code = `import { canSettleHierarchy } from ${JSON.stringify(driverUrl)};
const shell = [{ cls: 'FrameLayout', bounds: [0, 0, 720, 1600] }, { cls: 'ViewGroup', bounds: [0, 0, 720, 1600] }];
const profile = [...shell, { text: 'Saved requirements', bounds: [20, 300, 600, 400] },
  { text: 'Savings', bounds: [20, 600, 600, 700] }];
console.log(JSON.stringify([[], shell, profile].map(canSettleHierarchy)));`;
  const result = execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' });
  expect(JSON.parse(result)).toEqual([false, false, true]);
});

it('recovers the filter left open in run 50335727988 before starting independent Rates journeys', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50335727988-left-open-filter.json'), 'utf8'));
  const journeys = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8')) as {name: string; journey?: string}[];
  const rollback = 'Discard temporary filters';
  const cleanup = 'close leftover temporary filters';
  const starts = ['start save from rates', 'start compare from rates'];
  const script = journeys.filter(step => step.journey === rollback || starts.includes(step.name) || step.name === cleanup);
  const code = `import { executeScript, findNode } from ${JSON.stringify(driverUrl)};
const [capture, script] = JSON.parse(process.argv[1]);
const results = [];
for (const rollback of [capture.failedRollback, capture.passedRollback]) {
  const visited = [];
  const ex = { steps: [], run(step) {
    visited.push(step.name);
    if (step.name === 'close leftover temporary filters') {
      const close = findNode(capture.close, step.tap);
      if (!close) throw new Error('No verified close button');
      return;
    }
    return [...rollback, ...capture.independentStarts].find(record => record.name === step.name);
  }};
  const result = await executeScript(ex, script, () => true);
  results.push({visited, result});
}
console.log(JSON.stringify(results));`;
  const [result, healthy] = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([capture, script])], {encoding: 'utf8'}));
  expect(result.visited).toEqual(['start filter rollback', 'open mortgage filter draft', cleanup, ...starts]);
  expect(result.result.journeyCoverage[rollback]).toEqual({passed: 1, failed: 1, blocked: 4});
  expect(result.result.journeyCoverage['Saved rate lifecycle']).toEqual({passed: 1, failed: 0, blocked: 0});
  expect(result.result.journeyCoverage['Compare two rates']).toEqual({passed: 1, failed: 0, blocked: 0});
  expect(healthy.visited).not.toContain(cleanup);
  expect(healthy.result.journeyCoverage[rollback]).toEqual({passed: 6, failed: 0, blocked: 0});
  expect(script.find(step => step.name === cleanup)).toMatchObject({
    afterFailedJourney: rollback,
    tap: { label: 'Close Temporary filters', cls: 'Button', pkg: 'com.eyex.australianrates', clickable: true, enabled: true },
    gone: { label: 'Close Temporary filters' },
  });
});

it('runs bounded filter recovery against captured open and closed hierarchies', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50335727988-left-open-filter.json'), 'utf8'));
  const journeys = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
  const step = journeys.find((entry: {name: string}) => entry.name === 'close leftover temporary filters');
  // Replay a real launch marker to exercise log transport. Run 50556612025
  // itself omitted the cleanup log and cannot be rebound retrospectively.
  const startLine = '12-20 00:15:20.832 I/ReactNativeJS(16215): Running "main"';
  const marker = '12-20 00:15:31.476 W/ReactNativeJS(16215): [AR info] payload-run-date: shown=2026-12-20 core=401af30b911c75724e5c3c4ca82ed93d8e26a279f4340cbfcba3a14434b66cf3';
  const code = `import { Explorer, findNode } from ${JSON.stringify(driverUrl)};
const [capture, step, marker, startLine] = JSON.parse(process.argv[1]);
const results = [];
for (const reads of [[capture.close, capture.rates], [capture.rates], [capture.rates.filter(node => !node.clickable)]]) {
  const explorer = Object.assign(Object.create(Explorer.prototype), { steps: [], logAll: '' });
  const deadlines = [];
  const taps = [];
  const started = Date.now();
  const commands = [];
  const tagged = reads.length === 2 ? [startLine, marker].join('\\n') : startLine;
  let firstRead;
  const record = await explorer.run(step, {
    readLogcat(args, options) { commands.push({ args, options }); return tagged; },
    async read(deadline) { firstRead ??= Date.now(); deadlines.push(deadline); return { nodes: reads.shift() }; },
    async tap(node, timeout) { taps.push({ node, timeout }); },
  });
  results.push({ record, started, firstRead, deadlines, taps, commands, log: explorer.logAll });
}
const unlogged = Object.assign(Object.create(Explorer.prototype), { steps: [], logAll: '' });
const missing = await unlogged.run(step, { async read() { return { nodes: capture.rates }; } });
console.log(JSON.stringify({ results, missing, missingLog: unlogged.logAll, foreign: findNode(capture.close, { ...step.tap, pkg: 'android' }) }));`;
  const { results: [closed, alreadyClosed, unknown], missing, missingLog, foreign } = JSON.parse(execFileSync(
    process.execPath, ['--input-type=module', '-e', code, JSON.stringify([capture, step, marker, startLine])], {encoding: 'utf8'},
  ));
  for (const result of [closed, alreadyClosed, unknown]) {
    expect(result.record.slug).toBe('001-close-leftover-temporary-filters');
    expect(result.commands).toEqual([{
      args: ['logcat', '-d', '-v', 'time', 'ReactNativeJS:V', '*:S'], options: { timeout: 3000 },
    }]);
    expect(result.log).toBe(`\n===== ${result.record.slug} =====\n${result === closed ? marker : ''}`);
    expect(result.deadlines[0]).toBeGreaterThanOrEqual(result.started + 10000);
    expect(result.deadlines[0]).toBeLessThanOrEqual(result.firstRead + 10000);
  }
  expect(missing).not.toHaveProperty('slug');
  expect(missing.editionLogUnavailable).toBe(true);
  expect(missingLog).toBe('');
  expect(closed.deadlines).toHaveLength(2);
  expect(new Set(closed.deadlines).size).toBe(1);
  expect(closed.taps.map((tap: {node: unknown}) => tap.node)).toEqual(capture.close);
  expect(closed.taps[0].timeout).toBeLessThanOrEqual(10000);
  expect(closed.record).toMatchObject({ tapped: 'Close Temporary filters', visible: ['Temporary filters'], alive: true });
  expect(closed.record.error).toBeUndefined();
  expect(alreadyClosed.record.skipped).toBe('Rates already restored');
  expect(alreadyClosed.taps).toEqual([]);
  expect(unknown.record.error).toBe('Rates not verified after filter cleanup');
  expect(unknown.record.alive).toBeUndefined();
  expect(unknown.taps).toEqual([]);
  expect(foreign).toBeNull();
});

it('keeps the Browse recovery timeout while reporting the confirmed destination from run 50461631137', () => {
  const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50461631137-browse-recovery.json'), 'utf8'));
  const mortgage = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '50472250002-late-mortgage-filters.json'), 'utf8'));
  const script = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'journeys.json'), 'utf8'));
  const step = script.find((action: {name: string}) => action.name === capture.step.name);
  const mortgageStep = script.find((action: {name: string}) => action.name === mortgage.step.name);
  const code = `import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Explorer, backDestination } from ${JSON.stringify(driverUrl)};
import { computeVerdict } from ${JSON.stringify(pathToFileURL(path.join(dir, 'session-verdict.mjs')).href)};
import { reviewRun } from ${JSON.stringify(pathToFileURL(path.join(dir, 'ux-review.mjs')).href)};
const [capture, step, mortgage, mortgageStep] = JSON.parse(fs.readFileSync(0, 'utf8'));
const explorer = Object.assign(Object.create(Explorer.prototype), { current: { nodes: capture.hierarchy.nodes } });
const unchanged = { ...capture.step };
await explorer.postconditions(step, unchanged, undefined, undefined, backDestination(step, capture.hierarchy.nodes));
await explorer.postconditions(step, capture.step, undefined, undefined, backDestination(step, capture.before.nodes));
const report = { steps: [capture.step] };
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'explorer-late-destination-'));
try {
  fs.mkdirSync(path.join(dir, 'ui'));
  fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify(report));
  fs.writeFileSync(path.join(dir, 'ui', capture.step.slug + '.nodes.json'), JSON.stringify(capture.hierarchy));
  explorer.current = { nodes: mortgage.hierarchy.nodes };
  await explorer.postconditions(mortgageStep, mortgage.step, undefined, undefined, backDestination(mortgageStep, mortgage.before.nodes));
  console.log(JSON.stringify({
    verdict: computeVerdict(report), step: capture.step, unchanged, review: await reviewRun(dir),
    verdictWithLoading: computeVerdict({ steps: [mortgage.step] }),
  }));
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}`;
  // Preserve both complete hierarchies without exceeding Windows' argv limit.
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], {
    input: JSON.stringify([capture, step, mortgage, mortgageStep]), encoding: 'utf8',
  }));
  expect(result.step).toMatchObject({ settleTimedOut: true, destinationVerifiedAfterSettleTimeout: true });
  expect(result.unchanged).not.toHaveProperty('destinationVerifiedAfterSettleTimeout');
  expect(result.verdict.outcome).toBe('fail');
  expect(result.verdict.findings).toContainEqual(expect.objectContaining({
    severity: 'fail', text: 'Settle budget exceeded on "follow browse rates recovery" · destination verified afterwards',
  }));
  expect(result.review.findings.some((finding: {check: string}) => finding.check === 'spinner-no-result')).toBe(false);
  expect(result.review.findings).toContainEqual(expect.objectContaining({ check: 'slow', severity: 'major' }));
  expect(result.verdictWithLoading.outcome).toBe('fail');
  expect(result.verdictWithLoading.findings).toEqual(expect.arrayContaining([
    expect.objectContaining({ kind: 'stuck-spinner', severity: 'fail' }),
    expect.objectContaining({ kind: 'late-destination', severity: 'friction' }),
  ]));
});
