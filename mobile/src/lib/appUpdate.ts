import * as Application from 'expo-application';
import * as Device from 'expo-device';
import * as FileSystem from 'expo-file-system/legacy';
import { Platform } from 'react-native';

import { APK_ARM_MANIFEST_URL, APK_MANIFEST_URL } from '../config';
import { debugLog } from './debugLog';
import {
  ensureApkBackgroundDownload,
  getApkDownloadSnapshot,
  installReadyApkUpdate,
  subscribeApkDownload,
} from './appUpdateDownload';
import { installDownloadedApk, verifyDownloadedApk } from './appUpdateInstall';
import {
  apkManifestUrlsForDevice,
  ApkVerificationBusyError,
  assertApkCompatibleWithDevice,
  assertTrustedApkManifest,
  checkForAppUpdateAcrossChannels,
  isSuccessfulDownloadStatus,
  preferImmutableApkDownloadUrl,
  type ApkManifest,
  type DownloadProgress,
  type InstalledAppInfo,
  type UpdateCheckResult,
} from './appUpdateLogic';

export type {
  ApkManifest,
  DownloadProgress,
  InstalledAppInfo,
  UpdateCheckResult,
  VersionChangelogSummary,
} from './appUpdateLogic';
export {
  APK_SHA256_VERIFY_MAX_BYTES,
  assertDownloadedApkMatchesManifest,
  assertTrustedApkManifest,
  fetchApkManifest,
  isSuccessfulDownloadStatus,
  preferImmutableApkDownloadUrl,
  remoteIsNewer,
} from './appUpdateLogic';
export {
  changelogSummaryUrlFromManifestUrl,
  fetchChangelogSummary,
  selectCumulativeChangelogs,
} from './changelog';
export { installDownloadedApk, verifyDownloadedApk, verifyApkSha256 } from './appUpdateInstall';
export {
  autoInstallReadyApkUpdate,
  ensureApkBackgroundDownload,
  getApkDownloadPercent,
  getApkDownloadSnapshot,
  getHydratedApkDownloadSnapshot,
  installReadyApkUpdate,
  subscribeApkDownload,
  upgradeFromBackgroundDownload,
} from './appUpdateDownload';
import { invalidateFileHash } from './nativeFileHash';
import { isApkDownloadForManifest } from './appUpdateDownloadLogic';
export type { ApkDownloadSnapshot } from './appUpdateDownloadLogic';

const APK_CACHE = `${FileSystem.cacheDirectory ?? ''}app-update.apk`;

const DOWNLOAD_HEADERS = {
  // Prefer the binary APK over GitHub HTML error documents.
  Accept: 'application/vnd.android.package-archive,application/octet-stream,*/*',
};

/** Coalesce banner + settings checks within a short window (log showed duplicate hits). */
const UPDATE_CHECK_TTL_MS = 60_000;
const UPDATE_CHECK_COMPLETED_CACHE_MAX = 8;
type UpdateCheckCacheEntry = {
  startedAt: number;
  inFlight: boolean;
  promise: Promise<UpdateCheckResult>;
};
const updateCheckCache = new Map<string, UpdateCheckCacheEntry>();

function pruneUpdateCheckCache(now: number): void {
  const completed: string[] = [];
  for (const [key, entry] of updateCheckCache) {
    if (entry.inFlight) continue;
    if (now - entry.startedAt >= UPDATE_CHECK_TTL_MS) updateCheckCache.delete(key);
    else completed.push(key);
  }
  // Bound retained completed results without evicting live requests.
  for (const key of completed.slice(0, Math.max(0, completed.length - UPDATE_CHECK_COMPLETED_CACHE_MAX))) {
    updateCheckCache.delete(key);
  }
}

export function resetAppUpdateCheckCacheForTests(): void {
  updateCheckCache.clear();
}

export function getInstalledAppInfo(): InstalledAppInfo {
  return {
    version: Application.nativeApplicationVersion ?? '0.0.0',
    buildNumber: Application.nativeBuildVersion ?? '0',
  };
}

export interface AppUpdateCheckOptions {
  /** Test or alternate trusted manifest channel. */
  url?: string;
  /** Bypass a completed cached result; an identical in-flight request is shared. */
  force?: boolean;
}

