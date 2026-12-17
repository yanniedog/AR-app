// Prefetch the release inputs with the official SDK manager. Never repeat
// signing, emulator assertions, publication or version allocation here.
import { spawnSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const catalogue = new URL('../node_modules/react-native/gradle/libs.versions.toml', import.meta.url);
const buildTools = 'build-tools;35.0.0';
const image = 'system-images;android-34;google_apis;x86_64';

export function releaseInputs(phase, read = readFileSync) {
  if (phase === 'upgrade') return [['emulator', 'emulator'], [image, 'system.img']];
  if (phase === 'publish') return [[buildTools, 'apksigner']];
  if (phase !== 'build') throw new Error('Unknown Android release phase');
  const versions = read(catalogue, 'utf8');
  const keys = versions.split(/\r?\n/u).filter(line => /^\s*ndkVersion\s*=/u.test(line));
  const version = keys.length === 1 && /^\s*ndkVersion\s*=\s*"(\d+\.\d+\.\d+)"\s*$/u.exec(keys[0])?.[1];
  if (!version) throw new Error('Expected one exact React Native NDK version');
  return [[buildTools, 'apksigner'], ['ndk;' + version, 'ndk-build']];
}

function installed(name, marker) {
  const home = process.env.ANDROID_HOME;
  if (!home) throw new Error('ANDROID_HOME is required');
  const dir = join(home, ...name.split(';'));
  return [marker, 'source.properties'].every(file => {
    const info = statSync(join(dir, file), { throwIfNoEntry: false });
    return info?.isFile() && info.size > 0;
  });
}

const permanent = /license.+not accepted|no space left|permission denied|checksum|signature mismatch|failed to find package|certificate|not writable/iu;
const transient = /premature EOF|unexpected end of (?:ZLIB input stream|file|stream)|invalid (?:CEN|LOC) header|not a ZIP archive|error on ZipFile|zip END header not found|connection (?:reset|timed out)|read timed out|HTTP(?: response code:| error:?)?\s*(?:429|50[0234])\b/iu;

export async function prepareSdk(phase, {
  run = spawnSync, wait = delay, verify = installed, read = readFileSync, log = console.log,
} = {}) {
  for (const [name, marker] of releaseInputs(phase, read)) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const result = run('sdkmanager', ['--install', name, '--channel=0'], {
        encoding: 'utf8', timeout: 240_000, maxBuffer: 4 * 1024 * 1024, shell: false,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      if (result.error) throw result.error;
      if (result.signal) throw new Error('SDK manager terminated by ' + result.signal);
      if (result.status === 0) {
        if (!verify(name, marker)) throw new Error('Missing installed SDK files for ' + name);
        log('Verified installed package ' + name);
        break;
      }
      const message = (result.stderr ?? '') + '\n' + (result.stdout ?? '');
      if (attempt === 3 || permanent.test(message) || !transient.test(message)) {
        throw new Error('SDK preparation failed for ' + name + ' after ' + attempt +
          ' attempt(s): ' + message.replace(/[\r\n]+/gu, ' ').trim().slice(-1200));
      }
      log('Interrupted SDK download for ' + name + ' on attempt ' + attempt + ', retrying');
      await wait(attempt * 10_000);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await prepareSdk(process.argv[2]);
}
