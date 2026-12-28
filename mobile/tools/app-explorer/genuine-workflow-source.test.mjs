import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Actual checked-in workflow paths only; no replacement API or generated archive.
test('prepares the matching SDK image before a single Explorer attempt', async () => {
  const { releaseInputs } = await import('../../scripts/prepare-android-sdk.mjs');
  const workflow = readFileSync(new URL('../../../.github/workflows/app-explorer.yml', import.meta.url), 'utf8');
  const job = workflow.split('\n  explore:\n')[1].split(/\n  \S+:\n/u)[0];
  const setup = job.indexOf('uses: android-actions/setup-android@');
  const prepare = job.indexOf('run: node mobile/scripts/prepare-android-sdk.mjs upgrade');
  const runner = job.indexOf('uses: ReactiveCircus/android-emulator-runner@');
  assert.ok(setup > 0 && prepare > setup && runner > prepare);
  assert.equal(job.match(/android-emulator-runner@/gu)?.length, 1);
  const config = job.slice(runner);
  const value = key => config.match(new RegExp(key + ': (\\S+)', 'u'))[1];
  const image = ['system-images', 'android-' + value('api-level'), value('target'), value('arch')].join(';');
  assert.ok(releaseInputs('upgrade').some(([name]) => name === image));
});

test('deposit candidate SDK preparation follows source and artifact verification', () => {
  const workflow = readFileSync(new URL('../../../.github/workflows/deposit-candidate-evidence.yml', import.meta.url), 'utf8');
  const job = name => workflow.split('\n  ' + name + ':\n')[1].split(/\n  \S+:\n/u)[0];
  const apk = job('candidate-apk');
  const expectOrdered = (source, steps) => {
    let previous = -1;
    for (const step of steps) {
      const index = source.indexOf(step);
      assert.ok(index > previous, 'missing or misplaced ' + step);
      previous = index;
    }
  };
  expectOrdered(apk, ['uses: android-actions/setup-android@', 'working-directory: mobile', 'HEAD^2^{tree}',
    'npm ci', 'node scripts/prepare-android-sdk.mjs build', './gradlew :app:assembleRelease']);
  for (const name of ['savings-display', 'candidate-session']) {
    const run = job(name);
    expectOrdered(run, ['sha256sum -c apk.sha256', 'uses: android-actions/setup-android@',
      'run: node mobile/scripts/prepare-android-sdk.mjs upgrade', 'uses: ReactiveCircus/android-emulator-runner@',
      'api-level: 34', 'target: google_apis', 'arch: x86_64']);
    assert.equal(run.match(/android-emulator-runner@/gu)?.length, 1);
  }
});

