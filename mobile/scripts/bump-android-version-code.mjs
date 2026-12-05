#!/usr/bin/env node
/**
 * Unique version iteration and monotonic android.versionCode for APK builds.
 * Reads version/build_number from the selected rolling manifest (if present),
 * then advances the visible patch version and android.versionCode. Paired
 * releases require their checked-in version to remain ahead of publication.
 * --use-checked-in-version enables that explicit paired-release mode; it also
 * permits the ARM partner to reuse that version with its allocated build code.
 * A fallback repo keeps the first AR-app build monotonic with the legacy AR-local
 * update channel.
 *
 * Usage: node scripts/bump-android-version-code.mjs [--repo owner/name] [--fallback-repo owner/name] [--rolling-tag app-apk-latest|app-apk-arm-latest]
 */
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ARM_ROLLING_TAG,
  ROLLING_TAG,
  resolveApkRollingTag,
} from './app-release-meta.mjs';

const require = createRequire(import.meta.url);
const {
  compareVersions,
  mergeReleaseFloors,
  nextApkBuildVersion,
  nextVersionCode,
} = require('./android-release-version-pure.cjs');

const mobileDir = join(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_ASSET = 'app-apk-latest.json';

const repoArgIdx = process.argv.indexOf('--repo');
const repo =
  (repoArgIdx >= 0 ? process.argv[repoArgIdx + 1] : process.env.GITHUB_REPOSITORY)?.trim() ||
  'yanniedog/AR-app';

const rollingTagArgIdx = process.argv.indexOf('--rolling-tag');
const rollingTagValue = rollingTagArgIdx >= 0 ? process.argv[rollingTagArgIdx + 1] : ROLLING_TAG;
if (rollingTagArgIdx >= 0 && (!rollingTagValue || rollingTagValue.startsWith('--'))) {
  throw new Error('Missing value for --rolling-tag');
}
const rollingTag = resolveApkRollingTag(rollingTagValue);

const fallbackRepoArgIdx = process.argv.indexOf('--fallback-repo');
const fallbackRepo =
  (fallbackRepoArgIdx >= 0
    ? process.argv[fallbackRepoArgIdx + 1]
    : process.env.APK_VERSION_FALLBACK_REPO
  )?.trim() || '';

const githubEnvArgIdx = process.argv.indexOf('--github-env');
const githubEnvPath = githubEnvArgIdx >= 0 ? process.argv[githubEnvArgIdx + 1] : null;
if (githubEnvArgIdx >= 0 && (!githubEnvPath || githubEnvPath.startsWith('--'))) {
  throw new Error('Missing value for --github-env');
}

const releaseVersionArgIdx = process.argv.indexOf('--release-version');
const releaseVersionCodeArgIdx = process.argv.indexOf('--release-version-code');
const reusedReleaseVersion = releaseVersionArgIdx >= 0 ? process.argv[releaseVersionArgIdx + 1] : null;
const reusedReleaseVersionCode = releaseVersionCodeArgIdx >= 0
  ? process.argv[releaseVersionCodeArgIdx + 1]
  : null;
const useCheckedInVersion = process.argv.includes('--use-checked-in-version');

const appJsonPath = join(mobileDir, 'app.json');
const appJson = JSON.parse(readFileSync(appJsonPath, 'utf8'));
const currentVersion = String(appJson.expo?.version ?? '1.0.0');
const currentCode = Number(appJson.expo?.android?.versionCode ?? 1) || 1;

export function validateReusedReleaseIdentity({ version, versionCode, baseVersion, baseVersionCode, allowCheckedInVersion = false }) {
  const suppliedVersion = String(version ?? '').trim();
  const suppliedCode = String(versionCode ?? '').trim();
  if (!suppliedVersion && !suppliedCode) return null;
  if (!suppliedVersion || !suppliedCode) {
    throw new Error('--release-version and --release-version-code must be provided together');
  }
  compareVersions(suppliedVersion, suppliedVersion);
  const numericCode = Number(suppliedCode);
  if (!Number.isSafeInteger(numericCode) || numericCode <= 0) {
    throw new Error('--release-version-code must be a positive integer');
  }
  const versionComparison = compareVersions(suppliedVersion, baseVersion);
  const exactRecovery = versionComparison === 0 && numericCode === baseVersionCode;
  const pairedAdvance = (versionComparison > 0 || (allowCheckedInVersion && versionComparison === 0))
    && numericCode > baseVersionCode;
  if (!exactRecovery && !pairedAdvance) {
    throw new Error(
      'Reused release identity must exactly match the checked-in identity or advance version and versionCode together',
    );
  }
  return { version: suppliedVersion, versionCode: numericCode };
}

export function allocateApkBuildIdentity({ version, versionCode, remoteVersion, remoteCode, runFloor = 0, useCheckedInVersion = false }) {
  const checkedInVersion = String(version).trim();
  if (useCheckedInVersion) {
    compareVersions(checkedInVersion, checkedInVersion);
    if (remoteVersion != null && compareVersions(checkedInVersion, remoteVersion) <= 0) {
      throw new Error('Checked-in paired release version must be newer than the published release floor');
    }
  }
  return {
    version: useCheckedInVersion
      ? checkedInVersion
      : nextApkBuildVersion(version, remoteVersion),
    versionCode: nextVersionCode(versionCode, remoteCode, runFloor),
  };
}

export async function fetchRemoteManifest(
  targetRepo = repo,
  tag = rollingTag,
  timeoutMs = 10_000,
  fetchImpl = fetch,
  { attempts = 3, retryDelayMs = 1_000 } = {},
) {
  if (!targetRepo) return null;
  const url = `https://github.com/${targetRepo}/releases/download/${tag}/${MANIFEST_ASSET}?_=${Date.now()}`;
  let lastError = null;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    timer.unref?.();
    try {
      const res = await fetchImpl(url, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (res.status === 404) {
        console.log(`bump-android-version-code: no manifest at ${url}; starting from current`);
        return null;
      }
      if (!res.ok) {
        throw new Error(`Could not read release manifest at ${url} (HTTP ${res.status})`);
      }
      const manifest = await res.json();
      const rawCode = manifest.build_number;
      const buildNumber = (typeof rawCode === 'number' || typeof rawCode === 'string') && /^\d+$/.test(String(rawCode))
        ? Number(rawCode) : NaN;
      const version = String(manifest.version ?? '').trim();
      if (!Number.isSafeInteger(buildNumber) || buildNumber <= 0 || !version) {
        throw new Error(`Release manifest at ${url} is missing version or build_number`);
      }
      return { buildNumber, version };
    } catch (error) {
      const timedOut = controller.signal.aborted;
      lastError = timedOut
        ? new Error(
          `bump-android-version-code: manifest request timed out after ${timeoutMs} ms: ${url}`,
        )
        : error;
      if (attempt < attempts) {
        console.warn(
          `bump-android-version-code: manifest attempt ${attempt}/${attempts} failed; retrying in ${retryDelayMs} ms`,
        );
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs * attempt));
        continue;
      }
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError ?? new Error(`Could not read release manifest at ${url}`);
}

export function releaseFloorTags(selectedTag) {
  const tag = resolveApkRollingTag(selectedTag);
  return tag === ARM_ROLLING_TAG
    ? [ARM_ROLLING_TAG, ROLLING_TAG]
    : [ROLLING_TAG, ARM_ROLLING_TAG];
}

async function main() {
  const reused = validateReusedReleaseIdentity({
    version: reusedReleaseVersion,
    versionCode: reusedReleaseVersionCode,
    baseVersion: currentVersion,
    baseVersionCode: currentCode,
    allowCheckedInVersion: useCheckedInVersion,
  });
  let nextVersion;
  let nextCode;
  if (reused) {
    nextVersion = reused.version;
    nextCode = reused.versionCode;
  } else {
    const [primaryTag, otherTag] = releaseFloorTags(rollingTag);
    const primaryRemote = await fetchRemoteManifest(repo, primaryTag);
    const otherChannelFloor = await fetchRemoteManifest(repo, otherTag);
    const fallbackRemote =
      primaryRemote == null && otherChannelFloor == null && fallbackRepo
        ? await fetchRemoteManifest(fallbackRepo, ROLLING_TAG)
        : null;
    const remote = mergeReleaseFloors([primaryRemote, otherChannelFloor, fallbackRemote]);
    const runFloor = Number(process.env.GITHUB_RUN_NUMBER ?? 0) || 0;
    const allocated = allocateApkBuildIdentity({ version: currentVersion, versionCode: currentCode,
      remoteVersion: remote?.version, remoteCode: remote?.buildNumber, runFloor, useCheckedInVersion });
    nextVersion = allocated.version;
    nextCode = allocated.versionCode;
  }

  if (githubEnvPath) {
    appendFileSync(
      resolve(githubEnvPath),
      `AR_APP_RELEASE_VERSION=${nextVersion}\nAR_APP_ANDROID_VERSION_CODE=${nextCode}\n`,
      'utf8',
    );
  } else {
    appJson.expo.version = nextVersion;
    appJson.expo.android = { ...appJson.expo.android, versionCode: nextCode };
    writeFileSync(appJsonPath, `${JSON.stringify(appJson, null, 2)}\n`, 'utf8');
  }
  console.log(
    `bump-android-version-code: release ${currentVersion} (${currentCode}) → ${nextVersion} (${nextCode})`,
  );
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
