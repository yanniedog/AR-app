import React from 'react';
import { Alert, AppState, Platform, type AppStateStatus } from 'react-native';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import {
  AppUpdateBanner,
  useAppUpdateBanner,
} from '../src/components/AppUpdateBanner';
import {
  checkForAppUpdate,
  ensureApkBackgroundDownload,
  upgradeFromBackgroundDownload,
  type ApkManifest,
} from '../src/lib/appUpdate';
import { IDLE_APK_DOWNLOAD } from '../src/lib/appUpdateDownloadLogic';
import {
  requestPerformanceAudit,
  resetPerformanceAuditForTests,
} from '../src/lib/performanceAudit';

type TestNode = {
  props: Record<string, unknown>;
  parent: TestNode | null;
  findByProps: (props: Record<string, unknown>) => TestNode;
};
type InspectableRenderer = ReactTestRenderer & { root: TestNode; toJSON: () => unknown };

const mockSetPref = jest.fn();
let mockDimensions = { width: 411, height: 914, scale: 1, fontScale: 1 };
let mockPrefs = {
  dismissedUpdateBuild: null as string | null,
};

jest.mock('../src/data/store', () => ({
  useStore: (selector: (state: unknown) => unknown) => selector({
    prefs: mockPrefs,
    setPref: mockSetPref,
  }),
}));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ default: () => mockDimensions }));

jest.mock('../src/lib/appUpdate', () => ({
  checkForAppUpdate: jest.fn(),
  ensureApkBackgroundDownload: jest.fn(async () => undefined),
  getApkDownloadPercent: jest.fn(() => null),
  subscribeApkDownload: jest.fn(() => jest.fn()),
  upgradeFromBackgroundDownload: jest.fn(async () => undefined),
}));

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

jest.mock('../src/theme/ThemeProvider', () => ({
  useTheme: () => ({
    colors: {
      surfaceAlt: '#fff',
      border: '#ddd',
      primary: '#06c',
      textFaint: '#777',
      textMuted: '#555',
    },
  }),
}));

jest.mock('../src/components/ExternalLinkConfirmation', () => ({
  useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }),
}));

jest.mock('../src/components/ui', () => ({
  AppText: 'AppText',
  Row: 'Row',
}));

const remote: ApkManifest = {
  schema_version: 1,
  version: '1.0.200',
  build_number: '300',
  sha256: 'a'.repeat(64),
  download_url: 'https://github.com/yanniedog/AR-app/releases/download/app-v1.0.200/app.apk',
};
const availableResult = {
  status: 'available' as const,
  installed: { version: '1.0.199', buildNumber: '299' },
  remote,
  changelogs: [],
};

function HookProbe() {
  const value = useAppUpdateBanner(true);
  return React.createElement('HookProbe', { visible: value.visible });
}

