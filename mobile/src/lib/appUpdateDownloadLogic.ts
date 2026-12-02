/** Pure helpers for background APK update downloads (unit-testable). */
import { uiJoin, uiIdentifier, uiPercentage, type UiCopy } from './uiCopy';

export type ApkDownloadPhase =
  | 'idle'
  | 'waiting'
  | 'downloading'
  | 'retrying'
  | 'verifying'
  | 'ready'
  | 'cancelled'
  | 'error';

export interface ApkDownloadSnapshot {
  phase: ApkDownloadPhase;
  buildNumber: string | null;
  version: string | null;
  downloadUrl: string | null;
  sha256: string | null;
  localUri: string | null;
  bytesWritten: number;
  totalBytes: number | null;
  startedAt: string | null;
  lastProgressAt: string | null;
  retryCount: number;
  nativeState: string | null;
  error: string | null;
  /** Receipt for the full SHA-256 verification completed after download. */
  verifiedSha256: string | null;
  verifiedBytes: number | null;
  verifiedAt: string | null;
  /** Version 3 also proves the signed archive version/build match the manifest. */
  verifiedReceiptVersion: number | null;
}

export const APK_READY_RECEIPT_VERSION = 3;

export const IDLE_APK_DOWNLOAD: ApkDownloadSnapshot = {
  phase: 'idle',
  buildNumber: null,
  version: null,
  downloadUrl: null,
  sha256: null,
  localUri: null,
  bytesWritten: 0,
  totalBytes: null,
  startedAt: null,
  lastProgressAt: null,
  retryCount: 0,
  nativeState: null,
  error: null,
  verifiedSha256: null,
  verifiedBytes: null,
  verifiedAt: null,
  verifiedReceiptVersion: null,
};

export const APK_DOWNLOAD_STALL_MS = 2 * 60 * 1000;
export const APK_DOWNLOAD_MAX_AUTO_RETRIES = 2;

/** Non-terminal update work would contaminate app-health timing and network evidence. */
export function blocksPerformanceAudit(snapshot: Pick<ApkDownloadSnapshot, 'phase'>): boolean {
  return ['waiting', 'downloading', 'retrying', 'verifying'].includes(snapshot.phase);
}

/**
 * A restored non-terminal phase is stale once Android confirms there is no
 * native task behind it. The one exception is verification that this JS
 * process is currently performing after the native download has completed.
 */
export function shouldClearOrphanedApkDownload(
  snapshot: Pick<ApkDownloadSnapshot, 'phase'>,
  hasActiveNativeTask: boolean,
  currentProcessVerificationInFlight: boolean,
): boolean {
  return (
    blocksPerformanceAudit(snapshot) &&
    !hasActiveNativeTask &&
    !(snapshot.phase === 'verifying' && currentProcessVerificationInFlight)
  );
}

export function apkDownloadTaskId(buildNumber: string, sha256?: string | null): string {
  const integrityKey = sha256?.toLowerCase();
  return `apk-update-${buildNumber}${integrityKey ? `-${integrityKey}` : ''}`;
}

export function apkDestinationPath(documentsDir: string, buildNumber: string, sha256?: string | null): string {
  const base = documentsDir.endsWith('/') ? documentsDir : `${documentsDir}/`;
  const integrityKey = sha256?.toLowerCase();
  return `${base}app-update-${buildNumber}${integrityKey ? `-${integrityKey}` : ''}.apk`;
}

/** Convert a native absolute downloader path to the URI form Expo FileSystem expects. */
export function toFileUri(path: string): string {
  return /^[a-z][a-z0-9+.-]*:\/\//i.test(path) ? path : `file://${path}`;
}

interface ApkArtifact {
  build_number: string;
  sha256?: string;
}

export function isApkDownloadForManifest(snapshot: ApkDownloadSnapshot, manifest: ApkArtifact): boolean {
  return snapshot.buildNumber != null && String(snapshot.buildNumber) === String(manifest.build_number) &&
    Boolean(manifest.sha256) && snapshot.sha256?.toLowerCase() === manifest.sha256?.toLowerCase();
}

export function isCachedApkReady(
  snapshot: ApkDownloadSnapshot,
  manifest: ApkArtifact,
  fileExists: boolean,
): boolean {
  return (
    isApkDownloadForManifest(snapshot, manifest) &&
    snapshot.phase === 'ready' &&
    Boolean(snapshot.localUri) &&
    fileExists
  );
}

/**
 * A ready APK may skip a second full-file hash only when its persisted receipt,
 * manifest identity, private path, and current byte length still agree.
 */
export function hasTrustedReadyApkReceipt(
  snapshot: ApkDownloadSnapshot,
  manifest: { build_number: string; version: string; bytes?: number; sha256?: string },
  localUri: string,
  currentBytes: number,
  privateDirectory: string | null | undefined,
): boolean {
  const expectedSha = manifest.sha256?.toLowerCase();
  const privatePrefix = privateDirectory
    ? (privateDirectory.endsWith('/') ? privateDirectory : `${privateDirectory}/`)
    : null;
  return (
    snapshot.phase === 'ready' &&
    isApkDownloadForManifest(snapshot, manifest) &&
    snapshot.version === manifest.version &&
    snapshot.localUri === localUri &&
    Boolean(expectedSha) &&
    snapshot.verifiedSha256?.toLowerCase() === expectedSha &&
    snapshot.verifiedBytes === currentBytes &&
    snapshot.verifiedReceiptVersion === APK_READY_RECEIPT_VERSION &&
    Boolean(snapshot.verifiedAt && Number.isFinite(Date.parse(snapshot.verifiedAt))) &&
    manifest.bytes === currentBytes &&
    privatePrefix != null &&
    localUri.startsWith(privatePrefix)
  );
}

