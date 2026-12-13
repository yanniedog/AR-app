import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import { pathToFileURL } from 'url';

const dir = path.join(__dirname, '..', 'tools', 'app-explorer');
const evidence = pathToFileURL(path.join(dir, 'contrast-evidence.mjs')).href;
const checks = pathToFileURL(path.join(dir, 'ux-checks.mjs')).href;
const review = pathToFileURL(path.join(dir, 'ux-review.mjs')).href;
const fixture = (suffix: string) => path.join(dir, 'testdata', `49029987616-${suffix}`);
const replay = (code: string) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' }));

// Both native hierarchies and screenshots are original blobs from v1.0.535
// run 49029987616, steps 045 and 009. The later ready layout is retained
// evidence of the alternative geometry, not a claimed contemporaneous dump.
test('the actual category-switch PNG no longer contains Updating and Edit moved 56 px', () => {
  const result = replay(`import fs from 'node:fs';
import { contrastHierarchyEvidence } from ${JSON.stringify(evidence)};
import { contrastFindings, decodePng } from ${JSON.stringify(checks)};
const captured=JSON.parse(fs.readFileSync(${JSON.stringify(fixture('category-switch.nodes.json'))}));
const ready=JSON.parse(fs.readFileSync(${JSON.stringify(fixture('rates-ready.nodes.json'))}));
const png=decodePng(fs.readFileSync(${JSON.stringify(fixture('category-switch.png'))}));
const major=nodes=>contrastFindings({screen:'start category switch',nodes,png,pkg:'com.eyex.australianrates',density:320,size:captured.size,keyboardBounds:null}).filter(f=>f.severity==='major');
console.log(JSON.stringify({
  priorEdit:captured.nodes.find(n=>n.text==='Edit').bounds,
  laterEdit:ready.nodes.find(n=>n.text==='Edit').bounds,
  changed:contrastHierarchyEvidence(captured.nodes,ready.nodes,captured.size),
  stable:contrastHierarchyEvidence(ready.nodes,ready.nodes,ready.size),
  missing:contrastHierarchyEvidence(captured.nodes,[],captured.size),
  before:major(captured.nodes),
  after:major(ready.nodes)
}));`);
  expect(result.priorEdit[1] - result.laterEdit[1]).toBe(56);
  expect(result.changed).toBe('changed');
  expect(result.stable).toBe('stable');
  expect(result.missing).toBe('unavailable');
  expect(result.before.map((f: {text: string})=>f.text)).toEqual(['Updating','Edit']);
  expect(result.after).toEqual([]);
});

test('a changed or missing screenshot bracket is an explicit coverage gap, not contrast success', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'real-contrast-'));
  try {
    fs.mkdirSync(path.join(out,'ui'));
    fs.mkdirSync(path.join(out,'screens'));
    for (const [slug,suffix] of [['045-start-category-switch','category-switch'],['009-back-to-rates','rates-ready']]) {
      fs.copyFileSync(fixture(`${suffix}.nodes.json`),path.join(out,'ui',`${slug}.nodes.json`));
      fs.copyFileSync(fixture(`${suffix}.png`),path.join(out,'screens',`${slug}.png`));
    }
    // Replaying actual geometry observations exercises the consumer contract.
    // The original report predates bracket evidence; it must not be silently
    // scored as if verification took place.
    const result = replay(`import fs from 'node:fs';
import path from 'node:path';
import { contrastHierarchyEvidence } from ${JSON.stringify(evidence)};
import { reviewRun } from ${JSON.stringify(review)};
const dir=${JSON.stringify(out)};
const prior=JSON.parse(fs.readFileSync(path.join(dir,'ui/045-start-category-switch.nodes.json')));
const ready=JSON.parse(fs.readFileSync(path.join(dir,'ui/009-back-to-rates.nodes.json')));
const steps=[{name:'start category switch',slug:'045-start-category-switch',settleMs:12,keyboardMeasurement:'measured',keyboardBounds:null},{name:'back to rates',slug:'009-back-to-rates',keyboardMeasurement:'measured',keyboardBounds:null}];
fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify({steps}));
const legacy=await reviewRun(dir);
steps[0].contrastHierarchy=contrastHierarchyEvidence(prior.nodes,ready.nodes,prior.size);
steps[1].contrastHierarchy=contrastHierarchyEvidence(ready.nodes,ready.nodes,ready.size);
fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify({steps}));
const bracketed=await reviewRun(dir);
console.log(JSON.stringify({legacy:{coverage:legacy.contrastCoverage,findings:legacy.findings.filter(f=>f.check==='contrast'),summary:legacy.summaryLines},bracketed:{coverage:bracketed.contrastCoverage,findings:bracketed.findings.filter(f=>f.check==='contrast'),summary:bracketed.summaryLines}}));`);
    expect(result.legacy.coverage).toMatchObject({measured:0,eligible:2,unverifiedHierarchies:2});
    expect(result.legacy.findings).toEqual([]);
    expect(result.legacy.summary.join('\n')).toContain('Contrast coverage incomplete: 0/2');
    expect(result.bracketed.coverage).toMatchObject({measured:1,eligible:2,changedHierarchies:1,unverifiedHierarchies:0});
    expect(result.bracketed.findings).toEqual([]);
    expect(result.bracketed.summary.join('\n')).toContain('Contrast coverage incomplete: 1/2');
  } finally {
    fs.rmSync(out,{recursive:true,force:true});
  }
});
