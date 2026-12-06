#!/usr/bin/env bash
# Retry Gradle when Maven Central (or plugin portal) returns HTTP 429.
# Usage: gradle-with-maven-retry.sh ./gradlew [gradle args...]
set -uo pipefail

# Maven Central rate limits can persist beyond a single minute; keep trying with
# growing waits before failing Mobile / nativeRelease on a transient 429.
MAX_ATTEMPTS="${GRADLE_MAVEN_RETRY_ATTEMPTS:-5}"
BACKOFF_BASE_SECONDS="${GRADLE_MAVEN_RETRY_BACKOFF_SECONDS:-45}"

if [[ $# -lt 1 ]]; then
  echo "usage: $0 <gradlew> [args...]" >&2
  exit 2
fi

is_maven_429() {
  # Match common Gradle/Ivy/Maven resolver 429 phrasing, including plugin resolution.
  grep -Eiq \
    'HTTP[ /]?429|[[:space:]]429[[:space:]]Too Many Requests|Too Many Requests|received status code 429|Could not GET .*\b429\b|Could not HEAD .*\b429\b|status code 429' \
    "$1"
}

LOG=$(mktemp)
trap 'rm -f "$LOG"' EXIT

attempt=1
while (( attempt <= MAX_ATTEMPTS )); do
  set +e
  "$@" >"$LOG" 2>&1
  status=$?
  set -e
  cat "$LOG"

  if (( status == 0 )); then
    exit 0
  fi

  if ! is_maven_429 "$LOG"; then
    exit "$status"
  fi

  if (( attempt == MAX_ATTEMPTS )); then
    echo "::error::Gradle Maven resolve still failing after ${MAX_ATTEMPTS} attempts (HTTP 429)" >&2
    exit "$status"
  fi

  backoff=$(( attempt * BACKOFF_BASE_SECONDS ))
  echo "::warning::Maven HTTP 429 on attempt ${attempt}/${MAX_ATTEMPTS}; waiting ${backoff}s before retry" >&2
  sleep "$backoff"
  attempt=$(( attempt + 1 ))
done
