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
const assert = (condition, message) => { if (!condition) throw new EvidenceHold(message); };
const evidence = { schema: 1, status: 'HOLD', expected, installerDismissals: 0, samples: [], events: [],
  signingAdvance: 'NOT_ASSESSED_DIFFERENT_SIGNING_CERTIFICATES', noManualDownload: true, noInstall: true, noShareOrUpload: true };
const xmlPath = '/sdcard/ar-updater-observe-' + process.pid + '.xml';
let installedPid = null, previousTail = null, phaseStart = null, initialCheck = null;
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
  // Android's documented threadtime + epoch modifiers expose issuer PID,
  // timestamp and tag. App-client resume events must be issued by this exact
  // PID; a system_server resumed-activity line is not a process proof.
  // API 34 AOSP epoch seconds are space-padded to width 19 before the millisecond fraction.
  let raw;
  try { raw = adb(['logcat','-b','events','-v','threadtime','-v','epoch','-d'],15000,false); }
  catch { throw new EvidenceHold('EVENT_LOGCAT_COMMAND'); }
  const rows = [];
  for (const line of raw.split('\n')) {
    if (!line.trim() || /^-+ beginning of events$/.test(line)) continue;
    // An unmapped binary tag may denote a required continuity event: hold, never skip it.
    assert(!/^ {9}\d{10}\.\d{3}\s+\d+\s+\d+\s+[VDIWEAF]\s+\[\d{1,10}\]\s*:/.test(line), 'EVENT_UNKNOWN_TAG');
    const m=/^ {9}(\d{10}\.\d{3})\s+(\d+)\s+(\d+)\s+[VDIWEAF]\s+([A-Za-z0-9_]+)\s*:\s*(.*)$/.exec(line);
    assert(m, 'EVENT_ROW_FORMAT');
    rows.push({epoch:Number(m[1])*1000, pid:m[2], tag:m[4], body:m[5], hash:sha(line)});
  }
  assert(rows.length && rows[0].epoch <= launchEpoch, 'Native event buffer does not reach actual cold launch');
  const packageMention = body => /(?:^|[\[,\s])com\.eyex\.australianrates(?:[/.][A-Za-z0-9_.$/]+)?(?=$|[\],\s])/.test(body);
  const processStarts = rows.filter(r => r.tag === 'am_proc_start' && r.epoch >= launchEpoch && r.epoch <= launchedEpoch+1000 &&
    /^\[\d+,\s*(\d+),\s*\d+,\s*com\.eyex\.australianrates,/.exec(r.body)?.[1] === pid);
  assert(processStarts.length === 1, 'Exact actual cold process-start event absent or ambiguous');
  const processStart = processStarts[0];
  const resumeTags = new Set(['wm_on_resume_called','am_on_resume_called']);
  const resumes = (lower,upper) => rows.filter(r => resumeTags.has(r.tag) && r.pid === pid && packageMention(r.body) &&
    r.epoch >= lower && r.epoch <= upper+1000 && r.epoch >= processStart.epoch);
  const initialResumes = resumes(launchEpoch,launchedEpoch);
  assert(initialResumes.length === 1, 'Actual cold app-PID resume anchor absent or ambiguous');
  const anchors = afterDismissal ? resumes(lowerEpoch,upperEpoch) : initialResumes;
  assert(anchors.length === 1, 'Actual current foreground app-PID resume anchor absent or ambiguous');
  const anchor = anchors[0];
  const interruptionTags = new Set(['wm_on_paused_called','am_on_paused_called','wm_on_stop_called','am_on_stop_called',
    'wm_on_top_resumed_lost_called','wm_on_destroy_called','am_proc_died','am_anr','am_crash']);
  const processInterruptions = rows.filter(r => r !== processStart && r.epoch >= processStart.epoch && r.epoch <= endEpoch+1000 &&
    (['am_proc_died','am_anr','am_crash','am_proc_start'].includes(r.tag) && packageMention(r.body)));
  assert(processInterruptions.length === 0, 'Native event stream shows current process restart or failure');
  const interruptions = rows.filter(r => r !== anchor && r.epoch >= anchor.epoch && r.epoch <= endEpoch+1000 &&
    (interruptionTags.has(r.tag) && (r.pid === pid || packageMention(r.body)) ||
      resumeTags.has(r.tag) ||
      (r.tag === 'wm_set_resumed_activity' || r.tag === 'am_set_resumed_activity') && !packageMention(r.body)));
  assert(interruptions.length === 0, 'Native event stream shows foreground/process interruption');
  return { eventBufferStart:rows[0].epoch, coldProcessStartEpoch:processStart.epoch, coldProcessStartSHA256:processStart.hash,
    initialResumeEpoch:initialResumes[0].epoch, initialResumeSHA256:initialResumes[0].hash,
    currentResumeEpoch:anchor.epoch, currentResumeSHA256:anchor.hash, resumePID:pid,
    interruptions:0, eventBufferSHA256:sha(raw) };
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
catch (error) { evidence.reason = error instanceof EvidenceHold ? error.message : 'UNCLASSIFIED_NATIVE_OPERATION_FAILURE'; process.exitCode = 1; }
finally {
  if (ownedXmlCreated) {
    try { shell('rm','-f',xmlPath); } catch { evidence.temporaryHierarchyCleanup = 'unverified'; }
  }
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,JSON.stringify(evidence,null,2),{flag:'wx'});
  console.log('Native updater evidence',evidence.status);
}
