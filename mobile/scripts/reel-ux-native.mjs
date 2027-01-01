import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = 'com.eyex.australianrates';
const driver = fileURLToPath(new URL('../tools/app-explorer/driver.mjs', import.meta.url));
const root = 'explorer-out/candidate-journey/reel-ux';
const minTarget = 96; // 48 dp at the actual verified 320 dpi.
const need = (condition, message) => { if (!condition) throw new Error(message); };
const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8', timeout: 15000 }).trim();
const fileHash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const shell = (...args) => adb('shell', ...args);
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));

// Android 14 ActivityTaskManagerService.dumpForProcesses provides the actual
// global Configuration; Configuration.toString starts with the live fontScale.
function effectiveFont() {
  const matches=[...shell('dumpsys','activity','processes').matchAll(/^\s*mGlobalConfiguration: \{([0-9]+(?:\.[0-9]+)?) /gm)];
  need(matches.length===1,'Exactly one actual global font configuration required');
  const value=Number(matches[0][1]);
  need(Number.isFinite(value)&&value>0,'Invalid actual global font configuration');
  return value;
}
function fontSettled(expected, rawAllowed) {
  const observations=[];
  const deadline=performance.now()+3000;
  do {
    const raw=shell('settings','get','system','font_scale'),effective=effectiveFont();
    observations.push({raw,effective});
    if(effective===expected&&rawAllowed(raw)) return observations;
    const remaining=deadline-performance.now();
    if(remaining<=0) break;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,Math.min(250,remaining));
  } while(performance.now()<deadline);
  need(false,'Font configuration differs: expected='+expected+', observations='+JSON.stringify(observations));
}
function viewport(width, height, fontScale) {
  shell('wm', 'size', width + 'x' + height);
  shell('wm', 'density', '320');
  shell('settings', 'put', 'system', 'font_scale', String(fontScale));
  need(shell('wm', 'size').includes('Override size: ' + width + 'x' + height), 'Actual viewport size differs');
  need(shell('wm', 'density').includes('Override density: 320'), 'Actual density differs');
  const fontObservations=fontSettled(fontScale,raw=>raw!=='null'&&Number(raw)===fontScale);
  shell('am', 'force-stop', pkg);
  return { width, height, density: 320, fontScale, fontObservations, animatorScale: shell('settings', 'get', 'global', 'animator_duration_scale') };
}
const appNode = n => n.pkg === pkg && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1];
const label = n => n.desc || n.text;
function unique(nodes, predicate, description) {
  const hits = nodes.filter(n => appNode(n) && predicate(n));
  need(hits.length === 1, 'Expected exactly one actual ' + description + '; got ' + hits.length);
  return hits[0];
}
function target(node, viewport, description) {
  const [l,t,r,b] = node.bounds;
  need(node.clickable && node.enabled && r-l >= minTarget && b-t >= minTarget &&
    l>=0 && t>=0 && r<=viewport.width && b<=viewport.height, 'Actual target clipped/undersized: '+description);
  return { widthDp: (r-l)/2, heightDp: (b-t)/2, label: label(node) };
}
function run(view, name, steps) {
  const out = path.join(root, name);
  fs.mkdirSync(out, { recursive: false });
  const result = spawnSync(process.execPath, [driver,'--mode','script','--script-json',JSON.stringify(steps),'--out',out],
    { stdio: 'inherit', timeout: 7*60000 });
  need(result.status === 0 && !result.error, 'Actual '+name+' journey did not complete successfully');
  const report = read(path.join(out,'report.json'));
  need(report.device?.size?.[0]===view.width && report.device?.size?.[1]===view.height &&
    report.driverErrors===0 && report.steps?.length===steps.length && !report.systemDialogs?.some(d=>d.ours) &&
    report.steps.every((s,i)=>s.name===steps[i].name && s.alive===true && !s.error && !s.anr && !s.deadEnd),
    'Actual '+name+' report is incomplete or shows a failure');
  need(report.app?.versionName === identity.versionName && report.app?.versionCode === identity.versionCode,
    'Actual '+name+' installed candidate identity differs');
  const cohort = report.journeyCoverage?.['Reel interaction'];
  need(cohort?.passed===steps.length && cohort.failed===0 && cohort.blocked===0,'Actual '+name+' journey coverage differs');
  return {
    report, nodes(name) {
      const step = report.steps.find(s=>s.name===name);
      need(step, 'Missing genuine step '+name);
      const captured = read(path.join(out,'ui',step.slug+'.nodes.json'));
      need(captured.size?.[0] === view.width && captured.size?.[1] === view.height &&
        Array.isArray(captured.nodes)&&captured.nodes.some(appNode), 'Missing viewport-bound UI capture '+name);
      return captured.nodes;
    },
    tapped(name) { return report.steps.find(s=>s.name===name)?.tapped; },
  };
}
// Identity is the ordinary app-ci artifact, not a published APK or test stub.
let identity;
function phoneSteps() {
  const toggle = { label:'Only rates on lender website',clickable:true,enabled:true,minHeightPx:minTarget };
  const picker = { id:'bank-rate-picker',clickable:true,enabled:true,minHeightPx:minTarget };
  const close = { label:'Close Choose bank',clickable:true,enabled:true,minHeightPx:minTarget };
  const arrow = label=>({label,clickable:true,enabled:true,minHeightPx:minTarget});
  return [
    {name:'Phone cold launch',launch:true},
    {name:'Phone Rates',open:'/browse',then:{label:'Temporary filters',clickable:true},gone:{id:'app-breadcrumb-bar'},thenTimeoutMs:30000},
    {name:'Open actual toggle',tap:{label:'Temporary filters',clickable:true},then:toggle,thenTimeoutMs:30000},
    {name:'Toggle lender website',tap:toggle,then:toggle},
    {name:'Restore lender website',tap:toggle,then:toggle},
    {name:'Discard temporary filters',tap:{label:'Close Temporary filters',clickable:true},gone:toggle},
    {name:'Open actual bank chart',open:'/bank-rates?section=Mortgage',then:{id:'bank-rates-panel'},gone:{id:'app-breadcrumb-bar'},thenTimeoutMs:30000},
    {name:'Open actual bank picker',tap:picker,scroll:true,scrollFraction:0.3,then:[close,{id:'bank-picker-list'}],gone:picker,thenTimeoutMs:30000},
    {name:'Close actual bank picker',tap:close,then:picker,gone:{id:'bank-picker-list'}},
    {name:'Next actual bank',tap:arrow('Next bank'),then:picker,thenTimeoutMs:20000},
    {name:'Previous actual bank',tap:arrow('Previous bank'),then:picker,thenTimeoutMs:20000},
    {name:'Open actual response',open:'/rba-response?section=Mortgage',then:[{label:'Previous date'},{label:'Next date'}],thenTimeoutMs:30000},
    {name:'Expand same response row',tap:{contains:'Response index',clickable:true},scroll:true,scrollFraction:0.3,
      then:{contains:'Collapse',clickable:true},thenTimeoutMs:20000},
    {name:'Collapse same response row',tap:{contains:'Collapse',clickable:true},then:{contains:'Response index',clickable:true}},
  ].map(step=>({...step,journey:'Reel interaction'}));
}
function tabletSteps() {
  const open={label:'Show parent sections',clickable:true,enabled:true,minHeightPx:minTarget};
  const close={label:'Close parent sections',clickable:true,enabled:true,minHeightPx:minTarget};
  return [
    {name:'Tablet cold launch',launch:true},
    {name:'Tablet breadcrumb',open:'/terms',then:[{id:'app-breadcrumb-bar'},open,{label:'About',clickable:true,enabled:true,minHeightPx:minTarget},{label:'Terms and privacy'}],thenTimeoutMs:30000},
    {name:'Open parent sections',tap:open,then:[close,'Parent sections'],gone:{id:'app-breadcrumb-bar'}},
    {name:'Close parent sections',tap:close,then:[{id:'app-breadcrumb-bar'},open],gone:close},
    {name:'Reopen parent sections',tap:open,then:[close,'Parent sections'],gone:{id:'app-breadcrumb-bar'}},
    {name:'Navigate actual parent',tap:{label:'Rates',clickable:true,enabled:true,minHeightPx:minTarget},then:{label:'Temporary filters',clickable:true},gone:close,thenTimeoutMs:30000},
  ].map(step=>({...step,journey:'Reel interaction'}));
}
function observePhone(r,v) {
  const toggle=(step)=>unique(r.nodes(step),n=>n.clickable&&label(n)==='Only rates on lender website','website toggle');
  const a=toggle('Open actual toggle'),b=toggle('Toggle lender website'),c=toggle('Restore lender website');
  need(typeof a.checked==='boolean' && b.checked===!a.checked && c.checked===a.checked,'Actual toggle did not change and restore');
  const pick=(step)=>unique(r.nodes(step),n=>n.id==='bank-rate-picker','bank picker');
  const before=pick('Close actual bank picker'),next=pick('Next actual bank'),back=pick('Previous actual bank');
  need(label(before)!==label(next) && label(before)===label(back),'Actual bank did not change and restore');
  const close=unique(r.nodes('Open actual bank picker'),n=>n.clickable&&label(n)==='Close Choose bank','modal close');
  need(!r.nodes('Open actual bank picker').some(n=>appNode(n)&&n.id==='bank-rate-picker'),'Background bank picker remains in modal hierarchy');
  const rowLabel=r.tapped('Expand same response row');
  need(typeof rowLabel==='string' && rowLabel.endsWith(' · Expand'),'Actual chosen response row not identified');
  const expandedLabel=rowLabel.slice(0,-'Expand'.length)+'Collapse';
  const expanded=unique(r.nodes('Expand same response row'),n=>n.clickable&&label(n)===expandedLabel,'same expanded response row');
  const collapsed=unique(r.nodes('Collapse same response row'),n=>n.clickable&&label(n)===rowLabel,'same restored response row');
  const arrows=r.nodes('Close actual bank picker').filter(n=>appNode(n)&&n.clickable&&['Previous bank','Next bank'].includes(label(n)));
  need(arrows.length===2 && arrows.every(n=>n.enabled),'Actual multi-bank arrow targets missing');
  need(!r.nodes('Phone Rates').some(n=>appNode(n)&&n.id==='app-breadcrumb-bar') &&
       !r.nodes('Open actual bank chart').some(n=>appNode(n)&&n.id==='app-breadcrumb-bar'),'Phone breadcrumb must remain absent');
  return {toggle:{before:a.checked,changed:b.checked,restored:c.checked,target:target(a,v,'toggle')},
    bank:{before:label(before),next:label(next),restored:label(back),picker:target(before,v,'picker'),arrows:arrows.map(n=>target(n,v,label(n))),modalClose:target(close,v,'bank modal close'),backgroundPickerAbsent:true},
    response:{expanded:target(expanded,v,'expanded response row'),collapsed:target(collapsed,v,'collapsed response row')},phoneBreadcrumbAbsent:true};
}
function observeTablet(r,v) {
  const first=r.nodes('Tablet breadcrumb');
  const bar=unique(first,n=>n.id==='app-breadcrumb-bar','breadcrumb bar');
  const buttons=first.filter(n=>appNode(n)&&n.clickable&&n.enabled&&n.bounds[0]>=bar.bounds[0]&&n.bounds[1]>=bar.bounds[1]&&n.bounds[2]<=bar.bounds[2]&&n.bounds[3]<=bar.bounds[3]);
  need(buttons.some(n=>label(n)==='Show parent sections')&&buttons.some(n=>label(n)==='About')&&buttons.some(n=>label(n)==='Rates'),'Actual breadcrumb actions missing');
  const modal=r.nodes('Open parent sections');
  const close=unique(modal,n=>n.clickable&&label(n)==='Close parent sections','breadcrumb close');
  const rates=unique(modal,n=>n.clickable&&label(n)==='Rates','actual parent Rates');
  need(!modal.some(n=>appNode(n)&&n.id==='app-breadcrumb-bar'),'Background breadcrumb remains in modal hierarchy');
  return {barTargets:buttons.map(n=>target(n,v,label(n))),modalClose:target(close,v,'breadcrumb modal close'),parent:target(rates,v,'parent Rates'),backgroundBarAbsent:true,navigationReturned:true};
}
export function runReelUxNative() {
  need(process.env.GITHUB_ACTIONS==='true' && process.env.PINNED_SELECTED_RATE_PUBLICATION==='1','Only the existing actual pinned-publication CI emulator is admitted');
  const devices=adb('devices').split(String.fromCharCode(10)).slice(1).map(line=>line.trim()).filter(Boolean);
  need(devices.length===1 && devices[0].split(String.fromCharCode(9)).join(' ') === 'emulator-5554 device','One dedicated CI Android emulator required');
  identity=read('mobile/android-emulator-artifact/metadata.json');
  need(identity.purpose==='android-emulator-validation' && identity.packageName===pkg &&
    identity.sourceSha===process.env.EXPECTED_SOURCE_SHA && identity.runId===process.env.GITHUB_RUN_ID &&
    identity.runAttempt===process.env.GITHUB_RUN_ATTEMPT && identity.abis?.join()==='x86_64' &&
    fileHash('mobile/android-emulator-artifact/validation.apk')===identity.apkSha256,'Exact ordinary candidate artifact identity required');
  const size=shell('wm','size'),density=shell('wm','density'),font=shell('settings','get','system','font_scale');
  const sizeOverride=/Override size: ([0-9]+x[0-9]+)/.exec(size)?.[1],densityOverride=/Override density: ([0-9]+)/.exec(density)?.[1];
  const animationKeys=['window_animation_scale','transition_animation_scale','animator_duration_scale'];
  const animationBefore=Object.fromEntries(animationKeys.map(k=>[k,shell('settings','get','global',k)]));
  fs.mkdirSync(root,{recursive:false});
  const originalEffectiveFont=effectiveFont();
  // Android 14 FONT_SCALE has default 1.0 when absent. Only the disposable
  // admitted CI emulator may establish this explicit, equivalent baseline.
  need(font==='null'?originalEffectiveFont===1:Number(font)===originalEffectiveFont,'Original font settings and effective configuration differ');
  let evidence, primaryError, baselineFont;
  try {
    if(font==='null') shell('settings','put','system','font_scale','1.0');
    const baseline=fontSettled(originalEffectiveFont,raw=>raw!=='null'&&Number(raw)===originalEffectiveFont&&(font==='null'||raw===font));
    baselineFont=baseline.at(-1).raw;
    console.log('Actual emulator font baseline:',JSON.stringify({original:font,originalEffectiveFont,baseline}));
    const phone=viewport(640,1600,1.5),phoneResult=run(phone,'phone',phoneSteps());
    const phoneEvidence=observePhone(phoneResult,phone);
    const tablet=viewport(1440,1600,1.5),tabletResult=run(tablet,'tablet',tabletSteps());
    const tabletEvidence=observeTablet(tabletResult,tablet);
    evidence={sourceSha:identity.sourceSha,apkSha256:identity.apkSha256,
      runId:identity.runId,runAttempt:identity.runAttempt,phone,tablet,phoneEvidence,tabletEvidence,
      scope:'Actual Android hierarchy and interaction results; not spoken TalkBack, touch-down animation timing or financial approval'};
  } catch (error) {
    primaryError=error;
    console.error('Actual Reel journey failure:',error);
  } finally {
    const failures=[];
    const restore=(label,operation)=>{ try { operation(); } catch (error) { failures.push(label+': '+error.message); } };
    restore('size',()=>shell('wm','size',sizeOverride??'reset'));
    restore('density',()=>shell('wm','density',densityOverride??'reset'));
    restore('font scale',()=>font==='null' ? shell('settings','delete','system','font_scale') : shell('settings','put','system','font_scale',font));
    for(const key of animationKeys) restore(key,()=>animationBefore[key]==='null'
      ? shell('settings','delete','global',key) : shell('settings','put','global',key,animationBefore[key]));
    restore('stop app',()=>shell('am','force-stop',pkg));
    restore('size readback',()=>need(shell('wm','size')===size,'Size differs'));
    restore('density readback',()=>need(shell('wm','density')===density,'Density differs'));
    let fontReadbacks;
    restore('font readback',()=>{
      // AOSP restores missing FONT_SCALE to 1.0 and may persist that default.
      // Accept only that demonstrated absence-to-default normalization, while
      // still requiring the original effective configuration and exact explicit
      // value when the original was present. The delete command is mandatory.
      fontReadbacks=fontSettled(originalEffectiveFont,raw=>font==='null'?(raw==='null'||raw==='1.0'):raw===font);
    });
    console.log('Actual emulator font custody:',JSON.stringify({original:font,originalEffectiveFont,baselineFont,readbacks:fontReadbacks}));
    const animationAfter={};
    for(const key of animationKeys) restore(key+' readback',()=>{
      animationAfter[key]=shell('settings','get','global',key);
      need(animationAfter[key]===animationBefore[key],'Animation scale differs');
    });
    if(failures.length) {
      const cleanupError=new Error('Actual emulator settings restoration failed: '+failures.join('; '));
      if(primaryError) throw new AggregateError([primaryError,cleanupError],'Actual Reel journey and restoration both failed');
      throw cleanupError;
    }
    if(evidence) evidence.restored={size,density,font,originalEffectiveFont,baselineFont,fontReadbacks,rawFontRestored:fontReadbacks.at(-1).raw===font,animationBefore,animationAfter};
  }
  if(primaryError) throw primaryError;
  need(evidence?.restored,'Actual interaction and restoration evidence missing');
  fs.writeFileSync(path.join(root,'verified.json'),JSON.stringify(evidence,null,2),{flag:'wx'});
}
