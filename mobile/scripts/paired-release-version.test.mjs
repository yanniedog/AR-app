import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import yaml from 'js-yaml';
import { allocateApkBuildIdentity, validateReusedReleaseIdentity } from './bump-android-version-code.mjs';

test('a generated version survives the universal build and exact ARM pairing', () => {
  const universal = allocateApkBuildIdentity({ version: '1.0.247', versionCode: 192,
    remoteVersion: '1.0.246', remoteCode: 302, useCheckedInVersion: true });
  assert.deepEqual(universal, { version: '1.0.247', versionCode: 303 });
  assert.deepEqual(validateReusedReleaseIdentity({ ...universal,
    baseVersion: '1.0.247', baseVersionCode: 192, allowCheckedInVersion: true }), universal);
  assert.equal(allocateApkBuildIdentity({ version: '1.0.247', versionCode: 192,
    remoteVersion: '1.0.246', remoteCode: 302 }).version, '1.0.248');
});

test('paired allocation remains newer than publication and honors the workflow build floor', () => {
  assert.deepEqual(allocateApkBuildIdentity({ version: '1.0.247', versionCode: 192,
    remoteVersion: '1.0.246', remoteCode: 302, runFloor: 400, useCheckedInVersion: true }),
  { version: '1.0.247', versionCode: 400 });
  for (const version of ['1.0.246', '1.0.247']) {
    assert.throws(() => allocateApkBuildIdentity({ version, versionCode: 192,
      remoteVersion: '1.0.247', remoteCode: 303, useCheckedInVersion: true }), /newer than the published/);
  }
});

test('explicit checked-in pairing cannot roll back either identity field or omit half the pair', () => {
  for (const [version, versionCode] of [['1.0.246', '303'], ['1.0.247', '191'], ['1.0.248', '192'], ['1.0.247', '']]) {
    assert.throws(() => validateReusedReleaseIdentity({ version, versionCode,
      baseVersion: '1.0.247', baseVersionCode: 192, allowCheckedInVersion: true }));
  }
  assert.throws(() => validateReusedReleaseIdentity({ version: '1.0.247', versionCode: '303',
    baseVersion: '1.0.247', baseVersionCode: 192 }));
});

test('both APKs share one allocation and publication restores that exact identity', () => {
  const workflow = yaml.load(readFileSync(new URL('../../.github/workflows/mobile-android-apk.yml', import.meta.url), 'utf8'));
  const step = workflow.jobs.build.steps.find(row => row.id === 'release');
  assert.equal(step.run.match(/bump-android-version-code\.mjs/g).length, 1);
  assert.deepEqual(workflow.jobs.publish.needs, ['build', 'upgrade']);
  assert.equal(workflow.jobs.upgrade.needs, 'build');
  const upgradeSteps = workflow.jobs.upgrade.steps;
  assert.ok(upgradeSteps.some(step => step.with?.name === '${{ needs.build.outputs.artifact_name }}'));
  assert.ok(upgradeSteps.some(step => step.with?.script?.includes('adb install -g apk-pair/universal/app-preview.apk')
    && step.with.script.includes('android-payload-upgrade.py')));
  const restore = workflow.jobs.publish.steps.find(row => row.env?.RELEASE_VERSION);
  assert.equal(restore.env.RELEASE_VERSION, '${{ needs.build.outputs.version }}');
  assert.equal(restore.env.RELEASE_CODE, '${{ needs.build.outputs.version_code }}');
  assert.match(restore.run, /--release-version "\$RELEASE_VERSION" --release-version-code "\$RELEASE_CODE"/);
  assert.match(step.run, /--fallback-repo yanniedog\/AR-local/);
  const eas = yaml.load(readFileSync(new URL('../../.github/workflows/mobile-eas-build.yml', import.meta.url), 'utf8'));
  assert.equal(workflow.concurrency.group, 'mobile-apk-release');
  assert.equal(eas.concurrency.group, 'mobile-eas-build');
  const apkLock = eas.jobs['eas-build'].concurrency;
  assert.equal(apkLock.group, "${{ inputs.profile == 'preview' && (inputs.platform == 'android' || inputs.platform == 'all') && 'mobile-apk-release' || format('mobile-eas-build-{0}', github.run_id) }}");
  assert.equal(apkLock['cancel-in-progress'], false);
  assert.equal(apkLock.queue, 'max');
  assert.equal(workflow.concurrency['cancel-in-progress'], false);
  assert.equal(eas.concurrency['cancel-in-progress'], false);
  assert.equal(workflow.concurrency.queue, 'max');
  assert.equal(eas.concurrency.queue, 'max');
});
