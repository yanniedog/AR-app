import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');

test('cold launch reports the measured detail phases and suitability waits', () => {
  const boot = { 'js-start': 0, 'rates-ready': 15000, 'details-start': 1000,
    'details-received': 4000, 'details-verify': 4500, 'details-inflate': 5200,
    'details-parse': 6000, 'details-fetched': 6000, 'suitability-computed': 8800,
    'suitability-open': 9000, 'suitability-wait-ms': 900 };
  const code = `import { renderSessionCoverage } from ${JSON.stringify(pathToFileURL(path.join(dir, 'session-verdict.mjs')).href)};
    console.log(renderSessionCoverage({steps:[{name:'open app',session:true,boot:JSON.parse(process.argv[1])}]}).join('\\n'));`;
  const render = (trace: object) => execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(trace)], { encoding: 'utf8' });
  const output = render(boot);
  expect(output).toContain('transfer 3.0 s · verification 0.5 s · decompression 0.7 s · parse 0.8 s');
  expect(output).toContain('suitability classification 2.8 s');
  expect(output).toContain('waiting between processing slices · 0.9 s');
  expect(render({ 'js-start': 0, 'rates-ready': 1000 })).not.toContain('Product details');
});

test('a background APK transfer does not make settled Rates content a spinner', () => {
  const code = `import { looksLoading } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
    const node = (text,y) => ({pkg:'com.eyex.australianrates', text, desc:'', bounds:[0,y,100,y+20]});
    const page = [node('Downloading · 1.0.450 · 60.0%', 20), {...node('',50), desc:'Dismiss update banner'}, node('Rates',90)];
    console.log(JSON.stringify([looksLoading(page), looksLoading([...page,node('Preparing rates',120)]), looksLoading([page[0]])]));`;
  expect(JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }))).toEqual([false, true, true]);
});

test('search drags within the actual list and reverses for a row clipped above it', () => {
  const code = `import { locatorDrag } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
    const list = {scrollable:true, cls:'ScrollView', bounds:[0,845,720,1344]};
    const row = {id:'rate-card-Savings', text:'', desc:'Rate 0.01%', bounds:[184,845,584,372]};
    const target = {id:row.id, contains:'%'};
    console.log(JSON.stringify([locatorDrag([list],target),locatorDrag([list,row],target)]));`;
  const [forward, backward]: number[][] = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }));
  expect(forward[1]).toBeLessThan(1344);
  expect(forward[3]).toBeGreaterThan(845);
  expect(forward[1]).toBeGreaterThan(forward[3]);
  expect(backward).toEqual([forward[0], forward[3], forward[2], forward[1]]);
});

function verdict(report: unknown, baseline: unknown) {
  const code = `import { computeVerdict, outcomeLine } from ${JSON.stringify(pathToFileURL(path.join(dir, 'session-verdict.mjs')).href)};
const [report, baseline] = JSON.parse(process.argv[1]);
const v = computeVerdict(report, baseline);
console.log(JSON.stringify({ ...v, line: outcomeLine(v) }));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([report, baseline])], { encoding: 'utf8' }));
}

function errorState(nodes: unknown[]) {
  const code = `import { errorStateOf } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(errorStateOf(JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(nodes)], { encoding: 'utf8' }));
}

function nonScrollableContent(nodes: unknown[]) {
  const code = `import { nonScrollableContent } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(nonScrollableContent(JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(nodes)], { encoding: 'utf8' }));
}

function processSurvivedBoundaryProbe(beforePid: string, afterPid: string) {
  const code = `import { processSurvivedBoundaryProbe } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(processSurvivedBoundaryProbe(process.argv[1], process.argv[2])));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, beforePid, afterPid], { encoding: 'utf8' }));
}

function boundaryProbeEvidence(record: unknown, probe: unknown, beforePid: string, afterPid: string) {
  const code = `import { applyBoundaryProbeEvidence } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(applyBoundaryProbeEvidence(...JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify([record, probe, beforePid, afterPid])], { encoding: 'utf8' }));
}

function boundaryProbeTimeout(configuredMs: number) {
  const code = `import { boundaryProbeTimeoutMs } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(boundaryProbeTimeoutMs(Number(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, String(configuredMs)], { encoding: 'utf8' }));
}

function combineBoundaryProbeResults(...probes: unknown[]) {
  const code = `import { combineBoundaryProbeResults } from ${JSON.stringify(pathToFileURL(path.join(dir, 'driver.mjs')).href)};
console.log(JSON.stringify(combineBoundaryProbeResults(...JSON.parse(process.argv[1]))));`;
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify(probes)], { encoding: 'utf8' }));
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

  it('keeps failed steps recorded after an exception in the session', () => {
    const v = verdict(report([step(1, 'ok'), step(2, 'boom', { error: 'adb failed' })]), null);
    expect(v.findings.map((f: { name: string }) => f.name)).toEqual(['boom']);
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

  it('walks rates, product, lenders, market, rba and back with human pauses', () => {
    const names = steps.map(s => s.name);
    for (const n of ['open app', 'open product', 'open lenders', 'open market', 'open rba', 'return to rates']) expect(names).toContain(n);
    expect(steps.filter(s => s.launch !== undefined)).toHaveLength(1);
    for (const s of steps.slice(1)) expect(Number(s.think)).toBeGreaterThanOrEqual(800);
  });

  it('asserts where each main navigation lands', () => {
    for (const n of ['open product', 'back to rates', 'open market', 'open rba', 'back from rba', 'return to rates']) {
      const s = steps.find(x => x.name === n) as Record<string, unknown>;
      expect(Boolean(s.then || s.gone)).toBe(true);
    }
  });
});
