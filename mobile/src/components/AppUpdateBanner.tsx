import type { UiChild } from '../lib/uiCopy';
import Ionicons from './icons/AppIcon';
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Alert, AppState, Platform, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useStore } from '../data/store';
import {
  autoInstallReadyApkUpdate,
  checkForAppUpdate,
  ensureApkBackgroundDownload,
  getApkDownloadPercent,
  getApkDownloadSnapshot,
  subscribeApkDownload,
  upgradeFromBackgroundDownload,
  type ApkDownloadSnapshot,
  type ApkManifest,
  type UpdateCheckResult,
} from '../lib/appUpdate';
import { IDLE_APK_DOWNLOAD, isApkDownloadForManifest, updateBannerCopy } from '../lib/appUpdateDownloadLogic';
import { getPerformanceAuditState, isPerformanceAuditActive, subscribePerformanceAudit } from '../lib/performanceAudit';
import { shouldShowUpdateBanner } from '../lib/updateBanner';
import { useTheme } from '../theme/ThemeProvider';
import { AppText, Row } from './ui';
import { UpdateChangelogPanel, UpdateChangelogToggle, useUpdateChangelogLinks } from './UpdateChangelog';
import type { VersionChangelogSummary } from '../lib/changelog';

export interface AppUpdateBannerState {
  visible: boolean;
  remote: ApkManifest | null;
  download: ApkDownloadSnapshot;
  changelogs: readonly VersionChangelogSummary[];
  dismiss: () => void;
}

const AppUpdateBannerVisibleContext = createContext(false);

export function AppUpdateBannerLayoutProvider({
  visible,
  children,
}: {
  visible: boolean;
  children: UiChild;
}) {
  return (
    <AppUpdateBannerVisibleContext.Provider value={visible}>
      {children}
    </AppUpdateBannerVisibleContext.Provider>
  );
}

export function useAppUpdateBannerVisible(): boolean {
  return useContext(AppUpdateBannerVisibleContext);
}

/**
 * Root-scoped update check. It checks again whenever the app becomes active and
 * starts the verified update flow when automatic updates are enabled.
 * Banner dismissal is per build_number, so a later release is shown again.
 */
export function useAppUpdateBanner(enabled = true): AppUpdateBannerState {
  const dismissedBuild = useStore((s) => s.prefs.dismissedUpdateBuild);
  const setPref = useStore((s) => s.setPref);
  const auditOwnsNetwork = useSyncExternalStore(
    subscribePerformanceAudit,
    isPerformanceAuditActive,
    isPerformanceAuditActive,
  );
  const lastAvailable = useRef<ApkManifest | null>(null);
  const [result, setResult] = useState<UpdateCheckResult | null>(null);
  const [download, setDownload] = useState<ApkDownloadSnapshot>(() => ({
    ...IDLE_APK_DOWNLOAD,
  }));

  useEffect(() => subscribeApkDownload(setDownload), []);

  useEffect(() => {
    if (!enabled || auditOwnsNetwork || Platform.OS !== 'android') return;
    let cancelled = false;
    const checkAndDownload = () =>
      checkForAppUpdate()
        .then((r) => {
          const currentAudit = getPerformanceAuditState();
          if (
            cancelled ||
            currentAudit.status === 'queued' ||
            currentAudit.status === 'running'
          ) return;
          if (r.status === 'error' && lastAvailable.current) return;
          setResult(r);
          lastAvailable.current = r.status === 'available' ? r.remote : null;
          if (r.status === 'available') {
            void ensureApkBackgroundDownload(r.remote).catch(() => {
              // ensureApkBackgroundDownload persists phase=error for Retry.
            });
          }
        })
        .catch(() => {});
    const reconcileActiveDownload = () => {
      const availableManifest = lastAvailable.current;
      if (!availableManifest || AppState.currentState !== 'active') return;
      // A terminal error for this build waits for Retry or the next foreground
      // check; the periodic timer must not restart full downloads every 30 s.
      const current = getApkDownloadSnapshot();
      if (current.phase === 'error' && isApkDownloadForManifest(current, availableManifest)) return;
      void ensureApkBackgroundDownload(availableManifest, { activeOnly: true }).catch(() => {
        // Reconciliation persists an actionable error state for Retry.
      });
    };

    void checkAndDownload();
    const reconcileTimer = setInterval(reconcileActiveDownload, 30_000);
    const appStateSubscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void checkAndDownload();
    });
    return () => {
      cancelled = true;
      clearInterval(reconcileTimer);
      appStateSubscription.remove();
    };
  }, [auditOwnsNetwork, enabled]);

  const available = result?.status === 'available' ? result : null;
  const readyManifest = download.phase === 'ready' && available &&
    isApkDownloadForManifest(download, available.remote) ? available.remote : null;
  useEffect(() => {
    if (!enabled || auditOwnsNetwork || !readyManifest || Platform.OS !== 'android') return;
    let cancelled = false;
    const install = () => { void autoInstallReadyApkUpdate(readyManifest, () => !cancelled); };
    const onActive = AppState.addEventListener('change', state => { if (state === 'active') install(); });
    install();
    return () => { cancelled = true; onActive.remove(); };
  }, [enabled, auditOwnsNetwork, readyManifest]);

  return {
    visible: !auditOwnsNetwork && shouldShowUpdateBanner(result, dismissedBuild),
    remote: available?.remote ?? null,
    download,
    changelogs: available?.changelogs ?? [],
    dismiss: () => {
      if (available) setPref('dismissedUpdateBuild', available.remote.build_number);
    },
  };
}

