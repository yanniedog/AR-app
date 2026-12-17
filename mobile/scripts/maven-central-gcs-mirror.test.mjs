import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const init = fileURLToPath(new URL('./maven-central-gcs-mirror.init.gradle', import.meta.url));

// Use a local distribution only. Do not bootstrap a wrapper, reach any
// repositories or share mutable project build state with the app build.
function distribution() {
  if (process.env.GRADLE_HOME) {
    const lib = path.join(process.env.GRADLE_HOME, 'lib');
    const jar = fs.readdirSync(lib).find((name) => /^gradle-launcher-[\d.]+\.jar$/.test(name));
    if (jar) return ['java', '-cp', path.join(lib, jar), 'org.gradle.launcher.GradleMain'];
  }
  return ['gradle'];
}

function runGradle(t, dir) {
  const [bin, ...args] = distribution();
  const result = spawnSync(bin, [
    ...args, '--offline', '--no-daemon', '--max-workers=1', '--console=plain', '--init-script', init, 'help',
  ], { cwd: dir, encoding: 'utf8', timeout: 120000 });
  if (bin === 'gradle' && result.error?.code === 'ENOENT') {
    t.skip('Set GRADLE_HOME to a local Gradle distribution to run the offline integration test');
    return;
  }
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  return result.stdout;
}

test('Central uses the mirror during settings evaluation in both the root and included build', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-settings-repos-'));
  const nested = path.join(dir, 'included');
  fs.mkdirSync(nested);
  const settings = `
pluginManagement {
  repositories {
    mavenCentral()
    google()
    gradlePluginPortal()
    maven { url = uri('https://repo1.maven.org/maven2') }
    maven { url = uri('https://example.invalid/repo.maven.apache.org/maven2/') }
    maven { url = uri('https://repo.maven.apache.org/another-path/') }
  }
}
def urls = pluginManagement.repositories.collect { it.url.toString() }
def mirror = 'https://maven-central.storage-download.googleapis.com/maven2/'
assert urls[0] == mirror && urls[3] == mirror
assert urls[1].startsWith('https://dl.google.com/')
assert urls[2].startsWith('https://plugins.gradle.org/')
assert urls[4] == 'https://example.invalid/repo.maven.apache.org/maven2/'
assert urls[5] == 'https://repo.maven.apache.org/another-path/'
println 'verified-settings-' + settingsDir.name
`;
  fs.writeFileSync(path.join(nested, 'settings.gradle'), settings);
  fs.writeFileSync(path.join(dir, 'settings.gradle'), settings + "\nincludeBuild('included')\n");
  const output = runGradle(t, dir);
  if (output == null) return;
  for (const location of [dir, nested]) {
    assert.ok(output.includes('verified-settings-' + path.basename(location)), output);
  }
});

test('the root settings classpath resolves Central dependencies without replacing the implicit plugin portal', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar-settings-classpath-'));
  const nested = path.join(dir, 'tools');
  fs.mkdirSync(nested);
  fs.writeFileSync(path.join(nested, 'settings.gradle'), `
assert buildscript.repositories.findByName('arSettingsCentral') == null
println 'verified-isolated-included-build'
`);
  // Exercise the same no-repositories pluginManagement block as Expo.
  // Redirect only the test mirror to a private file repository. A real Gradle
  // resolution probes its content filter with networking completely disabled.
  const files = path.join(dir, 'files');
  for (const [group, module] of [
    ['org.jetbrains.kotlin', 'kotlin-stdlib'],
    ['org.jetbrains.kotlin', 'org.jetbrains.kotlin.gradle.plugin'],
    ['com.google.code.gson', 'gson'],
    ['com.google.guava', 'guava'],
    ['com.squareup', 'javapoet'],
    ['org.jetbrains.kotlinx', 'kotlinx-serialization-json'],
    ['private', 'not-central'],
  ]) {
    const location = path.join(files, ...group.split('.'), module, '1');
    fs.mkdirSync(location, { recursive: true });
    fs.writeFileSync(path.join(location, module + '-1.jar'), Buffer.from('PK\u0005\u0006' + '\0'.repeat(18)));
  }
  fs.writeFileSync(path.join(dir, 'settings.gradle'), `
pluginManagement {
  includeBuild('tools')
}
assert pluginManagement.repositories.isEmpty()
def mirror = buildscript.repositories.findByName('arSettingsCentral')
assert mirror != null
assert mirror.url.toString() == 'https://maven-central.storage-download.googleapis.com/maven2/'
mirror.url = new File(settingsDir, 'files').toURI()
mirror.metadataSources { artifact() }
def canResolve = { String module ->
  def dep = buildscript.dependencies.create(module + ':1@jar')
  def config = buildscript.configurations.detachedConfiguration(dep)
  !config.incoming.artifactView { it.lenient = true }.files.files.isEmpty()
}
assert canResolve('org.jetbrains.kotlin:kotlin-stdlib')
assert canResolve('com.google.code.gson:gson')
assert canResolve('com.google.guava:guava')
assert canResolve('com.squareup:javapoet')
assert canResolve('org.jetbrains.kotlinx:kotlinx-serialization-json')
assert !canResolve('org.jetbrains.kotlin:org.jetbrains.kotlin.gradle.plugin')
assert !canResolve('private:not-central')
println 'verified-settings-classpath'
`);
  const output = runGradle(t, dir);
  if (output == null) return;
  assert.match(output, /verified-settings-classpath/);
  assert.match(output, /verified-isolated-included-build/);
});