describe('AppUpdateBanner download consent', () => {
  let appStateListener: ((state: AppStateStatus) => void) | null;
  let platformDescriptor: PropertyDescriptor | undefined;
  let appStateDescriptor: PropertyDescriptor | undefined;

  beforeEach(() => {
    mockDimensions = { width: 411, height: 914, scale: 1, fontScale: 1 };
    appStateListener = null;
    mockPrefs = {
      dismissedUpdateBuild: null,
    };
    jest.clearAllMocks();
    platformDescriptor = Object.getOwnPropertyDescriptor(Platform, 'OS');
    appStateDescriptor = Object.getOwnPropertyDescriptor(AppState, 'currentState');
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
    Object.defineProperty(AppState, 'currentState', { configurable: true, value: 'active' });
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, listener) => {
      appStateListener = listener;
      return { remove: jest.fn() } as never;
    });
    jest.mocked(checkForAppUpdate).mockResolvedValue(availableResult);
    jest.mocked(ensureApkBackgroundDownload).mockResolvedValue({ ...IDLE_APK_DOWNLOAD });
    jest.mocked(upgradeFromBackgroundDownload).mockResolvedValue(undefined);
    resetPerformanceAuditForTests();
  });

  afterEach(() => {
    resetPerformanceAuditForTests();
    jest.restoreAllMocks();
    if (platformDescriptor) Object.defineProperty(Platform, 'OS', platformDescriptor);
    if (appStateDescriptor) Object.defineProperty(AppState, 'currentState', appStateDescriptor);
  });

  it('checks on launch and on resume and downloads every available release automatically', async () => {
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<HookProbe />) as InspectableRenderer;
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(checkForAppUpdate).toHaveBeenCalledTimes(1);
    expect(ensureApkBackgroundDownload).toHaveBeenCalledWith(remote);

    await act(async () => {
      appStateListener?.('active');
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(checkForAppUpdate).toHaveBeenCalledTimes(2);
    expect(ensureApkBackgroundDownload).toHaveBeenCalledTimes(2);
    act(() => tree.unmount());
  });

  it('keeps a confirmed available update visible after a failed foreground recheck', async () => {
    let tree!: InspectableRenderer;
    await act(async () => { tree = TestRenderer.create(<HookProbe />) as InspectableRenderer; });
    jest.mocked(checkForAppUpdate).mockResolvedValueOnce({ status: 'error', message: 'Offline' });
    await act(async () => { appStateListener?.('active'); });
    expect(tree.root.findByProps({ visible: true })).toBeTruthy();
    expect(ensureApkBackgroundDownload).toHaveBeenCalledTimes(1);
    act(() => tree.unmount());
  });

  it('suppresses automatic update traffic while the app audit owns the network boundary', async () => {
    requestPerformanceAudit({ mode: 'live-source' });
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<HookProbe />) as InspectableRenderer;
      await Promise.resolve();
    });

    expect(checkForAppUpdate).not.toHaveBeenCalled();
    expect(tree.root.findByProps({ visible: false }).props.visible).toBe(false);
    act(() => tree.unmount());
  });

  it('does not start an automatic download when an audit begins during the banner check', async () => {
    let resolveCheck!: (value: typeof availableResult) => void;
    jest.mocked(checkForAppUpdate).mockReturnValue(new Promise((resolve) => {
      resolveCheck = resolve;
    }));
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<HookProbe />) as InspectableRenderer;
      await Promise.resolve();
    });

    await act(async () => {
      requestPerformanceAudit({ mode: 'live-source' });
      resolveCheck(availableResult);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(ensureApkBackgroundDownload).not.toHaveBeenCalled();
    expect(tree.root.findByProps({ visible: false }).props.visible).toBe(false);
    act(() => tree.unmount());
  });

  it('downloads and installs without a confirmation prompt, including an already verified APK', async () => {
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(
        <AppUpdateBanner
          remote={remote}
          download={{ ...IDLE_APK_DOWNLOAD }}
          onDismiss={jest.fn()}
        />,
      ) as InspectableRenderer;
    });

    act(() => {
      (tree.root.findByProps({ accessibilityLabel: 'Download & install' }).props.onPress as () => void)();
    });
    await act(async () => { await Promise.resolve(); });
    expect(alert).not.toHaveBeenCalled();
    expect(upgradeFromBackgroundDownload).toHaveBeenCalledTimes(1);

    await act(async () => {
      tree.update(
        <AppUpdateBanner
          remote={remote}
          download={{
            ...IDLE_APK_DOWNLOAD,
            phase: 'ready',
            buildNumber: remote.build_number, sha256: remote.sha256!,
            localUri: 'file:///verified.apk',
          }}
          onDismiss={jest.fn()}
        />,
      );
    });
    await act(async () => {
      (tree.root.findByProps({ accessibilityLabel: 'Install verified update' }).props.onPress as () => void)();
      await Promise.resolve();
    });
    expect(alert).not.toHaveBeenCalled();
    expect(upgradeFromBackgroundDownload).toHaveBeenCalledTimes(2);
    act(() => tree.unmount());
  });

  it.each([[360, 2], [320, 1], [411, 1.3]])('keeps the full banner message on its own line at %s dp / %s font scale', (width, fontScale) => {
    mockDimensions = { ...mockDimensions, width, fontScale };
    const dismiss = jest.fn();
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<AppUpdateBanner remote={remote} download={{ ...IDLE_APK_DOWNLOAD }} onDismiss={dismiss} />) as InspectableRenderer; });
    try {
      const title = tree.root.findByProps({ accessibilityLiveRegion: 'polite' });
      expect(title.props.children).toBe('Update available · 1.0.200');
      expect(title.parent?.props.style).toMatchObject({ flexBasis: '100%', flexShrink: 0 });
      expect(title.props.numberOfLines).toBeUndefined();
      expect(title.props.adjustsFontSizeToFit).toBeUndefined();
      expect(title.props.allowFontScaling).not.toBe(false);
      const action = tree.root.findByProps({ accessibilityLabel: 'Download & install' });
      expect(action.parent).not.toBe(title.parent);
      expect(action.props.style).toMatchObject({ flexGrow: 1, flexShrink: 1, minHeight: 48 });
      expect(action.props.disabled).toBe(false);
      expect(upgradeFromBackgroundDownload).not.toHaveBeenCalled();
      const close = tree.root.findByProps({ accessibilityLabel: 'Dismiss update banner' });
      expect(close.props.style).toMatchObject({ minWidth: 48, minHeight: 48, flexShrink: 0 });
      act(() => (close.props.onPress as () => void)());
      expect(dismiss).toHaveBeenCalledTimes(1);
    } finally { act(() => tree.unmount()); }
  });

  it('opens release rows separately and closes the notes again for a different build', () => {
    // Exact notes from public app-v1.0.592–594 on 21 December 2026.
    const versions = [
      ['1.0.592', 'Preserve edition evidence through filter cleanup and identify same-name deposit actions (#869)'],
      ['1.0.593', 'Verify unpriced Savings counts and Macquarie maturity-only deposit disclosures (#871)'],
      ['1.0.594', 'Verify same-name deposit movements in Explorer screenshots (#872)'],
    ];
    const changelogs = versions.map(([version, note]) => ({
      version, summaryBullets: [note],
      releaseUrl: 'https://github.com/yanniedog/AR-app/releases/tag/app-v' + version,
    }));
    const props = {
      remote: { ...remote, version: '1.0.594', build_number: '594' },
      download: { ...IDLE_APK_DOWNLOAD }, onDismiss: jest.fn(), changelogs,
    };
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<AppUpdateBanner {...props} />) as InspectableRenderer; });
    const find = (label: string) => tree.root.findByProps({ accessibilityLabel: label });
    const press = (label: string) => act(() => (find(label).props.onPress as () => void)());
    try {
      expect(find('Changelog').props.accessibilityState).toEqual({ expanded: false });
      expect(() => find('Version 1.0.593')).toThrow();
      press('Changelog');
      expect(find('Target version 1.0.594').props.accessibilityState).toEqual({ expanded: false });
      expect(find('Version 1.0.592').props.accessibilityState).toEqual({ expanded: false });
      expect(find('Version 1.0.593').props.accessibilityState).toEqual({ expanded: false });
      expect(JSON.stringify(tree.toJSON())).not.toContain(versions[1][1]);
      press('Version 1.0.593');
      expect(JSON.stringify(tree.toJSON())).toContain(versions[1][1]);
      expect(JSON.stringify(tree.toJSON())).not.toContain(versions[2][1]);
      expect(upgradeFromBackgroundDownload).not.toHaveBeenCalled();
      act(() => tree.update(<AppUpdateBanner {...props} remote={{ ...props.remote, version: '1.0.593', build_number: '593' }} />));
      expect(find('Changelog').props.accessibilityState).toEqual({ expanded: false });
      press('Changelog');
      expect(() => find('Target version 1.0.594')).toThrow();
      expect(find('Target version 1.0.593').props.accessibilityState).toEqual({ expanded: false });
      press('Changelog');
      expect(() => find('Version 1.0.592')).toThrow();
    } finally { act(() => tree.unmount()); }
  });

  it('retains normal-width inline layout and reflowed verified/downloading states', () => {
    let tree!: InspectableRenderer;
    act(() => { tree = TestRenderer.create(<AppUpdateBanner remote={remote} download={{ ...IDLE_APK_DOWNLOAD }} onDismiss={jest.fn()} />) as InspectableRenderer; });
    try {
      expect(tree.root.findByProps({ accessibilityLiveRegion: 'polite' }).parent?.props.style).toMatchObject({ flexBasis: 0 });
      mockDimensions = { ...mockDimensions, width: 360, fontScale: 2 };
      for (const phase of ['ready', 'downloading'] as const) {
        act(() => tree.update(<AppUpdateBanner remote={remote} download={{ ...IDLE_APK_DOWNLOAD, phase, buildNumber: remote.build_number, sha256: remote.sha256! }} onDismiss={jest.fn()} />));
        const title = tree.root.findByProps({ accessibilityLiveRegion: 'polite' });
        expect(title.props.children).toBe(phase === 'ready' ? 'Verified · 1.0.200' : 'Downloading · 1.0.200');
        expect(title.parent?.props.style).toMatchObject({ flexBasis: '100%', flexShrink: 0 });
        const action = tree.root.findByProps({ accessibilityLabel: phase === 'ready' ? 'Install verified update' : 'Upgrade' });
        expect(action.props.disabled).toBe(phase !== 'ready');
        expect(action.props.accessibilityState).toEqual({ disabled: phase !== 'ready' });
      }
      expect(upgradeFromBackgroundDownload).not.toHaveBeenCalled();
    } finally { act(() => tree.unmount()); }
  });
});
