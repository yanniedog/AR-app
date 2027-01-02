
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
const require=createRequire(import.meta.url);
const path = require('path'), fs = require('fs'), assert = require('node:assert/strict');
const zlib = require('node:zlib'), crypto = require('node:crypto'), Module = require('node:module');
const mode = 'candidate';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'), src = path.join(root,'src/data');
const deps = path.join(root,'node_modules');
const ts = require(path.join(deps,'typescript'));
const lock = JSON.parse(fs.readFileSync(path.join(root,'package-lock.json')));
for(const dependency of ['typescript','@noble/hashes','fflate']) {
 const pinned=lock.packages['node_modules/'+dependency].version;
 const installed=JSON.parse(fs.readFileSync(path.join(deps,dependency,'package.json'))).version;
 assert.equal(pinned,installed,dependency+' exact dependency');
}
let tsLoads = 0;
Module._extensions['.ts'] = (mod, filename) => {
 let actual=filename;
 const source=fs.readFileSync(actual,'utf8');
 const out=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true,resolveJsonModule:true}, fileName:filename,reportDiagnostics:true});
 if(out.diagnostics?.some(x=>x.category===ts.DiagnosticCategory.Error)) throw Error(ts.formatDiagnosticsWithColorAndContext(out.diagnostics,{getCurrentDirectory:()=>root,getCanonicalFileName:f=>f,getNewLine:()=>'\n'}));
 tsLoads++;
 mod._compile(out.outputText,filename);
};
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file,'utf8'));
const digest = value => sha256(JSON.stringify(value));
const snapshotPath = path.join(src,'historicalBankRateReady.snapshot.json'), snapshot = read(snapshotPath);
const raw = zlib.gunzipSync(Buffer.from(snapshot.gzip_base64,'base64'));
assert.equal(raw.length,snapshot.bytes);
assert.equal(sha256(raw),snapshot.sha256);
const ready=JSON.parse(raw);
const laterPath=path.join(root,'test-support/selected-rate/28-dates-index.json'), laterRaw=read(laterPath);
const datesModule=require(path.join(src,'datesIndex.ts')), model=require(path.join(src,'productHistoryModel.ts')),
  catalogues=require(path.join(src,'historicalBankRateCatalogue.ts')), productCatalogue=require(path.join(src,'productHistoryCatalogue.ts')), identities=require(path.join(src,'historyIdentity.ts'));
