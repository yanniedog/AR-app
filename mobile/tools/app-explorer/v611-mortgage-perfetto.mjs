// Deliberately narrow diagnostic, not a release, financial gate, app change or audit.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
const PKG='com.eyex.australianrates';
const APK='f7aa489fc0a7d161253069ab8baf9d5e22fc2f941eedc9792e485d9604aa87ab';
const CORE='913d7b5312057d926a8c9205447770a39a99b61304b375e2425bc741101be4b4';
const ARCHIVE='62c848fba22e66fb870e2832f697ba0a6a7ce91305b2b16454dadf20051d8e10';
const TRACE_MS=40000, CAP=64*1024*1024;
const SENTINEL='v611-mortgage-perfetto-cold-v1';
const REPRO_SCOPE='fresh-app-data-first-rates-first-filter';
const TARGET_ORDINAL=3;
// New bounded path: sole two-action prefix observed byte-identical in all three released same-edition prior reports.
// This admission does NOT reproduce or waive the original 63-action warm route.
const COLD_PREFIX='cf0d114f94ddff5a8b6e1ae4b6e03211542baac9ce5e9a2c7e8bd160b14aecc9';
const COLD_REFERENCE_RUNS=[52634636447,52644920032,52655504059];
const PREFIX_FIELDS=['n','name','session','alive','settleTimedOut','tapped','at','launchKind','route','scrollEndVerified','nativeShareEvidence','retapped','skipped','error','recoveredAssertion','captureWithheld','anr','deadEnd','recovered'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const need=(ok,code)=>{if(!ok)throw Error(`PERFETTO_DIAGNOSTIC_HOLD:${code}`)};
function checked(file,args,opts={}) {
  const r=spawnSync(file,args,{encoding:'utf8',timeout:10000,maxBuffer:8*1024*1024,...opts});
  need(r.status===0&&!r.error,'command-unavailable'); return r.stdout;
}
function adb(args,opts) { return checked('adb',args,opts); }
function call(args,opts={}){return spawnSync('adb',args,{encoding:'utf8',timeout:5000,maxBuffer:2*1024*1024,...opts});}
function shell(command,opts){return adb(['shell','-T',command],{timeout:5000,...opts});}
function status(r){return {exit:Number.isInteger(r.status)?r.status:null,transportError:Boolean(r.error),signal:Boolean(r.signal)};}
function classifiedShell(receipt,label,command){const r=call(['shell','-T',command]);const err=String(r.stderr||'');receipt.pathChecks??={};receipt.pathChecks[label]={...status(r),permissionDenied:/permission denied|operation not permitted/i.test(err),missing:/no such file or directory/i.test(err)};return r;}
function observedShell(receipt,label,command){const r=classifiedShell(receipt,label,command);need(r.status===0&&!r.error&&!r.signal&&!String(r.stderr||'').trim(),`path-${label}`);return r.stdout;}
// Android14 toybox stat uses lstat unless -L is passed. Accept only exact locale-C ENOENT from that single command, no permission/transport/empty-error inference.
function lstatAbsent(receipt,label,file){const r=classifiedShell(receipt,label,`LC_ALL=C stat -c %i ${file}`),err=String(r.stderr||'').trim(),out=String(r.stdout||'').trim();need(!r.error&&!r.signal,`path-${label}-transport`);if(r.status===0){need(/^\d+$/.test(out)&&!err,`path-${label}-stat-schema`);receipt.pathChecks[label].state='present';return false;}need(r.status===1&&!out&&err===`stat: '${file}': No such file or directory`,`path-${label}-absence-unverified`);receipt.pathChecks[label].state='enoent';return true;}
function exactRegularFile(receipt,label,file){const v=observedShell(receipt,label,`LC_ALL=C stat -c '%f %u %h %i %s' ${file}`).trim();const m=/^([0-9a-f]+) 2000 1 (\d+) (\d+)$/.exec(v);need(m&&(BigInt('0x'+m[1])&0xf000n)===0x8000n,`path-${label}-identity`);return {mode:m[1],inode:m[2],bytes:Number(m[3])};}
function exactParent(receipt,label,dir,expectedInode=null){const raw=observedShell(receipt,label,`LC_ALL=C stat -c '%f %u %g %a %i' ${dir}`).trim(),m=/^([0-9a-f]+) (\d+) (\d+) ([0-7]+) (\d+)$/.exec(raw);if(m)receipt.parentMetadata={uid:Number(m[2]),gid:Number(m[3]),mode:m[4]};need(m&&(BigInt('0x'+m[1])&0xf000n)===0x4000n&&m[2]==='0'&&m[3]==='2000'&&m[4]==='773'&&(!expectedInode||m[5]===expectedInode),'parent-owner-mode-or-inode');observedShell(receipt,`${label}-canonical`,`test "$(readlink -f ${dir})" = '${dir}'`);observedShell(receipt,`${label}-access`,`test -r ${dir} && test -w ${dir} && test -x ${dir}`);return m[5];}
function scopedPidAbsent(receipt,label,pid){need(/^\d+$/.test(pid),'invalid-owned-pid');const scope=()=>{const v=observedShell(receipt,`${label}-proc-root`,`LC_ALL=C stat -c '%f %u %i' /proc`).trim(),m=/^([0-9a-f]+) 0 (\d+)$/.exec(v);need(m&&(BigInt('0x'+m[1])&0xf000n)===0x4000n,`path-${label}-proc-schema`);observedShell(receipt,`${label}-proc-access`,`test -r /proc && test -x /proc && test "$(readlink -f /proc)" = /proc`);return m[2];};const before=scope();const lines=observedShell(receipt,`${label}-pid-list`,`printf '%s\\n' "$$"; ps -A -o PID`).trim().split('\n').map(x=>x.trim()),anchor=lines.shift();need(/^\d+$/.test(anchor||'')&&lines.shift()==='PID'&&lines.length>0&&lines.every(x=>/^\d+$/.test(x))&&new Set(lines).size===lines.length&&lines.includes(anchor),`path-${label}-pid-list-schema`);if(lines.includes(pid))return false;const absent=lstatAbsent(receipt,`${label}-pid-lstat`,`/proc/${pid}`);need(scope()===before,`path-${label}-proc-inode-changed`);return absent;}
function proc(pid){
  need(/^\d+$/.test(pid),'invalid-owned-pid');
  const argv=shell(`cat /proc/${pid}/cmdline`).split('\0').filter(Boolean);
  const stat=shell(`cat /proc/${pid}/stat`), fields=stat.slice(stat.lastIndexOf(')')+2).trim().split(/\s+/);
  need(fields.length>19&&/^\d+$/.test(fields[19]),'process-starttime');
  return {argv,fingerprint:sha(Buffer.from(JSON.stringify([argv,fields[19]])))};
}
function exactArgv(actual,program,rest){return actual.length===rest.length+1&&new RegExp(`^(?:/system/bin/)?${program}$`).test(actual[0])&&JSON.stringify(actual.slice(1))===JSON.stringify(rest);}
function activeFor(file,receipt=null){
  const lines=(receipt?observedShell(receipt,'process-list','ps -A -o PID,ARGS'):shell('ps -A -o PID,ARGS')).trim().split('\n');need(/^\s*PID\s+ARGS\s*$/.test(lines[0]),'process-list-schema');
  return lines.slice(1).filter(line=>line.includes(file)).map(line=>{const m=/^\s*(\d+)\s+(.+)$/.exec(line);need(m&&m[2].includes('perfetto'),'ambiguous-recorder-path');return m[1];});
}

function pathHash(file,size,digest){need(fs.statSync(file).size===size&&sha(fs.readFileSync(file))===digest,'exact-input-mismatch');}
function exactSource(file,digest){need(sha(fs.readFileSync(file))===digest,'walkthrough-mismatch');}
export function isV611Diagnostic(script) {
  return Array.isArray(script)&&script.length===1&&script[0]&&Object.keys(script[0]).length===1&&script[0].diagnostic===SENTINEL;
}
// An explicit finite classification is the only failure text allowed in the receipt.
const HOLD_CODES=new Set(["actual-prefix-action-digest","actual-prefix-diverged","cold-data-clear-unverified","cold-target-state-unverified","adb-shell-identity","aggregate-scope","ambiguous-recorder-path","cleanup-exact-file-still-present","cleanup-trace-identity","cleanup-unexpected-file","clock-anchor","clock-domain-unverified","close-write-watch-not-registered","closed-trace-inode-changed","command-unavailable","displayed-payload","emulator-image","exact-app-pid","exact-input-mismatch","fresh-file-present","installed-release","invalid-owned-pid","matched-step-unavailable","no-app-thread-state","no-complete-trace","observation-truncated","one-trace-only","owned-recorder-readiness-unavailable","parent-identity-missing","parent-owner-mode-or-inode","pre-recorder-file-or-process-present","pre-tap-pid-or-edition-changed","process-list-schema","process-starttime","processor-package-entry","processor-size","raw-custody-cleanup","raw-custody-closure-unverified","recorder-closure-unverified","recorder-identity-mismatch","recorder-list-preflight","recorder-path-already-active","recorder-path-identity","run-identity","scheduler-category","scheduler-output-shape","step-result-mismatch","system-trace-sources","tap-mismatch","tap-trace-missing","target-action-mismatch","target-pid-or-edition-changed","trace-clock-schema","trace-close-unverified","trace-data-loss","trace-duration","trace-sha-schema","trace-size","trace-start-readiness","unauthorized-mode","walkthrough-mismatch","walkthrough-prefix","watcher-close-unverified","watcher-identity","watcher-identity-changed","watcher-pid-unavailable"]);
export function publicDiagnosticHoldCode(error) {
  const message=typeof error==='string'?error:typeof error?.message==='string'?error.message:'';
  const prefix='PERFETTO_DIAGNOSTIC_HOLD:';
  if(!message.startsWith(prefix))return 'unknown-diagnostic-error';
  const code=message.slice(prefix.length);
  if(HOLD_CODES.has(code))return code;
  if(/^path-[a-z0-9-]{1,96}$/.test(code))return 'path-proof-unavailable';
  return 'unknown-diagnostic-error';
}
export class MortgagePerfetto {
  constructor(args,sourceDir) {
    need(process.platform==='linux'&&process.arch==='x64'&&process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_EVENT_NAME==='workflow_dispatch'&&process.env.GITHUB_REF==='refs/heads/codex/v611-mortgage-perfetto-cold-20261230'&&process.env.MODE==='script'&&process.env.TAG==='app-v1.0.611'&&process.env.SCRIPT_JSON==='[{"diagnostic":"v611-mortgage-perfetto-cold-v1"}]'&&args.mode==='script'&&args.fresh,'unauthorized-mode');
    const id=process.env.GITHUB_RUN_ID, attempt=process.env.GITHUB_RUN_ATTEMPT;
    need(/^\d+$/.test(id||'')&&/^\d+$/.test(attempt||''),'run-identity');
    pathHash('app.apk',84867674,APK);
    exactSource(path.join(sourceDir,'scripts/session.json'),'b3777167adf1934309f4ce1d059b1c5cee91f267b4c7bc1b0c24a2c6ed471974');
    exactSource(path.join(sourceDir,'scripts/journeys.json'),'c18a4a4e377323bb8206a84d4739d0a97b2a4ede7a6829b95af5a01a790843aa');
    this.dir='/data/misc/perfetto-traces';this.basename=`ar-v611-${id}-${attempt}.pftrace`;this.deviceFile=`${this.dir}/${this.basename}`;
    this.tmp=null;this.tracePid=null;this.traceAttemptedAt=null;this.traceClosed=false;this.recorderIdentity=null;this.parentInode=null;this.pathQualified=false;this.traceAtAck=null;this.ownedTrace=null;this.watcher=null;this.watcherPid=null;this.watcherIdentity=null;this.watcherClosed=null;this.watchBad=false;this.closedWrite=false;this.watchPartial='';this.watchStderr='';this.watchEvents=0;this.phase='not-started';this.tapAt=null;this.edition=null;this.editionPid=null;this.editionEpoch=0;
    this.receipt={schema:'owner-public-safe-v611-mortgage-trace-v1',runId:id,attempt,release:'app-v1.0.611',apkSha256:APK,coreSha256:CORE,traceDurationMs:TRACE_MS,reproductionScope:REPRO_SCOPE,originalWarmRouteReproduced:false,financialClearance:false,releaseAcceptance:false};
  }
  preflight() {
    need(adb(['shell','getprop','ro.build.version.sdk']).trim()==='34'&&adb(['shell','getprop','ro.product.cpu.abi']).trim()==='x86_64','emulator-image');
    need(adb(['shell','id','-u']).trim()==='2000','adb-shell-identity');
    const help=call(['shell','-T','perfetto --help']),version=call(['shell','-T','perfetto --version']);const text=`${help.stdout||''}\n${help.stderr||''}`,versionText=`${version.stdout||''}\n${version.stderr||''}`;
    this.receipt.help={...status(help),backgroundWait:text.includes('--background-wait'),notifyFd:text.includes('--notify-fd'),query:text.includes('--query')};this.receipt.version={...status(version),value:(/(?:Perfetto|perfetto)\s+v?(\d+\.\d+(?:\.\d+)?)/.exec(versionText)||/^\s*v?(\d+\.\d+(?:\.\d+)?)\s*$/m.exec(versionText))?.[1]??null};
    need(!help.error&&(help.status===0||help.status===1)&&this.receipt.help.backgroundWait&&version.status===0&&!version.error&&this.receipt.version.value==='34.0','owned-recorder-readiness-unavailable');
    const svc=adb(['shell','perfetto','--query']);
    need(svc.includes('linux.ftrace')&&svc.includes('linux.process_stats'),'system-trace-sources');
    need(adb(['shell','atrace','--list_categories']).split('\n').some(x=>x.trim().startsWith('sched ')),'scheduler-category');
    this.parentInode=exactParent(this.receipt,'initial-parent',this.dir);this.receipt.parentOwnershipVerified=true;need(this.fileAbsent('fresh-file'),'fresh-file-present');
    need(this.activeRecorders().length===0,'recorder-list-preflight');this.pathQualified=true;observedShell(this.receipt,'inotifyd','command -v inotifyd');observedShell(this.receipt,'remote-event-filter','command -v awk');
    // Only this explicit diagnostic can fetch the 16 MB official pinned processor.
    // Executable is scoped to a runner temp directory, never installed globally.
    this.tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ar-v611-perfetto-'));
    const zip=path.join(this.tmp,'linux-amd64.zip');
    checked('curl',['-fsSL','--max-time','90','--max-filesize','16074398','-o',zip,'https://github.com/google/perfetto/releases/download/v60.0/linux-amd64.zip'],{timeout:100000});
    pathHash(zip,16074398,ARCHIVE);
    const names=checked('unzip',['-Z1',zip]).split(/\r?\n/).filter(n=>/^(?:[A-Za-z0-9._-]+\/)*trace_processor_shell$/.test(n));
    need(names.length===1&&!names[0].split('/').includes('..'),'processor-package-entry');
    const processor=path.join(this.tmp,'trace_processor_shell');
    const binary=execFileSync('unzip',['-p',zip,names[0]],{timeout:15000,maxBuffer:128*1024*1024});
    need(binary.length>0&&binary.length<128*1024*1024,'processor-size');
    fs.writeFileSync(processor,binary,{flag:'wx',mode:0o700});
    checked(processor,['--version'],{timeout:10000});
    this.processor=processor;this.receipt.processorArchiveSha256=ARCHIVE;this.receipt.processorBinarySha256=sha(binary);
    this.phase='preflight-ok';
  }
  validateApp(version) {
    need(version.versionName==='1.0.611'&&version.versionCode===667,'installed-release');
  }
  validateColdClear(verified){
    this.receipt.freshAppDataClearVerified=verified===true;
    need(verified===true,'cold-data-clear-unverified');
    this.receipt.cacheState='app-private-data-clear-success-before-script; OS cache not assessed';
  }
  resetEdition(){this.edition=null;this.editionPid=null;this.editionEpoch+=1;}
  observeEdition(pid,tagged,ordinal) {
    const now=adb(['shell','pidof',PKG]).trim();
    if(!/^\d+$/.test(pid)||now!==pid){this.resetEdition();return;}
    if(this.editionPid!==pid){this.resetEdition();this.editionPid=pid;}
    const own=tagged.split('\n').filter(line=>line.includes('payload-run-date:')&&new RegExp(`ReactNativeJS\\(\\s*${pid}\\)`).test(line));
    if(own.length){
      const latest=own.at(-1).match(/payload-run-date: shown=(\d{4}-\d{2}-\d{2}) core=([a-f0-9]{64})\s*$/);
      this.edition=latest?{pid,epoch:this.editionEpoch,day:latest[1],core:latest[2],ordinal}:null;
    }
  }
  refreshEdition(ordinal){
    const pid=adb(['shell','pidof',PKG]).trim();
    need(/^\d+$/.test(pid),'exact-app-pid');
    const tagged=adb(['logcat','-d','-v','time','ReactNativeJS:V','*:S'],{timeout:5000});
    this.observeEdition(pid,tagged,ordinal);
    need(this.edition&&this.edition.pid===pid&&this.edition.epoch===this.editionEpoch&&this.edition.day==='2026-12-30'&&this.edition.core===CORE,'displayed-payload');
    return pid;
  }
  verifyPrefix(steps,label,at,nodes,originalBounds,driverState){
    this.receipt.prefixOrdinalCount=Array.isArray(steps)?Math.min(steps.length,TARGET_ORDINAL):null;
    need(Array.isArray(steps)&&steps.length===TARGET_ORDINAL-1,'actual-prefix-diverged');
    const projection=steps.map(step=>PREFIX_FIELDS.map(k=>step[k]??null)),digest=sha(Buffer.from(JSON.stringify(projection)));
    this.receipt.actualPrefixSha256=digest;
    const invalid=steps.findIndex((step,i)=>step.n!==i+1||step.alive!==true||step.error||step.skipped||step.retapped||step.recoveredAssertion||step.captureWithheld||step.anr||step.deadEnd||step.settleTimedOut!==false);
    if(invalid>=0)this.receipt.firstInvalidOrdinal=invalid+1;
    need(invalid<0,'actual-prefix-diverged');
    need(digest===COLD_PREFIX,'actual-prefix-action-digest');
    this.receipt.matchedColdPrefixReferenceRuns=COLD_REFERENCE_RUNS;
    this.receipt.noPriorFilterVisitInQualifiedScript=true;
    need(label==='Temporary filters'&&JSON.stringify(at)==='[80,633]','target-action-mismatch');
    need(this.receipt.freshAppDataClearVerified===true,'cold-data-clear-unverified');
    const visible=Array.isArray(nodes)?nodes.filter(n=>n.pkg===PKG&&Array.isArray(n.bounds)&&n.bounds.length===4&&n.bounds[2]>n.bounds[0]&&n.bounds[3]>n.bounds[1]):[];
    const has=(label,pred=()=>true)=>visible.some(n=>(n.text===label||n.desc===label)&&pred(n));
    const noLabel=label=>!has(label);
    const target=visible.filter(n=>(n.text==='Temporary filters'||n.desc==='Temporary filters')&&n.cls==='Button'&&n.clickable&&n.enabled);
    const targetCentre=n=>[Math.round((n.bounds[0]+n.bounds[2])/2),Math.round((n.bounds[1]+n.bounds[3])/2)];
    // Rates always exposes the search EditText label, even for an empty controlled query.
    // Require positive native field identity and an empty value/exact shipped hint; never export query text.
    const searchFields=visible.filter(n=>n.desc==='Search rates or banks'||n.text==='Search rates or banks');
    const searchField=searchFields.length===1?searchFields[0]:null;
    const exactSearchField=searchField!==null&&searchField.cls==='EditText'&&searchField.desc==='Search rates or banks'&&searchField.enabled===true&&searchField.bounds.every(Number.isInteger)&&searchField.bounds[0]>=0&&searchField.bounds[1]>=0&&searchField.bounds[2]<=720&&searchField.bounds[3]<=1600;
    const state={
      freshHierarchy:visible.length>0,
      exactRatesHeader:driverState?.exactRatesHeader===true,
      exactDevice:driverState?.exactDevice===true,
      keyboardHidden:driverState?.keyboardHidden===true,
      noPreexistingLoader:driverState?.noPreexistingLoader===true,
      homeLoansSelected:has('Home loans',n=>n.selected===true)&&!has('Savings',n=>n.selected===true)&&!has('Term deposits',n=>n.selected===true),
      dateBadge:has('Observed: 30 Dec 2026 · Partial'),
      comparisonSort:has('Sort · Comparison rate'),
      ownerOccupied:has('Owner occupied'),
      principalAndInterest:has('Principal & interest'),
      mortgageQuote:visible.some(n=>n.cls==='Button'&&n.clickable&&n.enabled&&n.bounds[3]-n.bounds[1]>=48&&/, Comparison rate \d+(?:\.\d+)?%/.test(n.desc||'')&&/, Advertised rate \d+(?:\.\d+)?%/.test(n.desc||'')&&!/^Save,/i.test(n.desc||'')),
      searchFieldUniqueVisibleEnabled:exactSearchField,
      searchRawIdentityVerified:driverState?.searchRawIdentityVerified===true,
      searchRawTextPresent:driverState?.searchRawTextPresent===true,
      searchRawEnabledTrue:driverState?.searchRawEnabledTrue===true,
      searchFieldEmptyOrExactHint:exactSearchField&&(searchField.text===''||searchField.text==='Search'),
      searchClearAbsent:noLabel('Clear search'),
      filterSheetAbsent:noLabel('Close Temporary filters')&&noLabel('Search lenders')&&noLabel('Filter · Loading'),
      savedRequirementsNotVisible:!visible.some(n=>/Saved requirements|Clear all saved requirements/.test(n.text||'')||/Saved requirements|Clear all saved requirements/.test(n.desc||'')),
      noDataUnavailable:noLabel('Try again')&&!visible.some(n=>/Data unavailable/.test(n.text||'')||/Data unavailable/.test(n.desc||'')),
      noForeignDialog:driverState?.noForeignDialog===true,
      targetUniqueExact:target.length===1&&JSON.stringify(targetCentre(target[0]))==='[80,633]'&&JSON.stringify(target[0].bounds)===JSON.stringify(originalBounds),
    };
    this.receipt.preTargetState=state;
    this.receipt.rateRangeUpdatingVisible=has('Rate range · Updating');
    need(Object.values(state).every(v=>v===true),'cold-target-state-unverified');
  }
  fileAbsent(label){need(this.parentInode,'parent-identity-missing');exactParent(this.receipt,`${label}-parent-before`,this.dir,this.parentInode);const absent=lstatAbsent(this.receipt,label,this.deviceFile);exactParent(this.receipt,`${label}-parent-after`,this.dir,this.parentInode);return absent;}
  activeRecorders(){return activeFor(this.deviceFile,this.receipt);}
  recorderPidAbsent(){return Boolean(this.tracePid)&&scopedPidAbsent(this.receipt,'recorder-exit',this.tracePid);}
  async waitWatcher(deadline){while(!this.watcherClosed&&performance.now()<deadline)await sleep(100);return this.watcherClosed;}
  async startWatcher(){
    const {dir,basename}=this;const watcherCmd=`sh -c 'printf "AR_WATCH_PID=%s\\n" "$$" >&2; exec inotifyd - ${dir}' | awk -F '\\t' '$1 ~ /[oux]/ { print "AR_WATCH_INVALID"; fflush(); next } NF == 3 && $2 == "${dir}" && $3 == "${basename}" { if ($1 ~ /[mydDM]/) { print "AR_WATCH_INVALID"; fflush() } else if ($1 ~ /w/) { print "AR_WATCH_CLOSE"; fflush() } }'`;
    this.watcher=spawn('adb',['shell','-T',watcherCmd],{stdio:['ignore','pipe','pipe']});
    this.watcher.stdout.on('data',chunk=>{this.watchPartial+=chunk.toString('utf8');if(this.watchPartial.length>4096){this.watchBad=true;return;}let i;while((i=this.watchPartial.indexOf('\n'))>=0){const line=this.watchPartial.slice(0,i).replace(/\r$/,'');this.watchPartial=this.watchPartial.slice(i+1);this.watchEvents++;if(this.watchEvents>256){this.watchBad=true;return;}if(line==='AR_WATCH_CLOSE'&&!this.closedWrite)this.closedWrite=true;else this.watchBad=true;}});
    this.watcher.stderr.on('data',chunk=>{if(this.watchStderr.length+chunk.length>4096)this.watchBad=true;else this.watchStderr+=chunk.toString('utf8');});this.watcher.on('error',()=>{this.watchBad=true;});this.watcher.on('close',(code,signal)=>{this.watcherClosed={code,signal};});
    const wd=performance.now()+5000;while(performance.now()<wd&&!this.watchBad&&!this.watcherClosed&&!/^AR_WATCH_PID=\d+\r?$/m.test(this.watchStderr))await sleep(100);
    const ids=[...this.watchStderr.matchAll(/^AR_WATCH_PID=(\d+)\r?$/gm)].map(m=>m[1]);need(ids.length===1&&!this.watchBad&&!this.watcherClosed,'watcher-pid-unavailable');this.watcherPid=ids[0];
    const w=proc(this.watcherPid);need(exactArgv(w.argv,'inotifyd',['-',dir]),'watcher-identity');this.watcherIdentity=w.fingerprint;
    const inodeHex=BigInt(this.parentInode).toString(16);let registered=false;while(performance.now()<wd&&!this.watchBad&&!this.watcherClosed){const info=adb(['shell','-T',`for f in /proc/${this.watcherPid}/fdinfo/*; do cat "$f"; done`]);registered=info.split('\n').some(line=>{const m=/^inotify wd:\S+ ino:([0-9a-f]+) sdev:\S+ mask:([0-9a-f]+)/i.exec(line);return m&&BigInt('0x'+m[1])===BigInt('0x'+inodeHex)&&(BigInt('0x'+m[2])&8n)!==0n;});if(registered)break;await sleep(100);}
    need(registered&&!this.closedWrite&&!this.watchBad&&!this.watcherClosed,'close-write-watch-not-registered');this.receipt.watchRegisteredBeforeStart=true;
  }
  async waitNatural(deadline){while(performance.now()<deadline&&!this.watchBad&&!this.watcherClosed){if(this.closedWrite&&this.recorderIdentity&&this.activeRecorders().length===0&&this.recorderPidAbsent()){this.traceClosed=true;return true;}await sleep(200);}return false;}
  async begin() {
    need(this.phase==='preflight-ok','one-trace-only');
    const pid=this.refreshEdition(TARGET_ORDINAL);this.appPid=Number(pid);this.appEditionEpoch=this.editionEpoch;this.receipt.editionObservedBeforeStep=this.edition.ordinal;
    const config=`duration_ms: ${TRACE_MS}\nbuffers { size_kb: 65536 fill_policy: DISCARD }\ndata_sources { config { name: "linux.ftrace" ftrace_config { ftrace_events: "sched/sched_switch" ftrace_events: "sched/sched_waking" ftrace_events: "sched/sched_process_exit" ftrace_events: "task/task_rename" } } }\ndata_sources { config { name: "linux.process_stats" process_stats_config { scan_all_processes_on_start: true } } }\n`;
    need(this.activeRecorders().length===0,'recorder-path-already-active');
    await this.startWatcher();need(this.fileAbsent('pre-recorder-fresh-file')&&this.activeRecorders().length===0,'pre-recorder-file-or-process-present');
    this.traceAttemptedAt=performance.now();const rr=call(['shell','-T',`perfetto --background-wait --txt -c - -o ${this.deviceFile}`],{input:config,timeout:35000});this.receipt.backgroundWait=status(rr);const tracePid=(rr.stdout||'').trim();
    need(!rr.error&&!rr.signal&&rr.status===0&&/^\d+$/.test(tracePid),'trace-start-readiness');this.tracePid=tracePid;
    const recorder=proc(tracePid);need(exactArgv(recorder.argv,'perfetto',['--background-wait','--txt','-c','-','-o',this.deviceFile]),'recorder-identity-mismatch');this.recorderIdentity=recorder.fingerprint;need(JSON.stringify(this.activeRecorders())===JSON.stringify([tracePid]),'recorder-path-identity');this.receipt.ownedRecorderAcknowledged=true;
    exactParent(this.receipt,'ack-parent',this.dir,this.parentInode);this.traceAtAck=exactRegularFile(this.receipt,'ack-trace-file',this.deviceFile);
    need(Number(this.refreshEdition(TARGET_ORDINAL))===this.appPid&&this.editionEpoch===this.appEditionEpoch,'pre-tap-pid-or-edition-changed');
    this.phase='recording';this.startedAt=performance.now();
    const a=performance.now(), uptime=adb(['shell','cat','/proc/uptime']).trim(), b=performance.now();
    const value=Number(uptime.split(/\s+/)[0]);need(Number.isFinite(value)&&value>0&&b-a<1000,'clock-anchor');
    this.anchor={mid:(a+b)/2,bootMs:value*1000,uncertaintyMs:(b-a)/2+10};
  }
  markTap() { need(this.phase==='recording'&&this.tapAt===null,'tap-mismatch');this.tapAt=performance.now(); }
  markTapSent(){this.tapSentAt=performance.now();}
  query(trace,sql) {
    const raw=checked(this.processor,['query',trace,sql],{timeout:30000,maxBuffer:1024*1024});
    // Only bounded fixed-label, numeric CSV rows. Never print trace stdout or stderr.
    return raw.trim().split(/\r?\n/).map(line=>line.split(',').map(x=>x.trim().replace(/^"|"$/g,'')));
  }
  async end(step) {
    need(this.phase==='recording'&&this.tapAt!==null&&this.tapSentAt>=this.tapAt,'tap-trace-missing');
    const afterPid=this.refreshEdition(TARGET_ORDINAL);need(Number(afterPid)===this.appPid&&this.editionEpoch===this.appEditionEpoch,'target-pid-or-edition-changed');
    this.receipt.editionObservedAfterStep=this.edition.ordinal;this.receipt.targetPidContinuity=true;
    await this.waitNatural(this.traceAttemptedAt+35000+TRACE_MS+10000);
    need(this.traceClosed&&this.closedWrite&&!this.watchBad&&!this.watcherClosed&&this.recorderIdentity&&this.activeRecorders().length===0&&this.recorderPidAbsent(),'trace-close-unverified');
    exactParent(this.receipt,'closed-parent',this.dir,this.parentInode);this.ownedTrace=exactRegularFile(this.receipt,'closed-trace-file',this.deviceFile);need(this.traceAtAck&&this.ownedTrace.inode===this.traceAtAck.inode,'closed-trace-inode-changed');const size=this.ownedTrace.bytes;need(Number.isInteger(size)&&size>0&&size<=CAP,'trace-size');this.receipt.closeWriteObserved=true;this.receipt.recorderNaturalExit=true;this.receipt.traceBytes=size;
    const remoteDigest=observedShell(this.receipt,'closed-trace-hash',`sha256sum ${this.deviceFile}`).trim().split(/\s+/);need(remoteDigest.length===2&&/^[a-f0-9]{64}$/.test(remoteDigest[0])&&remoteDigest[1]===this.deviceFile,'trace-sha-schema');
    const raw=path.join(this.tmp,'trace.pftrace');adb(['pull',this.deviceFile,raw],{timeout:30000});pathHash(raw,size,remoteDigest[0]);this.receipt.ephemeralTransferVerified=true;
    const bounds=this.query(raw,'SELECT start_ts,end_ts FROM trace_bounds;');need(bounds.length===2&&bounds[0].join(',')==='start_ts,end_ts','trace-clock-schema');
    const [start,end]=bounds[1].map(Number);need(Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&end>start&&end-start>=35000000000&&end-start<=45000000000,'trace-duration');
    const loss=this.query(raw,"SELECT COALESCE(SUM(value),0) AS loss FROM stats WHERE severity='data_loss';");need(loss.length===2&&loss[0][0]==='loss'&&Number(loss[1][0])===0,'trace-data-loss');
    const tap=Math.round((this.anchor.bootMs+this.tapAt-this.anchor.mid)*1e6), tapSent=Math.round((this.anchor.bootMs+this.tapSentAt-this.anchor.mid)*1e6);
    const uncertainty=Math.ceil(this.anchor.uncertaintyMs*1e6);
    need(tap-uncertainty>=start&&tapSent+uncertainty<end,'clock-domain-unverified');
    need(step&&step.name==='open mortgage filter draft'&&Number.isFinite(step.settleMs)&&step.settleMs>0,'step-result-mismatch');
    const observationEnd=tap+Math.round(step.settleMs*1e6);need(observationEnd>tap&&observationEnd+uncertainty<=end,'observation-truncated');
    const hasFirst=Number.isFinite(step.firstContentMs)&&step.firstContentMs>0&&tap+step.firstContentMs*1e6<observationEnd;
    const first=hasFirst?tap+Math.round(step.firstContentMs*1e6):null;
    const phases=first?[['tap-to-content',tap,first],['content-to-observation-end',first,observationEnd]]:[['tap-to-observation-end',tap,observationEnd]];
    const aggregate=[];
    for(const [phase,lo,hi] of phases){
      const sql=`SELECT CASE WHEN t.tid=p.pid THEN 'ui-main' WHEN lower(t.name) LIKE 'mqt_js%' OR lower(t.name) IN ('js','js thread') THEN 'js' WHEN t.name='RenderThread' THEN 'render' ELSE 'other-app' END AS role, CASE WHEN s.state='Running' THEN 'running' WHEN s.state IN ('R','R+') THEN 'runnable' WHEN s.state LIKE 'D%' THEN 'uninterruptible' WHEN s.state='S' THEN 'sleeping' ELSE 'other' END AS state, CAST(SUM(MIN(s.ts+s.dur,${hi})-MAX(s.ts,${lo})) AS INT) AS duration_ns, COUNT(DISTINCT t.utid) AS threads FROM thread_state s JOIN thread t USING(utid) JOIN process p USING(upid) WHERE p.pid=${this.appPid} AND p.name='${PKG}' AND s.dur>0 AND s.ts<${hi} AND s.ts+s.dur>${lo} GROUP BY role,state ORDER BY role,state;`;
      const rows=this.query(raw,sql);need(rows[0].join(',')==='role,state,duration_ns,threads'&&rows.length>1&&rows.length<=21,'scheduler-output-shape');
      for(const [role,state,duration,threads] of rows.slice(1)){const d=Number(duration),n=Number(threads);need(['ui-main','js','render','other-app'].includes(role)&&['running','runnable','uninterruptible','sleeping','other'].includes(state)&&Number.isSafeInteger(d)&&d>0&&Number.isSafeInteger(n)&&n>0&&d<=n*(hi-lo),'aggregate-scope');aggregate.push({phase,role,state,durationNs:d,threads:n});}
    }
    need(aggregate.some(r=>r.role==='ui-main'),'no-app-thread-state');
    this.receipt={...this.receipt,status:'OBSERVED_TRACE_NOT_CAUSAL',clockUncertaintyMs:this.anchor.uncertaintyMs,tapCommandDurationMs:this.tapSentAt-this.tapAt,firstContentMs:hasFirst?step.firstContentMs:null,observationMs:(observationEnd-tap)/1e6,loadingObservedLowerBoundMs:step.loadingObservedLowerBoundMs??null,settleTimedOut:step.settleTimedOut===true,usableContentEstablished:step.settleTimedOut===false&&!step.error,observationTruncated:false,aggregate,rawTracePublished:false,traceDataLoss:0};
    this.phase='complete';
  }
  async cleanup() {
    // Exact V5 natural closure controls. Never signal recorder, never disconnect an uncertain recorder's watcher, never remove unrelated paths.
    let removed=true,watcherStopPermitted=false,closeVerified=false;
    try {
      if(this.traceAttemptedAt!==null){if(!this.traceClosed)await this.waitNatural(this.traceAttemptedAt+35000+TRACE_MS+10000);watcherStopPermitted=this.traceClosed&&this.closedWrite&&Boolean(this.recorderIdentity)&&!this.watchBad&&this.activeRecorders().length===0&&this.recorderPidAbsent();}
      else if(this.pathQualified)watcherStopPermitted=this.activeRecorders().length===0&&this.fileAbsent('no-recorder-file');else watcherStopPermitted=!this.watcher;
      this.receipt.watcherStopPermitted=watcherStopPermitted;need(watcherStopPermitted,'raw-custody-closure-unverified');
      if(this.watcher&&this.watcherPid&&this.watcherIdentity&&!this.watcherClosed){const w=proc(this.watcherPid);need(w.fingerprint===this.watcherIdentity,'watcher-identity-changed');observedShell(this.receipt,'stop-owned-watcher',`kill -TERM ${this.watcherPid}`);await this.waitWatcher(performance.now()+5000);}
      if(this.watcherPid)closeVerified=Boolean(this.watcherClosed)&&scopedPidAbsent(this.receipt,'watcher-exit',this.watcherPid);else closeVerified=!this.watcher||Boolean(this.watcherClosed);
      need(closeVerified,'watcher-close-unverified');
      if(this.traceAttemptedAt!==null){need(this.traceClosed&&this.closedWrite&&this.recorderIdentity&&this.activeRecorders().length===0&&this.recorderPidAbsent(),'recorder-closure-unverified');exactParent(this.receipt,'cleanup-parent',this.dir,this.parentInode);const candidate=exactRegularFile(this.receipt,'cleanup-trace-file',this.deviceFile);need(this.traceAtAck&&this.ownedTrace&&candidate.inode===this.traceAtAck.inode&&candidate.inode===this.ownedTrace.inode&&candidate.bytes===this.ownedTrace.bytes&&candidate.mode===this.ownedTrace.mode,'cleanup-trace-identity');observedShell(this.receipt,'cleanup-exact-file',`test "$(LC_ALL=C stat -c '%f %u %h %i %s' ${this.deviceFile})" = "${candidate.mode} 2000 1 ${candidate.inode} ${candidate.bytes}" && rm -- ${this.deviceFile}`);need(this.fileAbsent('cleanup-exact-file-absent'),'cleanup-exact-file-still-present');}
      else if(this.pathQualified)need(this.fileAbsent('cleanup-no-file'),'cleanup-unexpected-file');
      this.receipt.remoteRawCleanupVerified=true;
    } finally {
      if(this.watcher&&!this.watcherClosed){if(watcherStopPermitted){this.watcher.kill('SIGTERM');await this.waitWatcher(performance.now()+2000);}else{this.receipt.watcherPreservedForTeardown=true;this.watcher.unref();this.watcher.stdout?.unref?.();this.watcher.stderr?.unref?.();}}
      if(this.tmp){fs.rmSync(this.tmp,{recursive:true,force:true});removed=!fs.existsSync(this.tmp);}
      this.receipt.localRawCleanupVerified=removed;
    }
    need(removed&&closeVerified&&(this.traceAttemptedAt===null||this.traceClosed),'raw-custody-cleanup');
  }
  saveHold(out,error,cleanupError,steps){
    const failed=Array.isArray(steps)?steps.find(step=>step?.error):undefined;
    const ordinal=Number.isSafeInteger(failed?.n)&&failed.n>=1&&failed.n<=TARGET_ORDINAL?failed.n:null;
    const count=Array.isArray(steps)?Math.min(steps.length,TARGET_ORDINAL):null;
    const phase=['not-started','preflight-ok','recording','complete'].includes(this.phase)?this.phase:'unknown';
    const prefixSha=/^[a-f0-9]{64}$/.test(this.receipt.actualPrefixSha256||'')?this.receipt.actualPrefixSha256:null;
    const matched=JSON.stringify(this.receipt.matchedColdPrefixReferenceRuns)===JSON.stringify(COLD_REFERENCE_RUNS)?COLD_REFERENCE_RUNS:null;
    const receipt={schema:'owner-public-safe-v611-mortgage-hold-v1',runId:this.receipt.runId,attempt:this.receipt.attempt,
      release:'app-v1.0.611',apkSha256:APK,coreSha256:CORE,traceDurationMs:TRACE_MS,status:'HOLD',
      failureCode:publicDiagnosticHoldCode(failed?.error??error??cleanupError),outerFailureCode:error?publicDiagnosticHoldCode(error):null,
      cleanupFailureCode:cleanupError?publicDiagnosticHoldCode(cleanupError):null,failedOrdinal:ordinal,observedSteps:count,phase,
      prefixOrdinalCount:Number.isSafeInteger(this.receipt.prefixOrdinalCount)?this.receipt.prefixOrdinalCount:null,
      firstInvalidOrdinal:Number.isSafeInteger(this.receipt.firstInvalidOrdinal)?this.receipt.firstInvalidOrdinal:null,
      actualPrefixSha256:prefixSha,matchedColdPrefixReferenceRuns:matched,reproductionScope:REPRO_SCOPE,originalWarmRouteReproduced:false,freshAppDataClearVerified:this.receipt.freshAppDataClearVerified===true,cacheState:this.receipt.cacheState??null,noPriorFilterVisitInQualifiedScript:this.receipt.noPriorFilterVisitInQualifiedScript===true,preTargetState:this.receipt.preTargetState??null,rateRangeUpdatingVisible:this.receipt.rateRangeUpdatingVisible??null,recorderAttempted:this.traceAttemptedAt!==null,
      ownedRecorderAcknowledged:this.receipt.ownedRecorderAcknowledged===true,
      localRawCleanupVerified:this.receipt.localRawCleanupVerified===true,
      remoteRawCleanupVerified:this.receipt.remoteRawCleanupVerified===true,
      rawTracePublished:false,financialClearance:false,releaseAcceptance:false};
    fs.writeFileSync(path.join(out,'mortgage-perfetto-hold.json'),JSON.stringify(receipt,null,2),{flag:'wx'});
    return receipt;
  }
  saveDiagnosticReport(out,meta,outcome,observed,holdCode){
    need(['HOLD','OBSERVED_TRACE_NOT_CAUSAL'].includes(outcome),'no-complete-trace');
    const safeHold=outcome==='HOLD'?publicDiagnosticHoldCode('PERFETTO_DIAGNOSTIC_HOLD:'+holdCode):null;
    const report={schemaVersion:1,mode:'script',app:meta.app,device:meta.device,startedAt:meta.startedAt,
      finishedAt:new Date().toISOString(),steps:[],journeyCoverage:{},driverErrors:outcome==='HOLD'?1:0,
      mortgagePerfetto:outcome,observedStepCount:Number.isSafeInteger(observed)?Math.min(observed,TARGET_ORDINAL):null,
      stepDetailsWithheld:true,reproductionScope:REPRO_SCOPE,originalWarmRouteReproduced:false,productAudit:false,financialClearance:false,releaseAcceptance:false,rawTracePublished:false};
    if(safeHold)report.holdCode=safeHold;
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2),{flag:'wx'});
    fs.writeFileSync(path.join(out,'report.md'),`# Cold first mortgage filter trace only\n\nNew fresh-app-data first-Rates first-filter route; original 63-action warm route not reproduced. Mode script: MORTGAGE TRACE ONLY - ${outcome}${safeHold?' - '+safeHold:''}; no product, financial or release acceptance. Raw trace not published.\n`,{flag:'wx'});
  }
  save(out){need(this.phase==='complete','no-complete-trace');fs.writeFileSync(path.join(out,'mortgage-perfetto-aggregate.json'),JSON.stringify(this.receipt,null,2),{flag:'wx'});}
}
