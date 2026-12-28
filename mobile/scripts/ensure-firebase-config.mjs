#!/usr/bin/env node
/**
 * Materialize Firebase config for local export and EAS cloud builds.
 *
 * google-services.json sources (first valid match wins):
 *   1. GOOGLE_SERVICES_JSON_B64 env (normalized + JSON.parse)
 *   2. GOOGLE_SERVICES_JSON env — inline JSON or EAS file-path env
 *   3. Existing file on disk when already valid JSON
 *
 * Play/production (AR_APP_DISTRIBUTION_CHANNEL=play, EAS production profile, or
 * REQUIRE_REAL_FIREBASE=1) hard-fails on placeholder/example — never ships it.
 *
 * EAS: eas-build-pre-install (package.json; gitignored file is not uploaded).
 * GHA: mobile-eas-build.yml materialize step (single entry point).
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import mode from '../crashlytics-build-mode.cjs';
import {
  assertRealGoogleServices,
  canonicalGoogleServicesJson,
  decodeB64Json,
  isPlaceholderGoogleServices,
  normalizeJsonText,
  parseGoogleServicesJson,
  requiresRealGoogleServices,
} from './firebase-json-utils.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const mobileDir = join(root, '..');

/** @param {string} message */
function fail(message) {
  console.error(`ensure-firebase-config: ${message}`);
  process.exit(1);
}

/**
 * @param {string} targetPath
 * @returns {string | undefined}
 */
function readValidGoogleServicesAt(targetPath) {
  if (!existsSync(targetPath)) return undefined;
  try {
    const canonical = canonicalGoogleServicesJson(readFileSync(targetPath, 'utf8'), targetPath);
    return canonical;
  } catch {
    return undefined;
  }
}

/**
 * @returns {string | undefined}
 */
function resolveGoogleServicesFromEnv() {
  const b64Raw = process.env.GOOGLE_SERVICES_JSON_B64;
  if (b64Raw?.trim()) {
    try {
      const decoded = decodeB64Json(b64Raw, 'GOOGLE_SERVICES_JSON_B64');
      return canonicalGoogleServicesJson(decoded, 'GOOGLE_SERVICES_JSON_B64');
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
    }
  }

  const envVal = process.env.GOOGLE_SERVICES_JSON?.trim();
  if (!envVal) return undefined;

  const normalized = normalizeJsonText(envVal);
  if (normalized.startsWith('{')) {
    return canonicalGoogleServicesJson(normalized, 'GOOGLE_SERVICES_JSON');
  }

  const srcPath = isAbsolute(envVal) ? envVal : join(mobileDir, envVal);
  if (existsSync(srcPath)) {
    return canonicalGoogleServicesJson(readFileSync(srcPath, 'utf8'), `GOOGLE_SERVICES_JSON path (${srcPath})`);
  }

  fail(
    `GOOGLE_SERVICES_JSON is not inline JSON and path does not exist: ${srcPath}. ` +
      'On EAS, use a file-type GOOGLE_SERVICES_JSON env or GOOGLE_SERVICES_JSON_B64.',
  );
}

function materializeGoogleServices() {
  const target = 'google-services.json';
  const targetPath = join(mobileDir, target);

  const fromEnv = resolveGoogleServicesFromEnv();
  if (fromEnv) {
    const parsed = parseGoogleServicesJson(fromEnv, target);
    try {
      assertRealGoogleServices(parsed, 'GOOGLE_SERVICES_JSON');
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
    }
    writeFileSync(targetPath, fromEnv, 'utf8');
    const kind = isPlaceholderGoogleServices(parsed) ? 'placeholder' : 'real';
    console.log(`ensure-firebase-config: wrote ${target} from env (${kind}, ${fromEnv.length} bytes)`);
    return;
  }

  const existing = readValidGoogleServicesAt(targetPath);
  if (existing) {
    const parsed = parseGoogleServicesJson(existing, target);
    try {
      assertRealGoogleServices(parsed, target);
    } catch (err) {
      fail(err instanceof Error ? err.message : String(err));
    }
    console.log(`ensure-firebase-config: ${target} already valid on disk (${existing.length} bytes)`);
    return;
  }

  fail('Enabled Crashlytics requires a genuine google-services.json; no example fallback.');
}

/**
 * @param {string} target
 * @param {{ envVar: string; b64Var: string; example: string; inlinePrefix: string }} options
 */
