import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { appCrashEvent, evaluate, journey, runWalkthrough } from './candidate-journey.mjs';

const pkg = 'com.eyex.australianrates';
const offerId = 'rate-save:product%7Ckey:4';
const row = { pkg, desc: 'Home loan, Example Bank, Tier #4', bounds: [10, 25, 90, 50] };
const star = { pkg, bounds: [91, 26, 100, 50], id: offerId, selected: false };
const savedRows = { pkg, id: 'saved-product-rows', bounds: [0, 0, 100, 100] };
const savedStar = { ...star, selected: true };

function replay({ source = [row, star], saved = [savedRows, savedStar], offer = [], afterSave = [], edit = () => {} } = {}) {
  const steps = journey.map(({ name }) => ({ name, alive: true }));
  const offerStep = steps.find(s => s.name === 'Offer');
  Object.assign(offerStep, { tapped: row.desc, at: [50, 38] });
  const report = { steps, freshness: { shown: '2026-11-28' } };
  edit(report);
  return evaluate(report, s => s.name === 'Rates' ? source : s.name === 'Offer' ? offer
    : s.name === 'Keep alerts off' || s.name === 'Save offer' ? afterSave : saved);
}

test('binds the tap to the saved product and tier, with overlapping visible row bounds', () => {
  const other = { ...star, id: 'rate-save:other:4', bounds: [91, 50, 100, 85] };
  assert.deepEqual(replay({ source: [row, other, star] }), { status: 'passed', offerId });
  assert.deepEqual(replay({ source: [{ ...row, text: row.desc, desc: 'Alternative description' }, star] }), { status: 'passed', offerId });
  for (const different of ['rate-save:product%7Ckey:5', 'rate-save:other:4']) {
    assert.equal(replay({ saved: [savedRows, { ...savedStar, id: different }] }).status, 'failed');
  }
  assert.equal(replay({ saved: [savedRows, star] }).status, 'failed');
  assert.equal(replay({ saved: [savedRows, { ...savedStar, bounds: [91, 102, 100, 140] }] }).status, 'failed');
});

test('fails on product evidence regardless of capture-gap order', () => {
  const error = 'UI assertion failed: missing Market';
  const idx = name => journey.findIndex(s => s.name === name);
  for (const edit of [
    r => { r.steps[idx('Saved rates')].error = error; r.steps[idx('Market')].error = 'app hierarchy unavailable'; },
    r => { r.steps[idx('Market home')].error = 'app hierarchy unavailable'; r.steps[idx('Saved rates')].error = 'UI assertion failed: missing Saved rates'; },
    r => { r.steps[idx('Market home')].error = 'app hierarchy unavailable'; r.steps[idx('Rates')].anr = true; },
    r => { r.steps[idx('Rates')].alive = false; },
    r => { r.freshness.shown = '2026-12-01'; },
  ]) assert.equal(replay({ edit }).status, 'failed');
});

test('first Save dismisses Enable alerts before asserting Saved', () => {
  const save = journey.find(s => s.name === 'Save offer');
  const dismiss = journey.find(s => s.name === 'Keep alerts off');
  assert.equal(save.think, 800);
  assert.equal(save.thenTimeoutMs, 30000);
  assert.deepEqual(save.then, { label: 'Not now', clickable: true });
  assert.equal(dismiss.tap.label, 'Not now');
  assert.deepEqual(dismiss.then, { label: 'Saved', cls: 'Button', selected: true, clickable: true });
  assert.equal(dismiss.thenTimeoutMs, 30000);
});

test('explorer Saved rate lifecycle also dismisses Enable alerts before Saved', () => {
  const steps = JSON.parse(fs.readFileSync(new URL('../tools/app-explorer/scripts/journeys.json', import.meta.url), 'utf8'));
  const save = steps.find(s => s.name === 'save a rate');
  const dismiss = steps.find(s => s.name === 'keep alerts off');
  assert.equal(save.journey, 'Saved rate lifecycle');
  assert.deepEqual(save.then, { label: 'Not now', clickable: true });
  assert.equal(dismiss.tap.label, 'Not now');
  assert.deepEqual(dismiss.then, { label: 'Saved', cls: 'Button', clickable: true, selected: true });
});

test('verify saved rate after restart lands on Saved content, not the tab chrome', () => {
  const steps = JSON.parse(fs.readFileSync(new URL('../tools/app-explorer/scripts/journeys.json', import.meta.url), 'utf8'));
  const verify = steps.find(s => s.name === 'verify saved rate after restart');
  assert.deepEqual(verify.then, [{ contains: 'Saved rates' }, { contains: ', Comparison rate' }]);
  assert.deepEqual(verify.gone, ['No saved rates', 'No saved tiers']);
  assert.equal(verify.settleTimeoutMs, 60000);
});

test('explorer opens priced matches from Outside standard view without Show saved matches', () => {
  const steps = JSON.parse(fs.readFileSync(new URL('../tools/app-explorer/scripts/journeys.json', import.meta.url), 'utf8'));
  const reconcile = steps.find(s => s.name === 'reconcile saved savings matches');
  const reveal = steps.find(s => s.name === 'reveal saved savings matches');
  const narrow = steps.find(s => s.name === 'narrow saved accounts to an empty search');
  const reset = steps.find(s => s.name === 'reset empty savings view');
  const open = steps.find(s => s.name === 'open a priced matching account');
  assert.equal(reveal, undefined);
  assert.deepEqual(reconcile.then, [
    { label: 'Savings', selected: true },
    { contains: 'After saved requirements:' },
    { contains: 'Outside standard view' },
    { id: 'rate-card-Savings', contains: '%' },
  ]);
  assert.deepEqual(reset.then, [
    'Saved requirements · 5',
    { contains: 'Outside standard view' },
    { id: 'rate-card-Savings', contains: '%' },
  ]);
  assert.equal(steps.indexOf(reconcile) < steps.indexOf(narrow), true);
  assert.equal(steps.indexOf(narrow) < steps.indexOf(reset), true);
  assert.equal(steps.indexOf(reset) < steps.indexOf(open), true);
});