export async function checkForAppUpdate(
  options: AppUpdateCheckOptions = {},
): Promise<UpdateCheckResult> {
  if (Platform.OS !== 'android') {
    return { status: 'error', message: 'In-app APK updates are Android-only' };
  }
  const urls = options.url
    ? [options.url]
    : apkManifestUrlsForDevice(
        Device.supportedCpuArchitectures,
        APK_MANIFEST_URL,
        APK_ARM_MANIFEST_URL,
      );
  const cacheKey = urls.join('|');
  const now = Date.now();
  pruneUpdateCheckCache(now);
  const cached = updateCheckCache.get(cacheKey);
  if (cached && (cached.inFlight ||
    (!options.force && now - cached.startedAt < UPDATE_CHECK_TTL_MS))) {
    return cached.promise;
  }
  let promise!: Promise<UpdateCheckResult>;
  promise = (async () => {
    try {
      const result = await checkForAppUpdateAcrossChannels(
        urls,
        getInstalledAppInfo(),
        Device.supportedCpuArchitectures,
      );
      if (
        result.status === 'available' ||
        result.status === 'current' ||
        result.status === 'incompatible'
      ) {
        debugLog.info(
          'app-update',
          `check ${result.status} installed=${result.installed.version}/${result.installed.buildNumber} remote=${result.remote.version}/${result.remote.build_number}`,
        );
      } else {
        debugLog.error('app-update', `check failed: ${result.message}`);
        // Soft failures must not block retries for the TTL window.
        if (updateCheckCache.get(cacheKey)?.promise === promise) updateCheckCache.delete(cacheKey);
      }
      return result;
    } catch (err) {
      if (updateCheckCache.get(cacheKey)?.promise === promise) updateCheckCache.delete(cacheKey);
      throw err;
    }
  })().finally(() => {
    const entry = updateCheckCache.get(cacheKey);
    if (entry?.promise === promise) entry.inFlight = false;
    pruneUpdateCheckCache(Date.now());
  });
  updateCheckCache.set(cacheKey, { startedAt: now, inFlight: true, promise });
  return promise;
}

async function waitForBackgroundApkReady(
  manifest: ApkManifest,
  onProgress?: (progress: DownloadProgress) => void,
): Promise<string> {
  const current = getApkDownloadSnapshot();
  if (
    current.phase === 'ready' &&
    isApkDownloadForManifest(current, manifest) &&
    current.localUri
  ) {
    onProgress?.({ bytesWritten: current.bytesWritten, totalBytes: current.totalBytes });
    return current.localUri;
  }

  return new Promise<string>((resolve, reject) => {
    let settled = false;
    let unsub: (() => void) | null = null;
    const timeout = setTimeout(() => {
      if (settled) return;
      settled = true;
      unsub?.();
      reject(new Error('Timed out waiting for update download'));
    }, 30 * 60 * 1000);
    unsub = subscribeApkDownload((s) => {
      if (settled) return;
      if (!isApkDownloadForManifest(s, manifest)) return;
      onProgress?.({ bytesWritten: s.bytesWritten, totalBytes: s.totalBytes });
      if (s.phase === 'ready' && s.localUri) {
        settled = true;
        clearTimeout(timeout);
        unsub?.();
        resolve(s.localUri);
      } else if (s.phase === 'error' || s.phase === 'cancelled') {
        settled = true;
        clearTimeout(timeout);
        unsub?.();
        reject(new Error(s.error ?? (s.phase === 'cancelled' ? 'Update download cancelled' : 'Update download failed')));
      }
    });
    if (settled) unsub();
  });
}

async function localFileSize(path: string): Promise<number> {
  const info = await FileSystem.getInfoAsync(path);
  if (!info.exists || !('size' in info)) return 0;
  return Number(info.size ?? 0);
}

/**
 * Follow GitHub release redirects so OkHttp downloads the CDN object directly.
 * Falls back to the original URL when HEAD is blocked.
 */
export async function resolveApkDownloadUrl(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      method: 'HEAD',
      headers: DOWNLOAD_HEADERS,
    });
    const finalUrl = typeof res.url === 'string' && res.url.startsWith('https://') ? res.url : url;
    if (!res.ok) {
      debugLog.warn('app-update', `redirect resolve HTTP ${res.status}; using ${finalUrl.slice(0, 80)}`);
    }
    return finalUrl;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    debugLog.warn('app-update', `redirect resolve failed (${message}); using manifest URL`);
    return url;
  }
}

async function assertApkIntegrity(path: string, manifest: ApkManifest): Promise<void> {
  const { size, verifiedSha256 } = await verifyDownloadedApk(path, manifest);
  if (verifiedSha256) {
    debugLog.info('app-update', `sha256 ok size=${size}`);
    return;
  }
  if (manifest.sha256) {
    debugLog.info(
      'app-update',
      `sha256 skipped for large APK (${size} bytes); size matched manifest.bytes=${manifest.bytes ?? 'n/a'}`,
    );
  }
}

type DownloadAttemptMode = 'resumable' | 'simple';

