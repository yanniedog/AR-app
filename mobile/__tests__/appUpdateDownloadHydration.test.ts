import AsyncStorage from '@react-native-async-storage/async-storage';
import { createDownloadTask, getExistingDownloadTasks } from '@kesha-antonov/react-native-background-downloader';
import * as FileSystem from 'expo-file-system/legacy';
import * as Network from 'expo-network';
import { AppState, Platform } from 'react-native';

import {
  autoInstallReadyApkUpdate,
  ensureApkBackgroundDownload,
  installReadyApkUpdate,
  getHydratedApkDownloadSnapshot,
  getApkDownloadSnapshot,
  resetApkDownloadStateForTests,
  upgradeFromBackgroundDownload,
} from '../src/lib/appUpdateDownload';
import { apkDestinationPath, apkDownloadTaskId, IDLE_APK_DOWNLOAD } from '../src/lib/appUpdateDownloadLogic';
import { installDownloadedApk, verifyDownloadedApk } from '../src/lib/appUpdateInstall';
import { ApkVerificationBusyError, TRUSTED_ANDROID_SIGNING_CERTIFICATE_SHA256 } from '../src/lib/appUpdateLogic';

jest.mock('expo-network', () => ({
  NetworkStateType: { WIFI: 'WIFI', NONE: 'NONE' },
  getNetworkStateAsync: jest.fn(async () => ({ isConnected: true, type: 'WIFI' })),
}));

jest.mock('../src/lib/appUpdateInstall', () => ({
  ...jest.requireActual('../src/lib/appUpdateInstall'),
  installDownloadedApk: jest.fn(async () => {}),
  verifyDownloadedApk: jest.fn(),
}));

const STORAGE_KEY = 'app-update-download-v1';
const getExistingTasksMock = getExistingDownloadTasks as jest.MockedFunction<
  typeof getExistingDownloadTasks
>;

