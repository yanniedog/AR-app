#!/usr/bin/env bash
set -euo pipefail
dir="evidence/$ROLE"
mkdir -p "$dir"
adb root
adb wait-for-device
adb shell wm size 720x1600
adb shell wm density 320
adb shell settings put system font_scale 1.0
adb shell wm user-rotation lock 0
adb shell cmd overlay enable-exclusive --category com.android.internal.systemui.navbar.gestural
adb shell wm dismiss-keyguard
adb install -r -g binary/app-release.apk
installed=$(adb shell pm path com.eyex.australianrates | tr -d '\r' | sed -n 's/^package://p')
test -n "$installed"
hash=$(sha256sum binary/app-release.apk | cut -d' ' -f1)
test "$hash" = "$(adb exec-out cat "$installed" | sha256sum | cut -d' ' -f1)"
jq -n --arg s "$SOURCE_SHA" --arg a "$hash" '{sourceSha:$s,apkSha256:$a}' > "$dir/installed.json"
python3 mobile/tools/paired-financial/paired_financial_session.py "$dir/session-script.json"
jq '{latestRunDate:(.tag | capture("app-payload-(?<day>[0-9-]+)-r[0-9]+").day)}' evidence/sources/edition.json > payload-check.json
python3 mobile/tools/paired-financial/paired_financial_public_seed.py seed evidence/sources "$dir"
if jq -e '.behaviors | index("lender-website-availability") != null' evidence/scope.json >/dev/null; then
  python3 mobile/tools/paired-financial/paired_financial_website_cache.py seed evidence/sources "$dir"
  if [[ "$ROLE" == candidate ]]; then
    python3 mobile/tools/paired-financial/paired_lender_website_ranked.py evidence/sources "$dir/website-ranked"
  fi
  python3 mobile/tools/paired-financial/paired_financial_website_cache.py verify evidence/sources "$dir"
  python3 mobile/tools/paired-financial/paired_financial_public_seed.py verify evidence/sources "$dir"
fi
python3 mobile/tools/paired-financial/paired_financial_viewport.py "$dir" before
# Keep the independent App Explorer engine unchanged and scope the bounded drag
# transport to this one paired process. Actual OS input and native motion are checked.
transport=$(mktemp -d)
install -m 755 mobile/tools/paired-financial/paired_financial_adb.sh "$transport/adb"
PAIRED_PLATFORM_ADB="$(command -v adb)" PAIRED_GESTURE_TOOL="$PWD/mobile/tools/paired-financial/paired_financial_drag.py" \
  PAIRED_NATIVE_DIR="$PWD/$dir" PATH="$transport:$PATH" \
  node mobile/tools/app-explorer/driver.mjs --mode session --session-script "$dir/session-script.json" --out "$dir"
python3 mobile/tools/paired-financial/paired_financial_viewport.py "$dir" after
python3 mobile/tools/paired-financial/paired_financial_public_seed.py verify evidence/sources "$dir"
if jq -e '.behaviors | index("lender-website-availability") != null' evidence/scope.json >/dev/null; then
  python3 mobile/tools/paired-financial/paired_financial_website_cache.py verify evidence/sources "$dir"
fi
python3 mobile/tools/paired-financial/paired_financial_measure.py native evidence --role "$ROLE"