async function downloadOnce(
  url: string,
  mode: DownloadAttemptMode,
  manifest: ApkManifest,
  onProgress?: (progress: DownloadProgress) => void,
): Promise<string> {
  invalidateFileHash(APK_CACHE);
  await FileSystem.deleteAsync(APK_CACHE, { idempotent: true });
  onProgress?.({ bytesWritten: 0, totalBytes: manifest.bytes ?? null });

  let result: { uri: string; status?: number } | undefined;
  if (mode === 'simple') {
    result = await FileSystem.downloadAsync(url, APK_CACHE, { headers: DOWNLOAD_HEADERS });
    const size = await localFileSize(result.uri);
    onProgress?.({ bytesWritten: size, totalBytes: manifest.bytes ?? size });
  } else {
    const resumable = FileSystem.createDownloadResumable(
      url,
      APK_CACHE,
      { headers: DOWNLOAD_HEADERS },
      (progress) => {
        onProgress?.({
          bytesWritten: progress.totalBytesWritten,
          totalBytes: progress.totalBytesExpectedToWrite || manifest.bytes || null,
        });
      },
    );
    result = await resumable.downloadAsync();
  }

  if (!result?.uri) {
    throw new Error('APK download failed');
  }
  if (!isSuccessfulDownloadStatus(result.status)) {
    throw new Error(`APK download HTTP ${result.status}`);
  }
  await assertApkIntegrity(result.uri, manifest);
  return result.uri;
}

/**
 * Prefer the system background download. Falls back to a foreground FileSystem
 * transfer only when the native background module is unavailable.
 */
export async function downloadApkUpdate(
  manifest: ApkManifest,
  onProgress?: (progress: DownloadProgress) => void,
): Promise<string> {
  if (Platform.OS !== 'android') {
    throw new Error('APK download is Android-only');
  }
  assertTrustedApkManifest(manifest);
  assertApkCompatibleWithDevice(manifest, Device.supportedCpuArchitectures);

  let backgroundStarted = false;
  try {
    await ensureApkBackgroundDownload(manifest);
    backgroundStarted = true;
    return await waitForBackgroundApkReady(manifest, onProgress);
  } catch (err) {
    if (backgroundStarted || err instanceof ApkVerificationBusyError) {
      throw err instanceof Error ? err : new Error(String(err));
    }
    debugLog.warn(
      'app-update',
      `background download unavailable, using foreground fallback: ${String((err as Error)?.message ?? err)}`,
    );
    return downloadApkUpdateForeground(manifest, onProgress);
  }
}

async function downloadApkUpdateForeground(
  manifest: ApkManifest,
  onProgress?: (progress: DownloadProgress) => void,
): Promise<string> {
  if (!FileSystem.cacheDirectory) {
    throw new Error('cache directory unavailable');
  }

  const startedAt = Date.now();
  const immutableUrl = preferImmutableApkDownloadUrl(manifest);
  const resolvedUrl = await resolveApkDownloadUrl(immutableUrl);
  if (immutableUrl !== manifest.download_url) {
    debugLog.info(
      'app-update',
      `using immutable APK URL for v${manifest.version} (avoid rolling clobber)`,
    );
  }
  const attempts: DownloadAttemptMode[] = ['resumable', 'resumable', 'simple'];
  let lastError: Error | null = null;

  for (let i = 0; i < attempts.length; i++) {
    const mode = attempts[i];
    try {
      const uri = await downloadOnce(resolvedUrl, mode, manifest, onProgress);
      debugLog.info(
        'app-update',
        `download ok mode=${mode} attempt=${i + 1} ms=${Date.now() - startedAt}`,
      );
      return uri;
    } catch (err) {
      if (err instanceof ApkVerificationBusyError) throw err;
      lastError = err instanceof Error ? err : new Error(String(err));
      debugLog.warn(
        'app-update',
        `download attempt ${i + 1}/${attempts.length} mode=${mode} failed: ${lastError.message}`,
      );
      invalidateFileHash(APK_CACHE);
      await FileSystem.deleteAsync(APK_CACHE, { idempotent: true }).catch(() => undefined);
    }
  }

  debugLog.error('app-update', `download failed: ${lastError?.message ?? 'unknown'}`);
  throw lastError ?? new Error('APK download failed');
}

export async function downloadAndInstallUpdate(
  manifest: ApkManifest,
  onProgress?: (progress: DownloadProgress) => void,
): Promise<void> {
  // Upgrade path: install from the background-downloaded APK when ready.
  const snap = getApkDownloadSnapshot();
  if (
    snap.phase === 'ready' &&
    isApkDownloadForManifest(snap, manifest) &&
    snap.localUri
  ) {
    onProgress?.({ bytesWritten: snap.bytesWritten, totalBytes: snap.totalBytes });
    await installReadyApkUpdate(manifest);
    return;
  }

  const localUri = await downloadApkUpdate(manifest, onProgress);
  await installDownloadedApk(localUri);
}
