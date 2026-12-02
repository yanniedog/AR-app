import {
  APK_READY_RECEIPT_VERSION,
  IDLE_APK_DOWNLOAD,
  apkDestinationPath,
  apkDownloadTaskId,
  blocksPerformanceAudit,
  canAutoRetryApkDownload,
  downloadPercent,
  hasTrustedReadyApkReceipt,
  invalidCachedApkRecoverySnapshot,
  isCachedApkReady,
  isApkDownloadStalled,
  isUserCancelledDownload,
  shouldEnsureBackgroundDownload,
  shouldClearOrphanedApkDownload,
  toFileUri,
  updateBannerCopy,
} from '../src/lib/appUpdateDownloadLogic';

describe('appUpdateDownloadLogic', () => {
  it('blocks performance audits for every non-terminal APK update phase', () => {
    for (const phase of ['waiting', 'downloading', 'retrying', 'verifying'] as const) {
      expect(blocksPerformanceAudit({ phase })).toBe(true);
    }
    for (const phase of ['idle', 'ready', 'cancelled', 'error'] as const) {
      expect(blocksPerformanceAudit({ phase })).toBe(false);
    }
  });

  it('clears orphaned restored work without interrupting current-process verification', () => {
    for (const phase of ['waiting', 'downloading', 'retrying', 'verifying'] as const) {
      expect(shouldClearOrphanedApkDownload({ phase }, false, false)).toBe(true);
      expect(shouldClearOrphanedApkDownload({ phase }, true, false)).toBe(false);
    }

    expect(shouldClearOrphanedApkDownload({ phase: 'verifying' }, false, true)).toBe(false);
    expect(shouldClearOrphanedApkDownload({ phase: 'downloading' }, false, true)).toBe(true);
    expect(shouldClearOrphanedApkDownload({ phase: 'ready' }, false, false)).toBe(false);
  });

  it('builds stable task ids and destinations', () => {
    expect(apkDownloadTaskId('42')).toBe('apk-update-42');
    expect(apkDestinationPath('file:///docs/', '42')).toBe('file:///docs/app-update-42.apk');
    expect(apkDestinationPath('file:///docs', '42')).toBe('file:///docs/app-update-42.apk');
    expect(apkDownloadTaskId('42', 'ABCDEF1234567890')).toBe('apk-update-42-abcdef1234567890');
    expect(apkDestinationPath('file:///docs', '42', 'ABCDEF1234567890')).toBe(
      'file:///docs/app-update-42-abcdef1234567890.apk',
    );
  });

  it('keeps same-build artifacts distinct even when their digest prefixes match', () => {
    const previous = 'a'.repeat(64);
    const replacement = 'a'.repeat(12) + 'b'.repeat(52);
    expect(apkDownloadTaskId('42', previous)).not.toBe(apkDownloadTaskId('42', replacement));
    expect(apkDestinationPath('/docs', '42', previous)).not.toBe(apkDestinationPath('/docs', '42', replacement));
    for (const phase of ['ready', 'downloading', 'cancelled'] as const) {
      expect(shouldEnsureBackgroundDownload({ ...IDLE_APK_DOWNLOAD, phase, buildNumber: '42', sha256: previous },
        { build_number: '42', sha256: replacement })).toBe(true);
    }
  });

  it('normalizes native downloader paths for Expo FileSystem', () => {
    expect(toFileUri('/data/user/0/app/files/app-update-42.apk')).toBe(
      'file:///data/user/0/app/files/app-update-42.apk',
    );
    expect(toFileUri('file:///docs/app-update-42.apk')).toBe(
      'file:///docs/app-update-42.apk',
    );
    expect(toFileUri('content://downloads/app-update-42.apk')).toBe(
      'content://downloads/app-update-42.apk',
    );
  });

  const artifact = { build_number: '42', sha256: 'a'.repeat(64) };

  it('treats a verified local file as ready', () => {
    const snap = {
      ...IDLE_APK_DOWNLOAD,
      phase: 'ready' as const,
      buildNumber: '42',
      version: '1.2.3',
      sha256: artifact.sha256,
      localUri: 'file:///docs/app-update-42.apk',
    };
    expect(isCachedApkReady(snap, artifact, true)).toBe(true);
    expect(isCachedApkReady(snap, { ...artifact, sha256: 'b'.repeat(64) }, true)).toBe(false);
    expect(isCachedApkReady(snap, artifact, false)).toBe(false);
    expect(isCachedApkReady(snap, { ...artifact, build_number: '43' }, true)).toBe(false);
  });

  it('skips starting when already downloading or ready for the same build', () => {
    expect(
      shouldEnsureBackgroundDownload(
        { ...IDLE_APK_DOWNLOAD, phase: 'downloading', buildNumber: '42', sha256: artifact.sha256 },
        artifact,
      ),
    ).toBe(false);
    expect(
      shouldEnsureBackgroundDownload(
        { ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: '42', sha256: artifact.sha256 },
        artifact,
      ),
    ).toBe(false);
    expect(
      shouldEnsureBackgroundDownload(
        { ...IDLE_APK_DOWNLOAD, phase: 'error', buildNumber: '42', sha256: artifact.sha256 },
        artifact,
      ),
    ).toBe(true);
    expect(
      shouldEnsureBackgroundDownload(
        { ...IDLE_APK_DOWNLOAD, phase: 'cancelled', buildNumber: '42', sha256: artifact.sha256 },
        artifact,
      ),
    ).toBe(false);
    expect(
      shouldEnsureBackgroundDownload(
        { ...IDLE_APK_DOWNLOAD, phase: 'ready', buildNumber: '41', sha256: artifact.sha256 },
        artifact,
      ),
    ).toBe(true);
  });

  it('clears rejected cached-APK proof so a replacement download can start', () => {
    const rejected = invalidCachedApkRecoverySnapshot(
      {
        ...IDLE_APK_DOWNLOAD,
        phase: 'verifying',
        buildNumber: '42',
        version: '1.2.3',
        localUri: 'file:///docs/app-update-42.apk',
        bytesWritten: 1234,
        retryCount: 1,
        verifiedSha256: 'a'.repeat(64),
        verifiedBytes: 1234,
        verifiedAt: '2026-09-03T00:00:00.000Z',
        verifiedReceiptVersion: APK_READY_RECEIPT_VERSION,
      },
      {
        build_number: '42',
        version: '1.2.3',
        download_url: 'https://example.test/app.apk',
        sha256: 'b'.repeat(64),
        bytes: 4321,
      },
    );

    expect(rejected).toMatchObject({
      phase: 'error',
      buildNumber: '42',
      localUri: null,
      bytesWritten: 0,
      totalBytes: 4321,
      startedAt: null,
      lastProgressAt: null,
      nativeState: null,
      verifiedSha256: null,
      verifiedBytes: null,
      verifiedAt: null,
      verifiedReceiptVersion: null,
    });
    expect(shouldEnsureBackgroundDownload(rejected, artifact)).toBe(true);
  });

  it('formats banner copy for download phases', () => {
    expect(updateBannerCopy('ready', '1.0.44', null)).toEqual({
      title: 'Verified · 1.0.44',
      actionLabel: 'Install',
      actionEnabled: true,
    });
    expect(updateBannerCopy('downloading', '1.0.44', 37).title).toContain('37.0%');
    expect(updateBannerCopy('downloading', '1.0.44', 37).actionEnabled).toBe(false);
    expect(updateBannerCopy('error', '1.0.44', null).actionLabel).toBe('Retry');
    expect(updateBannerCopy('cancelled', '1.0.44', null)).toEqual({
      title: 'Cancelled · 1.0.44',
      actionLabel: 'Retry',
      actionEnabled: true,
    });
    expect(updateBannerCopy('waiting', '1.0.44', 93).title).toBe('Waiting for network');
    expect(updateBannerCopy('verifying', '1.0.44', 93)).toEqual({
      title: 'Verifying · 1.0.44', actionLabel: 'Checking', actionEnabled: false,
    });
    expect(updateBannerCopy('retrying', '1.0.44', 93).actionEnabled).toBe(false);
    expect(updateBannerCopy('idle', '1.0.44', null)).toEqual({
      title: 'Update available · 1.0.44',
      actionLabel: 'Download & install',
      actionEnabled: true,
    });
  });

  it('reuses a full verification receipt only for the same ready private APK', () => {
    const sha256 = 'a'.repeat(64);
    const ready = {
      ...IDLE_APK_DOWNLOAD,
      phase: 'ready' as const,
      buildNumber: '42',
      version: '1.2.3',
      sha256,
      localUri: 'file:///docs/app-update-42.apk',
      verifiedSha256: sha256,
      verifiedBytes: 1234,
      verifiedAt: '2026-08-07T00:00:00.000Z',
      verifiedReceiptVersion: APK_READY_RECEIPT_VERSION,
    };
    const manifest = { build_number: '42', version: '1.2.3', sha256, bytes: 1234 };

    expect(
      hasTrustedReadyApkReceipt(ready, manifest, ready.localUri, 1234, 'file:///docs/'),
    ).toBe(true);
    expect(
      hasTrustedReadyApkReceipt(
        { ...ready, version: '1.2.2' },
        manifest,
        ready.localUri,
        1234,
        'file:///docs/',
      ),
    ).toBe(false);
    expect(
      hasTrustedReadyApkReceipt(
        { ...ready, verifiedReceiptVersion: null },
        manifest,
        ready.localUri,
        1234,
        'file:///docs/',
      ),
    ).toBe(false);
    expect(
      hasTrustedReadyApkReceipt(ready, manifest, ready.localUri, 1233, 'file:///docs/'),
    ).toBe(false);
    expect(
      hasTrustedReadyApkReceipt(
        { ...ready, verifiedSha256: 'b'.repeat(64) },
        manifest,
        ready.localUri,
        1234,
        'file:///docs/',
      ),
    ).toBe(false);
    expect(
      hasTrustedReadyApkReceipt(
        ready,
        manifest,
        'content://downloads/app.apk',
        1234,
        'file:///docs/',
      ),
    ).toBe(false);
    expect(
      hasTrustedReadyApkReceipt(
        ready,
        manifest,
        'file:///cache/app-update-42.apk',
        1234,
        'file:///docs/',
      ),
    ).toBe(false);
  });

  it('distinguishes an explicit native cancel from a generic downloader failure', () => {
    expect(isUserCancelledDownload('Download cancelled by user', -1)).toBe(true);
    expect(isUserCancelledDownload('Connection failed', -1)).toBe(false);
    expect(isUserCancelledDownload('Download cancelled by user', 500)).toBe(false);
  });

  it('detects genuine no-progress stalls but not waiting or verifying work', () => {
    const downloading = {
      ...IDLE_APK_DOWNLOAD,
      phase: 'downloading' as const,
      buildNumber: '42',
      startedAt: '2026-08-06T00:00:00.000Z',
      lastProgressAt: '2026-08-06T00:01:00.000Z',
    };
    expect(isApkDownloadStalled(downloading, Date.parse('2026-08-06T00:02:59.999Z'))).toBe(false);
    expect(isApkDownloadStalled(downloading, Date.parse('2026-08-06T00:03:00.000Z'))).toBe(true);
    expect(isApkDownloadStalled({ ...downloading, phase: 'waiting' }, Date.parse('2026-08-06T01:00:00Z'))).toBe(false);
    expect(isApkDownloadStalled({ ...downloading, phase: 'verifying' }, Date.parse('2026-08-06T01:00:00Z'))).toBe(false);
  });

  it('bounds automatic recovery attempts per persisted build', () => {
    expect(canAutoRetryApkDownload({ ...IDLE_APK_DOWNLOAD, retryCount: 0 })).toBe(true);
    expect(canAutoRetryApkDownload({ ...IDLE_APK_DOWNLOAD, retryCount: 1 })).toBe(true);
    expect(canAutoRetryApkDownload({ ...IDLE_APK_DOWNLOAD, retryCount: 2 })).toBe(false);
  });

  it('computes download percent', () => {
    expect(downloadPercent(50, 100)).toBe(50);
    expect(downloadPercent(0, null)).toBeNull();
  });
});
