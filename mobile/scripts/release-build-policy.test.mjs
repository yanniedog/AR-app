import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

async function readJson(relativePath) {
  return JSON.parse(await readFile(new URL(relativePath, import.meta.url), 'utf8'));
}

test('production dependencies omit dev-client without changing development installs', async () => {
  const packageJson = await readJson('../package.json');
  const lock = await readJson('../package-lock.json');
  const devClientVersion = packageJson.optionalDependencies['expo-dev-client'];

  assert.equal(packageJson.dependencies['expo-dev-client'], undefined);
  assert.match(devClientVersion, /^~?\d+\.\d+\.\d+$/);
  assert.equal(lock.packages[''].optionalDependencies['expo-dev-client'], devClientVersion);
  assert.equal(lock.packages['node_modules/expo-dev-client'].optional, true);
  assert.equal(lock.packages['node_modules/expo-dev-launcher'].optional, true);
});

test('consumer builds omit the abandoned account and remote key-service stack', async () => {
  const packageJson = await readJson('../package.json');
  const lock = await readJson('../package-lock.json');
  const appConfig = await readJson('../app.json');
  const plugins = appConfig.expo.plugins.map((plugin) =>
    Array.isArray(plugin) ? plugin[0] : plugin,
  );

  assert.equal(packageJson.dependencies['@react-native-firebase/auth'], undefined);
  assert.equal(packageJson.dependencies['@react-native-google-signin/google-signin'], undefined);
  assert.equal(lock.packages['node_modules/@react-native-firebase/auth'], undefined);
  assert.equal(lock.packages['node_modules/@react-native-google-signin/google-signin'], undefined);
  assert.equal(plugins.includes('@react-native-google-signin/google-signin'), false);
  assert.equal(appConfig.expo.extra.googleWebClientId, undefined);
  assert.equal(appConfig.expo.extra.keyServiceUrl, undefined);
  await assert.rejects(
    access(new URL('../../firebase/functions/package.json', import.meta.url)),
    { code: 'ENOENT' },
  );
});

test('release APKs shrink code/resources but keep the Hermes bundle uncompressed', async () => {
  const appConfig = await readJson('../app.json');
  const buildProperties = appConfig.expo.plugins
    .find((plugin) => Array.isArray(plugin) && plugin[0] === 'expo-build-properties')?.[1];

  assert.equal(buildProperties.android.enableMinifyInReleaseBuilds, true);
  assert.equal(buildProperties.android.enableShrinkResourcesInReleaseBuilds, true);
  assert.equal(buildProperties.android.enablePngCrunchInReleaseBuilds, true);
  assert.equal(buildProperties.android.enableBundleCompression, false);
  assert.equal(buildProperties.android.useLegacyPackaging, false);
});

