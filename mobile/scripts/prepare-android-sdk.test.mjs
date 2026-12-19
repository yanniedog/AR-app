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
  const catalogue = readFileSync(new URL('../node_modules/react-native/gradle/libs.versions.toml', import.meta.url), 'utf8');
  const line = catalogue.split('\n').find(value => value.trim().split(/\s*=/u)[0] === 'ndkVersion');
  const expected = JSON.parse(line.split('=')[1]);
  assert.equal(matrix[1][0], 'ndk;' + expected);
  assert.equal(releaseInputs('build', () => 'ndkVersion="28.0.1234567"')[1][0], 'ndk;28.0.1234567');
  const run = instrument({ status: 0 }, {
    status: 1, stderr: 'java.util.zip.ZipException: Archive is not a ZIP archive',
  });
  await prepareSdk('build', run.options);
  assert.deepEqual(run.calls, [matrix[0][0], matrix[1][0], matrix[1][0]]);
  assert.deepEqual(run.checks, matrix);
  assert.deepEqual(run.waits, [10_000]);
});

test('retry the emulator package itself before fetching the selected image', async () => {
  const run = instrument({ status: 1, stderr: 'Android Emulator: Premature EOF.' });
  await prepareSdk('upgrade', run.options);
  assert.deepEqual(run.calls, ['emulator', 'emulator', 'system-images;android-34;google_apis;x86_64']);
  assert.deepEqual(run.checks, [['emulator', 'emulator'], ['system-images;android-34;google_apis;x86_64', 'system.img']]);
  assert.deepEqual(run.waits, [10_000]);
});

test('only the selected image is retried and a persistent truncation fails the job', async () => {
  const failure = { status: 1, stdout: 'System Image: Premature EOF.' };
  const run = instrument({ status: 0 }, failure, failure, failure);
  await assert.rejects(prepareSdk('upgrade', run.options), /after 3 attempt/);
  assert.deepEqual(run.calls, ['emulator', ...Array(3).fill('system-images;android-34;google_apis;x86_64')]);
  assert.deepEqual(run.waits, [10_000, 20_000]);
  assert.deepEqual(run.checks, [['emulator', 'emulator']]);
});

test('recognise Java archive truncation errors without overriding an integrity failure', async () => {
  for (const diagnostic of ['Unexpected end of ZLIB input stream', 'invalid CEN header', 'invalid LOC header',
    'java.io.IOException: Error on ZipFile unknown archive']) {
    const run = instrument({ status: 1, stderr: diagnostic });
    await prepareSdk('upgrade', run.options);
    assert.deepEqual(run.waits, [10_000]);
    assert.deepEqual(run.checks, releaseInputs('upgrade'));
    const broken = instrument({ status: 1, stderr: diagnostic, stdout: 'checksum mismatch' });
    await assert.rejects(prepareSdk('upgrade', broken.options), /after 1 attempt/);
    assert.deepEqual(broken.waits, []);
  }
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

test('PR builds prepare the locked SDK once after installing React Native and before Gradle', () => {
  const { jobs } = yaml.load(readFileSync(new URL('../../.github/workflows/app-ci.yml', import.meta.url), 'utf8'));
  for (const key of ['mobile', 'native-release']) {
    const job = jobs[key];
    const { steps } = job;
    const commands = steps.filter(step => step.run === 'node scripts/prepare-android-sdk.mjs build');
    assert.equal(commands.length, 1, key);
    const prepare = steps.indexOf(commands[0]);
    const install = steps.findIndex(step => /\bnpm ci(?: |$)/u.test(step.run ?? ''));
    const compile = steps.findIndex(step => step.run?.includes('./gradlew '));
    assert.equal(commands[0]['working-directory'] ?? job.defaults.run['working-directory'], 'mobile');
    assert.ok(install >= 0 && install < prepare && prepare < compile, key);
    assert.ok(steps.slice(0, prepare).some(step => step.uses?.startsWith('android-actions/setup-android@')));
    assert.ok(!steps.some(step => step.run?.includes('sdkmanager ')));
  }
});

test('PR walkthroughs use the pinned image prepared before starting the emulator', () => {
  const { jobs } = yaml.load(readFileSync(new URL('../../.github/workflows/app-ci.yml', import.meta.url), 'utf8'));
  const { steps } = jobs['native-release'];
  const prepare = steps.findIndex(step => step.run === 'node scripts/prepare-android-sdk.mjs upgrade');
  const consumers = steps.filter(step => step.uses?.startsWith('ReactiveCircus/android-emulator-runner@'));
  assert.ok(prepare > 0 && consumers.length > 0);
  for (const step of consumers) {
    assert.ok(prepare < steps.indexOf(step));
    const opts = step.with;
    assert.equal(releaseInputs('upgrade')[1][0],
      ['system-images', 'android-' + opts['api-level'], opts.target, opts.arch].join(';'));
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
    const prefix = phase === 'upgrade' ? 'mobile/' : '';
    const command = 'node ' + prefix + 'scripts/prepare-android-sdk.mjs ' + phase;
    const inputs = steps.findIndex(step => step.run === command);
    const workingDirectory = steps[inputs]?.['working-directory']
      ?? jobs[phase].defaults?.run?.['working-directory'] ?? '.';
    assert.equal(workingDirectory, phase === 'upgrade' ? '.' : 'mobile');
    assert.equal(steps.filter(step => step.run === command).length, 1);
    const use = steps.findIndex(consumer);
    assert.ok(inputs > 0 && inputs < use, phase);
    assert.ok(steps.slice(0, inputs).some(step => step.uses?.startsWith('android-actions/setup-android@')));
    if (phase === 'upgrade') {
      const opts = steps[use].with;
      assert.equal(releaseInputs(phase)[1][0],
        ['system-images', 'android-' + opts['api-level'], opts.target, opts.arch].join(';'));
    }
  }
});