test('explorer gives Features checkboxes think + longer then timeout', () => {
  const steps = JSON.parse(fs.readFileSync(new URL('../tools/app-explorer/scripts/journeys.json', import.meta.url), 'utf8'));
  for (const name of ['require Card access', 'require PayID', 'require Unlimited transactions', 'require Bill payment']) {
    const step = steps.find(s => s.name === name);
    assert.equal(step.think, 500);
    assert.equal(step.thenTimeoutMs, 12000);
    assert.equal(step.then.checked, true);
  }
});

test('Restore Savings profile backs out of Profile before opening Home loans', () => {
  const steps = JSON.parse(fs.readFileSync(new URL('../tools/app-explorer/scripts/journeys.json', import.meta.url), 'utf8'));
  const leave = steps.find(s => s.name === 'leave savings profile');
  const restore = steps.find(s => s.name === 'restore home loans rates');
  assert.equal(leave.journey, 'Restore Savings profile');
  assert.equal(leave.back, true);
  assert.deepEqual(leave.gone, { label: 'Profile' });
  assert.equal(leave.open, undefined);
  assert.equal(restore.open, '/browse?section=Mortgage');
  assert.deepEqual(restore.then, [
    { label: 'Home loans', selected: true },
    { contains: ', Comparison rate', clickable: true },
  ]);
  assert.equal(steps.indexOf(leave) < steps.indexOf(restore), true);
});

test('retries a capture gap exactly once and preserves the second outcome', () => {
  const gap = replay({ saved: [] });
  assert.equal(gap.status, 'verification incomplete');
  assert.equal(replay({ edit: r => { r.steps.length = 1; r.steps[0].error = 'app hierarchy unavailable'; } }).status, gap.status);
  for (const final of [gap, replay(), replay({ saved: [savedRows] })]) {
    const attempts = [];
    assert.deepEqual(runWalkthrough(n => { attempts.push(n); return n === 1 ? gap : final; }), final);
    assert.deepEqual(attempts, [1, 2]);
  }
  for (const final of [replay(), replay({ saved: [savedRows] })]) {
    assert.equal(runWalkthrough(n => { assert.equal(n, 1); return final; }), final);
  }
});

test('an app crash or ANR survives process restart and unrelated processes are ignored', () => {
  for (const tag of ['am_crash', 'am_anr']) {
    const event = 'I ' + tag + ': [0,123,' + pkg + ',12,details]';
    assert.equal(appCrashEvent(event), event);
    assert.equal(appCrashEvent(event.replace(pkg, 'com.example.other')), undefined);
  }
});

test('the Saved tab step allows the slow emulator transition from product detail', () => {
  const step = journey.find(s => s.name === 'Saved rates');
  assert.equal(step.thenTimeoutMs, 30000);
});

test('Save offer / Keep alerts off retries a missed Save tap', () => {
  const dismiss = journey.find(s => s.name === 'Keep alerts off');
  assert.equal(dismiss.then.cls, 'Button');
  const idx = name => journey.findIndex(s => s.name === name);
  assert.equal(replay({
    edit: r => { r.steps[idx('Save offer')].error = 'UI assertion failed: missing [{"label":"Not now","clickable":true}]'; },
    afterSave: [{ pkg, desc: 'Save', clickable: true, selected: false, bounds: [10, 10, 40, 40] }],
  }).status, 'verification incomplete');
  assert.equal(replay({
    edit: r => { r.steps[idx('Keep alerts off')].error = 'UI assertion failed: missing [{"label":"Saved","selected":true}]'; },
    afterSave: [{ pkg, desc: 'Save', clickable: true, selected: false, bounds: [10, 10, 40, 40] }],
  }).status, 'verification incomplete');
});

test('cold start is Market home before Rates offer evidence', () => {
  const home = journey.find(s => s.name === 'Market home');
  assert.equal(home.launch, true);
  assert.deepEqual(home.then, [{ label: 'Bank response' }, { label: 'Bank rates' }, { label: 'Bank behaviour' }]);
  assert.equal(journey.find(s => s.name === 'Rates').tap.label, 'Rates');
  assert.equal(journey[0].name, 'Market home');
});

test('Market lands on behaviour-first Bank response with rates and behaviour still available', () => {
  const step = journey.find(s => s.name === 'Market');
  assert.deepEqual(step.then, [{ label: 'Bank response' }, { label: 'Bank rates' }, { label: 'Bank behaviour' }]);
  assert.equal(journey.find(s => s.name === 'Bank behaviour').tap.label, 'Bank behaviour');
});

test('binds an absent banner to both visible offer Checked dates and rejects conflicting evidence', () => {
  const missing = r => { r.freshness.shown = null; };
  const checked = { ...row, text: 'Bank updated 14 Sept 2026 · Checked 28 Nov 2026' };
  const other = { ...row, text: 'Checked 27 Nov 2026' };
  assert.equal(replay({ edit: missing, offer: [checked], afterSave: [checked] }).status, 'passed');
  assert.equal(replay({ edit: missing, offer: [checked] }).status, 'verification incomplete');
  assert.equal(replay({ offer: [other] }).status, 'failed');
  assert.equal(replay({ edit: missing, offer: [checked], afterSave: [other] }).status, 'failed');
  assert.equal(replay({ edit: missing, offer: [checked], afterSave: [{ ...checked, pkg: 'other' }] }).status, 'verification incomplete');
});
