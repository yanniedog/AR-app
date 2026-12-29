// Deliberately narrow diagnostic, not a release, financial gate, app change or audit.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
const PKG='com.eyex.australianrates';
const APK='766ab4ff10d2bc4c6dbd265bd3f6e6a1f1e2c6088d83ddcd953c7422aa7748ec';
const CORE='055def135107656e2105f8d71f16eacfb5b66d50028d251114c5aaf449c7cc14';
const ARCHIVE='62c848fba22e66fb870e2832f697ba0a6a7ce91305b2b16454dadf20051d8e10';
const TRACE_MS=40000, CAP=64*1024*1024;
const SENTINEL='v610-mortgage-perfetto-v1';
// Exact action-only projection from actual released session 52453010296, report SHA84aa6041... .
const PREFIX='10b5204e32e5ff3b597638aa7bcba7b13abdc9730272153ca89edba45c3e7f46';
const PREFIX_FIELDS=['n','name','session','alive','settleTimedOut','tapped','at','launchKind','route','scrollEndVerified','nativeShareEvidence','retapped','skipped','error','recoveredAssertion','captureWithheld','anr','deadEnd','recovered'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const need=(ok,code)=>{if(!ok)throw Error(`PERFETTO_DIAGNOSTIC_HOLD:${code}`)};
function checked(file,args,opts={}) {
  const r=spawnSync(file,args,{encoding:'utf8',timeout:10000,maxBuffer:8*1024*1024,...opts});
  need(r.status===0&&!r.error,'command-unavailable'); return r.stdout;
}
function adb(args,opts) { return checked('adb',args,opts); }
function pathHash(file,size,digest){need(fs.statSync(file).size===size&&sha(fs.readFileSync(file))===digest,'exact-input-mismatch');}
function exactSource(file,digest){need(sha(fs.readFileSync(file))===digest,'walkthrough-mismatch');}
export function isV610Diagnostic(script) {
  return Array.isArray(script)&&script.length===1&&script[0]&&Object.keys(script[0]).length===1&&script[0].diagnostic===SENTINEL;
}
export class MortgagePerfetto {
  constructor(args,sourceDir) {
    need(process.platform==='linux'&&process.arch==='x64'&&process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_EVENT_NAME==='workflow_dispatch'&&process.env.GITHUB_REF==='refs/heads/codex/v610-mortgage-perfetto-20261229'&&process.env.MODE==='script'&&process.env.TAG==='app-v1.0.610'&&args.mode==='script'&&args.fresh,'unauthorized-mode');
    const id=process.env.GITHUB_RUN_ID, attempt=process.env.GITHUB_RUN_ATTEMPT;
    need(/^\d+$/.test(id||'')&&/^\d+$/.test(attempt||''),'run-identity');
    pathHash('app.apk',84846102,APK);
    exactSource(path.join(sourceDir,'scripts/session.json'),'df40d4be77f5059c8add7e3e7c16bb75332a4762298df225b4a60ab175f69230');
    exactSource(path.join(sourceDir,'scripts/journeys.json'),'c18a4a4e377323bb8206a84d4739d0a97b2a4ede7a6829b95af5a01a790843aa');
    this.deviceFile=`/data/misc/perfetto-traces/ar-v610-${id}-${attempt}.pftrace`;
    this.tmp=null;this.tracePid=null;this.traceAttemptedAt=null;this.traceClosed=false;this.traceChild=null;this.childClosed=null;this.recorderIdentity=null;this.phase='not-started';this.tapAt=null;this.edition=null;this.editionPid=null;this.editionEpoch=0;
    this.receipt={schema:'owner-public-safe-v610-mortgage-trace-v1',runId:id,attempt,release:'app-v1.0.610',apkSha256:APK,coreSha256:CORE,traceDurationMs:TRACE_MS,financialClearance:false,releaseAcceptance:false};
  }
  preflight() {
    need(adb(['shell','getprop','ro.build.version.sdk']).trim()==='34'&&adb(['shell','getprop','ro.product.cpu.abi']).trim()==='x86_64','emulator-image');
    need(adb(['shell','id','-u']).trim()==='2000','adb-shell-identity');
    const help=spawnSync('adb',['shell','perfetto','--help'],{encoding:'utf8',timeout:5000,maxBuffer:1024*1024});need(!help.error&&(help.status===0||help.status===1)&&`${help.stdout}\n${help.stderr}`.includes('--notify-fd'),'owned-recorder-readiness-unavailable');
    const svc=adb(['shell','perfetto','--query']);
    need(svc.includes('linux.ftrace')&&svc.includes('linux.process_stats'),'system-trace-sources');
    need(adb(['shell','atrace','--list_categories']).split('\n').some(x=>x.trim().startsWith('sched ')),'scheduler-category');
    need(adb(['shell',`test ! -e ${this.deviceFile} && test -w /data/misc/perfetto-traces`])==='','device-custody');
    need(this.activeRecorders().length===0,'recorder-list-preflight');
    // Only this explicit diagnostic can fetch the 16 MB official pinned processor.
    // Executable is scoped to a runner temp directory, never installed globally.
    this.tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ar-v610-perfetto-'));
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
    need(version.versionName==='1.0.610'&&version.versionCode===666,'installed-release');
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
    need(this.edition&&this.edition.pid===pid&&this.edition.epoch===this.editionEpoch&&this.edition.day==='2026-12-29'&&this.edition.core===CORE,'displayed-payload');
    return pid;
  }
  verifyPrefix(steps,label,at){
    need(steps.length===63&&steps.every((step,i)=>step.n===i+1&&step.alive===true&&step.settleTimedOut===(i===13)&&!step.error&&!step.skipped&&!step.retapped&&!step.recoveredAssertion&&!step.captureWithheld&&!step.anr&&!step.deadEnd),'actual-prefix-diverged');
    const projection=steps.map(step=>PREFIX_FIELDS.map(k=>step[k]??null));
    need(sha(Buffer.from(JSON.stringify(projection)))===PREFIX,'actual-prefix-action-digest');
    need(label==='Temporary filters'&&JSON.stringify(at)==='[80,633]','target-action-mismatch');
    this.receipt.actualPrefixSha256=PREFIX;
  }
  activeRecorders(){
    const ps=adb(['shell','ps','-A','-o','PID,ARGS'],{timeout:5000}).trim().split('\n');
    need(/^\s*PID\s+ARGS\s*$/.test(ps[0]),'recorder-list-unavailable');
    return ps.slice(1).filter(x=>x.includes(this.deviceFile)).map(line=>{const row=/^\s*(\d+)\s+(.+)$/.exec(line);need(row&&row[2].includes('perfetto')&&row[2].includes(this.deviceFile),'recorder-list-ambiguous');return row[1];});
  }
  identityOfRecorder(pid){
    need(/^\d+$/.test(pid),'recorder-pid');
    const cmdline=adb(['shell','cat',`/proc/${pid}/cmdline`],{timeout:3000});
    const stat=adb(['shell','cat',`/proc/${pid}/stat`],{timeout:3000});
    const args=cmdline.split('\0').filter(Boolean);
    const tail=stat.slice(stat.lastIndexOf(')')+2).trim().split(/\s+/);
    need(args.length===8&&/^(?:\/system\/bin\/)?perfetto$/.test(args[0])&&args.slice(1).join(' ')==`--notify-fd 1 --txt -c - -o ${this.deviceFile}`&&tail.length>19&&/^\d+$/.test(tail[19]),'recorder-identity-mismatch');
    return sha(Buffer.from(cmdline+'\0'+tail[19]));
  }
  async waitClosed(deadline){while(!this.childClosed&&performance.now()<deadline)await sleep(200);return this.childClosed;}
  async begin() {
    need(this.phase==='preflight-ok','one-trace-only');
    const pid=this.refreshEdition(64);this.appPid=Number(pid);this.appEditionEpoch=this.editionEpoch;this.receipt.editionObservedBeforeStep=this.edition.ordinal;
    const config=`duration_ms: ${TRACE_MS}\nbuffers { size_kb: 32768 fill_policy: DISCARD }\ndata_sources { config { name: "linux.ftrace" ftrace_config { ftrace_events: "sched/sched_switch" ftrace_events: "sched/sched_waking" ftrace_events: "sched/sched_process_exit" ftrace_events: "task/task_rename" } } }\ndata_sources { config { name: "linux.process_stats" process_stats_config { scan_all_processes_on_start: true } } }\n`;
    need(this.activeRecorders().length===0,'recorder-path-already-active');
    // Foreground exec preserves one owned recorder PID and one ADB child. Notify FD yields one readiness byte, never detach.
    const command=`printf 'AR_TRACE_PID=%s\\n' "$$" >&2; exec perfetto --notify-fd 1 --txt -c - -o ${this.deviceFile}`;
    this.traceAttemptedAt=performance.now();
    const child=spawn('adb',['shell','-T',command],{stdio:['pipe','pipe','pipe']});this.traceChild=child;
    let stdout=Buffer.alloc(0),stderr='',bad=false;
    child.stdout.on('data',chunk=>{if(stdout.length+chunk.length>8){bad=true;}else stdout=Buffer.concat([stdout,chunk]);});
    child.stderr.on('data',chunk=>{if(stderr.length+chunk.length>32768){bad=true;}else stderr+=chunk.toString('utf8');});
    child.on('error',()=>{bad=true;});child.stdin.on('error',()=>{bad=true;});
    child.on('close',(code,signal)=>{this.childClosed={code,signal};});child.stdin.end(config);
    const deadline=this.traceAttemptedAt+15000;
    while(performance.now()<deadline&&!bad&&!this.childClosed&&(stdout.length===0||!/^AR_TRACE_PID=\d+\r?$/m.test(stderr))) await sleep(100);
    const ids=[...stderr.matchAll(/^AR_TRACE_PID=(\d+)\r?$/gm)].map(m=>m[1]);
    if(ids.length===1){this.tracePid=ids[0];this.recorderIdentity=this.identityOfRecorder(this.tracePid);}
    need(!bad&&!this.childClosed&&ids.length===1&&stdout.length===1&&stdout[0]===0&&this.recorderIdentity&&JSON.stringify(this.activeRecorders())===JSON.stringify([this.tracePid]),'trace-start-readiness');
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
    const afterPid=this.refreshEdition(64);need(Number(afterPid)===this.appPid&&this.editionEpoch===this.appEditionEpoch,'target-pid-or-edition-changed');
    this.receipt.editionObservedAfterStep=this.edition.ordinal;this.receipt.targetPidContinuity=true;
    const closed=await this.waitClosed(this.traceAttemptedAt+TRACE_MS+16000);
    need(closed&&closed.code===0&&closed.signal===null&&this.activeRecorders().length===0,'trace-close-unverified');this.traceClosed=true;
    const size=Number(adb(['shell','stat','-c','%s',this.deviceFile]).trim());need(Number.isInteger(size)&&size>0&&size<=CAP,'trace-size');
    const raw=path.join(this.tmp,'trace.pftrace');adb(['pull',this.deviceFile,raw],{timeout:30000});need(fs.statSync(raw).size===size,'trace-transfer-size');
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
    // Never remove an open recorder output. On uncertain startup wait the hard duration plus transport margin, then verify exact owned identity/closure.
    let removed=true;
    try {
      if(this.traceAttemptedAt!==null){
        if(!this.traceClosed) {
          await this.waitClosed(this.traceAttemptedAt+TRACE_MS+16000);
          let active=this.activeRecorders();
          if(active.length===1&&this.tracePid===active[0]&&this.recorderIdentity&&this.identityOfRecorder(this.tracePid)===this.recorderIdentity){
            // Only the exact recorder exec PID and identical process start time/argv can be terminated. No process-name/global kill.
            adb(['shell','kill','-TERM',this.tracePid],{timeout:3000});
            await this.waitClosed(performance.now()+5000);active=this.activeRecorders();
          }
          need(active.length===0&&this.childClosed,'raw-custody-closure-unverified');this.traceClosed=true;
        }
        const r=spawnSync('adb',['shell',`rm -f ${this.deviceFile} && test ! -e ${this.deviceFile}`],{encoding:'utf8',timeout:5000});removed=r.status===0&&!r.error;
      }
    } finally {
      // If remote identity/closure failed, only the owned host ADB connection may be closed; no unverified remote PID is signalled, no raw artifact is emitted.
      if(this.traceChild&&!this.childClosed){this.traceChild.kill('SIGTERM');await this.waitClosed(performance.now()+2000);}
      if(this.tmp){fs.rmSync(this.tmp,{recursive:true,force:true});removed=removed&&!fs.existsSync(this.tmp);}
    }
    need(removed&&(this.traceAttemptedAt===null||this.traceClosed),'raw-custody-cleanup');
  }
  save(out){need(this.phase==='complete','no-complete-trace');fs.writeFileSync(path.join(out,'mortgage-perfetto-aggregate.json'),JSON.stringify(this.receipt,null,2),{flag:'wx'});}
}
