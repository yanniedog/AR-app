import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import mode from '../crashlytics-build-mode.cjs';
const require = createRequire(import.meta.url);
const enabled = mode.crashlyticsEnabled();
if (!enabled) mode.assertPausedConfiguration();
const bin = join(dirname(require.resolve('expo-modules-autolinking/package.json')), 'bin', 'expo-modules-autolinking.js');
const result = spawnSync(process.execPath, [bin, 'react-native-config', '--platform', 'android', '--json'],
  { encoding: 'utf8', timeout: 45000, maxBuffer: 8 * 1024 * 1024 });
if (result.status !== 0) throw new Error('Actual Expo Android autolinking failed');
const config = JSON.parse(result.stdout);
const linked = name => Boolean(config.dependencies?.[name]?.platforms?.android);
if (!linked('react-native-svg') || !linked('react-native-screens')) {
  throw new Error('Actual Expo Android autolinking lacks expected unrelated app modules');
}
if (mode.FIREBASE_NATIVE_PACKAGES.some(name => linked(name) !== enabled)) {
  throw new Error('Actual Firebase native linking disagrees with the compile-time Crashlytics mode');
}
console.log(enabled ? 'Actual Expo Android autolinking includes explicitly enabled Firebase modules' :
  'Actual Expo Android autolinking excludes both Firebase native modules');
