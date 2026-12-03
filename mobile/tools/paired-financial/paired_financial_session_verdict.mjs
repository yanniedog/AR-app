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
const requiredMotion = ['scroll rates 1','scroll rates 2','scroll rates back'];
for (const role of ['base', 'candidate']) {
  const report = reports[role] = read(role + '/report.json');
  const script = scripts[role] = read(role + '/session-script.json');
  if (!['pass','attention'].includes(report.session?.outcome) || report.mode !== 'session' || report.driverErrors !== 0 || report.steps.length !== script.length
    || script.some((s, i) => report.steps[i].name !== s.name || report.steps[i].session !== true
      || report.steps[i].alive !== true || report.steps[i].skipped || report.steps[i].error)) {
    blocked.push(role + ' session incomplete');
  }
  const motion = [];
  for (const [index, spec] of script.entries()) {
    if (spec.shot && spec.then && Object.keys(spec).every(k => ['shot', 'then', 'thenTimeoutMs', 'journey', 'think', 'name'].includes(k))) {
      passive.add(spec.name);
    }
    if (!requiredMotion.includes(spec.name)) continue;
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
  if (motion.length !== requiredMotion.length || new Set(motion.map(s => s.name)).size !== requiredMotion.length) blocked.push(role + ' lacks the three scroll measurements');
  diagnostics[role] = {motion, original:report.session, driverErrors:report.driverErrors};
}
if (JSON.stringify(scripts.base) !== JSON.stringify(scripts.candidate)) blocked.push('Measured journeys differ');
function classify(findings) {
  return findings.filter(f => !(passive.has(f.name) && ['unresponsive','slower-response'].includes(f.kind)));
}
const base = classify(computeVerdict(reports.base, null).findings);
const head = classify(computeVerdict(reports.candidate, null).findings);
// Different hosted emulator speeds can change absolute frame/launch metrics. Retain
// the canonical comparative findings alongside actual candidate-only faults below.
const timingComparison = computeVerdict(reports.candidate, reports.base).findings.filter(f => f.severity === 'regression');
const inherited = new Set(base.map(timingKey));
for (const f of base) if (f.severity !== 'friction') blocked.push('base: ' + f.text);
for (const f of head) if (f.severity !== 'friction' || !inherited.has(timingKey(f))) blocked.push('candidate: ' + f.text);
// Scope-specific feature drivers separately require positive, exact behavior on the same APK.
const result = {diagnostics, observationOnly:[...passive], baseFindings:base, candidateFindings:head, timingComparison, blocked};
fs.writeFileSync(path.join(root, 'session-comparison.json'), JSON.stringify(result, null, 2));
if (blocked.length) throw new Error(blocked.join('\n'));
