#!/usr/bin/env bash
# EAS produces a different binary. Require the protected main release workflow
# to have exercised the Android runtime for this exact source before shipping it.
set -euo pipefail
run_id="$(gh run list --repo "$GITHUB_REPOSITORY" --workflow mobile-android-apk.yml \
  --branch main --commit "$GITHUB_SHA" --status success --limit 1 --json databaseId --jq '.[0].databaseId // empty')"
if [[ -n "$run_id" ]] && gh run view "$run_id" --repo "$GITHUB_REPOSITORY" --json jobs \
  --jq '.jobs[] | select(.name == "Upgrade yesterday\u0027s cache on a 128 MiB Android heap") | .conclusion' | grep -qx success; then
  echo "Low-memory Android upgrade passed on $GITHUB_SHA in run $run_id"
else
  echo "::error::A successful mobile-android-apk upgrade check is required for $GITHUB_SHA"
  exit 1
fi
