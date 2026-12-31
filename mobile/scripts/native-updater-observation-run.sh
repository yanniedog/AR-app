#!/usr/bin/env bash
# Review-only until the isolated branch and one manual dispatch are admitted.
set -euo pipefail
umask 077
readonly HEAD920=27abcdbeff55f8d29ca9dac319c709395e916886
readonly APK_SHA=9eec1df92ec0c7644cc037267af957dcf2672d2e10f06cfae7d408042be266ad
readonly CERT=fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c
readonly MANIFEST_SHA=ac1617162f92aa33bb55fd897cd9d3dace506888a63aea8621120344231a3f89
readonly HARNESS_SHA=d5f1c5ab32e422c11d718d17decf4d593325e9bab1e25795b7cddd81d42eb30c
readonly DRIVER_SHA=243353f24995e8103d14c8b33352644e3481c54b4ac82779ce6ce22e823ce718
readonly PKG=com.eyex.australianrates
readonly APK_ARTIFACT_ID=18239434050
readonly APK_RUN_ID=52748657209
readonly APK_ARTIFACT_SHA=80279eb843a5520953b375357167cb3778a119ab12a028214bbb338130825c61
readonly APK_ARTIFACT_NAME=android-emulator-x86_64-$HEAD920
[[ "$#" = 1 && "$GITHUB_ACTIONS" = true && "$GITHUB_REPOSITORY" = yanniedog/AR-app && "$RUNNER_OS" = Linux ]]
[[ "$GITHUB_EVENT_NAME" = workflow_dispatch && "$GITHUB_REF" = refs/heads/diagnostic/app-920-updater-native-v7-20261231 && "$GITHUB_RUN_ATTEMPT" = 1 ]]
[[ "$GITHUB_RUN_ID" =~ ^[0-9]+$ && "$INPUT_TAG" = app-v1.0.611 && "$INPUT_MODE" = script && "$INPUT_AUDIT" = live && "$INPUT_FRESH" = true ]]
[[ "$INPUT_NONCE" = updater-native-920-v7-20261231 && -z "$INPUT_NOTIFY_PR" && -z "$INPUT_ROUTES" && -z "$AR920_DISPATCH_SCRIPT" ]]
[[ "$(git rev-parse HEAD^)" = "$HEAD920" && "$(git rev-parse HEAD)" = "$GITHUB_SHA" ]]
[[ "$(git diff --name-only "$HEAD920" "$GITHUB_SHA" | LC_ALL=C sort)" = "$(printf '%s\n' .github/workflows/app-explorer.yml mobile/scripts/native-updater-observation-run.sh mobile/scripts/native-updater-observation.mjs | LC_ALL=C sort)" ]]
printf '%s  %s\n' "$HARNESS_SHA" mobile/scripts/native-updater-observation.mjs "$DRIVER_SHA" mobile/tools/app-explorer/driver.mjs | sha256sum --check --status
node --check mobile/scripts/native-updater-observation.mjs
root="$(pwd -P)"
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
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID" | jq -e \
    --argjson ghost "$GHOST_ID" --arg oldhead "$GHOST_HEAD" \
    --argjson workflow "$GHOST_WORKFLOW" --arg time "$GHOST_TIME" \
    "$GHOST_SHAPE" >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID/jobs?filter=all&per_page=100" | jq -e \
    '.total_count==0 and .jobs==[]' >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_ID/artifacts?per_page=100" | jq -e \
    '.total_count==0 and .artifacts==[]' >/dev/null
  # Exact current-main pin binds the reviewed current workflow dependency
  # inventory. A new source head must return to independent review.
  gh api "repos/$GITHUB_REPOSITORY/branches/main" | jq -e \
    --arg main "$GHOST_CURRENT_MAIN" '.name=="main" and .commit.sha==$main' >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/pulls/783" | jq -e \
    --arg oldhead "$GHOST_HEAD" \
    '.number==783 and .state=="closed" and .merged==true and .merge_commit_sha==$oldhead and .merged_at=="2026-12-07T17:13:15Z"' >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_SUCCESSOR" | jq -e \
    --argjson next "$GHOST_SUCCESSOR" --argjson workflow "$GHOST_WORKFLOW" \
    --arg main "$GHOST_CURRENT_MAIN" \
    '.id==$next and .workflow_id==$workflow and .name=="pr-auto-merge"
    and .path==".github/workflows/pr-auto-merge.yml" and .event=="schedule"
    and .head_branch=="main" and .head_sha==$main and .run_attempt==1
    and .status=="completed" and .conclusion=="success"
    and .created_at=="2026-12-30T21:12:42Z" and .updated_at=="2026-12-30T21:13:38Z"' >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$GHOST_SUCCESSOR/jobs?filter=all&per_page=100" | jq -e \
    '.total_count==2 and (.jobs|type=="array" and length==2)
    and ([.jobs[] | select(.id==163574424992 and .name=="Reconcile auto-merge" and .run_attempt==1 and .status=="completed" and .conclusion=="success")] | length)==1
    and ([.jobs[] | select(.id==163574426374 and .name=="Dispatch APK release for unreleased main" and .run_attempt==1 and .status=="completed" and .conclusion=="success")] | length)==1' >/dev/null
}
repo_queue_snapshot() {
  local state
  for state in in_progress queued requested waiting pending; do
    gh api "repos/$GITHUB_REPOSITORY/actions/runs?status=$state&per_page=100" | jq -e \
      --argjson run "$GITHUB_RUN_ID" --arg state "$state" --arg ownhead "$GITHUB_SHA" \
      --argjson ghost "$GHOST_ID" --arg oldhead "$GHOST_HEAD" \
      --argjson workflow "$GHOST_WORKFLOW" --arg time "$GHOST_TIME" \
      "(.total_count|type==\"number\" and .>=0 and .<=100 and floor==.) and
      (.workflow_runs|type==\"array\") and
      (.workflow_runs|length)==.total_count and
      (.workflow_runs|unique_by(.id)|length)==.total_count and
      all(.workflow_runs[]; (.status==\$state) and
        ((.id==\$run and .head_sha==\$ownhead and .head_branch==\"diagnostic/app-920-updater-native-v7-20261231\" and .workflow_id==423482307 and .path==\".github/workflows/app-explorer.yml\" and .event==\"workflow_dispatch\" and .run_attempt==1) or (\$state==\"queued\" and ($GHOST_SHAPE)))) and
      (if \$state==\"queued\" then ([.workflow_runs[] | select(.id==\$ghost)] | length)==1 else true end)" >/dev/null
  done
}
repo_queue() {
  ghost_classified=false
  # Keep all original nonterminal-state gates. Two exact snapshots around the
  # live custody/obsolescence checks reduce race opportunity; no cross-workflow
  # atomic lock is claimed. Even disappearance/change of this ghost is a HOLD
  # for this exact reviewed diagnostic, not authorization to reinterpret it.
  repo_queue_snapshot
  ghost_run_pin
  repo_queue_snapshot
  ghost_classified=true
}
artifact_pin() {
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$APK_RUN_ID/artifacts?per_page=100" | jq -e \
    --argjson id "$APK_ARTIFACT_ID" --arg name "$APK_ARTIFACT_NAME" --arg digest "sha256:$APK_ARTIFACT_SHA" \
    '.total_count <= 100 and ([.artifacts[] | select(.id==$id and .name==$name and .size_in_bytes==33532490 and .digest==$digest and .expired==false)] | length)==1' >/dev/null
  gh api "repos/$GITHUB_REPOSITORY/actions/runs/$APK_RUN_ID" | jq -e \
    --arg head "$HEAD920" '.head_sha==$head and .status=="completed" and .conclusion=="success"' >/dev/null
}
manifest_pin() {
  gh api "repos/$GITHUB_REPOSITORY/releases/tags/app-apk-latest" | jq -e --arg digest "sha256:$MANIFEST_SHA" \
    '.id==352892353 and .draft==false and ([.assets[] | select(.id==967019738 and .name=="app-apk-latest.json" and .size==757 and .digest==$digest)] | length)==1' >/dev/null
}
case "$1" in
  admit)
    repo_queue
    artifact_pin
    manifest_pin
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
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const sha = x => createHash('sha256').update(x).digest('hex');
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
  reason='EVENT_LOGCAT_COMMAND';
  // Preserve exact padded rows and final newline, consistent with continuity capture.
  const raw=adb(['logcat','-b','events','-v','threadtime','-v','epoch','-d'],false);
  const rows=[];
  for(const line of raw.split('\n')) {
    if(!line.trim()||/^-+ beginning of events$/.test(line)) continue;
    reason='EVENT_UNKNOWN_TAG';
    if(/^ {9}\d{10}\.\d{3}\s+\d+\s+\d+\s+[VDIWEAF]\s+\[\d{1,10}\]\s*:/.test(line)) throw Error('hold');
    reason='EVENT_ROW_FORMAT';
    const m=/^ {9}(\d{10}\.\d{3})\s+(\d+)\s+(\d+)\s+[VDIWEAF]\s+([A-Za-z0-9_]+)\s*:\s*(.*)$/.exec(line);
    if(!m) throw Error('hold');
    rows.push({epoch:Number(m[1])*1000,pid:m[2],tag:m[4],body:m[5]});
  }
  reason='EVENT_NO_ROWS';
  if(!rows.length) throw Error('hold');
  const processStarts=rows.filter(r=>r.tag==='am_proc_start'&&/^\[\d+,\s*\d+,\s*\d+,\s*[A-Za-z0-9_.$:]+,/.test(r.body));
  const resumes=rows.filter(r=>['wm_on_resume_called','am_on_resume_called'].includes(r.tag)&&/^\d+$/.test(r.pid)&&/^\[\d+,\s*[A-Za-z0-9_.$/]+,/.test(r.body));
  reason='EVENT_PROCESS_START';
  if(!processStarts.length) throw Error('hold');
  reason='EVENT_RESUME';
  if(!resumes.length) throw Error('hold');
  result={schema:1,status:'ACTUAL_NATIVE_EVENT_FORMAT_PASS',actual:true,androidSDK:34,
    rows:rows.length,processStartRows:processStarts.length,activityResumeRows:resumes.length,
    earliestEpoch:rows[0].epoch,latestEpoch:rows.at(-1).epoch,rawSHA256:sha(raw)};
} catch { result.reason=reason; process.exitCode=1; }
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
