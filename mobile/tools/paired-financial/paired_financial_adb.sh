#!/usr/bin/env bash
# This scoped transport is only on PATH for the paired journey. Forward every
# command except the explicitly scheduled vertical swipe to the real platform adb.
set -euo pipefail
if [[ "$#" == 2 && "$1" == shell && "$2" == "input swipe "* ]]; then
  exec python3 "$PAIRED_GESTURE_TOOL" "$@"
fi
exec "$PAIRED_PLATFORM_ADB" "$@"
