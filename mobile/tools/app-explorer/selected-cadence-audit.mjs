// Real candidate Android selected-offer movement controls from the exact
// authenticated Nov28 published core; no live bank calls or fabricated rows.
import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';
import { createHash } from 'node:crypto';import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';import { fileURLToPath } from 'node:url';
import { buildShotScript } from './shot-plan.mjs';
import { shotCaptureFlags } from './shot-evidence.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));const out='explorer-out/td-cadence-native';
const [file,source]=process.argv.slice(2);assert.match(source||'',/^[0-9a-f]{40}$/);assert.ok(file);
const compressed=fs.readFileSync(file);assert.equal(compressed.length,631515);assert.equal(createHash('sha256').update(compressed).digest('hex'),'5b24f9c481f09bfe59071d96edcc2065f6686c967e99a27aca7bd9b544e1018e');
const core=JSON.parse(gunzipSync(compressed,{maxOutputLength:32*1024*1024}));assert.equal(core.run_date,'2026-11-28');
const keys=['BCU Bank|133|TERM_DEPOSITS|55 Term Deposit - 6M Mthly','BCU Bank|102|TERM_DEPOSITS|6 Month Term Deposit'];
const rows=keys.map(key=>{const hits=core.sections.TD.rates.filter(row=>row.product_key===key&&row.rate_index===1);assert.equal(hits.length,1);return hits[0];});
for(const row of rows){assert.equal(row.term,'P6M');assert.equal(row.interest_payment,'at_maturity');assert.equal(row.rate,'0.0545');}
fs.mkdirSync(out,{recursive:true});const script=[{launch:true}];for(const [index,row] of rows.entries()){script.push({open:'/product/'+encodeURIComponent(row.product_key)+'?ri='+row.rate_index},{waitFor:{text:'5.45%'},timeout:20000,name:index===0?'contradictory-bcu':'actual-maturity-bcu'});}
const settingsShots=JSON.parse(fs.readFileSync(path.join(here,'shots.json'))).filter(shot=>shot.name==='settings-optional-reporting');
assert.equal(settingsShots.length,1);const settingsShot=settingsShots[0];assert.equal(settingsShot.visibleText,'Paused');
script.push(...buildShotScript(settingsShots).slice(1));
const journey=path.join(out,'journey.json');fs.writeFileSync(journey,JSON.stringify(script));execFileSync('node',[path.join(here,'driver.mjs'),'--mode','script','--script',journey,'--out',out],{stdio:'inherit'});
const report=JSON.parse(fs.readFileSync(path.join(out,'report.json')));assert.equal(report.freshness?.shown,core.run_date);assert.equal(report.driverErrors,0);
const capture=(name,row)=>{const step=report.steps.find(s=>s.name===name);assert.ok(step?.alive&&!step.error);const {nodes}=JSON.parse(fs.readFileSync(path.join(out,'ui',step.slug+'.nodes.json')));const visible=nodes.filter(n=>n.pkg==='com.eyex.australianrates'&&n.bounds[2]>n.bounds[0]&&n.bounds[3]>n.bounds[1]);const suffix=JSON.stringify(['TD',row.product_key,row.rate_index]).slice(1);assert.ok(visible.some(n=>n.text===row.product_name));assert.ok(visible.some(n=>n.text==='5.45%'&&(n.id==='selected-offer-rate'||(n.id.startsWith('["rate-evidence",')&&n.id.endsWith(','+suffix)))));return visible.flatMap(n=>[n.text,n.desc]).filter(Boolean);};
const conflict=capture('contradictory-bcu',rows[0]);assert.ok(!conflict.some(label=>/[↑↓].*bps/i.test(label)),'Contradictory BCU offer showed a movement badge');
const maturity=capture('actual-maturity-bcu',rows[1]);assert.ok(maturity.some(label=>/↑\s*15\s*bps/i.test(label)&&label.includes('5.30%')&&label.includes('5.45%')),'Actual BCU maturity control lost its genuine +15bp movement');
const settingsStep=report.steps.find(s=>s.name===settingsShot.name);assert.ok(settingsStep?.alive&&!settingsStep.error);
const settingsCapture=JSON.parse(fs.readFileSync(path.join(out,'ui',settingsStep.slug+'.nodes.json')));
assert.deepEqual(shotCaptureFlags(settingsShot,settingsCapture),[],'Actual paused reporting text was not visible');
fs.writeFileSync(path.join(out,'verified.json'),JSON.stringify({source,publication:core.run_date,contradictory_bcu_badge_absent:true,actual_maturity_bcu_badge_retained:true,paused_reporting_visible:true}));
