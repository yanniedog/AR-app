import { isUpdateAvailable, versionGt } from './versionCompare';
import {
  fetchCumulativeChangelogs,
  type VersionChangelogSummary,
} from './changelog';
import releaseIdentity from '../../release-identity.json';

/** Native verification is occupied; the file itself has not been rejected. */
export class ApkVerificationBusyError extends Error {}
export class ApkFileReplacedError extends ApkVerificationBusyError {}

export interface ApkManifest {
  schema_version: number;
  version: string;
  build_number: string;
  download_url: string;
  sha256?: string;
  bytes?: number;
  package_name?: string;
  supported_abis?: string[];
  signing_certificate_sha256?: string;
  published_at?: string;
  repo?: string;
  tag?: string;
  /** Immutable app-v{semver} tag that hosts download_url when distinct from rolling tag. */
  version_tag?: string;
  eas_build_id?: string;
  profile?: string;
}

export const TRUSTED_ANDROID_PACKAGE = releaseIdentity.android_package;
export const TRUSTED_ANDROID_SIGNING_CERTIFICATE_SHA256 =
  releaseIdentity.signing_certificate_sha256.toLowerCase();
const KNOWN_ANDROID_APK_ABIS = new Set(['armeabi-v7a', 'arm64-v8a', 'x86', 'x86_64']);
const OPTIONAL_CHANGELOG_TIMEOUT_MS = 5_000;

export interface InstalledAppInfo {
  version: string;
  buildNumber: string;
}

export type UpdateCheckResult =
  | { status: 'current'; installed: InstalledAppInfo; remote: ApkManifest }
  | {
      status: 'available';
      installed: InstalledAppInfo;
      remote: ApkManifest;
      changelogs: VersionChangelogSummary[];
    }
  | { status: 'incompatible'; installed: InstalledAppInfo; remote: ApkManifest; message: string }
  | { status: 'error'; message: string };

export type { VersionChangelogSummary } from './changelog';

export type DownloadProgress = {
  bytesWritten: number;
  totalBytes: number | null;
};

/** Retained for API compatibility; hashing is now incremental for every APK size. */
export const APK_SHA256_VERIFY_MAX_BYTES = Number.MAX_SAFE_INTEGER;

