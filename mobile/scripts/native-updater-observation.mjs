#!/usr/bin/env node
// Isolated ordinary Android emulator only. Existing exact #920 validation APK
// and real rolling manifest must already be available; this never installs,
// downloads, changes permissions, shares/uploads, or changes app settings.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { parseHierarchy } from '../tools/app-explorer/driver.mjs';

const PKG = 'com.eyex.australianrates';
const expected = {
  head: '27abcdbeff55f8d29ca9dac319c709395e916886',
  candidateVersion: '1.0.248', candidateBuild: '192',
  candidateBytes: 33486483, candidateSHA: '9eec1df92ec0c7644cc037267af957dcf2672d2e10f06cfae7d408042be266ad',
  candidateCert: 'fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c',
  manifestBytes: 757, manifestSHA: 'ac1617162f92aa33bb55fd897cd9d3dace506888a63aea8621120344231a3f89',
  remoteVersion: '1.0.611', remoteBuild: '667', remoteBytes: 84867674,
  remoteSHA: 'f7aa489fc0a7d161253069ab8baf9d5e22fc2f941eedc9792e485d9604aa87ab',
  remoteCert: '5f9ab77ef2b0c68307d652abe28dfa96690851af1a28353bb84d277ef83682c1',
  remoteUrl: 'https://github.com/yanniedog/AR-app/releases/download/app-v1.0.611/app-preview.apk',
};
const argv = process.argv.slice(2);
if (argv.length !== 6 || argv[0] !== '--apk' || argv[2] !== '--manifest' || argv[4] !== '--out') throw new Error('Exact local artifact, real manifest and isolated evidence path required');
const [apk, manifestPath, outArgument] = [argv[1], argv[3], argv[5]];
const root = path.resolve('explorer-out/updater-native');
const out = path.resolve(outArgument);
if (!out.startsWith(root + path.sep) || !out.endsWith('.json') || fs.existsSync(out)) throw new Error('Unique scoped native evidence output required');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const hashFile = async file => {
  const hash = createHash('sha256');
  for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
};
const adb = (args, timeout = 10000, trim = true) => {
  const output = execFileSync('adb', args, { encoding: 'utf8', timeout, maxBuffer: 2 * 1024 * 1024 });
  return trim ? output.trim() : output;
};
const shell = (...args) => adb(['shell', ...args]);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
class EvidenceHold extends Error {}
// Android 14 AOSP EventLogTags and packed logger/event headers bind these
// ten numeric IDs to every category consumed by the continuity proof.
// Binary logcat does not use the optional dynamic-name map.
const requiredEventTags = new Map([
  [30008,'am_anr'], [30011,'am_proc_died'], [30014,'am_proc_start'],
  [30021,'wm_on_paused_called'], [30022,'wm_on_resume_called'],
  [30039,'am_crash'], [30043,'wm_set_resumed_activity'],
  [30049,'wm_on_stop_called'], [30060,'wm_on_destroy_called'],
  [30065,'wm_on_top_resumed_lost_called'],
]);
const requiredEventFields = new Map([
  [30008,'i32,i32,string,i32,string'],
  [30011,'i32,i32,string,i32,i32'],
  [30014,'i32,i32,i32,string,string,string'],
  [30021,'i32,string,string,i64'],
  [30022,'i32,string,string,i64'],
  [30039,'i32,i32,string,i32,string,string,string,i32,i32'],
  [30043,'i32,string,string'],
  [30049,'i32,string,string,i64'],
  [30060,'i32,string,string,i64'],
  [30065,'i32,string,string'],
]);
class TagSchemaHold extends Error {}
const tagCheck = (condition, reason) => { if (!condition) throw new TagSchemaHold(reason); };
function eventRead(args, reason) {
  const result=spawnSync('adb',args,{timeout:15000,maxBuffer:2*1024*1024,
    stdio:['ignore','pipe','pipe']});
  tagCheck(!result.error && result.status===0 && Buffer.isBuffer(result.stdout) &&
    Buffer.isBuffer(result.stderr) && result.stderr.length===0,reason);
  return result.stdout;
}
function decodeEventText(bytes, reason) {
  try { return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(bytes); }
  catch { throw new TagSchemaHold(reason); }
}
function eventTagSchema() {
  // Bind actual successful cat completion on the same raw stdout stream.
  // ADB client status0 on protocol EOF alone cannot prove a complete map.
  const marker=Buffer.from('AR920_V9B_STATIC_TAG_MAP_COMPLETE_20261231_15D2C0FA','ascii');
  const framed=eventRead(['shell','-T',"p=/system/etc/event-log-tags; [ -f \"$p\" ] && [ ! -L \"$p\" ] && [ -r \"$p\" ] && /system/bin/toybox cat \"$p\" && /system/bin/toybox printf '%s' 'AR920_V9B_STATIC_TAG_MAP_COMPLETE_20261231_15D2C0FA'"],'TAG_STATIC_READ');
  const trailerOffset=framed.length-marker.length;
  tagCheck(trailerOffset>=0 && framed.subarray(trailerOffset).equals(marker) &&
    framed.indexOf(marker)===trailerOffset && framed.lastIndexOf(marker)===trailerOffset,'TAG_STATIC_COMPLETION');
  const fixed=framed.subarray(0,trailerOffset);
  const text=decodeEventText(fixed,'TAG_MAP_UTF8');
  tagCheck(text.length>0 && text.endsWith('\n'),'TAG_MAP_FORMAT');
  const ids=new Map(), names=new Map();
  for(const line of text.split('\n')) {
    if(/^[ \t]*(?:#.*)?$/.test(line)) continue;
    const match=/^[ \t]*(\d{1,10})[ \t]+([A-Za-z0-9_.@,-]+)(?:[ \t]+[^\r\n]*)?$/.exec(line);
    tagCheck(match,'TAG_MAP_FORMAT');
    const id=Number(match[1]), name=match[2];
    tagCheck(Number.isInteger(id) && id>=0 && id<=0xffffffff,'TAG_MAP_FORMAT');
    tagCheck(!ids.has(id) && !names.has(name),'TAG_MAP_DUPLICATE');
    ids.set(id,name); names.set(name,id);
  }
  for(const [id,name] of requiredEventTags) {
    tagCheck(ids.get(id)===name && names.get(name)===id,'TAG_REQUIRED_IDENTITY');
  }
  // Prevent an additional static legacy alias at a different compiled ID.
  for(const [id,alias] of [[30021,'am_on_paused_called'],[30022,'am_on_resume_called'],
    [30043,'am_set_resumed_activity'],[30049,'am_on_stop_called']]) {
    tagCheck(!names.has(alias) || names.get(alias)===id,'TAG_REQUIRED_ALIAS');
  }
  return {staticSHA256:sha(fixed),entries:ids.size,requiredPairs:requiredEventTags.size};
}
function sameEventTagSchema(a,b) {
  return a && b && a.staticSHA256===b.staticSHA256 &&
    a.entries===b.entries && a.requiredPairs===b.requiredPairs;
}
function parseEventPayload(bytes) {
  // Tag-only records (zero payload elements) are permitted by Android14
  // android_log_write_list; required continuity tags are never tag-only.
  if(bytes.length===0) return {kind:'empty'};
  let pos=0, nodes=0;
  const take=n=>{
    tagCheck(Number.isInteger(n)&&n>=0&&n<=bytes.length-pos,'EVENT_PAYLOAD_TRUNCATED');
    const out=bytes.subarray(pos,pos+n);
    pos+=n;
    return out;
  };
  function read(depth=0) {
    tagCheck(depth<=9 && ++nodes<=4068,'EVENT_PAYLOAD_BOUND');
    const type=take(1).readUInt8(0);
    if(type===0) return {kind:'i32',value:take(4).readInt32LE(0)};
    if(type===1) return {kind:'i64',value:take(8).readBigInt64LE(0)};
    if(type===2) {
      const len=take(4).readInt32LE(0);
      tagCheck(len>=0,'EVENT_STRING_LENGTH');
      // EventLog Java writers may use modified UTF-8; retain exact length-
      // delimited bytes, never normalize or replace Unicode for proof.
      return {kind:'string',value:take(len)};
    }
    if(type===3) {
      const count=take(1).readUInt8(0);
      tagCheck(depth<9,'EVENT_LIST_BOUND');
      const value=[];
      for(let i=0;i<count;i++) value.push(read(depth+1));
      return {kind:'list',value};
    }
    if(type===4) return {kind:'float',value:take(4).readFloatLE(0)};
    throw new TagSchemaHold('EVENT_PAYLOAD_TYPE');
  }
  const payload=read();
  // Android14 liblog consumes only an optional single final newline after
  // a complete typed payload; any other remainder is an integrity HOLD.
  if(pos===bytes.length-1 && bytes[pos]===0x0a) pos++;
  tagCheck(pos===bytes.length,'EVENT_PAYLOAD_REMAINDER');
  return payload;
}
function parseBinaryEvents(bytes) {
  const rows=[];
  let unknownNumericRows=0, pos=0;
  while(pos<bytes.length) {
    tagCheck(bytes.length-pos>=28,'EVENT_HEADER_TRUNCATED');
    const len=bytes.readUInt16LE(pos), hdr=bytes.readUInt16LE(pos+2);
    tagCheck(hdr===28 && len>=4 && len<=4068 && hdr+len<=5120,'EVENT_HEADER_FORMAT');
    tagCheck(pos+hdr+len<=bytes.length,'EVENT_RECORD_TRUNCATED');
    const pid=bytes.readInt32LE(pos+4),tid=bytes.readUInt32LE(pos+8);
    const sec=bytes.readUInt32LE(pos+12),nsec=bytes.readUInt32LE(pos+16);
    const lid=bytes.readUInt32LE(pos+20),uid=bytes.readUInt32LE(pos+24);
    tagCheck(lid===2 && pid>=0 && sec>=1000000000 && nsec<1000000000,'EVENT_HEADER_IDENTITY');
    const end=pos+hdr+len, id=bytes.readUInt32LE(pos+hdr);
    const payload=parseEventPayload(bytes.subarray(pos+hdr+4,end));
    let fields=null, tag=null;
    if(requiredEventTags.has(id)) {
      tagCheck(payload.kind==='list' &&
        payload.value.map(field=>field.kind).join(',')===requiredEventFields.get(id),'EVENT_REQUIRED_PAYLOAD');
      fields=payload.value;
      tag=requiredEventTags.get(id);
    } else unknownNumericRows++;
    // Whole record, including header, typed payload and any authorized end
    // marker, remains represented; unknown numeric IDs are not discarded.
    rows.push({epoch:sec*1000+Math.floor(nsec/1000000),pid:String(pid),tid,uid,sec,nsec,
      id,tag,fields,payload,hash:sha(bytes.subarray(pos,end))});
    pos=end;
  }
  tagCheck(pos===bytes.length,'EVENT_RECORD_REMAINDER');
  return {rows,unknownNumericRows};
}
function captureEventRows(baseline=null) {
  const before=eventTagSchema();
  tagCheck(!baseline || sameEventTagSchema(before,baseline),'TAG_MAP_DRIFT');
  // adb shell -T uses raw shell-v2 stdout and separate stderr. ADB's
  // client may return zero on abrupt EOF without an exit frame, so require an
  // exact completion trailer on the same stream from a shell AND-list.
  // mksh runs printf only after logcat exits successfully; no fabricated row.
  const marker=Buffer.from('AR920_V9B_BINARY_CAPTURE_COMPLETE_20261231_52E4F014','ascii');
  const framed=eventRead(['shell','-T',"/system/bin/logcat -B -b events -d && /system/bin/toybox printf '%s' 'AR920_V9B_BINARY_CAPTURE_COMPLETE_20261231_52E4F014'"],'EVENT_BINARY_COMMAND');
  const trailerOffset=framed.length-marker.length;
  tagCheck(trailerOffset>=0 && framed.subarray(trailerOffset).equals(marker) &&
    framed.indexOf(marker)===trailerOffset && framed.lastIndexOf(marker)===trailerOffset,'EVENT_BINARY_COMPLETION');
  const bytes=framed.subarray(0,trailerOffset);
  const after=eventTagSchema();
  tagCheck(sameEventTagSchema(before,after),'TAG_MAP_DRIFT');
  const parsed=parseBinaryEvents(bytes);
  return {...parsed,rawSHA256:sha(bytes),schema:before};
}
function asciiEventString(field,re) {
  return field?.kind==='string' && field.value.every(b=>b<=0x7f) &&
    re.test(field.value.toString('latin1'));
}
function exactEventString(field,text) {
  return field?.kind==='string' && field.value.equals(Buffer.from(text,'ascii'));
}
function eventPayloadContainsAscii(payload,text) {
  if(payload.kind==='string') return payload.value.includes(Buffer.from(text,'ascii'));
  if(payload.kind==='list') return payload.value.some(field=>eventPayloadContainsAscii(field,text));
  return false;
}
const assert = (condition, message) => { if (!condition) throw new EvidenceHold(message); };
const evidence = { schema: 1, status: 'HOLD', expected, installerDismissals: 0, samples: [], events: [],
  signingAdvance: 'NOT_ASSESSED_DIFFERENT_SIGNING_CERTIFICATES', noManualDownload: true, noInstall: true, noShareOrUpload: true };
const xmlPath = '/sdcard/ar-updater-observe-' + process.pid + '.xml';
let installedPid = null, previousTail = null, phaseStart = null, initialCheck = null;
let eventSchemaBaseline = null;
let ownedXmlPathAdmitted = false, ownedXmlCreated = false, didDismissInstaller = false, resumeEpoch = null;
let initialTailAnchored = false;
let appendedLogLines = 0, dismissEpoch = null;
const deadlineMs = 12 * 60_000;
const clock = () => performance.now();

function foreground() {
  const lines = shell('dumpsys', 'activity', 'activities').split('\n')
    .filter(line => /(?:mResumedActivity|topResumedActivity|ResumedActivity)\s*[:=]/.test(line));
  const names = new Set(lines.flatMap(line => [...line.matchAll(/\bu\d+\s+([A-Za-z0-9_.]+)\//g)].map(m => m[1])));
  assert(names.size === 1, 'Unique native resumed activity not proven');
  return [...names][0];
}
function currentPid() {
  const result = spawnSync('adb',['shell','pidof',PKG],{encoding:'utf8',timeout:10000,maxBuffer:4096});
  const text = result.stdout?.trim() ?? '';
  if (result.status === 1 && !text && !result.stderr) return null;
  assert(result.status === 0 && /^\d+$/.test(text),'Exact candidate PID lookup unavailable');
  return text;
}
function deviceEpoch() {
  const raw = shell('date', '+%s');
  assert(/^\d{10}$/.test(raw), 'Device epoch unavailable');
  return Number(raw) * 1000;
}
function snapshot() {
  assert(ownedXmlPathAdmitted,'Exact isolated hierarchy path not admitted');
  ownedXmlCreated = true; // partial writes remain our exact admitted path
  const xmlCommand = adb(['shell', 'uiautomator', 'dump', '--compressed', xmlPath], 12000);
  assert(/dumped to/i.test(xmlCommand), 'Native hierarchy dump unavailable');
  const xml = shell('cat', xmlPath);
  assert(xml.includes('<hierarchy') && xml.endsWith('</hierarchy>'), 'Native hierarchy incomplete');
  return { nodes: parseHierarchy(xml), sha256: sha(xml) };
}
const installerPackages = new Set(['com.android.packageinstaller', 'com.google.android.packageinstaller']);
function resumeAfterOneInstallerDismissal() {
  const activity = foreground();
  if (activity === PKG) return false;
  assert(installerPackages.has(activity), 'Unexpected foreground app or update permission/settings; owner action required');
  assert(evidence.installerDismissals === 0, 'Repeated native installer foreground handoff observed');
  // Only dismiss the known system installer once; never tap Install/Allow.
  const state = snapshot();
  assert(state.nodes.some(node => node.pkg === activity), 'Native installer hierarchy not verified');
  evidence.installerDismissals = 1;
  evidence.installerHierarchySHA256 = state.sha256;
  dismissEpoch = deviceEpoch();
  shell('input', 'keyevent', '4');
  return true;
}
const stampPattern = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z)\s+\[(DEBUG|INFO\s*|WARN\s*|ERROR)\]\s+([^:]+):\s*(.*)$/;
function safeUpdateLine(line, launchEpoch) {
  const parsed = stampPattern.exec(line);
  if (!parsed || parsed[3] !== 'app-update') return null;
  const [, ts, level, , message] = parsed;
  assert(Number.isFinite(Date.parse(ts)), 'Invalid native updater log timestamp');
  if (Date.parse(ts) < launchEpoch) return null;
  let match;
  if ((match = /^check (available|current|incompatible) installed=([0-9.]+)\/(\d+) remote=([0-9.]+)\/(\d+)$/.exec(message))) {
    return { ts, kind: 'check', status: match[1], installedVersion: match[2], installedBuild: match[3], remoteVersion: match[4], remoteBuild: match[5] };
  }
  if ((match = /^background download started build=(\d+)$/.exec(message))) return { ts, kind: 'download-start', build: match[1] };
  if ((match = /^download begin build=(\d+) expectedBytes=(\d+|unknown)$/.exec(message))) return { ts, kind: 'download-begin', build: match[1], bytes: match[2] };
  if ((match = /^download complete; verifying build=(\d+) bytes=(\d+)$/.exec(message))) return { ts, kind: 'verifying', build: match[1], bytes: Number(match[2]) };
  if ((match = /^background download ready build=(\d+) bytes=(\d+)$/.exec(message))) return { ts, kind: 'ready', build: match[1], bytes: Number(match[2]) };
  if ((match = /^install requested build=(\d+)$/.exec(message))) return { ts, kind: 'installer-request', build: match[1] };
  if (/^check failed:/.test(message)) return { ts, kind: 'check-error', level: level.trim() };
  if (/^background download (?:failed|cancelled by user)|^download stalled|^post-download failed|^automatic installer handoff failed/.test(message)) return { ts, kind: 'update-terminal-or-retry', level: level.trim() };
  return null;
}
function logTail(snapshot, launchEpoch) {
  const app = snapshot.nodes.filter(n => n.pkg === PKG && n.enabled === true && n.bounds[2] > n.bounds[0] && n.bounds[3] > n.bounds[1]);
  assert(app.some(n => /^Debug log$/i.test(n.text) || /^Debug log$/i.test(n.desc)), 'Exact existing debug log route not visible');
  const candidates = app.filter(n => n.cls === 'TextView' && n.text.includes(' [') && n.text.length <= 20_000 &&
    n.text.split('\n').some(line => stampPattern.test(line)));
  if (candidates.length !== 1) return null;
  // The actual debugLog format may prepend only its exact display-budget
  // notice. Unknown/truncated lines are not silently dropped from custody.
  const lines = candidates[0].text.split('\n');
  if (/^\[Showing newest 16384 bytes of \d+; compact export and Share full evidence are available\]$/.test(lines[0])) lines.shift();
  if (lines.at(-1) === '') lines.pop();
  assert(lines.length && lines.every(line => stampPattern.test(line)), 'Unknown or truncated native local log line');
  if (previousTail === null) {
    // Do not label a late tail as the initial check if startup log custody has
    // already rolled over. Require an actual current-process startup-era entry.
    initialTailAnchored = lines.some(line => {
      const ts = Date.parse(stampPattern.exec(line)[1]);
      return ts >= launchEpoch && ts <= launchEpoch + 10000;
    });
    assert(initialTailAnchored,'Initial local log tail not anchored to actual cold launch');
  }
  const tail = lines.map(line => sha(line));
  assert(tail.length > 0 && tail.length <= 2000, 'Bounded local log tail unavailable');
  let overlap = 0;
  if (previousTail !== null) {
    const matches = [];
    for (let size=1; size<=Math.min(previousTail.length, tail.length); size++) {
      if (previousTail.slice(-size).every((hash,index) => hash === tail[index])) matches.push(size);
    }
    assert(matches.length === 1, 'Native bounded local log tail overlap missing or ambiguous');
    overlap = matches[0];
  }
  previousTail = tail;
  for (const line of lines.slice(overlap)) {
    appendedLogLines++;
    const row = safeUpdateLine(line, launchEpoch);
    if (row) evidence.events.push({ ...row, occurrence: appendedLogLines });
  }
  assert(evidence.events.length <= 128, 'Updater event bound exceeded');
  return { count: tail.length, overlap, appended: tail.length-overlap, tailSHA256: sha(tail.join('\n')),
    newestLineSHA256: tail.at(-1), hierarchySHA256: snapshot.sha256 };
}
function scrollLogWithinActualViewport(snapshot) {
  const view = snapshot.nodes.filter(n => n.pkg === PKG && n.scrollable && n.cls === 'ScrollView' && n.enabled &&
    n.bounds[2] > n.bounds[0] && n.bounds[3] - n.bounds[1] > 300);
  assert(view.length === 1, 'Unique native debug log viewport not proven');
  const [l,t,r,b] = view[0].bounds;
  const x=Math.round((l+r)/2), from=Math.round(t+(b-t)*0.8), to=Math.round(t+(b-t)*0.25);
  shell('input','swipe',String(x),String(from),String(x),String(to),'350');
}
function proveEventContinuity(launchEpoch, launchedEpoch, lowerEpoch, upperEpoch, endEpoch, pid, afterDismissal) {
  // Android14's binary events expose the actual issuer PID, timestamp and
  // compiled numeric tag. App-client resume events must be issued by this
  // exact PID; a system_server resumed-activity record is not process proof.
  const capture=captureEventRows(eventSchemaBaseline);
  const {rows}=capture;
  assert(rows.length && rows[0].epoch <= launchEpoch, 'Native event buffer does not reach actual cold launch');
  // Exact candidate ASCII identity for positive anchors, conservative exact
  // byte substring across all typed strings for interruption detection.
  // Activity.java emits getClassName() in the client-current-PID event;
  // ActivityTaskManagerService emits the flattened package/class separately.
  const candidateClientClass = field => asciiEventString(field,/^com\.eyex\.australianrates\.[A-Za-z_$][A-Za-z0-9_$]*(?:\.[A-Za-z_$][A-Za-z0-9_$]*)*$/);
  const candidateServerComponent = field => asciiEventString(field,/^com\.eyex\.australianrates\/\.?[A-Za-z_$][A-Za-z0-9_$]*(?:\.[A-Za-z_$][A-Za-z0-9_$]*)*$/);
  const packageMention = row => eventPayloadContainsAscii(row.payload,PKG);
  const processStarts = rows.filter(r => r.tag === 'am_proc_start' && r.epoch >= launchEpoch && r.epoch <= launchedEpoch+1000 &&
    r.fields[0].value>=0 && String(r.fields[1].value)===pid && r.fields[2].value>=0 &&
    exactEventString(r.fields[3],PKG));
  assert(processStarts.length === 1, 'Exact actual cold process-start event absent or ambiguous');
  const processStart = processStarts[0];
  const resumeTags = new Set(['wm_on_resume_called','am_on_resume_called']);
  const resumes = (lower,upper) => rows.filter(r => resumeTags.has(r.tag) && r.pid === pid && r.fields[0].value>=0 && candidateClientClass(r.fields[1]) &&
    r.epoch >= lower && r.epoch <= upper+1000 && r.epoch >= processStart.epoch);
  const initialResumes = resumes(launchEpoch,launchedEpoch);
  assert(initialResumes.length === 1, 'Actual cold app-PID resume anchor absent or ambiguous');
  const anchors = afterDismissal ? resumes(lowerEpoch,upperEpoch) : initialResumes;
  assert(anchors.length === 1, 'Actual current foreground app-PID resume anchor absent or ambiguous');
  const anchor = anchors[0];
  const interruptionTags = new Set(['wm_on_paused_called','am_on_paused_called','wm_on_stop_called','am_on_stop_called',
    'wm_on_top_resumed_lost_called','wm_on_destroy_called','am_proc_died','am_anr','am_crash']);
  const processInterruptions = rows.filter(r => r !== processStart && r.epoch >= processStart.epoch && r.epoch <= endEpoch+1000 &&
    (['am_proc_died','am_anr','am_crash','am_proc_start'].includes(r.tag) && packageMention(r)));
  assert(processInterruptions.length === 0, 'Native event stream shows current process restart or failure');
  const interruptions = rows.filter(r => r !== anchor && r.epoch >= anchor.epoch && r.epoch <= endEpoch+1000 &&
    (interruptionTags.has(r.tag) && (r.pid === pid || packageMention(r)) ||
      resumeTags.has(r.tag) ||
      (r.tag === 'wm_set_resumed_activity' || r.tag === 'am_set_resumed_activity') && !candidateServerComponent(r.fields[1])));
  assert(interruptions.length === 0, 'Native event stream shows foreground/process interruption');
  return { eventBufferStart:rows[0].epoch, coldProcessStartEpoch:processStart.epoch, coldProcessStartSHA256:processStart.hash,
    initialResumeEpoch:initialResumes[0].epoch, initialResumeSHA256:initialResumes[0].hash,
    currentResumeEpoch:anchor.epoch, currentResumeSHA256:anchor.hash, resumePID:pid,
    interruptions:0, eventBufferSHA256:capture.rawSHA256, eventTagSchema:capture.schema,
    unknownNumericRows:capture.unknownNumericRows };
}

async function observe() {
  assert(process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY === 'yanniedog/AR-app' && process.env.RUNNER_OS === 'Linux',
    'Ordinary isolated hosted Linux repository workflow only');
  assert(fs.statSync(apk).size === expected.candidateBytes && await hashFile(apk) === expected.candidateSHA,'Exact retained candidate APK mismatch');
  const manifestBytes = fs.readFileSync(manifestPath);
  assert(manifestBytes.length === expected.manifestBytes && sha(manifestBytes) === expected.manifestSHA,'Real official manifest identity mismatch');
  const manifest = JSON.parse(manifestBytes);
  assert(manifest.version === expected.remoteVersion && manifest.build_number === expected.remoteBuild &&
    manifest.package_name === PKG && manifest.bytes === expected.remoteBytes && manifest.sha256 === expected.remoteSHA &&
    manifest.signing_certificate_sha256 === expected.remoteCert && manifest.download_url === expected.remoteUrl &&
    manifest.supported_abis.includes('x86_64') && expected.candidateCert !== expected.remoteCert,'Real manifest/ABI/signer admission mismatch');
  const devices = adb(['devices','-l']).split('\n').slice(1).filter(Boolean);
  assert(devices.length === 1 && /^emulator-\d+\s+device\b/.test(devices[0]) && shell('getprop','ro.kernel.qemu') === '1' &&
    shell('getprop','ro.product.cpu.abi') === 'x86_64','One ordinary x86_64 emulator required, no physical device');
  const packagePaths = shell('pm','path',PKG).split('\n');
  assert(packagePaths.length === 1 && /^package:\/data\/app\/[A-Za-z0-9_./=~-]+\/base\.apk$/.test(packagePaths[0]),'Exact installed single APK path not verified');
  const nativeAPK = shell('sha256sum',packagePaths[0].slice(8)).split(/\s+/)[0];
  const installed = shell('dumpsys','package',PKG);
  assert(nativeAPK === expected.candidateSHA && /\bversionCode=192\b/.test(installed) &&
    /\bversionName=1\.0\.248\b/.test(installed),'Installed candidate bytes/version mismatch');
  assert(currentPid() === null,'Fresh isolated app process required; no force-stop or reset');
  const pathCheck = spawnSync('adb',['shell','test','!','-e',xmlPath],{encoding:'utf8',timeout:10000,maxBuffer:4096});
  assert(pathCheck.status === 0,'Unique temporary hierarchy path is not absent');
  ownedXmlPathAdmitted = true;
  // Bind this process to the real virgin-emulator schema receipt, then
  // recheck before launch and again around final event capture.
  const schemaPath=path.join(path.dirname(out),'event-format.json');
  let preflight;
  try {
    const stat=fs.lstatSync(schemaPath);
    tagCheck(stat.isFile() && !stat.isSymbolicLink() && stat.size>0 && stat.size<=4096,'TAG_PREFLIGHT_RECEIPT');
    preflight=JSON.parse(fs.readFileSync(schemaPath,'utf8'));
  } catch { throw new TagSchemaHold('TAG_PREFLIGHT_RECEIPT'); }
  tagCheck(preflight.schema===1 && preflight.actual===true &&
    preflight.status==='ACTUAL_NATIVE_EVENT_FORMAT_PASS' && preflight.androidSDK===34 &&
    preflight.eventTagSchema?.requiredPairs===requiredEventTags.size,'TAG_PREFLIGHT_RECEIPT');
  eventSchemaBaseline=eventTagSchema();
  tagCheck(sameEventTagSchema(eventSchemaBaseline,preflight.eventTagSchema),'TAG_MAP_DRIFT');
  const launchEpoch = deviceEpoch(), started = clock();
  const startResult = shell('am','start','-W','-a','android.intent.action.VIEW','-d','arrates://debug-log',PKG);
  assert(/Status:\s*ok/i.test(startResult),'Existing native Debug log route launch failed');
  const launchedEpoch = deviceEpoch();
  let scrolls = 0, activeStart = null;
  while (clock() - started < deadlineMs) {
    const pid = currentPid();
    assert(pid && (!installedPid || installedPid === pid),'Candidate process changed or stopped');
    installedPid = pid;
    if (resumeAfterOneInstallerDismissal()) {
      didDismissInstaller = true; resumeEpoch = null;
      activeStart = null; phaseStart = null;
      await sleep(3000); continue;
    }
    assert(foreground() === PKG,'Candidate is not foreground');
    if (didDismissInstaller && resumeEpoch === null) resumeEpoch = deviceEpoch();
    const state = snapshot();
    const tail = logTail(state, launchEpoch);
    if (!tail) {
      assert(scrolls < 8 && activeStart === null,'Actual local log text unavailable; no speculative navigation');
      scrollLogWithinActualViewport(state); scrolls++;
      await sleep(1000); continue;
    }
    const now = clock(), epoch = deviceEpoch();
    evidence.samples.push({ offsetMs: Math.round(now-started), epoch, pid, foreground:PKG, ...tail });
    const checks = evidence.events.filter(r => r.kind === 'check');
    for (const row of checks) assert(row.status === 'available' && row.installedVersion === expected.candidateVersion &&
      row.installedBuild === expected.candidateBuild && row.remoteVersion === expected.remoteVersion &&
      row.remoteBuild === expected.remoteBuild,'Real rolling manifest changed or expected candidate discovery not observed');
    if (checks.length && !initialCheck) initialCheck = checks[0];
    if (!initialCheck) { assert(now-started <= 120000,'Initial real manifest check not captured'); await sleep(15000); continue; }
    if (activeStart === null) {
      activeStart = now;
      phaseStart = Math.max(Date.parse(initialCheck.ts), resumeEpoch ?? 0);
    }
    const periodic = checks.find(row => Date.parse(row.ts) >= phaseStart + 300000);
    const starts = evidence.events.filter(r => r.kind === 'download-start' && r.build === expected.remoteBuild);
    const begins = evidence.events.filter(r => r.kind === 'download-begin' && r.build === expected.remoteBuild);
    const prompts = evidence.events.filter(r => r.kind === 'installer-request' && r.build === expected.remoteBuild);
    assert(starts.length <= 1 && begins.length <= 1 && prompts.length <= 1,'Repeated same-build download or installer request observed');
    if (periodic && now-activeStart >= 300000) {
      assert(foreground() === PKG && currentPid() === installedPid,'Foreground changed at final proof');
      evidence.continuity = proveEventContinuity(launchEpoch, launchedEpoch, dismissEpoch ?? launchEpoch,
        resumeEpoch ?? launchedEpoch, epoch, installedPid, didDismissInstaller);
      assert(Date.parse(initialCheck.ts) >= evidence.continuity.coldProcessStartEpoch &&
        Date.parse(initialCheck.ts) <= launchEpoch+120000 &&
        Date.parse(periodic.ts) >= evidence.continuity.currentResumeEpoch+300000,
        'Initial/periodic updater timestamps lack actual current-process anchors');
      evidence.initialCheck = initialCheck; evidence.periodicCheck = periodic; evidence.initialTailAnchored = initialTailAnchored;
      evidence.activeObservationMs = Math.round(now-activeStart); evidence.pid = installedPid;
      evidence.sameBuildDownloadStarts = starts.length; evidence.sameBuildDownloadBegins = begins.length;
      evidence.sameBuildInstallerRequests = prompts.length;
      evidence.transferRepeatAssessment = starts.length || begins.length ? 'NO_REPEAT_IN_OBSERVED_CONTINUOUS_TAIL' : 'TRANSFER_NOT_OBSERVED';
      evidence.handoffRepeatAssessment = prompts.length || evidence.installerDismissals ? 'NO_REPEAT_IN_OBSERVED_CONTINUOUS_TAIL' : 'HANDOFF_NOT_OBSERVED';
      assert(evidence.transferRepeatAssessment !== 'TRANSFER_NOT_OBSERVED' && evidence.handoffRepeatAssessment !== 'HANDOFF_NOT_OBSERVED','Initial and periodic checks genuine, transfer/handoff repeat behavior unobserved');
      evidence.status = 'ACTUAL_INITIAL_PERIODIC_AND_NO_REPEAT_OBSERVED_SIGNING_ADVANCE_HELD';
      return;
    }
    await sleep(15000);
  }
  throw new EvidenceHold('Bounded actual active periodic observation was not established');
}

try { await observe(); }
catch (error) { evidence.reason = error instanceof EvidenceHold || error instanceof TagSchemaHold ? error.message : 'UNCLASSIFIED_NATIVE_OPERATION_FAILURE'; process.exitCode = 1; }
finally {
  if (ownedXmlCreated) {
    try { shell('rm','-f',xmlPath); } catch { evidence.temporaryHierarchyCleanup = 'unverified'; }
  }
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,JSON.stringify(evidence,null,2),{flag:'wx'});
  console.log('Native updater evidence',evidence.status);
}