test('real retained product-history capacity and recursive rejection',async () => {
 const oldIndex=datesModule.parseDatesIndex(snapshot.source_index), laterIndex=datesModule.parseDatesIndex(laterRaw);
 assert(oldIndex); assert(laterIndex); assert.equal(oldIndex.latest_date,snapshot.run_date);
 const prepared=catalogues.prepareHistoricalBankRateReady(ready); assert(prepared,'exact actual production archive is accepted');
 const selected=catalogues.selectHistoricalCatalogueDates(prepared,new Set(Object.keys(ready.sources)),null,oldIndex);
 const merged=productCatalogue.productCatalogueIndex(selected,laterIndex);
 assert(merged); assert.equal(merged.dates.length,new Set([...oldIndex.dates,...laterIndex.dates]).size);
 assert.equal(merged.dates.at(-1),laterIndex.latest_date);
 for(const [date,head] of Object.entries(oldIndex.revision_heads??{})) assert.deepEqual(merged.revision_heads[date],head);
 for(const [date,head] of Object.entries(laterIndex.revision_heads??{})) assert.deepEqual(merged.revision_heads[date],head);
 assert.equal(productCatalogue.productCatalogueIndex(selected,laterIndex),merged,'immutable merged-index cache stable');
 const dates=productCatalogue.productCatalogueDates(selected);
 assert.deepEqual(dates,ready.run_dates);
 const maps=await productCatalogue.productRatesFromHistoricalCatalogue(selected,merged,dates,()=>true,async()=>{});
 assert(maps.size>0);
 const keys=new Set([...maps.values()].flatMap(r=>[...r.keys()]));
 const built=model.buildProductHistoryFromRates(maps,keys,dates,snapshot.run_date,null,snapshot.core_sha256);
 assert.equal(built.run_dates.length,dates.length);
 assert(Object.keys(built.products).length>0);
 const srcIds=Object.fromEntries([...maps.keys()].map(date=>[date,productCatalogue.readyProductHistoryIdentity(selected,merged,date)]).filter(pair=>!!pair[1]));
 built.source_identities=srcIds;
 built.revision_high_water=identities.historicalRevisionHighWater(srcIds,Object.fromEntries(Object.keys(laterIndex.revision_heads).map(day=>[day,identities.historicalSourceIdentity(laterIndex,day)])));
 assert(Object.keys(built.revision_high_water).includes(laterIndex.latest_date),'actual later barriers retained outside render date axis');
 const keepDigest=digest(built);
 const round=model.normalizeProductHistoryPayload(JSON.parse(JSON.stringify(built)));
 assert(round); assert.deepEqual(round.revision_high_water,built.revision_high_water);
 assert.deepEqual(round.products,built.products);
 assert.deepEqual(round.run_dates,built.run_dates);
 const rebuilt=await model.buildProductHistoryFromRatesAsync([maps,keys,dates,snapshot.run_date,round,snapshot.core_sha256],async()=>{});
 assert.deepEqual(rebuilt.products,built.products);
 assert.equal(digest(built),keepDigest,'source cache is unchanged by build and normalization');
 const cells=dates.length*Object.keys(built.products).length;
 let policy = null;
 if(mode==='candidate'){
   const h=require(path.join(src,'historyCapacity.ts'));
   h.assertHistoryDateCapacity(dates);
   h.assertHistoryReceiptCapacity(Object.keys(oldIndex.revision_heads),Object.keys(laterIndex.revision_heads));
   h.assertProductHistoryCapacity(built);
   h.assertProductMatrixCapacity(dates.length,Object.keys(built.products).length);
   assert.equal(h.HISTORY_CAPACITY.days,5000); assert.equal(h.HISTORY_CAPACITY.products,100000); assert.equal(h.HISTORY_CAPACITY.cells,10000000);
   // Exercise the exact generic boundary predicate using actual counts and a
   // deliberately reduced *test threshold*, not fabricated dates/observations.
   const actualCounts=[dates.length,Object.keys(merged.revision_heads).length,Object.keys(built.products).length,cells];
   for(const n of actualCounts) {
     h.assertCapacityCount(n,n,'real evidence boundary');
     assert.throws(()=>h.assertCapacityCount(n,n-1,'real evidence boundary'),h.HistoryCapacityError);
   }
   assert.equal(digest(built),keepDigest);
   // Deliberately lower test thresholds only, with original real receipts and
   // observations exactly unchanged. Exercise real parser, projection, recursive
   // shared budget and model paths, not merely the generic predicate.
   const limits={...h.HISTORY_CAPACITY};
   const actualManifestPath=path.join(root,'test-support/selected-rate/28.json');
   const actualManifest=read(actualManifestPath).manifest;
   const receiptModule=require(path.join(src,'historyDatesIndex.ts'));
   const retention=require(path.join(src,'historicalBankRateReadyRetention.ts'));
   const genuineReceipt=receiptModule.parseHistoryDatesIndex(laterRaw,actualManifest,true);
   assert.deepEqual(genuineReceipt,laterIndex);
   const bounded=receiptModule.selectBoundedReadyHistoryReceipts([oldIndex,laterIndex],genuineReceipt.revision_heads,[],snapshot.run_date);
   assert.deepEqual(Object.fromEntries([...bounded.heads].sort(([a],[b])=>a.localeCompare(b))),merged.revision_heads);
   assert.equal(bounded.selectedDates.size,merged.dates.length);
   assert.equal(bounded.conflicts.size,0);
   // Encode only the genuine retained revision heads in the supported receipt
   // format. No invented observations or fake network/file system.
   const retentionText=await retention.encodeRetainedReadyHistory({schema_version:1,ready:null,heads:genuineReceipt.revision_heads,conflicts:[]},async()=>{});
   const retained=await retention.decodeRetainedReadyHistory(retentionText,async()=>{},true);
   assert.deepEqual(retained.heads,genuineReceipt.revision_heads);
   let strictReceiptChecks=5;
   const priorRetentionText=await retention.encodeRetainedReadyHistory({schema_version:1,ready:null,heads:oldIndex.revision_heads,conflicts:[]},async()=>{});
   assert.deepEqual((await retention.decodeRetainedReadyHistory(priorRetentionText,async()=>{},true)).heads,oldIndex.revision_heads);
   // The next strict read is uncached, exercising wire metadata validation.
   strictReceiptChecks++;
   try {
     h.HISTORY_CAPACITY.days=merged.dates.length-1;
     assert.throws(()=>receiptModule.selectBoundedReadyHistoryReceipts([oldIndex,laterIndex],genuineReceipt.revision_heads,[],snapshot.run_date),h.HistoryCapacityError);
     strictReceiptChecks++;
     h.HISTORY_CAPACITY.days=1;
     assert.throws(()=>receiptModule.parseHistoryDatesIndex(laterRaw,actualManifest,true),h.HistoryCapacityError);
     assert.equal(receiptModule.parseHistoryDatesIndex(laterRaw,actualManifest),null);
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(retentionText,async()=>{},true),h.HistoryCapacityError);
     assert.equal(await retention.decodeRetainedReadyHistory(retentionText,async()=>{}),null);
     strictReceiptChecks+=4;
   } finally { Object.assign(h.HISTORY_CAPACITY,limits); }
   assert.equal(receiptModule.parseHistoryDatesIndex(snapshot.gzip_base64,actualManifest,true),null);
   assert.equal(await retention.decodeRetainedReadyHistory(snapshot.gzip_base64,async()=>{},true),null);
   assert.deepEqual(receiptModule.parseHistoryDatesIndex(laterRaw,actualManifest,true),laterIndex);
   assert.deepEqual((await retention.decodeRetainedReadyHistory(retentionText,async()=>{},true)).heads,genuineReceipt.revision_heads);
   strictReceiptChecks+=4;
   try {
     h.HISTORY_CAPACITY.days=1;
     // And cached decode must also reject the original genuine two-date receipt.
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(retentionText,async()=>{},true),h.HistoryCapacityError);
     strictReceiptChecks++;
   } finally { Object.assign(h.HISTORY_CAPACITY,limits); }

   const unchanged=digest(round), oldReceiptDigest=digest(snapshot.source_index), laterDigest=digest(laterRaw);
   let policyChecks=0;
   try {
     h.HISTORY_CAPACITY.days=oldIndex.dates.length-1;
     assert.throws(()=>datesModule.parseDatesIndex(snapshot.source_index),h.HistoryCapacityError); policyChecks++;
     h.HISTORY_CAPACITY.days=limits.days;
     assert.equal(datesModule.parseDatesIndex(snapshot.gzip_base64),null); policyChecks++;
     const split=new Set(Object.keys(ready.sources).filter((_,i)=>i%2===0));
     const fallback=catalogues.selectHistoricalCatalogueDates(prepared,new Set(Object.keys(ready.sources).filter(day=>!split.has(day))),null,oldIndex);
     const recursive=catalogues.selectHistoricalCatalogueDates(prepared,split,fallback,oldIndex);
     const recursiveMaps=await productCatalogue.productRatesFromHistoricalCatalogue(recursive,merged,dates,()=>true,async()=>{});
     assert.equal(recursiveMaps.size,maps.size);
     for(const [day,rates] of maps) assert.deepEqual(recursiveMaps.get(day),rates);
     policyChecks++;
     h.HISTORY_CAPACITY.cells=cells-1;
     await assert.rejects(()=>productCatalogue.productRatesFromHistoricalCatalogue(recursive,merged,dates,()=>true,async()=>{}),h.HistoryCapacityError); policyChecks++;
     h.HISTORY_CAPACITY.cells=limits.cells;
     h.HISTORY_CAPACITY.products=keys.size-1;
     assert.throws(()=>model.buildProductHistoryFromRates(maps,keys,dates,snapshot.run_date,null,snapshot.core_sha256),h.HistoryCapacityError); policyChecks++;
     assert.throws(()=>model.normalizeProductHistoryPayload(round),h.HistoryCapacityError); policyChecks++;
     h.HISTORY_CAPACITY.products=limits.products;
     const coreRoot=path.join(root,'__fixtures__');
     const cores=['public-2026-09-11','public-2026-12-11'].map(name=>JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(coreRoot,name,'core.json.gz')))));
     const coreDates=cores.map(core=>core.run_date), byDay=new Map(cores.map(core=>[core.run_date,core]));
     const coreUnion=new Set(cores.flatMap(core=>[...model.productKeysForCore(core)]));
     const coreBuild=model.buildProductHistoryFromCores(byDay,coreDates,coreDates.at(-1),null);
     assert(coreBuild.run_dates.length>=coreDates.length);
     h.HISTORY_CAPACITY.products=coreUnion.size-1;
     assert.throws(()=>model.buildProductHistoryFromCores(byDay,coreDates,coreDates.at(-1),null),h.HistoryCapacityError); policyChecks++;
     h.HISTORY_CAPACITY.products=limits.products;
     const budget=new h.ProductHistoryBudget(dates.length);
     for(const k of Object.keys(round.products)) budget.reserveKey(k);
     h.HISTORY_CAPACITY.cells=cells-1;
     assert.throws(()=>h.assertProductMatrixCapacity(dates.length,Object.keys(round.products).length),h.HistoryCapacityError); policyChecks++;
   } finally { Object.assign(h.HISTORY_CAPACITY,limits); }
   assert.equal(digest(round),unchanged); assert.equal(digest(snapshot.source_index),oldReceiptDigest); assert.equal(digest(laterRaw),laterDigest);
   const wire=require(path.join(src,'historicalBankRateReadyWire.ts'));
   const catWire=require(path.join(src,'historicalBankRateCatalogueWire.ts'));
   const acceptance=require(path.join(src,'historicalBankRateReadyAcceptance.ts'));
   const dayMask=Object.keys(ready.sources).filter(day=>ready.sources[day].kind==='published_core'&&!ready.unavailable_dates[day]);
   const realInputs=[{ready,acceptedDates:dayMask.filter((_,i)=>i%2===0)},{ready,acceptedDates:dayMask.filter((_,i)=>i%2===1)}];
   const compact=await retention.compactPublicReadyHistory(realInputs,async()=>{});
   assert(compact); const compactDigest=digest(compact);
   const fullHeads=Object.fromEntries(dayMask.map(day=>[day,oldIndex.revision_heads[day]]));
   const fullText=await retention.encodeRetainedReadyHistory({schema_version:1,ready:compact,heads:fullHeads,conflicts:[]},async()=>{});
   const trueBaseline=await retention.decodeRetainedReadyHistory(fullText,async()=>{},true);
   assert.deepEqual(trueBaseline.ready,compact); assert.deepEqual(trueBaseline.heads,fullHeads);
   let readyCapacityChecks=2;
   const measured={products:Object.values(compact.products).reduce((n,rows)=>n+rows.length,0),
     cohorts:Object.values(compact.sections).reduce((n,rows)=>n+rows.length,0),
     events:Object.values(compact.sections).flat().reduce((n,row)=>n+row[5].length,0),
     changes:Object.values(compact.sections).flat().reduce((n,row)=>n+row[5].reduce((k,event)=>k+event[1].length,0),0),
     days:compact.run_dates.length,
     cells:Object.values(compact.products).flat().reduce((n,row)=>n+row[1].reduce((k,span)=>k+span[1],0),0)};
   assert.equal(measured.products,3175);
   for(const [dim,n] of Object.entries(measured)){
     const saved=wire.READY_HISTORY_LIMITS[dim];
     try{
       wire.READY_HISTORY_LIMITS[dim]=n-1;
       assert.throws(()=>acceptance.assertReadyHistoryCapacity(compact),h.HistoryCapacityError);
       readyCapacityChecks++;
     }finally{wire.READY_HISTORY_LIMITS[dim]=saved;}
   }
   const savedProducts=wire.READY_HISTORY_LIMITS.products;
   try {
     wire.READY_HISTORY_LIMITS.products=measured.products-1;
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(fullText,async()=>{},true),h.HistoryCapacityError); readyCapacityChecks++;
     // Discarding memo via another genuine receipt exercises uncached decode.
     await retention.decodeRetainedReadyHistory(retentionText,async()=>{},true);
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(fullText,async()=>{},true),h.HistoryCapacityError); readyCapacityChecks++;
     await assert.rejects(()=>retention.compactPublicReadyHistory(realInputs,async()=>{}),h.HistoryCapacityError); readyCapacityChecks++;
   }finally{wire.READY_HISTORY_LIMITS.products=savedProducts;}
   assert.deepEqual((await retention.decodeRetainedReadyHistory(fullText,async()=>{},true)).ready,compact); readyCapacityChecks++;
   assert.equal(digest(compact),compactDigest); readyCapacityChecks++;
   const savedAxis=catWire.HISTORICAL_CATALOGUE_LIMITS.days;
   try{
     catWire.HISTORICAL_CATALOGUE_LIMITS.days=ready.run_dates.length-1;
     assert.throws(()=>catalogues.prepareHistoricalBankRateReadySources([{ready,acceptedDates:dayMask}]),h.HistoryCapacityError); readyCapacityChecks++;
     assert.throws(()=>catalogues.prepareHistoricalBankRateReady(ready),h.HistoryCapacityError); readyCapacityChecks++;
   }finally{catWire.HISTORICAL_CATALOGUE_LIMITS.days=savedAxis;}
   assert(catalogues.prepareHistoricalBankRateReadySources([{ready,acceptedDates:dayMask}])); readyCapacityChecks++;
   // Change only compiler acceptance policy for the original genuine archive.
   // Unknown compiler preserves heads without adopting values, unlike capacity.
   const compilerSha=compact.compiler_sha256;
   assert(acceptance.ACCEPTED_READY_COMPILERS.has(compilerSha));
   try{
     acceptance.ACCEPTED_READY_COMPILERS.delete(compilerSha);
     await retention.decodeRetainedReadyHistory(retentionText,async()=>{},true);
     const migration=await retention.decodeRetainedReadyHistory(fullText,async()=>{},true);
     assert.equal(migration.ready,null); assert.deepEqual(migration.heads,fullHeads); readyCapacityChecks+=2;
   }finally{acceptance.ACCEPTED_READY_COMPILERS.add(compilerSha);}
   await retention.decodeRetainedReadyHistory(retentionText,async()=>{},true);
   assert.deepEqual((await retention.decodeRetainedReadyHistory(fullText,async()=>{},true)).ready,compact); readyCapacityChecks++;
   const readySyncText=fs.readFileSync(path.join(src,'historicalBankRateReadySync.ts'),'utf8');
   const legacyText=fs.readFileSync(path.join(src,'historicalBankRateLegacyCompatibility.ts'),'utf8');
   const planText=readySyncText.slice(readySyncText.indexOf('export async function planReadyBankRateHistory'),readySyncText.indexOf('export async function commitReadyBankRateHistory'));
   assert(!/\b(?:clearHistoricalBankRateCatalogue|installPreparedHistoricalBankRateCatalogue|writeRetainedReadyHistory)[.?]*(?:\(|\?\.)/.test(planText));
   assert(planText.includes('for (const day of ready.run_dates) reserve(calendarBudget, day)'));
   assert(legacyText.indexOf('planReadyBankRateHistory(core')<legacyText.indexOf('assertHistoryDateCapacity([...dateBudget]);',legacyText.indexOf('planReadyBankRateHistory(core')));
   assert(legacyText.lastIndexOf('assertHistoryDateCapacity([...dateBudget]);')<legacyText.lastIndexOf('commitReadyBankRateHistory(core'));
   assert(legacyText.lastIndexOf('selectHistoricalCatalogueDates(primary')<legacyText.lastIndexOf('commitReadyBankRateHistory(core'));
   readyCapacityChecks+=5;
   // Exact genuine Sept26 envelope: cold/warm/in-flight and both retained
   // wire variants, compare actual immutable metadata at lowered policy only.
   const bundlePath=path.join(src,'bundledHistoricalBankRateReady.ts');
   const tick=async()=>{};
   const byteCap=wire.READY_HISTORY_LIMITS.decodedBytes, encodedCap=retention.READY_ARCHIVE_ENVELOPE_LIMITS.encodedChars;
   const legacyByteCap=retention.LEGACY_READY_RETENTION_LIMITS.decodedBytes;
   const archiveBytes=snapshot.bytes, archiveEncoded=snapshot.gzip_base64.length;
   assert.equal(archiveBytes,2617759);
   const original=await retention.decodeReadyHistoryArchive(snapshot,{yieldControl:tick});
   assert.deepEqual(original,ready);
   const originalText=await retention.encodeRetainedReadyHistory({schema_version:1,ready:original,heads:fullHeads,conflicts:[]},tick);
   assert.equal(JSON.parse(originalText).ready.bytes,archiveBytes);
   assert.equal(JSON.parse(originalText).ready.gzip_base64,snapshot.gzip_base64);
   const codec=require(path.join(src,'historicalBankRateCatalogueCompression.ts'));
   const legacyArchive=await codec.compressCatalogueAsync({schema_version:1,ready:original,heads:fullHeads,conflicts:[]},{yieldControl:tick});
   const legacyArchiveText=JSON.stringify(legacyArchive);
   const guard=retention.captureReadyArchiveCapacityGuard(snapshot);
   let archiveCapacityChecks=4;
   try{
     wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes;
     assert.deepEqual(await retention.decodeReadyHistoryArchive(snapshot,{yieldControl:tick}),ready); archiveCapacityChecks++;
     delete require.cache[bundlePath];
     const warmBundle=require(bundlePath);
     const warm=await warmBundle.getBundledHistoricalBankRateReady({yieldControl:tick});
     assert.deepEqual(warm,ready); archiveCapacityChecks++;
     const memo=await retention.decodeRetainedReadyHistory(originalText,tick,true);
     assert.deepEqual(memo.ready,ready); archiveCapacityChecks++;
     wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes-1;
     assert.throws(guard,h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>retention.decodeReadyHistoryArchive(snapshot,{yieldControl:tick}),h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>warmBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(originalText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>retention.encodeRetainedReadyHistory({schema_version:1,ready:original,heads:fullHeads,conflicts:[]},tick),h.HistoryCapacityError); archiveCapacityChecks++;
     assert.equal(await retention.decodeRetainedReadyHistory(originalText,tick),null); archiveCapacityChecks++;
     await retention.decodeRetainedReadyHistory(retentionText,tick,true);
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(originalText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     delete require.cache[bundlePath];
     const coldBundle=require(bundlePath);
     await assert.rejects(()=>coldBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),h.HistoryCapacityError); archiveCapacityChecks++;
     wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes;
     assert.deepEqual(await coldBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),ready); archiveCapacityChecks++;
     const restored=await retention.decodeRetainedReadyHistory(originalText,tick,true);
     assert.deepEqual(restored.ready,ready); assert.deepEqual(restored.heads,fullHeads); archiveCapacityChecks+=2;
     // Real decompression starts at its exact permitted byte count, a
     // concurrent caller arrives at a lower comparison ceiling.
     delete require.cache[bundlePath];
     const concurrentBundle=require(bundlePath);
     const inflight=concurrentBundle.getBundledHistoricalBankRateReady({yieldControl:()=>new Promise(resolve=>setImmediate(resolve))});
     wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes-1;
     await Promise.all([
       assert.rejects(inflight,h.HistoryCapacityError),
       assert.rejects(()=>concurrentBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),h.HistoryCapacityError),
     ]); archiveCapacityChecks+=2;
     wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes;
     assert.deepEqual(await concurrentBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),ready); archiveCapacityChecks++;
     // Lower only encoded comparison limit with the same real gzip bytes.
     retention.READY_ARCHIVE_ENVELOPE_LIMITS.encodedChars=archiveEncoded;
     guard(); archiveCapacityChecks++;
     retention.READY_ARCHIVE_ENVELOPE_LIMITS.encodedChars=archiveEncoded-1;
     assert.throws(guard,h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>retention.decodeReadyHistoryArchive(snapshot,{yieldControl:tick}),h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>concurrentBundle.getBundledHistoricalBankRateReady({yieldControl:tick}),h.HistoryCapacityError); archiveCapacityChecks++;
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(originalText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     retention.READY_ARCHIVE_ENVELOPE_LIMITS.encodedChars=encodedCap;
     // Legacy V1 outer metadata retains the same exact genuine observations.
     retention.LEGACY_READY_RETENTION_LIMITS.decodedBytes=legacyArchive.bytes;
     const legacyMemo=await retention.decodeRetainedReadyHistory(legacyArchiveText,tick,true);
     assert.deepEqual(legacyMemo.ready,ready); assert.deepEqual(legacyMemo.heads,fullHeads); archiveCapacityChecks+=2;
     retention.LEGACY_READY_RETENTION_LIMITS.decodedBytes=legacyArchive.bytes-1;
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(legacyArchiveText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     assert.equal(await retention.decodeRetainedReadyHistory(legacyArchiveText,tick),null); archiveCapacityChecks++;
     await retention.decodeRetainedReadyHistory(retentionText,tick,true);
     await assert.rejects(()=>retention.decodeRetainedReadyHistory(legacyArchiveText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     retention.LEGACY_READY_RETENTION_LIMITS.decodedBytes=legacyArchive.bytes;
     assert.deepEqual((await retention.decodeRetainedReadyHistory(legacyArchiveText,tick,true)).ready,ready); archiveCapacityChecks++;
     // Even a genuine head-only unknown-compiler migration retains the byte
     // receipt; it must not hide the original oversized decoded envelope.
     acceptance.ACCEPTED_READY_COMPILERS.delete(ready.compiler_sha256);
     try{
       await retention.decodeRetainedReadyHistory(retentionText,tick,true);
       const unavailable=await retention.decodeRetainedReadyHistory(originalText,tick,true);
       assert.equal(unavailable.ready,null); assert.deepEqual(unavailable.heads,fullHeads); archiveCapacityChecks+=2;
       wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes-1;
       await assert.rejects(()=>retention.decodeRetainedReadyHistory(originalText,tick,true),h.HistoryCapacityError); archiveCapacityChecks++;
     }finally{acceptance.ACCEPTED_READY_COMPILERS.add(ready.compiler_sha256);wire.READY_HISTORY_LIMITS.decodedBytes=archiveBytes;}
     // Genuine non-envelope source text remains ordinary malformed/null.
     assert.equal(await retention.decodeReadyHistoryArchive(snapshot.gzip_base64,{yieldControl:tick}),null); archiveCapacityChecks++;
     await retention.decodeRetainedReadyHistory(retentionText,tick,true);
     const final=await retention.decodeRetainedReadyHistory(originalText,tick,true);
     assert.deepEqual(final.ready,ready); assert.deepEqual(final.heads,fullHeads); archiveCapacityChecks+=2;
   }finally{
     wire.READY_HISTORY_LIMITS.decodedBytes=byteCap;
     retention.READY_ARCHIVE_ENVELOPE_LIMITS.encodedChars=encodedCap;
     retention.LEGACY_READY_RETENTION_LIMITS.decodedBytes=legacyByteCap;
   }
   // The detached release is ARE2 ciphertext; no clear-inner transport proof.
   // Inspect the authenticated call boundary and memo ordering, not a fake run.
   const detachedSource=fs.readFileSync(path.join(src,'detachedHistoricalBankRateReady.ts'),'utf8');
   const loaderSource=fs.readFileSync(path.join(src,'detachedHistoricalHistoryLoader.ts'),'utf8');
   assert(detachedSource.includes('captureInnerCapacity: captureReadyArchiveCapacityGuard')); archiveCapacityChecks++;
   assert(detachedSource.includes('await decodeReadyHistoryArchive(inner')); archiveCapacityChecks++;
   const detachedWireSource=fs.readFileSync(path.join(src,'detachedHistoricalBankRateCatalogueWire.ts'),'utf8');
   assert(loaderSource.indexOf('const inner = validateDetachedHistoricalCatalogueEnvelope(')<loaderSource.indexOf('checkCapacity = config.captureInnerCapacity?.(archive)')); archiveCapacityChecks++;
   assert(detachedWireSource.indexOf('value.run_date !== manifest.run_date')<detachedWireSource.indexOf('checkBoundCapacity?.(bound)')); archiveCapacityChecks++;
   assert(detachedWireSource.indexOf('checkBoundCapacity?.(bound)')<detachedWireSource.indexOf('if (bound.bytes > INNER_DECODED')); archiveCapacityChecks++;
   assert(loaderSource.indexOf('preparedAsset.checkCapacity?.()')<loaderSource.indexOf('return preparedAsset.catalogue')); archiveCapacityChecks++;
   assert(loaderSource.indexOf('load.checkCapacity?.();',loaderSource.indexOf("work.stage('Saving verified asset cache')"))<loaderSource.indexOf('await cache.writeDetachedBankRateHistoryAsset')); archiveCapacityChecks++;
   policy={actualCounts,limits:h.HISTORY_CAPACITY,exactBoundaryPredicateChecks:actualCounts.length*2,actualPathChecks:policyChecks,strictReceiptChecks,readyCapacityChecks,archiveCapacityChecks,archiveBytes,archiveEncoded,legacyArchiveBytes:legacyArchive.bytes,measuredCompactDimensions:measured,compactDigest,compactReceiptSHA:sha256(Buffer.from(fullText)),actualManifestSHA:sha256(fs.readFileSync(actualManifestPath)),retainedReceiptSHA:sha256(Buffer.from(retentionText)),productionOvercapacityWitness:false};
 }
 const result={mode,tsLoads,sourceSnapshotSHA:sha256(fs.readFileSync(snapshotPath)),rawArchiveSHA:sha256(raw),laterIndexSHA:sha256(fs.readFileSync(laterPath)),oldIndexDates:oldIndex.dates.length,laterIndexDates:laterIndex.dates.length,mergedDates:merged.dates.length,mergedHeads:Object.keys(merged.revision_heads).length,mergedDigest:digest(merged),archiveDates:dates.length,observedDates:maps.size,products:Object.keys(built.products).length,matrixCells:cells,renderAxisDigest:digest(built.run_dates),valuesDigest:digest(built.products),sourceIdentityDigest:digest(srcIds),highWaterDigest:digest(built.revision_high_water),highWaterCount:Object.keys(built.revision_high_water).length,normalizedDigest:digest(round),policy};
 console.log(JSON.stringify(result));
});
