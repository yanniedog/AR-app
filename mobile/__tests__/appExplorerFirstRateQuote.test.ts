import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
const driver = pathToFileURL(path.join(dir, 'driver.mjs')).href;
const verdict = pathToFileURL(path.join(dir, 'session-verdict.mjs')).href;
const capture = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '48204861527-first-rates.json'), 'utf8'));
const script = JSON.parse(fs.readFileSync(path.join(dir, 'scripts', 'session.json'), 'utf8'));
const entry = script.find((s: { name: string }) => s.name === 'open Rates from Market');

function replay(code: string) {
  return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, JSON.stringify({ capture, entry })], { encoding: 'utf8' }));
}

test('initial Rates requires an enabled, fully usable card with both numeric rates', () => {
  const result = replay(`import { findNode } from ${JSON.stringify(driver)};
const {capture,entry}=JSON.parse(process.argv[1]);
const selector=entry.then.find(s=>s.mortgageQuote);
const nodes=capture.nodes;
const card=findNode(nodes,selector);
const nonCards=nodes.filter(n=>!/, Advertised rate /.test(n.desc || ''));
const clipped=nodes.filter(n=>/, Advertised rate /.test(n.desc || '') && n.bounds[3]-n.bounds[1]<48);
const unpriced={...card,desc:card.desc.replace(/Advertised rate [\\d.]+%/,'Advertised rate Unknown')};
console.log(JSON.stringify({matched:entry.then.every(s=>findNode(nodes,s)),quote:card.desc,nonCard:findNode(nonCards,selector)??null,
  clippedCount:clipped.length,clipped:findNode(clipped,{mortgageQuote:true})??null,
  unpriced:findNode([unpriced],{mortgageQuote:true})??null,
  disabled:findNode([{...card,enabled:false}],{mortgageQuote:true})??null}));`);
  expect(entry.measureFirstRateQuote).toBe(true);
  expect(result.matched).toBe(true);
  expect(result.quote).toContain('Comparison rate 6.00%, Advertised rate 6.79%');
  expect(result.nonCard).toBeNull();
  expect(result.clippedCount).toBeGreaterThan(0);
  expect(result.clipped).toBeNull();
  expect(result.unpriced).toBeNull();
  expect(result.disabled).toBeNull();
});

test('records first quote timing through the real postconditions measurement path', () => {
  const result = replay(`import { Explorer } from ${JSON.stringify(driver)};
import { renderSessionCoverage } from ${JSON.stringify(verdict)};
const {capture,entry}=JSON.parse(process.argv[1]);
const render=()=>renderSessionCoverage({steps:capture.steps}).join('\\n');
const old=render();
const first=capture.steps.find(s=>s.name==='open Rates from Market');
// Call the actual driver method on retained emulator nodes. No device is
// required for its immediate matched-hierarchy path.
const explorer=Object.create(Explorer.prototype);
explorer.current={nodes:capture.nodes};
await explorer.postconditions(entry,first,0);
const measured=render();
const elapsed=first.firstRateQuoteMs;
delete first.firstRateQuoteMs;
explorer.current={nodes:capture.nodes.filter(n=>!/, Advertised rate /.test(n.desc || ''))};
await explorer.postconditions({...entry,thenTimeoutMs:0},first,0);
const failed=render();
console.log(JSON.stringify({old,measured,failed,elapsed,error:first.error}));`);
  expect(result.old).toContain('Initial Rates readiness:** 83.3 s');
  expect(result.old).toContain('not verified or not measured');
  expect(result.measured).toContain('Initial Rates readiness:** 83.3 s');
  expect(result.measured).toContain('First verified priced Rates card:** 5.8 s from first Rates tap');
  expect(result.elapsed).toBe(5756);
  expect(result.error).toContain('UI assertion failed');
  expect(result.failed).toContain('not verified or not measured');
});

test('retry retains the first-tap clock and does not silently omit the retap interval', () => {
  const result = replay(`import { Explorer, reconcileCheckboxRetry } from ${JSON.stringify(driver)};
import { renderSessionCoverage } from ${JSON.stringify(verdict)};
const {capture,entry}=JSON.parse(process.argv[1]);
const index=capture.steps.findIndex(s=>s.name==='open Rates from Market');
const first=capture.steps[index];
const explorer=Object.create(Explorer.prototype);
explorer.current={nodes:capture.nodes};
const retry={...first,name:first.name+' again',retapped:true};
// Vary only the clock offset of the actual captured step; retain its real
// hierarchy and measured duration. This tests arithmetic, not APK speed.
await explorer.postconditions(entry,retry,0,first.waitedMs);
first.error='UI assertion failed';
reconcileCheckboxRetry(first,retry);
capture.steps.splice(index+1,0,retry);
console.log(JSON.stringify({elapsed:retry.firstRateQuoteMs,lines:renderSessionCoverage({steps:capture.steps}).join('\\n')}));`);
  expect(result.elapsed).toBe(5756 * 2);
  expect(result.lines).toContain('11.5 s from first Rates tap (retap required)');
});

// Two unmodified step excerpts from v1.0.535 build 591, full/live runs
// 49085606047 and 49084395733. The first leaves the provisional Rates
// list before full pricing settles; the second receives the boot log
// while opening the product. Neither is a continuous cold Rates sample.
test('distinguishes an interrupted initial Rates trace from the first usable quote', () => {
  const captured = JSON.parse(fs.readFileSync(path.join(dir, 'testdata', '49085606047-49084395733-initial-rates.json'), 'utf8'));
  const result = JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', `import { renderSessionCoverage } from ${JSON.stringify(verdict)};
const captures=JSON.parse(process.argv[1]);
console.log(JSON.stringify(captures.map(report=>({runId:report.runId,summary:renderSessionCoverage(report).join('\\n')}))));`, JSON.stringify(captured)], { encoding: 'utf8' }));
  expect(captured.map((run: {app: unknown}) => run.app)).toEqual([
    {versionName:'1.0.535',versionCode:591}, {versionName:'1.0.535',versionCode:591},
  ]);
  expect(result[0].summary.split('\n').slice(0,2)).toEqual([
    '**Initial Rates readiness:** 104.6 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured after first product-open attempt; uninterrupted cold readiness unverified (3 s target not demonstrated)',
    '**First verified priced Rates card:** 7.6 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)',
  ]);
  expect(result[1].summary.split('\n').slice(0,2)).toEqual([
    '**Initial Rates readiness:** 31.8 s from JS start (at or above the 3 s target) · last blocker: rows · full-ready trace captured on first product-open step (timing relative to navigation unknown); uninterrupted cold readiness unverified (3 s target not demonstrated)',
    '**First verified priced Rates card:** 5.5 s from first Rates tap (capture upper bound at or above 3 s; exact latency unverified; distinct from full launch readiness)',
  ]);
});
