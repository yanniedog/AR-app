set -euo pipefail
mkdir -p observations
adb shell wm size 720x1600
adb shell wm density 320
adb install -r -g captured-apk/validation.apk
for case_name in tap-1 contact-1 contact-2 tap-2; do
  target="observations/$case_name"
  mkdir -p "$target"
  export AR_TRACE_GESTURE="$case_name"
  adb shell atrace --async_start -b 16384 input view wm am sched >/dev/null
  if node mobile/scripts/candidate-journey.mjs >"$target/stdout.txt" 2>&1; then
    echo passed >"$target/result"
  else
    echo failed >"$target/result"
  fi
  adb shell atrace --async_stop input view wm am sched | gzip -1 >"$target/native-trace.txt.gz"
  mv explorer-out/candidate-journey "$target/walkthrough"
  adb shell dumpsys input >"$target/input.txt"
  adb shell dumpsys activity top >"$target/activity.txt"
  adb shell uiautomator dump --compressed /sdcard/after.xml >/dev/null && adb pull /sdcard/after.xml "$target/after.xml"
done
