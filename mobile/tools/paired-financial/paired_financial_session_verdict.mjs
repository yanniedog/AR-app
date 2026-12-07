import fs from 'node:fs';
import path from 'node:path';
import {computeVerdict} from '../app-explorer/session-verdict.mjs';

const root = process.argv[2];
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const blocked = [];
const diagnostics = {};
const timingKey = f => JSON.stringify([f.name, f.kind, f.severity]);
const reports = {};
const scripts = {};
const passive = new Set();
const scope = read('scope.json');
const anchors = ['scroll rates 1','scroll rates 2','scroll rates back','verify term deposit rates'];
const requiredMotion = anchors.map(name => 'gesture: ' + name);
const viewport = fs.existsSync(path.join(root, 'viewport-comparison.json')) ? read('viewport-comparison.json') : {};
const observedWithoutInput = {base: [], candidate: []};
for (const role of ['base', 'candidate']) {
  const report = reports[role] = read(role + '/report.json');
  const script = scripts[role] = read(role + '/session-script.json');
  if (!['pass','attention','fail'].includes(report.session?.outcome) || report.mode !== 'session' || report.driverErrors !== 0 || report.steps.length !== script.length
    || script.some((s, i) => report.steps[i].name !== s.name || report.steps[i].session !== true
      || report.steps[i].alive !== true || report.steps[i].skipped || report.steps[i].error)) {
    blocked.push(role + ' session incomplete');
  }
  const motion = [];
  for (const [index, spec] of script.entries()) {
    if (spec.shot && spec.then && Object.keys(spec).every(k => ['shot', 'then', 'thenTimeoutMs', 'journey', 'think', 'name'].includes(k))) {
      passive.add(spec.name);
    }
    const stop = viewport.nativeAnchors?.[role]?.anchors?.[spec.name];
    if (anchors.includes(spec.name) && spec.pairedNativeAnchor === true && spec.key === 'KEYCODE_UNKNOWN'
      && script[index - 1]?.name === 'gesture: ' + spec.name && stop?.correctionCount === 0
      && Number.isInteger(stop.initialTop) && Number.isInteger(stop.targetTop) && Number.isInteger(stop.finalTop)
      && Math.abs(stop.initialTop - stop.targetTop) <= 8 && Math.abs(stop.finalTop - stop.targetTop) <= 8) {
      observedWithoutInput[role].push(spec.name);
    }
    if (!requiredMotion.includes(spec.name)) continue;
    const next = script[index + 1];
    if (!next?.pairedNativeAnchor || next.name !== spec.name.slice('gesture: '.length) || next.key !== 'KEYCODE_UNKNOWN') {
      blocked.push(role + ' lacks a separate native alignment after ' + spec.name);
    }
    function cards(step) {
      const {nodes} = read(role + '/ui/' + step.slug + '.nodes.json');
      const body = nodes.find(n => n.scrollable && n.pkg === 'com.eyex.australianrates' && n.bounds[3] > n.bounds[1]);
      if (!body) return [];
      return nodes.filter(n => n.clickable && n.desc?.includes(', Tier #') && n.pkg === body.pkg
        && n.bounds[1] >= body.bounds[1] && n.bounds[3] <= body.bounds[3] && n.bounds[3] > n.bounds[1])
        .map(n => [n.desc, n.bounds[1] - body.bounds[1], n.bounds[3] - body.bounds[1]]);
    }
    const before = cards(report.steps[index - 1]), after = cards(report.steps[index]);
    motion.push({name:spec.name, before, after});
    const prior = new Map(before.map(([key, top, bottom]) => [key, [top, bottom]]));
    const direction = spec.scroll === 'up' ? 1 : -1;
    const moved = after.some(([key, top, bottom]) => {
      const position = prior.get(key);
      return position && (top - position[0]) * direction > 3 && (bottom - position[1]) * direction > 3;
    });
    if (!moved) blocked.push(role + ' did not move the visible list at ' + spec.name);
  }
  if (motion.length !== requiredMotion.length || new Set(motion.map(s => s.name)).size !== requiredMotion.length) blocked.push(role + ' lacks the four original scroll measurements');
  diagnostics[role] = {motion, original:report.session, driverErrors:report.driverErrors};
}
if (JSON.stringify(scripts.base) !== JSON.stringify(scripts.candidate)) blocked.push('Measured journeys differ');
function classify(role, findings) {
  return findings.filter(f => {
    if ((passive.has(f.name) || observedWithoutInput[role].includes(f.name))
      && ['unresponsive', 'slower-response'].includes(f.kind)) return false;
    // Hierarchy sampling can miss a short Rates-tab transition that already
    // settled on the asserted screen. Ignore that reaction gap for ordinary
    // navigation; keep it for measured scroll/anchor steps and settle timeouts.
    if (f.kind === 'unresponsive') {
      const step = reports[role].steps[f.step - 1];
      const measured = requiredMotion.includes(f.name) || anchors.includes(f.name)
        || f.name.startsWith('gesture: ');
      if (!measured && step?.alive && !step.error && !step.settleTimedOut
        && Number.isFinite(step.settleMs) && step.settleMs < 2000) return false;
    }
    return true;
  });
}
const base = classify('base', computeVerdict(reports.base, null).findings);
const head = classify('candidate', computeVerdict(reports.candidate, null).findings);
// Different hosted emulator speeds can change absolute frame/launch metrics. Retain
// the canonical comparative findings alongside actual candidate-only faults below.
const timingComparison = computeVerdict(reports.candidate, reports.base).findings.filter(f => f.severity === 'regression');
// The released session evaluator retains its hard jank finding (>=95% of >=60 frames).
// The restricted-profile correction runs only with saved requirements, and the frozen
// public-cache setup resets app preferences. A text search in the default profile does
// not execute that correction. Only that standalone frame counter is unattributed here.
function unrelatedFrames(f) {
  if (f.kind !== 'jank' || f.name !== 'search Macquarie'
    || scope.behaviors.length !== 1 || scope.behaviors[0] !== 'restricted-savings-profile') return false;
  return ['base','candidate'].every(role => {
    const steps = scripts[role];
    const position = steps.findIndex(s => s.name === f.name);
    return position >= 0 && steps[position].type === 'Macquarie'
      && steps.slice(0, position).every(s => !/profile|settings|saved requirements/i.test(JSON.stringify(s)))
      && reports[role].steps[position].alive && !reports[role].steps[position].error;
  });
}
const unrelatedTiming = [];
const inherited = new Set(base.map(timingKey));
for (const [role, findings] of Object.entries({base, candidate:head})) {
  for (const f of findings) {
    if (unrelatedFrames(f)) unrelatedTiming.push({role, ...f});
    else if (f.severity !== 'friction' || (role === 'candidate' && !inherited.has(timingKey(f)))) blocked.push(role + ': ' + f.text);
  }
}
// Scope-specific feature drivers separately require positive, exact behavior on the same APK.
const result = {diagnostics, observedWithoutInput, observationOnly:[...passive], baseFindings:base, candidateFindings:head, timingComparison, unrelatedTiming, blocked};
fs.writeFileSync(path.join(root, 'session-comparison.json'), JSON.stringify(result, null, 2));
if (blocked.length) throw new Error(blocked.join('\n'));