function manifestFetchUrl(url: string): string {
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}_=${Date.now()}`;
}

/**
 * True when an HTTP status from FileSystem download looks successful.
 * `null`/`undefined` are treated as success because some mocks omit status.
 * Non-finite numeric values (e.g., NaN, Infinity) are treated as failure.
 */
export function isSuccessfulDownloadStatus(status: number | undefined | null): boolean {
  if (status == null) return true; // some mocks omit status
  if (!Number.isFinite(status)) return false;
  return status >= 200 && status < 300;
}

/**
 * Validate a downloaded APK against the manifest before install.
 * Always enforces non-empty + byte-length when manifest.bytes is known — that is what
 * catches truncated GitHub/CDN responses that previously surfaced as sha256 mismatch.
 */
export function assertDownloadedApkMatchesManifest(
  size: number,
  manifest: Pick<ApkManifest, 'bytes' | 'sha256'>,
): { verifySha256: boolean } {
  if (!Number.isFinite(size) || size <= 0) {
    throw new Error('APK download missing or empty');
  }
  const hasExpectedBytes =
    manifest.bytes != null && Number.isFinite(manifest.bytes) && manifest.bytes > 0;
  if (hasExpectedBytes) {
    if (size !== manifest.bytes) {
      throw new Error(`APK size mismatch (expected ${manifest.bytes}, got ${size})`);
    }
  }
  if (!hasExpectedBytes) throw new Error('APK manifest.bytes is missing or invalid');
  if (!manifest.sha256 || !/^[a-f0-9]{64}$/i.test(manifest.sha256)) {
    throw new Error('APK manifest.sha256 is missing or invalid');
  }
  const verifySha256 = true;
  return { verifySha256 };
}

export function assertTrustedApkManifest(manifest: ApkManifest, manifestUrl?: string): void {
  if (manifest.schema_version !== 1) throw new Error('Unsupported APK manifest schema');
  if (!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(manifest.version)) {
    throw new Error('APK manifest version is invalid');
  }
  if (!/^\d+$/.test(manifest.build_number)) throw new Error('APK manifest build_number is invalid');
  assertDownloadedApkMatchesManifest(manifest.bytes ?? 0, manifest);
  if (manifest.package_name !== TRUSTED_ANDROID_PACKAGE) {
    throw new Error('APK manifest package does not match Australian Rates');
  }
  if (manifest.supported_abis != null) {
    if (
      !Array.isArray(manifest.supported_abis) ||
      manifest.supported_abis.some((abi) => typeof abi !== 'string')
    ) {
      throw new Error('APK manifest ABI list is invalid');
    }
    const supportedAbis = [...new Set(manifest.supported_abis.map((abi) => abi.trim()))];
    if (
      !supportedAbis.length ||
      supportedAbis.length !== manifest.supported_abis.length ||
      supportedAbis.some((abi) => !KNOWN_ANDROID_APK_ABIS.has(abi))
    ) {
      throw new Error('APK manifest ABI list is invalid');
    }
  }
  if (!/^[a-f0-9]{64}$/i.test(manifest.signing_certificate_sha256 ?? '')) {
    throw new Error('APK manifest signing certificate is missing or invalid');
  }
  if (
    manifest.signing_certificate_sha256?.toLowerCase() !==
    TRUSTED_ANDROID_SIGNING_CERTIFICATE_SHA256
  ) {
    throw new Error('APK manifest signing certificate does not match Australian Rates');
  }

  const immutable = preferImmutableApkDownloadUrl(manifest);
  let parsed: URL;
  try {
    parsed = new URL(immutable);
  } catch {
    throw new Error('APK download URL is invalid');
  }
  if (parsed.protocol !== 'https:' || parsed.hostname !== 'github.com') {
    throw new Error('APK download must use an approved GitHub release URL');
  }
  let repo = 'yanniedog/AR-app';
  if (manifestUrl) {
    const source = new URL(manifestUrl);
    const match = /^\/([^/]+\/[^/]+)\/releases\/download\//.exec(source.pathname);
    if (source.protocol !== 'https:' || source.hostname !== 'github.com' || !match) {
      throw new Error('APK manifest must use an approved GitHub release URL');
    }
    repo = match[1];
  }
  if (manifest.repo && manifest.repo.trim() !== repo) {
    throw new Error('APK manifest repository does not match its trusted source');
  }
  const tag = manifest.version_tag?.trim() || `app-v${manifest.version}`;
  const prefix = `/${repo}/releases/download/${tag}/`;
  if (!parsed.pathname.startsWith(prefix) || parsed.pathname.length <= prefix.length) {
    throw new Error('APK download URL does not match its immutable release');
  }
}

function normalizeAndroidAbi(value: string): string {
  const abi = value.trim().toLowerCase().replaceAll(' ', '-');
  if (abi === 'arm64-v8' || abi === 'aarch64') return 'arm64-v8a';
  if (abi === 'armv7' || abi === 'armeabi-v7') return 'armeabi-v7a';
  if (abi === 'x86-64') return 'x86_64';
  return abi;
}

export function apkManifestUrlsForDevice(
  deviceAbis: readonly string[] | null | undefined,
  universalManifestUrl: string,
  armManifestUrl: string,
): string[] {
  // Android orders SUPPORTED_ABIS by preference. Translation-capable x86
  // images can advertise ARM later in the list, but an ARM-only React Native
  // APK still cannot supply the x86 libreactnative.so selected at launch.
  const primaryAbi = deviceAbis?.[0] ? normalizeAndroidAbi(deviceAbis[0]) : null;
  const isArmDevice = primaryAbi === 'arm64-v8a' || primaryAbi === 'armeabi-v7a';
  return isArmDevice
    ? [armManifestUrl, universalManifestUrl]
    : [universalManifestUrl];
}

export function isApkCompatibleWithDevice(
  manifest: Pick<ApkManifest, 'supported_abis'>,
  deviceAbis: readonly string[] | null | undefined,
): boolean {
  if (!manifest.supported_abis?.length || !deviceAbis?.length) return true;
  const supported = new Set(manifest.supported_abis.map(normalizeAndroidAbi));
  const normalizedDeviceAbis = deviceAbis.map(normalizeAndroidAbi);
  const primary = normalizedDeviceAbis[0];
  if (primary === 'x86' || primary === 'x86_64') {
    return normalizedDeviceAbis
      .filter((abi) => abi === 'x86' || abi === 'x86_64')
      .some((abi) => supported.has(abi));
  }
  if (primary === 'armeabi-v7a' || primary === 'arm64-v8a') {
    return normalizedDeviceAbis
      .filter((abi) => abi === 'armeabi-v7a' || abi === 'arm64-v8a')
      .some((abi) => supported.has(abi));
  }
  return normalizedDeviceAbis.some((abi) => supported.has(abi));
}

export function assertApkCompatibleWithDevice(
  manifest: Pick<ApkManifest, 'supported_abis'>,
  deviceAbis: readonly string[] | null | undefined,
): void {
  if (!isApkCompatibleWithDevice(manifest, deviceAbis)) {
    throw new Error(
      `This APK supports ${manifest.supported_abis?.join(', ')}, but this device reports ${deviceAbis?.join(', ')}.`,
    );
  }
}

/**
 * Prefer the immutable versioned GitHub asset over the rolling app-apk-latest URL.
 * Rolling assets are --clobber'd on every publish; a concurrent download can receive a
 * truncated body that then fails sha256 / size checks.
 */
export function preferImmutableApkDownloadUrl(manifest: Pick<ApkManifest, 'download_url' | 'version' | 'version_tag'>): string {
  const url = manifest.download_url;
  const versionTag =
    (typeof manifest.version_tag === 'string' && manifest.version_tag.trim()) ||
    (typeof manifest.version === 'string' && /^\d+\.\d+\.\d+/.test(manifest.version)
      ? `app-v${manifest.version}`
      : '');
  if (!versionTag) return url;
  const rollingMarker = '/download/app-apk-latest/';
  if (!url.includes(rollingMarker)) return url;
  return url.replace(rollingMarker, `/download/${versionTag}/`);
}

export function remoteIsNewer(installed: InstalledAppInfo, remote: ApkManifest): boolean {
  return isUpdateAvailable(
    installed.version,
    installed.buildNumber,
    remote.version,
    remote.build_number,
  );
}

export async function fetchApkManifest(
  url: string,
  timeoutMs = 10_000,
  signal?: AbortSignal,
): Promise<ApkManifest> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) controller.abort();
  else signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    if (controller.signal.aborted) throw new Error('APK manifest request cancelled');
    const res = await fetch(manifestFetchUrl(url), {
      method: 'GET', credentials: 'omit', cache: 'no-store', signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`APK manifest HTTP ${res.status}`);
    }
    const m = (await res.json()) as ApkManifest;
    if (typeof m.version !== 'string' || typeof m.build_number !== 'string') {
      throw new Error('APK manifest missing version or build_number');
    }
    if (typeof m.download_url !== 'string' || !m.download_url.startsWith('https://')) {
      throw new Error('APK manifest missing download_url');
    }
    assertTrustedApkManifest(m, url);
    return m;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(`APK manifest request timed out after ${timeoutMs} ms`);
    }
    throw error;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

export interface UpdateMetadataReadOptions {
  signal?: AbortSignal;
  remainingMs?: () => number;
  includeChangelogs?: boolean;
}

async function loadOptionalChangelogs(
  manifestUrl: string,
  installed: InstalledAppInfo,
  remote: ApkManifest,
  options: UpdateMetadataReadOptions,
): Promise<VersionChangelogSummary[]> {
  if (options.includeChangelogs === false || !versionGt(remote.version, installed.version)) return [];
  // Required channel selection takes precedence over optional metadata; callers
  // with a hard metadata deadline get the trusted result without any summary.
  if (options.remainingMs || options.signal?.aborted) return [];
  const controller = new AbortController();
  let resolveInterrupted!: (value: VersionChangelogSummary[]) => void;
  const interrupted = new Promise<VersionChangelogSummary[]>((resolve) => {
    resolveInterrupted = resolve;
  });
  const interrupt = () => {
    controller.abort();
    resolveInterrupted([]);
  };
  if (options.signal?.aborted) interrupt();
  else options.signal?.addEventListener('abort', interrupt, { once: true });
  const timer = setTimeout(interrupt, OPTIONAL_CHANGELOG_TIMEOUT_MS);
  try {
    return await Promise.race([
      fetchCumulativeChangelogs(manifestUrl, installed.version, remote.version, controller.signal),
      interrupted,
    ]);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
    options.signal?.removeEventListener('abort', interrupt);
  }
}

export async function checkForAppUpdateAt(
  manifestUrl: string,
  installed: InstalledAppInfo,
  deviceAbis?: readonly string[] | null,
  manifestTimeoutMs?: number,
  options: UpdateMetadataReadOptions = {},
): Promise<UpdateCheckResult> {
  try {
    const remote = await fetchApkManifest(manifestUrl, manifestTimeoutMs, options.signal);
    if (remoteIsNewer(installed, remote)) {
      if (!isApkCompatibleWithDevice(remote, deviceAbis)) {
        return {
          status: 'incompatible',
          installed,
          remote,
          message: `The latest APK supports ${remote.supported_abis?.join(', ')}, but this device reports ${deviceAbis?.join(', ')}.`,
        };
      }
      const changelogs = await loadOptionalChangelogs(manifestUrl, installed, remote, options);
      return { status: 'available', installed, remote, changelogs };
    }
    return { status: 'current', installed, remote };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { status: 'error', message };
  }
}

export async function checkForAppUpdateAcrossChannels(
  manifestUrls: readonly string[],
  installed: InstalledAppInfo,
  deviceAbis?: readonly string[] | null,
  perChannelTimeoutMs = 5_000,
  options: UpdateMetadataReadOptions = {},
): Promise<UpdateCheckResult> {
  let lastError: UpdateCheckResult = {
    status: 'error',
    message: 'No trusted APK channel is available',
  };
  let bestAvailable: Extract<UpdateCheckResult, { status: 'available' }> | null = null;
  let bestAvailableUrl: string | null = null;
  let current: Extract<UpdateCheckResult, { status: 'current' }> | null = null;
  let incompatible: Extract<UpdateCheckResult, { status: 'incompatible' }> | null = null;
  let finalResult: UpdateCheckResult | null = null;
  for (const manifestUrl of manifestUrls) {
    if (options.signal?.aborted) throw new Error('APK manifest request cancelled');
    const remaining = options.remainingMs?.() ?? perChannelTimeoutMs;
    if (remaining <= 0) throw new Error('APK manifest deadline exceeded');
    const result = await checkForAppUpdateAt(
      manifestUrl,
      installed,
      deviceAbis,
      Math.min(perChannelTimeoutMs, remaining),
      { ...options, includeChangelogs: false },
    );
    if (options.signal?.aborted) throw new Error('APK manifest request cancelled');
    if ((options.remainingMs?.() ?? 1) <= 0) throw new Error('APK manifest deadline exceeded');
    finalResult = result;
    if (result.status === 'available') {
      if (
        !bestAvailable ||
        remoteIsNewer(
          {
            version: bestAvailable.remote.version,
            buildNumber: bestAvailable.remote.build_number,
          },
          result.remote,
        )
      ) {
        bestAvailable = result;
        bestAvailableUrl = manifestUrl;
      }
    } else if (result.status === 'current') {
      current ??= result;
    } else if (result.status === 'incompatible') {
      incompatible ??= result;
    } else {
      lastError = result;
    }
  }
  // The last channel is the final fallback. If it failed and nothing newer was
  // found, an earlier "current" may be stale, so report the failure instead of
  // caching a false up-to-date result.
  if (!bestAvailable && finalResult?.status === 'error') return finalResult;
  if (bestAvailable && bestAvailableUrl) {
    const changelogs = await loadOptionalChangelogs(bestAvailableUrl, installed, bestAvailable.remote, options);
    return { ...bestAvailable, changelogs };
  }
  return bestAvailable ?? current ?? incompatible ?? lastError;
}

/** Select the newest trusted APK that can run on this device, without changelog fetches. */
export async function fetchBestCompatibleApkManifest(
  manifestUrls: readonly string[],
  deviceAbis?: readonly string[] | null,
  perChannelTimeoutMs = 5_000,
): Promise<ApkManifest> {
  let best: ApkManifest | null = null;
  let lastError: Error | null = null;
  for (const manifestUrl of manifestUrls) {
    try {
      const candidate = await fetchApkManifest(manifestUrl, perChannelTimeoutMs);
      if (!isApkCompatibleWithDevice(candidate, deviceAbis)) {
        lastError = new Error(`APK at ${manifestUrl} is not compatible with this device`);
        continue;
      }
      if (
        !best ||
        remoteIsNewer(
          { version: best.version, buildNumber: best.build_number },
          candidate,
        )
      ) {
        best = candidate;
      }
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }
  }
  if (best) return best;
  throw lastError ?? new Error('No trusted compatible APK channel is available');
}
