import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./gradle-with-maven-retry.sh', import.meta.url));
const mirrorInit = fileURLToPath(new URL('./maven-central-gcs-mirror.init.gradle', import.meta.url));

function run(fake, env = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gradle-maven-retry-'));
  const fakePath = path.join(dir, 'fake-gradlew');
  fs.writeFileSync(fakePath, fake, { mode: 0o755 });
  const result = spawnSync('bash', [script, fakePath], {
    encoding: 'utf8',
    env: {
      ...process.env,
      GRADLE_MAVEN_RETRY_ATTEMPTS: '3',
      GRADLE_MAVEN_RETRY_BACKOFF_SECONDS: '0',
      ...env,
    },
  });
  return { ...result, dir, fakePath };
}

test('succeeds on first attempt without retry noise', () => {
  const result = run(`#!/usr/bin/env bash
echo ok
exit 0
`);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /^ok$/m);
  assert.doesNotMatch(result.stderr + result.stdout, /HTTP 429/);
});

test('passes the Maven Central GCS mirror init script to Gradle', () => {
  const result = run(`#!/usr/bin/env bash
for arg in "$@"; do echo "ARG:$arg"; done
exit 0
`);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /Using Maven Central GCS mirror init script/);
  assert.match(result.stdout, new RegExp(`ARG:--init-script\\nARG:${mirrorInit.replaceAll('.', '\\.')}`));
});

test('defaults raise the Maven 429 budget to 8 attempts with 60s backoff base', () => {
  const source = fs.readFileSync(script, 'utf8');
  assert.match(source, /GRADLE_MAVEN_RETRY_ATTEMPTS:-\s*8/);
  assert.match(source, /GRADLE_MAVEN_RETRY_BACKOFF_SECONDS:-\s*60/);
  assert.match(fs.readFileSync(mirrorInit, 'utf8'), /maven-central\.storage-download\.googleapis\.com/);
});

test('retries Maven Central 429 then succeeds', () => {
  const result = run(`#!/usr/bin/env bash
state_file="$(dirname "$0")/state"
count=0
[[ -f "$state_file" ]] && count=$(cat "$state_file")
count=$((count + 1))
echo "$count" > "$state_file"
if [[ "$count" -lt 3 ]]; then
  echo "Could not GET https://repo.maven.apache.org/maven2/com/google/code/gson/gson/2.9.1/gson-2.9.1.pom" >&2
  echo "Received status code 429 from server: Too Many Requests" >&2
  exit 1
fi
echo compiled
exit 0
`);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /compiled/);
  assert.match(result.stderr, /Maven HTTP 429 on attempt 1\/3/);
  assert.match(result.stderr, /Maven HTTP 429 on attempt 2\/3/);
});

test('does not retry non-429 gradle failures', () => {
  const result = run(`#!/usr/bin/env bash
echo "Compilation failed; see the compiler error output for details." >&2
exit 1
`);
  assert.equal(result.status, 1);
  assert.doesNotMatch(result.stderr, /Maven HTTP 429/);
});

test('exhausts retries on persistent 429', () => {
  const result = run(`#!/usr/bin/env bash
echo "Could not HEAD https://repo.maven.apache.org/.../gson-2.9.1.jar" >&2
echo "HTTP 429 Too Many Requests" >&2
exit 1
`);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /still failing after 3 attempts/);
});