/** Dismissible top-of-app banner shown when a newer APK is published. */
export function AppUpdateBanner({
  remote,
  download,
  changelogs = [],
  onDismiss,
}: {
  remote: ApkManifest;
  download: ApkDownloadSnapshot;
  changelogs?: readonly VersionChangelogSummary[];
  onDismiss: () => void;
}) {
  const theme = useTheme();
  const { width, fontScale } = useWindowDimensions();
  const messageOwnLine = width - 28 < 360 * Math.max(1, fontScale);
  const insets = useSafeAreaInsets();
  const [busy, setBusy] = useState(false);
  const [openReleaseKey, setOpenReleaseKey] = useState<string | null>(null);
  const releaseKey = remote.version + ':' + remote.build_number + ':' + (remote.sha256 ?? '');
  const openChangelog = openReleaseKey === releaseKey;
  useUpdateChangelogLinks(changelogs, remote.version);
  useEffect(() => { setOpenReleaseKey(null); }, [releaseKey]);
  const forThisBuild = isApkDownloadForManifest(download, remote);
  const phase = forThisBuild ? download.phase : 'idle';
  const pct = forThisBuild ? getApkDownloadPercent(download) : null;
  const copy = updateBannerCopy(phase, remote.version, pct);

  const onUpgrade = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await upgradeFromBackgroundDownload(remote);
    } catch {
      Alert.alert('Update failed');
    } finally {
      setBusy(false);
    }
  };

  const requestUpgrade = () => {
    void onUpgrade();
  };

  return (
    <View
      style={{
        backgroundColor: theme.colors.surfaceAlt,
        borderBottomColor: theme.colors.border,
        borderBottomWidth: 1,
        paddingHorizontal: 14,
        paddingTop: insets.top + 6,
        paddingBottom: 8,
      }}
    >
      <Row gap={8} style={{ flexWrap: messageOwnLine ? 'wrap' : 'nowrap' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minWidth: 0,
          flexGrow: 1, flexShrink: messageOwnLine ? 0 : 1, flexBasis: messageOwnLine ? '100%' : 0 }}>
          <Ionicons
            name={phase === 'ready' ? 'checkmark-circle-outline' : 'cloud-download-outline'}
            size={16}
            color={theme.colors.primary}
          />
          <AppText
            variant="small"
            weight="600"
            accessibilityLiveRegion="polite"
            style={{ flex: 1 }}
          >
            {copy.title}
          </AppText>
        </View>
        <Pressable
          onPress={requestUpgrade}
          disabled={!copy.actionEnabled || busy}
          accessibilityRole="button"
          accessibilityLabel={
            phase === 'ready' ? 'Install verified update' : copy.actionLabel
          }
          accessibilityState={{ disabled: !copy.actionEnabled || busy }}
          hitSlop={8}
          style={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 4,
            flexGrow: messageOwnLine ? 1 : 0, flexShrink: messageOwnLine ? 1 : 0, flexBasis: messageOwnLine ? 0 : 'auto' }}
        >
          <AppText
            variant="small"
            weight="800"
            style={{
              color: copy.actionEnabled && !busy ? theme.colors.primary : theme.colors.textFaint,
            }}
          >
            {busy ? '…' : copy.actionLabel}
          </AppText>
        </Pressable>
        <UpdateChangelogToggle surface="banner" compact expanded={openChangelog} onPress={() => setOpenReleaseKey(openChangelog ? null : releaseKey)} />
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Dismiss update banner"
          hitSlop={8}
          style={{ minWidth: 48, minHeight: 48, flexShrink: 0, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="close" size={18} color={theme.colors.textMuted} />
        </Pressable>
      </Row>
      {openChangelog ? <UpdateChangelogPanel key={releaseKey} entries={changelogs} targetVersion={remote.version} /> : null}
    </View>
  );
}