/** Whether we should start (or resume) a background download for this remote build. */
export function shouldEnsureBackgroundDownload(
  snapshot: ApkDownloadSnapshot,
  manifest: ApkArtifact,
): boolean {
  if (isApkDownloadForManifest(snapshot, manifest)) {
    if (
      snapshot.phase === 'ready' ||
      snapshot.phase === 'cancelled' ||
      snapshot.phase === 'waiting' ||
      snapshot.phase === 'downloading' ||
      snapshot.phase === 'retrying' ||
      snapshot.phase === 'verifying'
    ) return false;
  }
  return true;
}

/** Reset every cached-file proof after verification rejects an APK. */
export function invalidCachedApkRecoverySnapshot(
  snapshot: ApkDownloadSnapshot,
  manifest: {
    build_number: string;
    version: string;
    download_url: string;
    sha256?: string;
    bytes?: number;
  },
): ApkDownloadSnapshot {
  return {
    phase: 'error',
    buildNumber: manifest.build_number,
    version: manifest.version,
    downloadUrl: manifest.download_url,
    sha256: manifest.sha256 ?? null,
    localUri: null,
    bytesWritten: 0,
    totalBytes: manifest.bytes ?? snapshot.totalBytes,
      startedAt: null,
    lastProgressAt: null,
    retryCount: snapshot.retryCount,
    nativeState: null,
    error: 'Cached update failed verification. Downloading a clean copy.',
    verifiedSha256: null,
    verifiedBytes: null,
    verifiedAt: null,
    verifiedReceiptVersion: null,
  };
}

/** Native downloader cancellation uses errorCode -1 and an explicit message. */
export function isUserCancelledDownload(error: string, errorCode?: number | null): boolean {
  return errorCode === -1 && /cancel/i.test(error);
}

export function isApkDownloadStalled(
  snapshot: ApkDownloadSnapshot,
  nowMs = Date.now(),
  stallMs = APK_DOWNLOAD_STALL_MS,
): boolean {
  if (snapshot.phase !== 'downloading') return false;
  const activityAt = snapshot.lastProgressAt ?? snapshot.startedAt;
  if (!activityAt) return false;
  const activityMs = Date.parse(activityAt);
  return Number.isFinite(activityMs) && nowMs - activityMs >= stallMs;
}

export function canAutoRetryApkDownload(
  snapshot: ApkDownloadSnapshot,
  maxRetries = APK_DOWNLOAD_MAX_AUTO_RETRIES,
): boolean {
  return Math.max(0, snapshot.retryCount) < maxRetries;
}

export function updateBannerCopy(
  phase: ApkDownloadPhase,
  version: string,
  downloadPct: number | null,
): { title: UiCopy; actionLabel: UiCopy; actionEnabled: boolean } {
  if (phase === 'ready') {
    return {
      title: uiJoin('Verified', ' · ', uiIdentifier(version)),
      actionLabel: 'Install',
      actionEnabled: true,
    };
  }
  if (phase === 'downloading') {
    return {
      title: uiJoin('Downloading', ' · ', uiIdentifier(version), downloadPct != null ? uiJoin(' · ', uiPercentage(downloadPct)) : ''),
      actionLabel: 'Upgrade',
      actionEnabled: false,
    };
  }
  if (phase === 'waiting') {
    return {
      title: 'Waiting for network',
      actionLabel: 'Retry',
      actionEnabled: true,
    };
  }
  if (phase === 'retrying') {
    return {
      title: uiJoin('Retrying', ' · ', uiIdentifier(version)),
      actionLabel: 'Retrying',
      actionEnabled: false,
    };
  }
  if (phase === 'verifying') {
    return {
      title: uiJoin('Verifying', ' · ', uiIdentifier(version)),
      actionLabel: 'Checking',
      actionEnabled: false,
    };
  }
  if (phase === 'error') {
    return {
      title: uiJoin('Update available', ' · ', uiIdentifier(version)),
      actionLabel: 'Retry',
      actionEnabled: true,
    };
  }
  if (phase === 'cancelled') {
    return {
      title: uiJoin('Cancelled', ' · ', uiIdentifier(version)),
      actionLabel: 'Retry',
      actionEnabled: true,
    };
  }
  return {
    title: uiJoin('Update available', ' · ', uiIdentifier(version)),
    actionLabel: 'Download & install',
    actionEnabled: true,
  };
}

export function downloadPercent(bytesWritten: number, totalBytes: number | null): number | null {
  if (totalBytes == null || totalBytes <= 0) return null;
  return Math.min(100, Math.round((bytesWritten / totalBytes) * 100));
}
