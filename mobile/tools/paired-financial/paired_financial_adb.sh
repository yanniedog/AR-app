#!/usr/bin/env bash
# This scoped transport is only on PATH for the paired journey. Forward every
# command except explicitly scheduled gestures and calibration markers to platform adb.
set -euo pipefail
if [[ "$#" == 2 && "$1" == shell && "$2" == "input keyevent KEYCODE_UNKNOWN" ]]; then
  # Explicit calibration marker in the trusted journey. Never send a synthetic key to the app.
  exec python3 "${PAIRED_GESTURE_TOOL%/*}/paired_financial_anchor.py"
fi
if [[ "$#" == 2 && "$1" == shell && "$2" == "input swipe "* ]]; then
  exec python3 "$PAIRED_GESTURE_TOOL" "$@"
fi
exec "$PAIRED_PLATFORM_ADB" "$@"
