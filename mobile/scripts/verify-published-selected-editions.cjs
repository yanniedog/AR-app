// Genuine published-date matcher replay: actual decoded Nov27 cache and exact
// authenticated Nov28 public bytes. No test renderer, synthetic rows, or fake identity.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const {createHash}=require('node:crypto');const {gunzipSync}=require('node:zlib');const ts=require('typescript');
const sourceRoot=path.resolve(__dirname,'../src');
require.extensions['.ts']=(module,filename)=>{if(!filename.startsWith(sourceRoot+path.sep))throw new Error('Only actual app source');module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022},fileName:filename}).outputText,filename);};
const {normalizePublishedCore}=require('../src/data/publishedLoadingCorrections.ts');
const {bindVerifiedDetails}=require('../src/data/detailsIdentity.ts');
const {assertRevisionManifest}=require('../src/data/payloadRevision.ts');
const {payloadBundleIdentity}=require('../src/data/payloadBundleIdentity.ts');
const {historicalSourceIdentity}=require('../src/data/historyIdentity.ts');
const {scopedRateConditions}=require('../src/data/rateConditions.ts');
const {buildSelectedRateEdition,buildSelectedRateEditionCooperatively,previousRateEditionForRefresh,validSelectedRateEdition,selectedRateChange,selectedRateMetricForRankedValue,verifiedTdPaymentCadenceConflict}=require('../src/data/selectedRateChange.ts');
const {exactRateMove}=require('../src/data/exactRateMove.ts');
const {knownPublishedTdPaymentConflict}=require('../src/data/tdPaymentCadenceConflict.ts');
const {effectiveRate,toFraction}=require('../src/data/rateNumbers.ts');
const {collectExternalAuditLinks,FIXED_EXTERNAL_AUDIT_LINKS}=require('../src/lib/externalLinkInventory.ts');
const {trustedExternalUrl}=require('../src/lib/trustedExternalUrl.ts');
const {yieldToUi}=require('../src/lib/yieldToUi.ts');
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=(p,limit)=>{const bytes=fs.statSync(p).size;if(bytes<=0||bytes>limit)throw new Error('Actual input outside bounded size');return fs.readFileSync(p);};
const json=b=>JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(b));
const priorDate='2026-11-27', currentDate='2026-11-28', repo='yanniedog/AR-local';
function verifyManifest(manifest,index,date){const head=index.revision_heads[date];assert.equal(hash(JSON.stringify(manifest)),head.manifest_sha256);assertRevisionManifest(manifest,head,date,repo);assert.equal(payloadBundleIdentity(manifest),head.bundle_sha256);}
function context(rawCore,rawDetails,manifest){assert.equal(rawCore.run_date,manifest.run_date);assert.equal(rawDetails.run_date,manifest.run_date);const normalized=normalizePublishedCore(rawCore,{coreSha256:manifest.files.core.sha256});return {core:normalized.core,coreIntegrity:normalized.integrity,details:bindVerifiedDetails(rawDetails,manifest.files.details.sha256),manifest};}
function exactCurrent(directory,manifest,role){const a=manifest.files[role],bytes=read(path.join(directory,a.name),6*1024*1024);assert.equal(bytes.length,a.bytes);assert.equal(hash(bytes),a.sha256);return json(gunzipSync(bytes,{maxOutputLength:192*1024*1024}));}
async function main(){
 const [priorDir,currentDir]=process.argv.slice(2);if(!priorDir||!currentDir||process.argv.length!==4)throw new Error('Actual prior cache and current published asset directory required');
 const index=json(read(path.resolve(__dirname,'../test-support/selected-rate/28-dates-index.json'),4*1024*1024));assert.equal(index.latest_date,currentDate);assert.deepEqual(index.dates.slice(-2),[priorDate,currentDate]);
 const currentManifest=json(read(path.resolve(__dirname,'../test-support/selected-rate/28.json'),4*1024*1024)).manifest;verifyManifest(currentManifest,index,currentDate);
 const bundleBytes=read(path.join(priorDir,'payload/core-bundle.json'),32*1024*1024);assert.equal(hash(bundleBytes),'70c2b4eb9b90e9d71bb2a4f47c262c816a8438234e4459c0b5ec22ad8f04ca67');
 const {core,meta}=json(bundleBytes);verifyManifest(meta.manifest,index,priorDate);assert.equal(meta.coreSha,meta.manifest.files.core.sha256);assert.equal(meta.detailsSha,meta.manifest.files.details.sha256);
 const detailFile=path.join(priorDir,'payload',`details.json.${meta.detailsSha}`);const detailBytes=read(detailFile,64*1024*1024);const side=json(read(detailFile+'.verified',1024));assert.equal(hash(detailBytes),'a642a68ec03f8e405329c3bb5bd620ee6f6331f647556a16fc19009916a87a59');assert.equal(side.schemaVersion,1);assert.equal(side.assetSha256,meta.detailsSha);assert.equal(side.contentSha256,hash(detailBytes));
 const before=context(core,json(detailBytes),meta.manifest);const after=context(exactCurrent(currentDir,currentManifest,'core'),exactCurrent(currentDir,currentManifest,'details'),currentManifest);
 const idBefore=historicalSourceIdentity(index,priorDate),idAfter=historicalSourceIdentity(index,currentDate);
 const sync=buildSelectedRateEdition(before,idBefore);assert.ok(validSelectedRateEdition(sync));
 const cooperative=await buildSelectedRateEditionCooperatively(before,idBefore,{shouldContinue:()=>true,yieldControl:()=>yieldToUi(0)});assert.deepEqual(cooperative,sync);
 const previous=previousRateEditionForRefresh(undefined,priorDate,currentDate,sync,true,idBefore);assert.ok(validSelectedRateEdition(JSON.parse(JSON.stringify(previous))));assert.equal(previousRateEditionForRefresh(previous,currentDate,currentDate,undefined,true,idBefore),previous);
 const targets=[['ANZ','ANZ|2d41a5d3-0c8d-d5e9-cadc-195410627e08|TERM_DEPOSITS|ANZ Advance Notice Term Deposit',13],['BCU Bank','BCU Bank|133|TERM_DEPOSITS|55 Term Deposit - 6M Mthly',1],['BCU Bank','BCU Bank|102|TERM_DEPOSITS|6 Month Term Deposit',1],['P&N Bank','P&N Bank|26|TERM_DEPOSITS|6 Month Term Deposit',1]];
 const results=targets.map(([provider,key,rateIndex])=>{const rows=after.core.sections.TD.rates.filter(r=>r.product_key===key&&r.rate_index===rateIndex);assert.equal(rows.length,1);const row=rows[0];assert.equal(row.provider,provider);const matching=before.core.sections.TD.rates.filter(r=>r.product_key===key&&r.rate_index===rateIndex);assert.equal(matching.length,1);const prior=matching[0];const conditions=scopedRateConditions(row,'TD',after);return {provider,rateIndex,term:row.term,payment:row.interest_payment,from:prior.rate,to:row.rate,conditionsStatus:conditions.status,cadenceConditions:conditions.entries.filter(e=>/^interest paid (monthly|at maturity)$/i.test(e.text.trim())).map(e=>e.text),matcher:selectedRateChange(previous,after,row,'TD','rate',row.rate),exactMove:exactRateMove(after.core,'TD',row,row.rate,after.coreIntegrity),knownConflict:knownPublishedTdPaymentConflict(after.core,after.coreIntegrity,row),dynamicConflict:verifiedTdPaymentCadenceConflict(after,row)};});
 assert.equal(results[0].from,'0.0175');assert.equal(results[0].to,'0.0175');assert.equal(results[0].matcher,null);
 assert.equal(results[1].from,'0.053');assert.equal(results[1].to,'0.0545');assert.equal(results[1].payment,'at_maturity');assert.ok(results[1].cadenceConditions.includes('Interest paid monthly'));assert.equal(results[1].matcher,null);assert.equal(results[1].exactMove,null);assert.equal(results[1].knownConflict,true);assert.equal(results[1].dynamicConflict,true);
 for(const [control,bps] of [[results[2],15],[results[3],10]]){assert.equal(control.payment,'at_maturity');assert.ok(control.cadenceConditions.includes('Interest paid at maturity'));assert.equal(control.matcher?.bps,bps);assert.equal(control.exactMove?.bps,bps);assert.equal(control.knownConflict,false);assert.equal(control.dynamicConflict,false);}
 const metrics={comparison:0,headline:0,ongoing:0};for(const section of ['Mortgage','Savings','TD'])for(const row of after.core.sections[section].rates){const displayed=effectiveRate(row);const metric=selectedRateMetricForRankedValue(row,'comparison_rate',displayed);assert.equal(metric,toFraction(row.comparison_rate)!==null?'comparison_rate':'rate');metrics[metric==='comparison_rate'?'comparison':'headline']++;if(toFraction(row.ongoing_rate)!==null){assert.equal(selectedRateMetricForRankedValue(row,'ongoing_rate',row.ongoing_rate),'ongoing_rate');metrics.ongoing++;}}
 const conflict=[before,after].map(ctx=>{let verified=0,known=0;for(const row of ctx.core.sections.TD.rates){const dynamic=verifiedTdPaymentCadenceConflict(ctx,row),pinned=knownPublishedTdPaymentConflict(ctx.core,ctx.coreIntegrity,row);assert.equal(pinned,dynamic,'Actual known/scoped movement exclusion mismatch');if(dynamic){verified++;assert.equal(exactRateMove(ctx.core,'TD',row,row.rate,ctx.coreIntegrity),null);}if(pinned)known++;}assert.equal(verified,26);return {runDate:ctx.core.run_date,verified,known};});
 // Actual production source inventory over the same authenticated details.
 const links=collectExternalAuditLinks({details:after.details});const linkCounts={approved:0,rejected:0,qrRejected:0,legacyUpgraded:0};
 for(const request of links){const result=trustedExternalUrl(request);if(result.ok){linkCounts.approved++;const target=new URL(result.url);assert.equal(target.protocol,'https:');assert.ok(!target.username&&!target.password&&!target.port&&!target.hash);if(request.url.startsWith('http://'))linkCounts.legacyUpgraded++;}else{linkCounts.rejected++;if(request.url.startsWith('https://qrco.de/'))linkCounts.qrRejected++;}}
 assert.equal(links.length,2461);assert.deepEqual(linkCounts,{approved:2289,rejected:172,qrRejected:6,legacyUpgraded:5});assert.ok(FIXED_EXTERNAL_AUDIT_LINKS.every(request=>trustedExternalUrl(request).ok));
 // Actual previously published release identity, not a fabricated external URL.
 assert.ok(trustedExternalUrl({url:'https://github.com/yanniedog/AR-app/releases/tag/app-v1.0.601',purpose:'app_release',label:'App release'}).ok);
 console.log(JSON.stringify({priorDate,currentDate,idBefore,idAfter,actualExternalLinks:linkCounts,priorOffers:Object.keys(sync.offers).length,cooperativeExact:true,actualMetrics:metrics,results,actualScopedCadenceConflicts:conflict},null,2));
}
const deadline=setTimeout(()=>{console.error('Actual matcher exceeded host deadline');process.exit(1)},120_000);main().catch(e=>{console.error(e.stack??e);process.exitCode=1;}).finally(()=>clearTimeout(deadline));
