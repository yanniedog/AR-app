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
import { saveAlertEvidence, shotCaptureFlags, shotSaveIdentity } from ${JSON.stringify(evidence)};
const dir=process.argv[1];
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'shots.json'),'utf8'));
const modal=JSON.parse(fs.readFileSync(path.join(dir,'testdata','48929839008-native-save-alert.nodes.json'),'utf8'));
const projection=JSON.parse(fs.readFileSync(path.join(dir,'testdata','48929839008-projections.nodes.json'),'utf8'));
const rates=JSON.parse(fs.readFileSync(path.join(dir,'testdata','48273734337-rates-list.json'),'utf8'));
const chooser=JSON.parse(fs.readFileSync(path.join(dir,'testdata','47935621875-native-market-share-chooser.json'),'utf8'));
const proof=saveAlertEvidence(modal.nodes,modal.size);
console.log(JSON.stringify({
  proof,
  expected:shotCaptureFlags(manifest.find(s=>s.name==='save-alert'),modal),
  obscured:manifest.filter(s=>s.name!=='save-alert').map(s=>shotCaptureFlags(s,modal)),
  upper:shotCaptureFlags(manifest.find(s=>s.name==='projections'),projection),
  wrongAlert:shotCaptureFlags(manifest.find(s=>s.name==='save-alert'),projection),
  ordinary:saveAlertEvidence(projection.nodes,projection.size),
  upperLabel:shotCaptureFlags({visibleText:'Current interest rate'},projection),
  absentLabel:shotCaptureFlags(manifest.find(s=>s.name==='market'),projection),
  system:saveAlertEvidence(chooser.nodes,modal.size),
  systemShot:shotCaptureFlags(manifest.find(s=>s.name==='save-alert'),{nodes:chooser.nodes,size:modal.size}),
  rateIds:rates.nodes.map(node=>shotSaveIdentity(node,rates.nodes,rates.size)).filter(Boolean),
  dialogSaveIds:modal.nodes.map(node=>shotSaveIdentity(node,modal.nodes,modal.size)).filter(Boolean)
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
  expect(result.absentLabel).toEqual(['text not visible: Bank response']);
  expect(result.system).toMatchObject({nativeDialog: true, systemDialog: true, title: null, notNow: null, alertsOn: null});
  expect(result.systemShot).toEqual(['unexpected system dialog obscures screenshot']);
  expect(result.rateIds).toHaveLength(2);
  expect(new Set(result.rateIds).size).toBe(2);
  expect(result.dialogSaveIds).toEqual([]);
});

test('the observed rate hierarchy is not absence proof until the delayed real first-save modal is seen', () => {
  const result = replay(`import fs from 'node:fs';
import path from 'node:path';
import { observeSaveAlert } from ${JSON.stringify(evidence)};
const dir=process.argv[1];
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,'testdata',name),'utf8'));
const rates=read('48273734337-rates-list.json');
const modal=read('48929839008-native-save-alert.nodes.json');
// Replay retained unobscured Rates and the actual subsequent modal hierarchy.
// Timing here exercises the bounded observer, not a measured emulator latency.
let reads=0;
const found=await observeSaveAlert(async()=>++reads===1?rates.nodes:modal.nodes,modal.size,{graceMs:50,timeoutMs:1000,intervalMs:5});
let quietReads=0;
const quiet=await observeSaveAlert(async()=>{quietReads++;return rates.nodes;},rates.size,{graceMs:30,timeoutMs:1000,intervalMs:5});
console.log(JSON.stringify({reads,found,quietReads,quiet}));`);
  expect(result.reads).toBe(2);
  expect(result.found.notNow).toMatchObject({id: 'button2', text: 'NOT NOW'});
  expect(result.quietReads).toBeGreaterThan(1);
  expect(result.quiet).toMatchObject({available: true, nativeDialog: false, title: null});
});

test('the intentional first-save is one of exactly two seed taps and is captured and cleared first', () => {
  const result = replay(`import fs from 'node:fs';
import path from 'node:path';
import { buildShotScript, savedPairSeeds } from ${JSON.stringify(plan)};
const manifest=JSON.parse(fs.readFileSync(path.join(process.argv[1],'shots.json'),'utf8'));
console.log(JSON.stringify({steps:buildShotScript(manifest),seeds:savedPairSeeds(manifest,manifest.find(s=>s.seedSavedPair))}));`);
  const { steps, seeds } = result;
  const index = (name: string) => steps.findIndex((s: {name: string}) => s.name === name);
  for (const name of ['save-alert-tap-contains','save-alert','save-alert-dismiss-alert','watchlist-seed-open',
    'watchlist-seed-2','watchlist-seed-2-dismiss-alert','watchlist-open','projections','projections-scroll']) {
    expect(index(name)).toBeGreaterThanOrEqual(0);
  }
  expect(steps.filter((s: {saveFixture?: boolean}) => s.saveFixture).map((s: {name: string})=>s.name))
    .toEqual(['save-alert-tap-contains','watchlist-seed-2']);
  expect(seeds).toEqual([
    {number:1,tap:'save-alert-tap-contains',dismissal:'save-alert-dismiss-alert',prompt:'save-alert'},
    {number:2,tap:'watchlist-seed-2',dismissal:'watchlist-seed-2-dismiss-alert'},
  ]);
  expect(steps[index('save-alert-tap-contains')]).toMatchObject({tap:{contains:'Save,',selected:false,minHeightPx:95},saveFixture:true});
  expect(index('save-alert-tap-contains')).toBeLessThan(index('save-alert'));
  expect(steps[index('save-alert')]).toMatchObject({waitFor: {label: 'Enable alerts'}});
  expect(steps[index('save-alert-dismiss-alert')]).toEqual({name: 'save-alert-dismiss-alert', dismissSaveAlert: true});
  expect(index('save-alert-dismiss-alert')).toBe(index('save-alert') + 1);
  expect(index('watchlist-seed-open')).toBeGreaterThan(index('save-alert-dismiss-alert'));
  expect(index('watchlist-seed-2')).toBeGreaterThan(index('watchlist-seed-open'));
  expect(index('watchlist-seed-1')).toBe(-1);
  expect(steps[index('watchlist-seed-2-dismiss-alert')]).toMatchObject({dismissSaveAlert: true, optional: true});
  expect(index('watchlist-seed-2-dismiss-alert')).toBe(index('watchlist-seed-2') + 1);
  expect(index('watchlist-open')).toBeGreaterThan(index('watchlist-seed-2-dismiss-alert'));
  expect(steps[index('projections')]).toMatchObject({waitFor: {label: 'Regular repayment'}});
  expect(index('projections-scroll')).toBe(index('projections') - 1);
});
