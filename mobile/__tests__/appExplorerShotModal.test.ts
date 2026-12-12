import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
const evidence = pathToFileURL(path.join(dir, 'shot-evidence.mjs')).href;
const plan = pathToFileURL(path.join(dir, 'shot-plan.mjs')).href;
const replay = (code: string) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code, dir], { encoding: 'utf8' }));
const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'shots.json'), 'utf8'));

test('the exact v1.0.534 run 48929839008 native prompt is identifiable, not a projection capture', () => {
  const result = replay(`import fs from 'node:fs';
import path from 'node:path';
import { saveAlertEvidence, shotCaptureFlags } from ${JSON.stringify(evidence)};
const dir=process.argv[1];
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'shots.json'),'utf8'));
const modal=JSON.parse(fs.readFileSync(path.join(dir,'testdata','48929839008-native-save-alert.nodes.json'),'utf8'));
const projection=JSON.parse(fs.readFileSync(path.join(dir,'testdata','48929839008-projections.nodes.json'),'utf8'));
const proof=saveAlertEvidence(modal.nodes,modal.size);
console.log(JSON.stringify({
  proof,
  expected:shotCaptureFlags(manifest.find(s=>s.name==='save-alert'),modal),
  obscured:manifest.filter(s=>s.name!=='save-alert').map(s=>shotCaptureFlags(s,modal)),
  upper:shotCaptureFlags(manifest.find(s=>s.name==='projections'),projection),
  wrongAlert:shotCaptureFlags(manifest.find(s=>s.name==='save-alert'),projection),
  ordinary:saveAlertEvidence(projection.nodes,projection.size),
  upperLabel:shotCaptureFlags({visibleText:'Current interest rate'},projection)
}));`);
  expect(result.proof).toMatchObject({
    available: true, nativeDialog: true,
    title: { text: 'Enable alerts', clickable: false },
    notNow: { text: 'NOT NOW', id: 'button2', bounds: [276, 865, 451, 973] },
    alertsOn: { text: 'ALERTS ON', id: 'button1', bounds: [451, 865, 646, 973] },
  });
  expect(result.expected).toEqual([]);
  expect(result.obscured).toHaveLength(manifest.length - 1);
  expect(result.obscured.every((flags: string[]) => flags.includes('unexpected native dialog obscures screenshot'))).toBe(true);
  expect(result.upper).toEqual(['regular repayment editor not fully visible']);
  expect(result.wrongAlert).toEqual(['first-save dialog not captured']);
  expect(result.ordinary).toMatchObject({available: true, nativeDialog: false, title: null, notNow: null});
  expect(result.upperLabel).toEqual([]);
});

test('the manifest captures first-save before saved seeding, then clears it using guarded negative actions', () => {
  const steps = replay(`import fs from 'node:fs';
import path from 'node:path';
import { buildShotScript } from ${JSON.stringify(plan)};
console.log(JSON.stringify(buildShotScript(JSON.parse(fs.readFileSync(path.join(process.argv[1],'shots.json'),'utf8')))));`);
  const index = (name: string) => steps.findIndex((s: {name: string}) => s.name === name);
  expect(index('save-alert-tap-contains')).toBeLessThan(index('save-alert'));
  expect(steps[index('save-alert')]).toMatchObject({waitFor: {label: 'Enable alerts'}});
  expect(steps[index('save-alert-dismiss-alert')]).toEqual({name: 'save-alert-dismiss-alert', dismissSaveAlert: true});
  expect(index('save-alert-dismiss-alert')).toBe(index('save-alert') + 1);
  expect(index('watchlist-seed-open')).toBeGreaterThan(index('save-alert-dismiss-alert'));
  for (const n of [1, 2]) {
    expect(steps[index(`watchlist-seed-${n}-dismiss-alert`)]).toMatchObject({dismissSaveAlert: true, optional: true});
    expect(index(`watchlist-seed-${n}-dismiss-alert`)).toBe(index(`watchlist-seed-${n}`) + 1);
  }
  expect(index('watchlist-open')).toBeGreaterThan(index('watchlist-seed-2-dismiss-alert'));
  expect(steps[index('projections')]).toMatchObject({waitFor: {label: 'Regular repayment'}});
  expect(index('projections-scroll')).toBe(index('projections') - 1);
});