describe('APK update state hydration', () => {
  const originalPlatform = Object.getOwnPropertyDescriptor(Platform, 'OS');

  beforeAll(() => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
  });

  beforeEach(async () => {
    jest.clearAllMocks();
    await resetApkDownloadStateForTests();
    await AsyncStorage.clear();
    getExistingTasksMock.mockResolvedValue([]);
    jest.mocked(FileSystem.getInfoAsync).mockReset().mockResolvedValue({ exists: false } as never);
    jest.mocked(verifyDownloadedApk).mockReset();
  });

  afterAll(() => {
    if (originalPlatform) Object.defineProperty(Platform, 'OS', originalPlatform);
  });

  it.each(['waiting', 'downloading', 'retrying', 'verifying'] as const)(
    'turns an orphaned restored %s phase into a retryable error',
    async (phase) => {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...IDLE_APK_DOWNLOAD,
          phase,
          buildNumber: '193',
          version: '1.0.181',
          localUri: phase === 'verifying' ? 'file:///docs/unverified.apk' : null,
        }),
      );

      const hydrated = await getHydratedApkDownloadSnapshot();

      expect(hydrated).toMatchObject({
        phase: 'error',
        buildNumber: '193',
        localUri: null,
        nativeState: null,
      });
      expect(hydrated.error).toMatch(/Android no longer reports an active download/i);
      expect(JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) ?? '{}')).toMatchObject({
        phase: 'error',
        localUri: null,
      });
    },
  );

  it('keeps restored work non-terminal while Android still reports an active task', async () => {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...IDLE_APK_DOWNLOAD,
        phase: 'downloading',
        buildNumber: '193',
        bytesWritten: 10,
      }),
    );
    getExistingTasksMock.mockResolvedValue([
      {
        id: 'apk-update-193-test',
        state: 'RUNNING',
        bytesDownloaded: 20,
        bytesTotal: 100,
      },
    ] as never);

    await expect(getHydratedApkDownloadSnapshot()).resolves.toMatchObject({
      phase: 'downloading',
      buildNumber: '193',
      bytesWritten: 20,
      totalBytes: 100,
      nativeState: 'RUNNING',
    });
  });

  it('does not clear cached-file verification while hashing is active in this process', async () => {
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({
      exists: true,
      isDirectory: false,
      uri: 'file:///docs/app-update-193-test.apk',
      size: 1234,
      modificationTime: 0,
    } as never);
    let markVerificationStarted!: () => void;
    const verificationStarted = new Promise<void>((resolve) => {
      markVerificationStarted = resolve;
    });
    let finishVerification!: (value: { size: number; verifiedSha256: boolean }) => void;
    jest.mocked(verifyDownloadedApk).mockImplementation(() => new Promise((resolve) => {
      markVerificationStarted();
      finishVerification = resolve;
    }));
    const manifest = {
      schema_version: 1 as const,
      version: '1.0.181',
      build_number: '193',
      download_url: 'https://github.com/yanniedog/AR-app/releases/download/app-v1.0.181/app-preview.apk',
      published_at: '2026-09-03T00:00:00Z',
      bytes: 1234,
      sha256: 'a'.repeat(64),
      package_name: 'com.eyex.australianrates',
      supported_abis: ['arm64-v8a'],
      signing_certificate_sha256: TRUSTED_ANDROID_SIGNING_CERTIFICATE_SHA256,
    };

    const ensure = ensureApkBackgroundDownload(manifest);
    await verificationStarted;
    expect(verifyDownloadedApk).toHaveBeenCalledTimes(1);

    await expect(getHydratedApkDownloadSnapshot()).resolves.toMatchObject({
      phase: 'verifying',
      buildNumber: '193',
    });

    await expect(ensureApkBackgroundDownload(manifest)).resolves.toMatchObject({ phase: 'verifying' });
    expect(verifyDownloadedApk).toHaveBeenCalledTimes(1);

    finishVerification({ size: 1234, verifiedSha256: true });
    await expect(ensure).resolves.toMatchObject({ phase: 'ready', buildNumber: '193' });
  });

  const remote = {
    schema_version: 1 as const,
    version: '1.0.247',
    build_number: '303',
    download_url: 'https://github.com/yanniedog/AR-app/releases/download/app-v1.0.247/app-preview.apk',
    published_at: '2026-10-24T00:00:00Z',
    bytes: 46_382_909,
    sha256: 'a'.repeat(64),
    package_name: 'com.eyex.australianrates',
    supported_abis: ['arm64-v8a'],
    signing_certificate_sha256: TRUSTED_ANDROID_SIGNING_CERTIFICATE_SHA256,
  };
  const destination = apkDestinationPath('file:///docs/', remote.build_number, remote.sha256);

  it('hands off a ready update once while active and still eligible', async () => {
    const original = Object.getOwnPropertyDescriptor(AppState, 'currentState');
    let appState = 'background';
    Object.defineProperty(AppState, 'currentState', { configurable: true, get: () => appState });
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: remote.build_number,
      sha256: remote.sha256, localUri: `file://${destination}`, bytesWritten: remote.bytes,
    }));
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({
      exists: true, size: remote.bytes,
    } as never);
    jest.mocked(verifyDownloadedApk).mockResolvedValue({ size: remote.bytes, verifiedSha256: true });
    const launch = jest.fn();
    jest.mocked(installDownloadedApk).mockImplementation(async (_uri, permitted) => {
      if (permitted?.()) launch();
    });
    try {
      await getHydratedApkDownloadSnapshot();
      await autoInstallReadyApkUpdate(remote, () => true);
      expect(installDownloadedApk).not.toHaveBeenCalled();
      appState = 'active';
      await autoInstallReadyApkUpdate(remote, () => false);
      expect(installDownloadedApk).not.toHaveBeenCalled();
      jest.mocked(installDownloadedApk).mockRejectedValueOnce(new Error('URI temporarily unavailable'));
      await autoInstallReadyApkUpdate(remote, () => true);
      expect(launch).not.toHaveBeenCalled();
      jest.mocked(installDownloadedApk).mockImplementationOnce(async (_uri, permitted) => {
        expect(permitted?.()).toBe(true);
        throw new Error('Android installer rejected the activity launch');
      });
      await autoInstallReadyApkUpdate(remote, () => true);
      await Promise.all([
        autoInstallReadyApkUpdate(remote, () => true),
        autoInstallReadyApkUpdate(remote, () => true),
      ]);
      await autoInstallReadyApkUpdate(remote, () => true);
      expect(launch).toHaveBeenCalledTimes(1);
    } finally {
      if (original) Object.defineProperty(AppState, 'currentState', original);
    }
  });

  it.each(['PENDING', 'DOWNLOADING', 'PAUSED', 'DOWNLOADING_AFTER_SUSPEND'])(
    'preserves the partial destination of a restored %s native task',
    async (state) => {
      const task = createDownloadTask({
        id: apkDownloadTaskId(remote.build_number, remote.sha256),
        url: remote.download_url,
        destination,
      });
      if (state === 'DOWNLOADING_AFTER_SUSPEND') {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
          ...IDLE_APK_DOWNLOAD, phase: 'downloading', buildNumber: remote.build_number,
          bytesWritten: 1_000_000, lastProgressAt: new Date(Date.now() - 180_000).toISOString(),
        }));
      }
      Object.assign(task, {
        state: state === 'DOWNLOADING_AFTER_SUSPEND' ? 'DOWNLOADING' : state,
        bytesDownloaded: 10_100_032, bytesTotal: remote.bytes,
      });
      getExistingTasksMock.mockResolvedValue([task]);
      jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({
        exists: true, isDirectory: false, size: 10_100_032, uri: destination,
      } as never);
      jest.mocked(verifyDownloadedApk).mockRejectedValue(new Error('APK size mismatch'));
      jest.mocked(createDownloadTask).mockClear();

      await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
        phase: 'downloading', bytesWritten: 10_100_032,
      });
      Object.assign(task, { state: 'DOWNLOADING', bytesDownloaded: 21_151_744 });
      await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
        phase: 'downloading', bytesWritten: 21_151_744,
      });

      expect(verifyDownloadedApk).not.toHaveBeenCalled();
      expect(task.stop).not.toHaveBeenCalled();
      expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
      expect(createDownloadTask).not.toHaveBeenCalled();
      if (state === 'PAUSED') expect(task.resume).toHaveBeenCalledTimes(1);
    },
  );

  it('preserves the cached APK when verification is temporarily occupied', async () => {
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, size: remote.bytes } as never);
    jest.mocked(verifyDownloadedApk).mockRejectedValue(new ApkVerificationBusyError('busy'));
    await expect(ensureApkBackgroundDownload(remote)).rejects.toThrow('busy');
    expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
    expect(createDownloadTask).not.toHaveBeenCalled();
    expect(getApkDownloadSnapshot()).toMatchObject({ phase: 'error', error: 'busy' });
  });

  it('verifies a completed native task after JavaScript was suspended', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'downloading', buildNumber: remote.build_number,
      bytesWritten: 10_100_032, lastProgressAt: new Date(Date.now() - 180_000).toISOString(),
    }));
    const task = createDownloadTask({
      id: apkDownloadTaskId(remote.build_number, remote.sha256),
      url: remote.download_url,
      destination,
    });
    Object.assign(task, { state: 'DONE', bytesDownloaded: remote.bytes, bytesTotal: remote.bytes });
    getExistingTasksMock.mockResolvedValue([task]);
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({
      exists: true, isDirectory: false, size: remote.bytes, uri: destination,
    } as never);
    jest.mocked(verifyDownloadedApk).mockResolvedValue({ size: remote.bytes, verifiedSha256: true });
    jest.mocked(createDownloadTask).mockClear();

    await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
      phase: 'ready', verifiedBytes: remote.bytes,
    });
    expect(verifyDownloadedApk).toHaveBeenCalledWith(destination, remote);
    expect(task.stop).not.toHaveBeenCalled();
    expect(createDownloadTask).not.toHaveBeenCalled();
  });

  it('rechecks restored ready files, coalesces checks and replaces corruption with unchanged size and timestamps', async () => {
    const cacheFile = { exists: true, isDirectory: false, uri: destination, size: remote.bytes, modificationTime: 20 };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: remote.build_number, version: remote.version,
      localUri: destination, sha256: remote.sha256, bytesWritten: remote.bytes, totalBytes: remote.bytes,
    }));
    jest.mocked(FileSystem.getInfoAsync).mockImplementation(async () => ({ ...cacheFile } as never));
    jest.mocked(verifyDownloadedApk).mockResolvedValueOnce({ size: remote.bytes, verifiedSha256: true });
    const checks = [ensureApkBackgroundDownload(remote), ensureApkBackgroundDownload(remote)];
    await expect(Promise.all(checks)).resolves.toEqual([expect.objectContaining({ phase: 'ready' }), expect.objectContaining({ phase: 'ready' })]);
    await expect(ensureApkBackgroundDownload(remote, { activeOnly: true })).resolves.toMatchObject({ phase: 'ready' });
    expect(verifyDownloadedApk).toHaveBeenCalledTimes(1);
    jest.mocked(verifyDownloadedApk).mockRejectedValueOnce(new Error('APK hash mismatch'));
    await expect(Promise.all([ensureApkBackgroundDownload(remote), ensureApkBackgroundDownload(remote)]))
      .resolves.toEqual([expect.objectContaining({ phase: 'downloading' }), expect.objectContaining({ phase: 'downloading' })]);
    expect(FileSystem.deleteAsync).toHaveBeenCalledWith(destination, { idempotent: true });
    expect(createDownloadTask).toHaveBeenCalledTimes(1);
  });

  it('keeps a pending installer handoff valid across fresh verification of the same APK', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ...IDLE_APK_DOWNLOAD, phase: 'ready',
      buildNumber: remote.build_number, version: remote.version, localUri: destination, sha256: remote.sha256 }));
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, uri: destination, size: remote.bytes } as never);
    jest.mocked(verifyDownloadedApk).mockResolvedValue({ size: remote.bytes, verifiedSha256: true });
    await installReadyApkUpdate(remote);
    const isCurrent = jest.mocked(installDownloadedApk).mock.calls[0][2]!;
    await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({ phase: 'ready' });
    expect(isCurrent()).toBe(true);
    await ensureApkBackgroundDownload(remote, { force: true });
    expect(isCurrent()).toBe(false);
  });

  it('clears a truncated ready receipt when installation checks the file', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: remote.build_number, version: remote.version,
      localUri: destination, sha256: remote.sha256, bytesWritten: remote.bytes,
    }));
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, size: 12, uri: destination } as never);
    jest.mocked(verifyDownloadedApk).mockRejectedValueOnce(new Error('APK size mismatch'));
    await expect(installReadyApkUpdate(remote)).rejects.toThrow();
    expect(getApkDownloadSnapshot()).toMatchObject({ phase: 'error', localUri: null, verifiedSha256: null });
    expect(installDownloadedApk).not.toHaveBeenCalled();
  });

  it('starts the corrected same-build manifest when the old digest destination still exists', async () => {
    const corrected = { ...remote, sha256: 'c'.repeat(64) };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: remote.build_number, version: remote.version,
      localUri: destination, sha256: remote.sha256, bytesWritten: remote.bytes,
    }));
    jest.mocked(FileSystem.getInfoAsync).mockImplementation(async uri => ({
      exists: uri === destination, size: remote.bytes, uri, isDirectory: false, modificationTime: 20,
    } as never));
    await expect(ensureApkBackgroundDownload(corrected)).resolves.toMatchObject({ phase: 'downloading', sha256: corrected.sha256 });
    expect(createDownloadTask).toHaveBeenCalledTimes(1);
  });

  it('verifies the corrected manifest destination and abandons a superseded install', async () => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ ...IDLE_APK_DOWNLOAD, phase: 'ready',
      buildNumber: remote.build_number, version: remote.version, localUri: destination, sha256: remote.sha256 }));
    const corrected = { ...remote, sha256: 'b'.repeat(64) };
    const correctedUri = apkDestinationPath('file:///docs/', corrected.build_number, corrected.sha256);
    let finish!: () => void;
    let started!: () => void;
    const checking = new Promise<void>(resolve => { started = resolve; });
    jest.mocked(verifyDownloadedApk).mockImplementationOnce(async () => {
      started();
      await new Promise<void>(resolve => { finish = resolve; });
      return { size: remote.bytes, verifiedSha256: true };
    });
    const installing = installReadyApkUpdate(corrected);
    await checking;
    expect(verifyDownloadedApk).toHaveBeenCalledWith(correctedUri, corrected);
    await ensureApkBackgroundDownload(corrected, { force: true });
    finish();
    await expect(installing).rejects.toThrow('changed during verification');
    expect(getApkDownloadSnapshot()).toMatchObject({ phase: 'downloading', sha256: corrected.sha256 });
    expect(installDownloadedApk).not.toHaveBeenCalled();
  });

  it('replaces an invalid orphaned APK when no native task owns it', async () => {
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({
      exists: true, isDirectory: false, size: 10_100_032, uri: destination,
    } as never);
    jest.mocked(verifyDownloadedApk).mockRejectedValue(new Error('APK size mismatch'));

    await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
      phase: 'downloading', bytesWritten: 0,
    });
    expect(verifyDownloadedApk).toHaveBeenCalledTimes(1);
    expect(FileSystem.deleteAsync).toHaveBeenCalledWith(destination, { idempotent: true });
    expect(createDownloadTask).toHaveBeenCalledTimes(1);
  });


  it.each(['PENDING', 'PAUSED'])('preserves an old restored %s task without new bytes', async (state) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase: 'downloading', buildNumber: remote.build_number,
      bytesWritten: 10_100_032, lastProgressAt: new Date(Date.now() - 180_000).toISOString(),
    }));
    const task = createDownloadTask({
      id: apkDownloadTaskId(remote.build_number, remote.sha256), url: remote.download_url, destination,
    });
    Object.assign(task, { state, bytesDownloaded: 10_100_032, bytesTotal: remote.bytes });
    getExistingTasksMock.mockResolvedValue([task]);
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, size: 10_100_032 } as never);
    jest.mocked(createDownloadTask).mockClear();

    await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
      phase: 'downloading', bytesWritten: 10_100_032, retryCount: 0,
    });
    expect(task.stop).not.toHaveBeenCalled();
    expect(createDownloadTask).not.toHaveBeenCalled();
    expect(verifyDownloadedApk).not.toHaveBeenCalled();
  });

  it.each(['verifying', 'downloading'])('recovers an orphaned complete APK from restored %s', async (phase) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...IDLE_APK_DOWNLOAD, phase, buildNumber: remote.build_number,
      lastProgressAt: new Date(Date.now() - 180_000).toISOString(),
    }));
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, size: remote.bytes } as never);
    jest.mocked(verifyDownloadedApk).mockResolvedValue({ size: remote.bytes, verifiedSha256: true });

    await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({ phase: 'ready' });
    expect(verifyDownloadedApk).toHaveBeenCalledTimes(1);
    expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
    expect(createDownloadTask).not.toHaveBeenCalled();
  });

  it('preserves a partial APK when Android task enumeration fails', async () => {
    await getHydratedApkDownloadSnapshot();
    getExistingTasksMock.mockRejectedValueOnce(new Error('native bridge unavailable'));
    jest.mocked(FileSystem.getInfoAsync).mockResolvedValue({ exists: true, size: 10_100_032 } as never);

    await expect(ensureApkBackgroundDownload(remote)).rejects.toThrow('native bridge unavailable');
    expect(verifyDownloadedApk).not.toHaveBeenCalled();
    expect(FileSystem.deleteAsync).not.toHaveBeenCalled();
    expect(createDownloadTask).not.toHaveBeenCalled();
  });

  it('replaces a download task left over from the retired Wi-Fi-only policy', async () => {
    const legacy = createDownloadTask({
      id: apkDownloadTaskId(remote.build_number, remote.sha256), url: remote.download_url, destination,
      isAllowedOverMetered: false, isAllowedOverRoaming: false,
    });
    Object.assign(legacy, { state: 'PAUSED', bytesDownloaded: 10_100_032, bytesTotal: remote.bytes });
    getExistingTasksMock.mockResolvedValue([legacy]);
    jest.mocked(createDownloadTask).mockClear();
    await ensureApkBackgroundDownload(remote);
    expect(legacy.stop).toHaveBeenCalled();
    expect(createDownloadTask).toHaveBeenCalledWith(expect.objectContaining({
      isAllowedOverMetered: true, isAllowedOverRoaming: true,
    }));
  });

  it('tracks replacement progress below the original byte count and rejects notification cancellation immediately', async () => {
    jest.useFakeTimers();
    try {
      const oldTask = createDownloadTask({ id: apkDownloadTaskId(remote.build_number, remote.sha256),
        url: remote.download_url, destination });
      Object.assign(oldTask, { state: 'DOWNLOADING', bytesDownloaded: 10_000_000, bytesTotal: remote.bytes });
      getExistingTasksMock.mockResolvedValue([oldTask]);
      let outcome = 'pending';
      const waiting = upgradeFromBackgroundDownload(remote).then(
        () => { outcome = 'installed'; }, error => { outcome = String(error); },
      );
      await jest.advanceTimersByTimeAsync(130_000);
      await ensureApkBackgroundDownload(remote);
      const replacement = jest.mocked(createDownloadTask).mock.results.at(-1)!.value as {
        handlers: {
          progress: (event: { bytesDownloaded: number; bytesTotal: number }) => void;
          error: (event: { error: string; errorCode: number }) => void;
        };
      };
      expect(replacement).not.toBe(oldTask);
      await jest.advanceTimersByTimeAsync(140_000);
      replacement.handlers.progress({ bytesDownloaded: 70_000, bytesTotal: remote.bytes });
      await jest.advanceTimersByTimeAsync(60_000);
      expect(outcome).toBe('pending');
      replacement.handlers.error({ error: 'Download cancelled by user', errorCode: -1 });
      await waiting;
      expect(outcome).toMatch(/cancel/i);
      expect(installDownloadedApk).not.toHaveBeenCalled();
    } finally { jest.useRealTimers(); }
  });

  it.each(['DOWNLOADING', 'PENDING', 'PAUSED'])('replaces a stalled %s task and ignores its late callback', async (state) => {
    const task = createDownloadTask({
      id: apkDownloadTaskId(remote.build_number, remote.sha256), url: remote.download_url, destination,
    });
    Object.assign(task, { state, bytesDownloaded: 10_100_032, bytesTotal: remote.bytes });
    getExistingTasksMock.mockResolvedValue([task]);
    await ensureApkBackgroundDownload(remote);
    const oldError = (task as unknown as {
      handlers: { error: (event: { error: string; errorCode: number }) => void };
    }).handlers.error;
    const now = Date.now();
    const clock = jest.spyOn(Date, 'now').mockReturnValue(now + 180_000);
    try {
      await expect(ensureApkBackgroundDownload(remote)).resolves.toMatchObject({
        phase: 'downloading', retryCount: 1, bytesWritten: 0,
      });
      expect(task.stop).toHaveBeenCalled();
      oldError({ error: 'stopped', errorCode: 1 });
      expect(getApkDownloadSnapshot()).toMatchObject({ phase: 'downloading', error: null });
    } finally {
      clock.mockRestore();
    }
  });



});
