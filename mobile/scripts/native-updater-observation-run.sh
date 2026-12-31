#!/usr/bin/env bash
# Review-only until the isolated branch and one manual dispatch are admitted.
set -euo pipefail
# Only the exact ordinary admission invocation gets a bounded fixed-stage
# failure marker. No output directory, xtrace, command text or raw API data.
admission_stage=BOOT_CONTEXT
admission_failure_receipt() {
  local rc=$?
  trap - EXIT
  if (( rc != 0 )); then
    printf 'AR920_PREFLIGHT_HOLD:%s:%d\n' "$admission_stage" "$rc" >&2 || :
  fi
  exit "$rc"
}
if [[ "$#" = 1 && "$1" = admit ]]; then
  trap admission_failure_receipt EXIT
fi
umask 077
readonly HEAD920=27abcdbeff55f8d29ca9dac319c709395e916886
readonly APK_SHA=9eec1df92ec0c7644cc037267af957dcf2672d2e10f06cfae7d408042be266ad
readonly CERT=fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c
readonly MANIFEST_SHA=ac1617162f92aa33bb55fd897cd9d3dace506888a63aea8621120344231a3f89
readonly HARNESS_SHA=86066130330f658b8dd6d3f7e9a46d4e65dc6ac58c1d5600f08ba4b1367453cc
readonly DRIVER_SHA=243353f24995e8103d14c8b33352644e3481c54b4ac82779ce6ce22e823ce718
readonly PKG=com.eyex.australianrates
readonly APK_ARTIFACT_ID=18239434050
readonly APK_RUN_ID=52748657209
readonly APK_ARTIFACT_SHA=80279eb843a5520953b375357167cb3778a119ab12a028214bbb338130825c61
readonly APK_ARTIFACT_NAME=android-emulator-x86_64-$HEAD920
admission_stage=INPUT_CONTEXT
[[ "$#" = 1 && "$GITHUB_ACTIONS" = true && "$GITHUB_REPOSITORY" = yanniedog/AR-app && "$RUNNER_OS" = Linux ]]
admission_stage=EVENT_REF_ATTEMPT
[[ "$GITHUB_EVENT_NAME" = workflow_dispatch && "$GITHUB_REF" = refs/heads/diagnostic/app-920-updater-native-v10-20261231 && "$GITHUB_RUN_ATTEMPT" = 1 ]]
admission_stage=INPUT_VALUES
[[ "$GITHUB_RUN_ID" =~ ^[0-9]+$ && "$INPUT_TAG" = app-v1.0.611 && "$INPUT_MODE" = script && "$INPUT_AUDIT" = live && "$INPUT_FRESH" = true ]]
admission_stage=NONCE_BLANKS
[[ "$INPUT_NONCE" = updater-native-920-v10-20261231 && -z "$INPUT_NOTIFY_PR" && -z "$INPUT_ROUTES" && -z "$AR920_DISPATCH_SCRIPT" ]]
admission_stage=GIT_PARENT_HEAD
[[ "$(git rev-parse HEAD^)" = "$HEAD920" && "$(git rev-parse HEAD)" = "$GITHUB_SHA" ]]
admission_stage=GIT_DIFF_SCOPE
[[ "$(git diff --name-only "$HEAD920" "$GITHUB_SHA" | LC_ALL=C sort)" = "$(printf '%s\n' .github/workflows/app-explorer.yml mobile/scripts/native-updater-observation-run.sh mobile/scripts/native-updater-observation.mjs | LC_ALL=C sort)" ]]
admission_stage=SOURCE_HASHES
printf '%s  %s\n' "$HARNESS_SHA" mobile/scripts/native-updater-observation.mjs "$DRIVER_SHA" mobile/tools/app-explorer/driver.mjs | sha256sum --check --status
admission_stage=NODE_SYNTAX
node --check mobile/scripts/native-updater-observation.mjs
admission_stage=WORKSPACE_CWD
root="$(pwd -P)"
admission_stage=WORKSPACE_PATH
[[ "$root" = "$(realpath -e -- "$GITHUB_WORKSPACE")" && ! -L "$GITHUB_WORKSPACE" ]]
# Source-review evidence: one ordinary POST cancel on the zero-job run returned
# HTTP 409 "Cannot cancel a workflow run that has not been queued yet."
# 2026-12-30T22:43:32Z, request E61B:13F674:1355886:1E71D50:6B358914.
# This is a fixed, independently reviewed external observation, NOT a runtime
# cancellation proof. Never retry cancellation or generalize the exception.
readonly GHOST_ID=47899580270
readonly GHOST_HEAD=477844aa6c41e18e85a6428f9a5ec7b0554ea44c
readonly GHOST_WORKFLOW=410190420
readonly GHOST_TIME=2026-12-07T19:12:48Z
readonly GHOST_CURRENT_MAIN=8024bc1f31a47cdfc782766d2ba5b141e2f49763
readonly GHOST_SUCCESSOR=52841023819
readonly GHOST_SHAPE='type=="object" and .id==$ghost and .head_sha==$oldhead
  and .workflow_id==$workflow and .name=="pr-auto-merge"
  and .path==".github/workflows/pr-auto-merge.yml" and .event=="workflow_run"
  and .head_branch=="main" and .run_attempt==1 and .status=="queued"
  and has("conclusion") and .conclusion==null and .pull_requests==[]
  and .created_at==$time and .updated_at==$time and .run_started_at==$time'
