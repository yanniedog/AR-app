import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import yaml from 'js-yaml';
import { prepareSdk, releaseInputs } from './prepare-android-sdk.mjs';

function instrument(...results) {
  const calls = [], waits = [], checks = [];
  const options = {
    run(command, args, options) {
      assert.equal(command, 'sdkmanager');
      assert.deepEqual(args, ['--install', args[1], '--channel=0']);
      assert.equal(options.shell, false);
      assert.equal(options.timeout, 240_000);
      calls.push(args[1]);
      return results.shift() ?? { status: 0 };
    },
    wait: ms => waits.push(ms),
    verify: (pkg, file) => checks.push([pkg, file]),
    log() {},
  };
  return { calls, waits, checks, options };
}

test('install the exact NDK selected by the locked React Native package', async () => {
  const matrix = releaseInputs('build');
  assert.match(matrix[1][0], /^ndk;\d+\.\d+\.\d+$/u);
  const run = instrument({ status: 0 }, {
    status: 1, stderr: 'java.util.zip.ZipException: Archive is not a ZIP archive',
  });
  await prepareSdk('build', run.options);
  assert.deepEqual(run.calls, [matrix[0][0], matrix[1][0], matrix[1][0]]);
  assert.deepEqual(run.checks, matrix);
  assert.deepEqual(run.waits, [10_000]);
});

test('only the selected image is retried and a persistent truncation fails the job', async () => {
  const failure = { status: 1, stdout: 'System Image: Premature EOF.' };
  const run = instrument(failure, failure, failure);
  await assert.rejects(prepareSdk('upgrade', run.options), /after 3 attempt/);
  assert.deepEqual(run.calls, Array(3).fill('system-images;android-34;google_apis;x86_64'));
  assert.deepEqual(run.waits, [10_000, 20_000]);
  assert.equal(run.checks.length, 0);
});

test('permanent failures, process errors and bad receipts never turn into a pass', async () => {
  for (const result of [
    { status: 1, stderr: 'permission denied, Premature EOF' },
    { status: 1, stderr: 'checksum mismatch, not a ZIP archive' },
    { status: 1, stderr: 'unknown sdk error' },
    { signal: 'SIGTERM' }, { error: new Error('timeout') }, { status: 0 },
  ]) {
    const run = instrument(result);
    await assert.rejects(prepareSdk('publish', { ...run.options, verify: () => false }));
    assert.deepEqual(run.calls, ['build-tools;35.0.0']);
    assert.deepEqual(run.waits, []);
  }
});

test('reject unknown phases and unpinned or conflicting NDK configuration', () => {
  assert.throws(() => releaseInputs('manual'), /phase/);
  for (const input of ['', 'ndkVersion = "latest"', 'ndkVersion = "1.2.3;other"',
    'ndkVersion="1.2.3"\nndkVersion="4.5.6"']) {
    assert.throws(() => releaseInputs('build', () => input), /NDK version/);
  }
});

test('SDK preparation precedes versioning, the pinned emulator and artifact publication', () => {
  const { jobs } = yaml.load(readFileSync(new URL('../../.github/workflows/mobile-android-apk.yml', import.meta.url), 'utf8'));
  for (const [phase, consumer] of [
    ['build', step => step.id === 'release'],
    ['upgrade', step => step.uses?.startsWith('ReactiveCircus/android-emulator-runner@')],
    ['publish', step => step.id === 'publish-apks'],
  ]) {
    const { steps } = jobs[phase];
    const inputs = steps.findIndex(step => step.run?.endsWith('scripts/prepare-android-sdk.mjs ' + phase));
    const use = steps.findIndex(consumer);
    assert.ok(inputs > 0 && inputs < use, phase);
    assert.ok(steps.slice(0, inputs).some(step => step.uses?.startsWith('android-actions/setup-android@')));
    if (phase === 'upgrade') {
      const opts = steps[use].with;
      assert.equal(releaseInputs(phase)[0][0],
        ['system-images', 'android-' + opts['api-level'], opts.target, opts.arch].join(';'));
    }
  }
});