test('GHA and EAS production APK paths omit optional development tooling', async () => {
  const workflow = await readFile(
    new URL('../../.github/workflows/mobile-android-apk.yml', import.meta.url),
    'utf8',
  );
  const eas = await readJson('../eas.json');

  assert.match(workflow, /npm ci --omit=optional --no-audit --no-fund/);
  assert.match(workflow, /^[ \t]*-[ \t]+uses:[ \t]*gradle\/actions\/setup-gradle@e8fca55a592a1b6a1217db26eec54c8faaf5aceb(?:[ \t]+#[^\r\n]*)?[ \t]*\r?$/m);
  const pair = await readFile(new URL('./android-apk-pair.mjs', import.meta.url), 'utf8');
  assert.match(pair, /'assembleRelease', '--no-daemon', '--build-cache'/);
  assert.equal(eas.build.development.env?.NPM_CONFIG_OMIT, undefined);
  assert.equal(eas.build.preview.env.NPM_CONFIG_OMIT, 'optional');
  assert.equal(eas.build.production.env.NPM_CONFIG_OMIT, 'optional');
});

test('the ARM size budget locks in the optimized two-ABI APK', async () => {
  const budgets = await readJson('../performance-budgets.json');
  assert.equal(budgets.apkBaselineByChannel.arm, 49_122_865);
  assert.equal(budgets.baseline.apkBytes, 88_000_000);
  assert.equal(budgets.maximumGrowthFraction, 0.05);
});

test('EAS release jobs can verify the merged pull request for their main commit', async () => {
  const buildWorkflow = await readFile(
    new URL('../../.github/workflows/mobile-eas-build.yml', import.meta.url),
    'utf8',
  );
  const submitWorkflow = await readFile(
    new URL('../../.github/workflows/mobile-eas-submit.yml', import.meta.url),
    'utf8',
  );
  const apkWorkflow = await readFile(
    new URL('../../.github/workflows/mobile-android-apk.yml', import.meta.url),
    'utf8',
  );

  assert.match(buildWorkflow, /pull-requests:\s+read/);
  assert.match(submitWorkflow, /pull-requests:\s+read/);
  for (const workflow of [buildWorkflow, submitWorkflow, apkWorkflow]) {
    assert.match(workflow, /checks:\s+read/);
    const expectedSourceChecks = workflow === apkWorkflow ? 1 : 2;
    assert.equal(
      workflow.match(/node scripts\/verify-github-release-source\.mjs/g)?.length,
      expectedSourceChecks,
      'release source must be checked before work and every publication or chained dispatch',
    );
  }
});

test('one release workflow builds both artifacts then publishes without generated PRs', async () => {
  const workflow = await readFile(new URL('../../.github/workflows/mobile-android-apk.yml', import.meta.url), 'utf8');
  assert.match(workflow, /Build both APKs with shared native outputs/);
  assert.match(workflow, /needs: build/);
  assert.match(workflow, /android-apk-pair\.mjs build/);
  assert.match(workflow, /android-apk-pair\.mjs publish/);
  assert.match(workflow, /gh run download "\$GITHUB_RUN_ID"/);
  assert.match(workflow, /name: signed-apk-pair-\$\{\{ github\.run_attempt \}\}/);
  assert.doesNotMatch(workflow, /gh workflow run|publish-readme|follow_with_arm|pull-requests: write/);
  const auditJob = workflow.match(/^  audit:\n(?:^ +.*\n|^\n)*/m)?.[0] ?? '';
  assert.doesNotMatch(workflow.replace(auditJob, ''), /actions:\s+write/);
  assert.match(auditJob, /^    permissions:\n      actions: write\n    env:/m);
  assert.match(auditJob, /needs: \[build, publish\]/);
  assert.match(auditJob, /needs\.publish\.outputs\.publication == 'success'/);
  assert.match(auditJob, /actions\/workflows\/app-explorer\.yml\/dispatches/);
  assert.match(workflow, /on:\n  push:\n    branches: \[main\]\n  workflow_dispatch:/);
  assert.match(workflow, /needs: existing-pair/);
  assert.match(workflow, /Refuse duplicate exact published edition before mutation/);
  assert.match(workflow, /cancel-in-progress: false/);
  await assert.rejects(access(new URL('../../.github/workflows/mobile-auto-release-on-queue-drain.yml', import.meta.url)), { code: 'ENOENT' });
});

test('EAS submission validates an environment-delivered build UUID', async () => {
  const submitWorkflow = await readFile(
    new URL('../../.github/workflows/mobile-eas-submit.yml', import.meta.url),
    'utf8',
  );

  assert.match(submitWorkflow, /EAS_BUILD_ID:\s+\$\{\{ inputs\.build_id \}\}/);
  assert.match(submitWorkflow, /build_id must be an exact EAS build UUID/);
  assert.match(submitWorkflow, /eas build:view "\$EAS_BUILD_ID" --json/);
  assert.match(submitWorkflow, /verify-eas-submit-build\.mjs/);
  assert.match(submitWorkflow, /--id "\$EAS_BUILD_ID"/);
  assert.doesNotMatch(submitWorkflow, /--id "\$\{\{ inputs\.build_id \}\}"/);

  const buildWorkflow = await readFile(
    new URL('../../.github/workflows/mobile-eas-build.yml', import.meta.url),
    'utf8',
  );
  assert.doesNotMatch(buildWorkflow, /EAS_NO_VCS/);
  assert.match(
    buildWorkflow,
    /\(inputs\.profile == 'preview' \|\| inputs\.profile == 'production'\) &&[\s\S]*bump-android-version-code\.mjs[\s\S]*--github-env "\$GITHUB_ENV"/,
  );
  assert.match(buildWorkflow, /git diff --exit-code/);
  assert.match(buildWorkflow, /git diff --cached --exit-code/);
  assert.match(
    buildWorkflow,
    /EAS_PROFILE" = preview[\s\S]*EAS_PROFILE" = production[\s\S]*EAS_PLATFORM" = android[\s\S]*EAS_PLATFORM" = all/,
  );
  assert.match(buildWorkflow, /eas env:set "\$EAS_PROFILE" --name AR_APP_EAS_RELEASE_VERSION/);
  assert.match(buildWorkflow, /eas env:set "\$EAS_PROFILE" --name AR_APP_EAS_ANDROID_VERSION_CODE/);
  assert.match(buildWorkflow, /eas env:delete "\$release_env_profile" --variable-name AR_APP_EAS_RELEASE_VERSION/);
  assert.match(buildWorkflow, /eas env:delete "\$release_env_profile" --variable-name AR_APP_EAS_ANDROID_VERSION_CODE/);
  assert.match(buildWorkflow, /group: mobile-eas-build/);
  assert.doesNotMatch(buildWorkflow, /--env "AR_APP_EAS_/);
  assert.doesNotMatch(buildWorkflow, /inject-eas-release-env\.mjs/);
  assert.doesNotMatch(buildWorkflow, /git restore --source=HEAD -- eas\.json/);
});

test('high-severity dependency additions and native verifier compilation gate PRs', async () => {
  const workflow = await readFile(
    new URL('../../.github/workflows/app-ci.yml', import.meta.url),
    'utf8',
  );

  assert.doesNotMatch(workflow, /^  dependency-review:/m);
  assert.match(workflow, /^  mobile:\n[\s\S]*actions\/dependency-review-action@/m);
  assert.match(workflow, /Dependency review \(required mobile-ci gate\)/);
  assert.match(workflow, /fail-on-severity: high/);
  assert.doesNotMatch(workflow, /allow-ghsas:/);
  assert.match(workflow, /id: dependency-review/);
  assert.doesNotMatch(workflow, /Guard build-only EAS advisory scope/);
  assert.match(workflow, /Compile native APK identity verifier/);
  assert.match(workflow, /expo prebuild --platform android --no-install/);
  assert.match(workflow, /:ar-apk-identity-verifier:compileReleaseKotlin/);
});
