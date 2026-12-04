#!/usr/bin/env bash
set -euo pipefail
adb root
adb wait-for-device
adb install -r -g candidate/app.apk
sha=$(cat candidate/source-sha.txt)
if [[ "$DISPLAY_RECEIPT" == Savings-unpriced* ]]; then
  adb shell wm size 720x1600
  adb shell wm density 320
  python3 mobile/tools/app-explorer/deposit_unpriced_display.py --apk candidate/app.apk --source-sha "$sha" --out savings-display
else
  adb shell wm size 1080x2400
  adb shell wm density 240
  python3 mobile/tools/app-explorer/savings_display.py --apk candidate/app.apk --source-sha "$sha" --section "$DISPLAY_SECTION" --query "$DISPLAY_QUERY" --selected-precision --out savings-display
fi