ghost_classified=false
ghost_run_pin() {
  admission_stage=GHOST_DIRECT
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID" | jq -e \
    --argjson ghost "$GHOST_ID" --arg oldhead "$GHOST_HEAD" \
    --argjson workflow "$GHOST_WORKFLOW" --arg time "$GHOST_TIME" \
    "$GHOST_SHAPE" >/dev/null
  admission_stage=GHOST_JOBS
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID/jobs?filter=all&per_page=100" | jq -e \
    '.total_count==0 and .jobs==[]' >/dev/null
  admission_stage=GHOST_ARTIFACTS
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID/artifacts?per_page=100" | jq -e \
    '.total_count==0 and .artifacts==[]' >/dev/null
  # Exact current-main pin binds the reviewed current workflow dependency
  # inventory. A new source head must return to independent review.
  admission_stage=CURRENT_MAIN
  gh api "repos/$GITHUB_REPOSITORY/branches/main" | jq -e \
    --arg main "$GHOST_CURRENT_MAIN" '.name=="main" and .commit.sha==$main' >/dev/null
  admission_stage=GHOST_ORIGINAL_PR
  gh api "repos/$GITHUB_REPOSITORY/pulls/783" | jq -e \
    --arg oldhead "$GHOST_HEAD" \
    '.number==783 and .state=="closed" and .merged==true and .merge_commit_sha==$oldhead and .merged_at=="2026-12-07T17:13:15Z"' >/dev/null
  admission_stage=GHOST_SUCCESSOR
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_SUCCESSOR" | jq -e \
    --argjson next "$GHOST_SUCCESSOR" --argjson workflow "$GHOST_WORKFLOW" \
    --arg main "$GHOST_CURRENT_MAIN" \
    '.id==$next and .workflow_id==$workflow and .name=="pr-auto-merge"
    and .path==".github/workflows/pr-auto-merge.yml" and .event=="schedule"
    and .head_branch=="main" and .head_sha==$main and .run_attempt==1
    and .status=="completed" and .conclusion=="success"
    and .created_at=="2026-12-30T21:12:42Z" and .updated_at=="2026-12-30T21:13:38Z"' >/dev/null
  admission_stage=GHOST_SUCCESSOR_JOBS
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_SUCCESSOR/jobs?filter=all&per_page=100" | jq -e \
    '.total_count==2 and (.jobs|type=="array" and length==2)
    and ([.jobs[] | select(.id==163574424992 and .name=="Reconcile auto-merge" and .run_attempt==1 and .status=="completed" and .conclusion=="success")] | length)==1
    and ([.jobs[] | select(.id==163574426374 and .name=="Dispatch APK release for unreleased main" and .run_attempt==1 and .status=="completed" and .conclusion=="success")] | length)==1' >/dev/null
}
repo_queue_snapshot() {
  local state
  for state in in_progress queued requested waiting pending; do
    admission_stage="QUEUE_${admission_snapshot}_${state}"
    gh api "repos/$GITHUB_REPOSITORY/actions/runs?status=$state&per_page=100" | jq -e \
      --argjson run "$GITHUB_RUN_ID" --arg state "$state" --arg ownhead "$GITHUB_SHA" \
      --argjson ghost "$GHOST_ID" --arg oldhead "$GHOST_HEAD" \
      --argjson workflow "$GHOST_WORKFLOW" --arg time "$GHOST_TIME" \
      "(.total_count|type==\"number\" and .>=0 and .<=100 and floor==.) and
      (.workflow_runs|type==\"array\") and
      (.workflow_runs|length)==.total_count and
      (.workflow_runs|unique_by(.id)|length)==.total_count and
      all(.workflow_runs[]; (.status==\$state) and
        ((.id==\$run and .head_sha==\$ownhead and .head_branch==\"diagnostic/app-920-updater-native-v10-20261231\" and .workflow_id==423482307 and .path==\".github/workflows/app-explorer.yml\" and .event==\"workflow_dispatch\" and .run_attempt==1) or (\$state==\"queued\" and ($GHOST_SHAPE)))) and
      (if \$state==\"queued\" then ([.workflow_runs[] | select(.id==\$ghost)] | length)==1 else true end)" >/dev/null
  done
}
repo_queue() {
  ghost_classified=false
  # Keep all original nonterminal-state gates. Two exact snapshots around the
  # live custody/obsolescence checks reduce race opportunity; no cross-workflow
  # atomic lock is claimed. Even disappearance/change of this ghost is a HOLD
  # for this exact reviewed diagnostic, not authorization to reinterpret it.
  admission_snapshot=FIRST
  repo_queue_snapshot
  ghost_run_pin
  admission_snapshot=SECOND
  repo_queue_snapshot
  ghost_classified=true
}
artifact_pin() {
  admission_stage=ARTIFACT_LIST
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$APK_RUN_ID/artifacts?per_page=100" | jq -e \
    --argjson id "$APK_ARTIFACT_ID" --arg name "$APK_ARTIFACT_NAME" --arg digest "sha256:$APK_ARTIFACT_SHA" \
    '.total_count <= 100 and ([.artifacts[] | select(.id==$id and .name==$name and .size_in_bytes==33532490 and .digest==$digest and .expired==false)] | length)==1' >/dev/null
  admission_stage=ARTIFACT_RUN
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$APK_RUN_ID" | jq -e \
    --arg head "$HEAD920" '.head_sha==$head and .status=="completed" and .conclusion=="success"' >/dev/null
}
manifest_pin() {
  admission_stage=MANIFEST_PIN
  gh api "repos/$GITHUB_REPOSITORY/releases/tags/app-apk-latest" | jq -e --arg digest "sha256:$MANIFEST_SHA" \
    '.id==352892353 and .draft==false and ([.assets[] | select(.id==967019738 and .name=="app-apk-latest.json" and .size==757 and .digest==$digest)] | length)==1' >/dev/null
}
case "$1" in
  admit)
    repo_queue
    artifact_pin
    manifest_pin
    admission_stage=SUCCESS_OUTPUT
    printf '%s\n' 'Exact ordinary retained-source admission metadata passed.'
    exit 0
    ;;
  queue)
    repo_queue
    exit 0
    ;;
  native) ;;
  *) exit 2 ;;
esac

# Actual exclusive output namespace. Never follow an existing path/symlink.
for d in explorer-out explorer-out/updater-native "explorer-out/updater-native/run-$GITHUB_RUN_ID-1"; do
  [[ ! -e "$d" && ! -L "$d" ]]
  mkdir -- "$d"
  [[ -d "$d" && ! -L "$d" && "$(realpath -e -- "$d")" = "$root/$d" ]]
done
out="$root/explorer-out/updater-native/run-$GITHUB_RUN_ID-1"
[[ ! -e "$out/evidence.json" && ! -L "$out/evidence.json" ]]
stage=exclusive_virgin_output
finish() {
  rc=$?
  trap - EXIT
  # All fields are exact public test facts or fixed stage names, not raw logs.
  jq -n --arg source "$HEAD920" --arg candidate "$APK_SHA" --arg cert "$CERT" --arg manifest "$MANIFEST_SHA" \
    --arg stage "$stage" --argjson rc "$rc" --argjson run "$GITHUB_RUN_ID" \
    --argjson ghost "$GHOST_ID" --argjson ghostClassified "$ghost_classified" \
    '{schema:1,sourceHead:$source,candidateAPKSHA256:$candidate,candidateCert:$cert,referenceManifestSHA256:$manifest,runId:$run,stage:$stage,exitCode:$rc,exclusiveVirginOutput:true,isolatedTestEmulatorOnly:true,noProductionInstall:true,noRawLogExport:true,reviewedInertQueuedRunId:$ghost,reviewedInertQueuedRunRevalidated:$ghostClassified}' \
    | (set -o noclobber; cat > "$out/admission.json")
  exit "$rc"
}
trap finish EXIT
repo_queue
stage=retained_candidate_and_reference_manifest
artifact_pin
manifest_pin
dir="$RUNNER_TEMP/ar920-candidate"
[[ -d "$dir" && ! -L "$dir" && "$(realpath -e -- "$dir")" = "$(realpath -e -- "$RUNNER_TEMP")/ar920-candidate" ]]
apk="$dir/validation.apk"
for f in "$apk" "$dir/metadata.json" "$dir/source-sha.txt"; do [[ -f "$f" && ! -L "$f" && "$(realpath -e -- "$f")" = "$f" ]]; done
[[ "$(stat -c%s -- "$apk")" = 33486483 && "$(cat "$dir/source-sha.txt")" = "$HEAD920" ]]
printf '%s  %s\n' "$APK_SHA" "$apk" 18055a43009c85baab7185701bb8d84bc5f7a454864248253452b3ffb70b7e5f "$dir/metadata.json" | sha256sum --check --status
jq -e --arg head "$HEAD920" --arg sha "$APK_SHA" --arg cert "$CERT" \
  '.sourceSha==$head and .apkSha256==$sha and .apkBytes==33486483 and .packageName=="com.eyex.australianrates" and .versionName=="1.0.248" and .versionCode==192 and .signingCertificateSha256==$cert and .abis==["x86_64"] and .productionSigningIdentityVerified==false and .runId=="52748657209"' "$dir/metadata.json" >/dev/null
sign="$("$ANDROID_HOME/build-tools/35.0.0/apksigner" verify --verbose --print-certs "$apk")"
[[ "$(grep -c '^Signer #.*certificate SHA-256 digest:' <<< "$sign")" = 1 ]]
grep -Fxq "Signer #1 certificate SHA-256 digest: $CERT" <<< "$sign"
badging="$("$ANDROID_HOME/build-tools/35.0.0/aapt" dump badging "$apk")"
grep -Eq "^package: name='com\\.eyex\\.australianrates' versionCode='192' versionName='1\\.0\\.248'" <<< "$badging"
grep -Eq "^native-code:[[:space:]]+'x86_64'[[:space:]]*$" <<< "$badging"
reference="$RUNNER_TEMP/ar920-manifest.json"
[[ ! -e "$reference" && ! -L "$reference" ]]
gh release download app-apk-latest -R "$GITHUB_REPOSITORY" -p app-apk-latest.json -O "$reference"
[[ -f "$reference" && ! -L "$reference" && "$(stat -c%s -- "$reference")" = 757 ]]
printf '%s  %s\n' "$MANIFEST_SHA" "$reference" | sha256sum --check --status
manifest_pin
stage=native_event_format
# Before candidate install/launch, inspect actual virgin emulator event format.
# Only format/counted rows/hashes survive; no raw event line is exported.
node --input-type=module - "$out/event-format.json" <<'NODE'
import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const sha = x => createHash('sha256').update(x).digest('hex');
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

let result={schema:1,status:'HOLD_NATIVE_EVENT_FORMAT',actual:false};
let reason='DEVICE_LIST_COMMAND';
try {
  const adb=(args,trim=true)=>{
    const output=execFileSync('adb',args,{encoding:'utf8',timeout:15000,maxBuffer:2*1024*1024,stdio:['ignore','pipe','pipe']});
    return trim ? output.trim() : output;
  };
  const devices=adb(['devices','-l']).split('\n').slice(1).filter(Boolean);
  reason='DEVICE_IDENTITY';
  if(devices.length!==1||!/^emulator-\d+\s+device\b/.test(devices[0])) throw Error('hold');
  reason='DEVICE_QEMU';
  if(adb(['shell','getprop','ro.kernel.qemu'])!=='1') throw Error('hold');
  reason='DEVICE_ABI';
  if(adb(['shell','getprop','ro.product.cpu.abi'])!=='x86_64') throw Error('hold');
  reason='DEVICE_SDK';
  if(adb(['shell','getprop','ro.build.version.sdk'])!=='34') throw Error('hold');
  reason='EVENT_SCHEMA_CAPTURE';
  const capture=captureEventRows();
  const {rows}=capture;
  reason='EVENT_NO_ROWS';
  if(!rows.length) throw Error('hold');
  const processStarts=rows.filter(r=>r.tag==='am_proc_start' &&
    r.fields.slice(0,3).every(field=>field.kind==='i32'&&field.value>=0) &&
    asciiEventString(r.fields[3],/^[A-Za-z0-9_.$:]+$/));
  const resumes=rows.filter(r=>['wm_on_resume_called','am_on_resume_called'].includes(r.tag) &&
    /^\d+$/.test(r.pid) && r.fields[0].value>=0 &&
    asciiEventString(r.fields[1],/^[A-Za-z0-9_.$/]+$/));
  reason='EVENT_PROCESS_START';
  if(!processStarts.length) throw Error('hold');
  reason='EVENT_RESUME';
  if(!resumes.length) throw Error('hold');
  result={schema:1,status:'ACTUAL_NATIVE_EVENT_FORMAT_PASS',actual:true,androidSDK:34,
    rows:rows.length,processStartRows:processStarts.length,activityResumeRows:resumes.length,
    earliestEpoch:rows[0].epoch,latestEpoch:rows.at(-1).epoch,rawSHA256:capture.rawSHA256,
    eventTagSchema:capture.schema,unknownNumericRows:capture.unknownNumericRows};
} catch (error) { result.reason=error instanceof TagSchemaHold ? error.message : reason; process.exitCode=1; }
fs.writeFileSync(process.argv[2],JSON.stringify(result,null,2),{flag:'wx'});
NODE

stage=virgin_retained_test_apk_install
# Exact existing validation APK installed once on this *empty test* emulator.
# No production APK install, upgrade, signer bypass, permissions or force-stop.
[[ -z "$(adb shell pm list packages "$PKG" | tr -d '\r')" ]]
install_result="$(adb install "$apk" 2>/dev/null)"
[[ "$(printf '%s\n' "$install_result" | tail -n1 | tr -d '\r')" = Success ]]
stage=one_actual_updater_observation
[[ ! -e "$out/evidence.json" && ! -L "$out/evidence.json" ]]
node mobile/scripts/native-updater-observation.mjs --apk "$apk" --manifest "$reference" --out "$out/evidence.json"
stage=reference_metadata_postcheck
manifest_pin
stage=actual_observation_complete
