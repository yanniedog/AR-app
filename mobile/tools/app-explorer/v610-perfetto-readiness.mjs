// Isolated recorder compatibility only. No app launch, product journey, raw pull, or financial evidence.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';
import {performance} from 'node:perf_hooks';
const PKG='com.eyex.australianrates', APK='766ab4ff10d2bc4c6dbd265bd3f6e6a1f1e2c6088d83ddcd953c7422aa7748ec';
const SENTINEL='v610-perfetto-readiness-v1', DURATION=8000;
const sha=b=>createHash('sha256').update(b).digest('hex');
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const need=(ok,code)=>{if(!ok)throw Error(`RECORDER_READINESS_HOLD:${code}`)};
function call(args,opts={}){return spawnSync('adb',args,{encoding:'utf8',timeout:5000,maxBuffer:2*1024*1024,...opts});}
function adb(args,opts){const r=call(args,opts);need(r.status===0&&!r.error,'adb-command');return r.stdout;}
function shell(command,opts){return adb(['shell','-T',command],opts);}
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
export function isReadinessProbe(script){return Array.isArray(script)&&script.length===1&&script[0]&&Object.keys(script[0]).length===1&&script[0].diagnostic===SENTINEL;}
export async function runReadinessProbe(args){
  need(process.platform==='linux'&&process.arch==='x64'&&process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_EVENT_NAME==='workflow_dispatch'&&process.env.GITHUB_REF==='refs/heads/codex/v610-mortgage-perfetto-20261229'&&process.env.MODE==='script'&&process.env.TAG==='app-v1.0.610'&&process.env.SCRIPT_JSON==='[{"diagnostic":"v610-perfetto-readiness-v1"}]'&&args.mode==='script'&&args.fresh,'unauthorized-mode');
  const run=process.env.GITHUB_RUN_ID,attempt=process.env.GITHUB_RUN_ATTEMPT;need(/^\d+$/.test(run||'')&&/^\d+$/.test(attempt||''),'run-identity');
  const startedAt=new Date().toISOString(),dir='/data/misc/perfetto-traces',basename=`ar-readiness-${run}-${attempt}.pftrace`,file=`${dir}/${basename}`;
  const receipt={schema:'owner-public-safe-v610-recorder-readiness-v1',release:'app-v1.0.610',run,attempt,durationMs:DURATION,processorDownloaded:false,rawPulled:false,rawPublished:false,productAudit:false,financialClearance:false,releaseAcceptance:false};
  let phase='input',outcome='HOLD',fail=null,pathQualified=false,parentInode=null,ownedTrace=null,traceAtAck=null,watcher=null,watcherPid=null,watcherIdentity=null,watcherClosed=null,recorderPid=null,recorderIdentity=null,recorderAttempted=false,attemptAt=0,closedWrite=false,recorderClosed=false;
  let watchStderr='',watchBad=false,watchPartial='',watchEvents=0;
  const parseWatcherChunk=chunk=>{
    watchPartial+=chunk.toString('utf8');if(watchPartial.length>4096){watchBad=true;return;}
    let i;while((i=watchPartial.indexOf('\n'))>=0){const line=watchPartial.slice(0,i).replace(/\r$/,'');watchPartial=watchPartial.slice(i+1);watchEvents++;if(watchEvents>256){watchBad=true;return;}if(line==='AR_WATCH_CLOSE'&&!closedWrite)closedWrite=true;else watchBad=true;}
  };
  const waitWatcher=async deadline=>{while(!watcherClosed&&performance.now()<deadline)await sleep(100);return watcherClosed;};
  const fileAbsent=label=>{need(parentInode,'parent-identity-missing');exactParent(receipt,`${label}-parent-before`,dir,parentInode);const absent=lstatAbsent(receipt,label,file);exactParent(receipt,`${label}-parent-after`,dir,parentInode);return absent;};
  const recorderPidAbsent=()=>Boolean(recorderPid)&&scopedPidAbsent(receipt,'recorder-exit',recorderPid);
  const waitRecorderAbsent=async deadline=>{while(performance.now()<deadline){const active=activeFor(file,receipt);if(active.length===0)return true;need(active.length===1&&(!recorderPid||active[0]===recorderPid),'recorder-path-ambiguous');await sleep(200);}return false;};
  try{
    const apk=fs.readFileSync('app.apk');need(apk.length===84846102&&sha(apk)===APK,'release-bytes');receipt.apkSha256=APK;
    adb(['wait-for-device'],{timeout:180000});const sdk=shell('getprop ro.build.version.sdk').trim(),abi=shell('getprop ro.product.cpu.abi').trim();need(sdk==='34'&&abi==='x86_64'&&shell('id -u').trim()==='2000','matched-emulator-shell');receipt.device={sdk:Number(sdk),abi};
    const installed=shell(`dumpsys package ${PKG}`);const vn=/versionName=(\S+)/.exec(installed)?.[1],vc=Number(/versionCode=(\d+)/.exec(installed)?.[1]);need(vn==='1.0.610'&&vc===666,'installed-release');receipt.installed={versionName:vn,versionCode:vc};
    phase='capabilities';const help=call(['shell','-T','perfetto --help']),version=call(['shell','-T','perfetto --version']);const text=`${help.stdout||''}\n${help.stderr||''}`,versionText=`${version.stdout||''}\n${version.stderr||''}`;
    receipt.help={...status(help),backgroundWait:text.includes('--background-wait'),notifyFd:text.includes('--notify-fd'),query:text.includes('--query')};
    receipt.version={...status(version),value:(/(?:Perfetto|perfetto)\s+v?(\d+\.\d+(?:\.\d+)?)/.exec(versionText)||/^\s*v?(\d+\.\d+(?:\.\d+)?)\s*$/m.exec(versionText))?.[1]??null};
    need(!help.error&&(help.status===0||help.status===1)&&receipt.help.backgroundWait,'background-wait-unavailable');
    const svc=shell('perfetto --query');receipt.sources={ftrace:svc.includes('linux.ftrace'),processStats:svc.includes('linux.process_stats'),sched:shell('atrace --list_categories').split('\n').some(x=>x.trim().startsWith('sched '))};need(Object.values(receipt.sources).every(Boolean),'sources-unavailable');
    need(shell('command -v inotifyd').trim().length>0,'watcher-unavailable');
    phase='owned-path';parentInode=exactParent(receipt,'initial-parent',dir);const inodeHex=BigInt(parentInode).toString(16);receipt.parentOwnershipVerified=true;need(fileAbsent('fresh-file'),'fresh-file-present');
    need(activeFor(file,receipt).length===0,'recorder-already-active');pathQualified=true;
    phase='watcher';observedShell(receipt,'remote-event-filter',`command -v awk`);
    // Filter on device before the event stream reaches ADB; only the unique target basename can leave the emulator.
    const watcherCmd=`sh -c 'printf "AR_WATCH_PID=%s\\n" "$$" >&2; exec inotifyd - ${dir}' | awk -F '\\t' '$1 ~ /[oux]/ { print "AR_WATCH_INVALID"; fflush(); next } NF == 3 && $2 == "${dir}" && $3 == "${basename}" { if ($1 ~ /[mydDM]/) { print "AR_WATCH_INVALID"; fflush() } else if ($1 ~ /w/) { print "AR_WATCH_CLOSE"; fflush() } }'`;
    watcher=spawn('adb',['shell','-T',watcherCmd],{stdio:['ignore','pipe','pipe']});
    watcher.stdout.on('data',parseWatcherChunk);watcher.stderr.on('data',chunk=>{if(watchStderr.length+chunk.length>4096)watchBad=true;else watchStderr+=chunk.toString('utf8');});watcher.on('error',()=>{watchBad=true;});watcher.on('close',(code,signal)=>{watcherClosed={code,signal};});
    const wd=performance.now()+5000;
    while(performance.now()<wd&&!watchBad&&!watcherClosed&&!/^AR_WATCH_PID=\d+\r?$/m.test(watchStderr))await sleep(100);
    const ids=[...watchStderr.matchAll(/^AR_WATCH_PID=(\d+)\r?$/gm)].map(m=>m[1]);need(ids.length===1&&!watchBad&&!watcherClosed,'watcher-pid-unavailable');watcherPid=ids[0];
    const w=proc(watcherPid);need(exactArgv(w.argv,'inotifyd',['-',dir]),'watcher-identity');watcherIdentity=w.fingerprint;
    // Android14 toybox default watch includes close-write; no :w parsing dependency. Confirm actual fdinfo inode and mask before start.
    let registered=false;while(performance.now()<wd&&!watchBad&&!watcherClosed){const info=shell(`for f in /proc/${watcherPid}/fdinfo/*; do cat "$f"; done`);registered=info.split('\n').some(line=>{const m=/^inotify wd:\S+ ino:([0-9a-f]+) sdev:\S+ mask:([0-9a-f]+)/i.exec(line);return m&&BigInt('0x'+m[1])===BigInt('0x'+inodeHex)&&(BigInt('0x'+m[2])&8n)!==0n;});if(registered)break;await sleep(100);}
    need(registered&&!closedWrite&&!watchBad&&!watcherClosed,'close-write-watch-not-registered');receipt.watchRegisteredBeforeStart=true;need(fileAbsent('pre-recorder-fresh-file'),'pre-recorder-file-present');
    phase='recorder-readiness';const cfg=`duration_ms: ${DURATION}\nbuffers { size_kb: 8192 fill_policy: DISCARD }\ndata_sources { config { name: "linux.ftrace" ftrace_config { ftrace_events: "sched/sched_switch" ftrace_events: "sched/sched_waking" } } }\ndata_sources { config { name: "linux.process_stats" process_stats_config { scan_all_processes_on_start: true } } }\n`;
    recorderAttempted=true;attemptAt=performance.now();const rr=call(['shell','-T',`perfetto --background-wait --txt -c - -o ${file}`],{input:cfg,timeout:35000});receipt.backgroundWait=status(rr);const pid=(rr.stdout||'').trim();
    need(!rr.error&&rr.status===0&&/^\d+$/.test(pid),'recorder-ready-ack');recorderPid=pid;
    const r=proc(pid);need(exactArgv(r.argv,'perfetto',['--background-wait','--txt','-c','-','-o',file]),'recorder-identity');recorderIdentity=r.fingerprint;need(JSON.stringify(activeFor(file,receipt))===JSON.stringify([pid]),'recorder-path-identity');receipt.ownedRecorderAcknowledged=true;exactParent(receipt,'ack-parent',dir,parentInode);traceAtAck=exactRegularFile(receipt,'ack-trace-file',file);
    phase='natural-close';const deadline=attemptAt+35000+DURATION+10000;
    while(performance.now()<deadline&&!watchBad&&!watcherClosed){if(closedWrite&&activeFor(file,receipt).length===0&&recorderPidAbsent()){recorderClosed=true;break;}await sleep(200);}
    need(recorderClosed&&closedWrite&&!watchBad&&!watcherClosed&&recorderIdentity&&activeFor(file,receipt).length===0&&recorderPidAbsent(),'close-write-or-process-absence-unverified');
    exactParent(receipt,'closed-parent',dir,parentInode);ownedTrace=exactRegularFile(receipt,'closed-trace-file',file);need(traceAtAck&&ownedTrace.inode===traceAtAck.inode,'closed-trace-inode-changed');const traceBytes=ownedTrace.bytes;need(Number.isInteger(traceBytes)&&traceBytes>0&&traceBytes<=16*1024*1024,'trace-size-bound');
    receipt.closeWriteObserved=true;receipt.recorderNaturalExit=true;receipt.traceBytes=traceBytes;receipt.traceDurationNotParsed=true;outcome='PASS';phase='completed';
  }catch(e){fail=String(e?.message||'').match(/^RECORDER_READINESS_HOLD:[a-z-]+$/)?.[0]||'RECORDER_READINESS_HOLD:unexpected';}
  finally{
    // Do not signal recorder. Exact live watcher is the only remote process eligible for a TERM.
    let closeVerified=false,watcherStopPermitted=false;
    try{
      if(recorderAttempted){
        const absent=recorderClosed?activeFor(file,receipt).length===0:await waitRecorderAbsent(attemptAt+35000+DURATION+10000);
        // The wait result is evidence, not permission by itself: retain exact close-write, owned PID identity and PID/path absence.
        watcherStopPermitted=absent===true&&closedWrite&&Boolean(recorderIdentity)&&!watchBad&&activeFor(file,receipt).length===0&&recorderPidAbsent();
        if(watcherStopPermitted)recorderClosed=true;
      }else if(pathQualified){
        watcherStopPermitted=activeFor(file,receipt).length===0&&fileAbsent('no-recorder-file');
      }else watcherStopPermitted=!watcher;
      receipt.watcherStopPermitted=watcherStopPermitted;
      need(watcherStopPermitted,'recorder-closure-unverified');
      if(watcher&&watcherPid&&watcherIdentity&&!watcherClosed){const w=proc(watcherPid);need(w.fingerprint===watcherIdentity,'watcher-identity-changed');shell(`kill -TERM ${watcherPid}`);await waitWatcher(performance.now()+5000);}
      if(watcherPid){closeVerified=Boolean(watcherClosed)&&scopedPidAbsent(receipt,'watcher-exit',watcherPid);}else closeVerified=!watcher||Boolean(watcherClosed);
      if(pathQualified&&watcherStopPermitted&&(!recorderAttempted||(recorderClosed&&closedWrite&&recorderIdentity&&activeFor(file,receipt).length===0&&recorderPidAbsent()))&&closeVerified){
        if(recorderAttempted){exactParent(receipt,'cleanup-parent',dir,parentInode);const candidate=exactRegularFile(receipt,'cleanup-trace-file',file);need(ownedTrace&&candidate.inode===ownedTrace.inode&&candidate.bytes===ownedTrace.bytes&&candidate.mode===ownedTrace.mode,'cleanup-trace-identity');observedShell(receipt,'cleanup-exact-file',`test "$(LC_ALL=C stat -c '%f %u %h %i %s' ${file})" = "${ownedTrace.mode} 2000 1 ${ownedTrace.inode} ${ownedTrace.bytes}" && rm -- ${file}`);need(fileAbsent('cleanup-exact-file-absent'),'cleanup-exact-file-still-present');}
        else need(fileAbsent('cleanup-no-file'),'cleanup-unexpected-file');
        receipt.rawCleanupVerified=true;
      }else if(pathQualified){receipt.rawCleanupVerified=false;outcome='HOLD';fail??='RECORDER_READINESS_HOLD:uncertain-custody';}
    }catch(e){outcome='HOLD';fail??='RECORDER_READINESS_HOLD:cleanup-unverified';receipt.rawCleanupVerified=false;}
    finally{
      if(watcher&&!watcherClosed){
        if(watcherStopPermitted){watcher.kill('SIGTERM');await waitWatcher(performance.now()+2000);}
        else{
          // No remote or local signal, no pipe destruction, no raw removal while recorder closure is uncertain.
          // The disposable job/emulator teardown owns remaining processes; unref does not send a signal.
          receipt.watcherPreservedForTeardown=true;
          watcher.unref();watcher.stdout?.unref?.();watcher.stderr?.unref?.();
        }
      }
    }
  }
  receipt.status=outcome;receipt.lastPhase=phase;receipt.holdReason=fail;receipt.finishedAt=new Date().toISOString();
  fs.mkdirSync(args.out,{recursive:true});fs.writeFileSync(path.join(args.out,'recorder-readiness.json'),JSON.stringify(receipt,null,2),{flag:'wx'});
  // Deliberately a real recorder-only report, with no invented app step or financial/session pass.
  const report={schemaVersion:1,mode:'script',app:receipt.installed??null,device:receipt.device??null,startedAt,finishedAt:receipt.finishedAt,steps:[],journeyCoverage:{},driverErrors:outcome==='PASS'?0:1,recorderReadiness:outcome,productAudit:false,financialClearance:false};
  fs.writeFileSync(path.join(args.out,'report.json'),JSON.stringify(report,null,2),{flag:'wx'});
  fs.writeFileSync(path.join(args.out,'report.md'),`# Recorder readiness only\n\nMode script: RECORDER READINESS ONLY - ${outcome}${fail?' - '+fail:''}; no product, financial or release acceptance. Raw trace not pulled or published.\n`,{flag:'wx'});
  if(outcome!=='PASS')process.exitCode=1;
}