function materializePlist(target, options) {
  const { envVar, b64Var, inlinePrefix } = options;
  const targetPath = join(mobileDir, target);
  function requireRealPlist(raw) {
    const expected = JSON.parse(readFileSync(join(mobileDir, 'app.json'), 'utf8')).expo?.ios?.bundleIdentifier;
    const bundle = /<key>\s*BUNDLE_ID\s*<\/key>\s*<string>\s*([^<]+)\s*<\/string>/.exec(raw)?.[1]?.trim();
    const project = /<key>\s*PROJECT_ID\s*<\/key>\s*<string>\s*([^<]+)\s*<\/string>/.exec(raw)?.[1]?.trim();
    if (typeof expected !== 'string' || bundle !== expected || !project || /placeholder/i.test(project) || !raw.includes('<plist')) {
      fail('Enabled Crashlytics requires genuine iOS configuration for this application.');
    }
    return raw;
  }
  const fromB64 = process.env[b64Var]?.trim()
    ? decodeB64Json(process.env[b64Var], b64Var)
    : undefined;
  if (fromB64) {
    writeFileSync(targetPath, requireRealPlist(fromB64), 'utf8');
    console.log(`ensure-firebase-config: wrote ${target} from ${b64Var}`);
    return;
  }

  const envVal = process.env[envVar]?.trim();
  if (envVal) {
    if (envVal.startsWith(inlinePrefix)) {
      writeFileSync(targetPath, requireRealPlist(envVal), 'utf8');
      console.log(`ensure-firebase-config: wrote ${target} from ${envVar} (inline)`);
      return;
    }
    const srcPath = isAbsolute(envVal) ? envVal : join(mobileDir, envVal);
    if (existsSync(srcPath)) {
      writeFileSync(targetPath, requireRealPlist(readFileSync(srcPath, 'utf8')), 'utf8');
      console.log(`ensure-firebase-config: copied ${envVar} path → ${target}`);
      return;
    }
    fail(`${envVar} is not inline content and path does not exist: ${srcPath}`);
  }

  if (existsSync(targetPath)) {
    requireRealPlist(readFileSync(targetPath, 'utf8'));
    console.log(`ensure-firebase-config: ${target} already exists`);
    return;
  }

  fail(`Enabled Crashlytics requires the genuine ${target}; example fallback is disabled.`);
}

const androidOnlyRelease = process.argv.length === 3 && process.argv[2] === '--android-only-release';
if (process.argv.length !== 2 && !androidOnlyRelease) fail('unrecognized Firebase configuration arguments');
if (!mode.crashlyticsEnabled()) {
  mode.assertPausedConfiguration();
  console.log('ensure-firebase-config: Crashlytics paused; no Firebase configuration materialized');
  process.exit(0);
}
if (androidOnlyRelease) {
  // Only the existing protected Android build supplies the actual console
  // configuration. No fallback to an example, path, or pre-existing file.
  try {
    if (!requiresRealGoogleServices()) throw new Error('real Android mode required');
    const raw = process.env.GOOGLE_SERVICES_JSON;
    if (!raw || raw.length > 65536) throw new Error('missing or oversized Android config');
    const parsed = JSON.parse(raw);
    assertRealGoogleServices(parsed, 'protected Android config');
    const expected = JSON.parse(readFileSync(join(mobileDir, 'app.json'), 'utf8')).expo?.android?.package;
    if (typeof expected !== 'string' || !parsed.project_info?.project_id || !Array.isArray(parsed.client) ||
        !parsed.client.some(client => client?.client_info?.android_client_info?.package_name === expected)) {
      throw new Error('Android client does not match the application');
    }
    writeFileSync(join(mobileDir, 'google-services.json'), JSON.stringify(parsed, null, 2) + '\n',
      { flag: 'wx', mode: 0o600 });
    console.log('ensure-firebase-config: real protected Android configuration materialized');
  } catch {
    // Never print raw secret excerpts or parser errors into build logs.
    fail('protected Android configuration absent, invalid or does not match the app');
  }
} else {
  materializeGoogleServices();

materializePlist('GoogleService-Info.plist', {
  envVar: 'GOOGLE_SERVICE_INFO_PLIST',
  b64Var: 'GOOGLE_SERVICE_INFO_PLIST_B64',
  inlinePrefix: '<',
});
}

const validate = join(root, 'validate-firebase-package.mjs');
if (existsSync(join(mobileDir, 'google-services.json'))) {
  const result = spawnSync(process.execPath, [validate], { stdio: 'inherit' });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}
