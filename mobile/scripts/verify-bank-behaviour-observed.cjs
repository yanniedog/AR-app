// Genuine retained publication replay; no fixtures fabricated, mocks, or native substitutes.
'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'), ts=require('typescript');
const {createHash}=require('node:crypto'), {gunzipSync}=require('node:zlib');
const root=path.resolve(__dirname,'../src');
require.extensions['.ts']=(module,filename)=>{if(!filename.startsWith(root+path.sep))throw Error('Only checked-in app sources may load');module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},fileName:filename}).outputText,filename);};
const {rankBankBehaviour}=require('../src/data/bankBehaviourRanking.ts');
const {observedBehaviourWindow}=require('../src/data/observedBankBehaviour.ts');
const dir=path.join(__dirname,'../test-support/selected-rate');const {manifest}=JSON.parse(fs.readFileSync(path.join(dir,'28.json'),'utf8'));
function actual(name){const b=fs.readFileSync(path.join(dir,'28-'+name.replace('_','-')+'.json.gz'));assert.equal(b.length,manifest.files[name].bytes);assert.equal(createHash('sha256').update(b).digest('hex'),manifest.files[name].sha256);return JSON.parse(gunzipSync(b));}
const wire=actual('bank_history'),calendar=actual('rba_calendar');assert.equal(wire.eventLedgerComplete,undefined);const data=wire; // Exact wire only: normalization/native cache behavior remains a separate qualification.
const report={runDate:data.run_date,rawEventCount:wire.events.length,normalizationAndNative:'NOT_RUN',sections:{},native:'NOT_RUN'};
for(const section of ['Mortgage','Savings','TD']){
 for(const direction of ['hike','cut'])assert.deepEqual(rankBankBehaviour(data,calendar,section,direction),[]);
 const hike=observedBehaviourWindow(data,calendar,section,'hike'),cut=observedBehaviourWindow(data,calendar,section,'cut');assert.equal(hike.decision,'2026-11-03');assert.equal(hike.through,'2026-11-28');assert.ok(hike.events.length>0);assert.equal(cut.events.length,0);
 for(const e of hike.events){const orig=data.events.filter(v=>v.provider===e.provider&&v.date===e.date&&v.section===e.section);assert.equal(orig.length,1);assert.equal(e.avg_bps,orig[0].avg_bps);assert.equal(e.benefit,(section==='Mortgage'?-1:1)*orig[0].avg_bps);assert.ok(e.days>=0&&e.days<=hike.days);}
 report.sections[section]={providers:hike.providers,events:hike.events.length,availableProviderCount:Object.values(data.banks).filter(s=>s[section]!=null).length,cuts:cut.events.length};
 if(section==='Mortgage'||section==='TD'){const [provider,date,moved,total]=section==='Mortgage'?['SWSbank','2026-11-23',2,10]:['Cairns bank','2026-11-06',2,5];const e=hike.events.find(x=>x.provider===provider&&x.date===date);assert.ok(e);assert.equal(e.avg_bps,0);assert.equal(Math.abs(e.benefit),0);assert.equal(e.moved,moved);assert.equal(e.total,total);assert.equal(e.dir,'mixed');}
 if(section==='Mortgage'){for(const [name,date,bps,moved,total] of [['Bank First','2026-11-25',25,57,137],['Border Bank','2026-11-03',7.5,2,3]]){const e=hike.events.find(v=>v.provider===name&&v.date===date);assert.ok(e);assert.deepEqual([e.avg_bps,e.moved,e.total],[bps,moved,total]);}}
}
console.log(JSON.stringify(report,null,2));
