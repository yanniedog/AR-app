#!/usr/bin/env bash
set -euo pipefail
tools=mobile/tools/paired-financial
mkdir -p evidence/native
adb root
adb wait-for-device
adb install -r -g evidence/binary/app.apk
jq -r '.apkSha256 + "  evidence/binary/app.apk"' evidence/binary/source.json | sha256sum -c -
export SOURCE_SHA
SOURCE_SHA=$(jq -er .sourceSha evidence/binary/source.json)
python3 "$tools/paired_financial_public_seed.py" seed evidence/sources evidence/native/seed
if [[ "$CENSUS" == *-website-* ]]; then
  python3 "$tools/paired_financial_website_cache.py" seed evidence/sources evidence/native/seed
fi
if [[ "$CENSUS" == ranked-website-all ]]; then
  python3 "$tools/paired_lender_website_ranked.py" evidence/sources evidence/native/census
else
  python3 "$tools/paired_financial_catalogue_native.py" "$CENSUS" evidence/sources evidence/binary/app.apk evidence/native/census
fi
python3 "$tools/paired_financial_public_seed.py" verify evidence/sources evidence/native/seed
if [[ "$CENSUS" == *-website-* ]]; then
  python3 "$tools/paired_financial_website_cache.py" verify evidence/sources evidence/native/seed
fi
