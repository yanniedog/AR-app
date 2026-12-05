import type { CorePayload, Manifest } from '../src/types';
import { SAMPLE_MAX_AGE_DAYS, sampleCore, sampleManifest } from '../src/data/sample';

const mockReadBundle = jest.fn();
const mockReadSuitabilityIndex = jest.fn();
const mockWriteBundle = jest.fn();
const mockFetchManifest = jest.fn();
const mockDownloadCore = jest.fn();
const mockFetchDatesIndexJson = jest.fn();

jest.mock('@react-native-async-storage/async-storage', () =>
  // eslint-disable-next-line @typescript-eslint/no-require-imports -- jest mock factory
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('expo-network', () => ({
  getNetworkStateAsync: jest.fn(async () => ({ type: 'WIFI' })),
  NetworkStateType: { WIFI: 'WIFI', CELLULAR: 'CELLULAR' },
}));

jest.mock('../src/data/cache', () => ({
  cache: {
    readBundle: (...args: unknown[]) => mockReadBundle(...args),
    readPreviousRateEdition: jest.fn(async () => null),
    readMeta: jest.fn(async () => null),
    writeBundle: (...args: unknown[]) => mockWriteBundle(...args),
    readDetails: jest.fn(async () => null),
    writeDetails: jest.fn(async () => {}),
    updateMeta: jest.fn(async () => {}),
    clear: jest.fn(async () => {}),
    readSearchIndex: jest.fn(async () => null),
    readHistoryBanks: jest.fn(async () => null),
    clearHistoryBanks: jest.fn(async () => {}),
    readBankInsights: jest.fn(async () => null),
    readProductHistory: jest.fn(async () => null),
    readOptionalMeta: jest.fn(async () => null),
    writeOptionalMeta: jest.fn(async () => {}),
    readSuitabilityIndex: (...args: unknown[]) => mockReadSuitabilityIndex(...args),
    writeSuitabilityIndex: jest.fn(async () => {}),
  },
}));

jest.mock('../src/data/payload', () => ({
  fetchManifest: (...args: unknown[]) => mockFetchManifest(...args),
  downloadCore: (...args: unknown[]) => mockDownloadCore(...args),
  downloadDetails: jest.fn(),
}));

jest.mock('../src/data/historyDaily', () => {
  const actual = jest.requireActual('../src/data/historyDaily') as object;
  return {
    ...actual,
    fetchDatesIndexJson: (...args: unknown[]) => mockFetchDatesIndexJson(...args),
  };
});

jest.mock('../src/lib/yieldToUi', () => ({
  yieldToUi: async () => {},
  yieldToPaintFrames: async () => {},
}));

jest.mock('../src/data/storeBankRateHistory', () => ({
  prepareBankRateHistoryAfterPaint: jest.fn(async () => {}),
  waitForBankRateHistoryPreparation: jest.fn(async () => {}),
}));

// eslint-disable-next-line import/first -- store import must follow jest mocks
import { useStore } from '../src/data/store';
// eslint-disable-next-line import/first -- suitability modules share the mocked cache
import { clearSuitabilityIndex, SUITABILITY_INDEX_SCHEMA_VERSION } from '../src/data/suitabilityIndex';
// eslint-disable-next-line import/first -- suitability modules share the mocked cache
import { getSuitabilityAllowed, setSuitabilityAllowed } from '../src/data/suitabilityGate';

const remoteManifest: Manifest = sampleManifest;
const remoteCore: CorePayload = sampleCore;

function resetStore() {
  useStore.setState({
    status: 'error',
    refreshing: false,
    source: 'sample',
    manifest: null,
    core: null,
    details: null,
    detailsLoading: false,
    error: 'network error',
    offline: true,
    lastCheckedAt: null,
    payloadProgress: null,
    hydrated: true,
    prefs: { ...useStore.getState().prefs },
    favorites: [],
  });
}

describe('store error recovery', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    clearSuitabilityIndex();
    resetStore();
    mockReadSuitabilityIndex.mockResolvedValue(null);
    mockWriteBundle.mockResolvedValue(undefined);
    mockFetchManifest.mockResolvedValue(remoteManifest);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: [remoteManifest.run_date],
      count: 1,
      min_date: remoteManifest.run_date,
      latest_date: remoteManifest.run_date,
    });
    mockDownloadCore.mockResolvedValue({
      text: JSON.stringify(remoteCore),
      core: remoteCore,
    });
    (jest.requireMock('expo-network').getNetworkStateAsync as jest.Mock)
      .mockResolvedValue({ type: 'WIFI' });
  });

  it('dated sample fallback installs a labelled offline pack from the APK', async () => {
    const observed = Date.parse(sampleManifest.generated_at);
    jest.useFakeTimers().setSystemTime(observed);
    try {
      mockWriteBundle.mockResolvedValue(undefined);
      await useStore.getState().loadSampleFallback();
      const state = useStore.getState();
      expect(state.status).toBe('ready');
      expect(state.source).toBe('sample');
      expect(state.core?.run_date).toBe(sampleManifest.run_date);
      expect(state.coreAssetState.status).toBe('sample');
      expect(mockWriteBundle).toHaveBeenCalled();
      const meta = mockWriteBundle.mock.calls[0][0];
      expect(meta.source).toBe('sample');
      expect(meta.manifest.run_date).toBe(sampleManifest.run_date);
    } finally {
      jest.useRealTimers();
    }
  });

  it('bootstrap keeps a dated sample after cold-start refresh returns 502', async () => {
    const observed = Date.parse(sampleManifest.generated_at);
    jest.useFakeTimers().setSystemTime(observed);
    try {
      mockReadBundle.mockResolvedValue(null);
      mockWriteBundle.mockResolvedValue(undefined);
      mockFetchManifest.mockRejectedValue(new Error('Server error 502'));
      resetStore();
      useStore.setState({ status: 'idle', error: null, core: null, offline: false });
      await useStore.getState().bootstrap();
      const state = useStore.getState();
      expect(mockFetchManifest).toHaveBeenCalled();
      expect(state.status).toBe('ready');
      expect(state.source).toBe('sample');
      expect(state.core?.run_date).toBe(sampleManifest.run_date);
      expect(mockWriteBundle).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
    }
  });

  it('retryDataLoad bootstraps from cache then refreshes when bundle exists', async () => {
    mockReadBundle.mockResolvedValue({
      meta: {
        manifest: remoteManifest,
        source: 'remote',
        savedAt: '2026-06-09T00:00:00Z',
        coreSha: remoteManifest.files.core.sha256,
        detailsSha: null,
      },
      core: remoteCore,
    });
    await useStore.getState().retryDataLoad();
    const state = useStore.getState();
    expect(state.status).toBe('ready');
    expect(state.error).toBeNull();
    expect(state.core).toEqual(remoteCore);
    expect(mockFetchManifest).toHaveBeenCalled();
  });

  it('retryDataLoad bypasses an expired cached sample and still refreshes remotely', async () => {
    const observed = Date.parse(`${sampleManifest.run_date}T00:00:00Z`);
    jest.useFakeTimers().setSystemTime(observed + (SAMPLE_MAX_AGE_DAYS + 1) * 86400000);
    try {
      mockReadBundle.mockResolvedValue({
        meta: {
          manifest: sampleManifest,
          source: 'sample',
          savedAt: `${sampleManifest.run_date}T00:00:00Z`,
          coreSha: sampleManifest.files.core.sha256,
          detailsSha: null,
        },
        core: sampleCore,
      });

      const retry = useStore.getState().retryDataLoad();
      await jest.runAllTimersAsync();
      await retry;

      expect(mockFetchManifest).toHaveBeenCalled();
      expect(useStore.getState().status).toBe('ready');
      expect(useStore.getState().source).toBe('remote');
    } finally {
      jest.useRealTimers();
    }
  });

  it('ignores a stale sample cache and reseeds the current dated pack', async () => {
    const bundledObserved = Date.parse(sampleManifest.generated_at);
    const oldGeneratedAt = new Date(
      bundledObserved - (SAMPLE_MAX_AGE_DAYS + 1) * 86400000,
    ).toISOString();
    const oldRunDate = oldGeneratedAt.slice(0, 10);
    const oldManifest = { ...sampleManifest, run_date: oldRunDate, generated_at: oldGeneratedAt };
    const oldCore = { ...sampleCore, run_date: oldRunDate };
    jest.useFakeTimers().setSystemTime(new Date(sampleManifest.generated_at));
    try {
      useStore.setState({ status: 'idle', core: null, error: null });
      mockReadBundle.mockResolvedValue({
        meta: {
          manifest: oldManifest,
          source: 'sample',
          savedAt: oldGeneratedAt,
          coreSha: sampleManifest.files.core.sha256,
          detailsSha: null,
        },
        core: oldCore,
      });
      mockWriteBundle.mockResolvedValue(undefined);

      await useStore.getState().bootstrap({ skipRefresh: true });

      expect(useStore.getState().status).toBe('ready');
      expect(useStore.getState().source).toBe('sample');
      expect(useStore.getState().core?.run_date).toBe(sampleManifest.run_date);
      expect(mockWriteBundle).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
    }
  });

  it('replaces a superseded sample cache with the current dated pack', async () => {
    const oldManifest: Manifest = {
      ...sampleManifest,
      run_date: '2026-05-19',
      files: {
        ...sampleManifest.files,
        core: { ...sampleManifest.files.core, sha256: 'old-sample-core' },
      },
    };
    mockReadBundle.mockResolvedValue({
      meta: {
        manifest: oldManifest,
        source: 'sample',
        savedAt: '2026-05-19T00:00:00Z',
        coreSha: 'old-sample-core',
        detailsSha: null,
      },
      core: { ...sampleCore, run_date: '2026-05-19' },
    });
    mockWriteBundle.mockResolvedValue(undefined);
    useStore.setState({ status: 'idle', core: null, manifest: null, error: null });
    jest.useFakeTimers().setSystemTime(new Date(sampleManifest.generated_at));
    try {
      await useStore.getState().bootstrap({ skipRefresh: true });

      expect(mockWriteBundle).toHaveBeenCalled();
      expect(useStore.getState().status).toBe('ready');
      expect(useStore.getState().source).toBe('sample');
      expect(useStore.getState().core?.run_date).toBe(sampleManifest.run_date);
    } finally {
      jest.useRealTimers();
    }
  });

  it('fails closed on cached startup until the exact post-ingest suitability index is rebuilt', async () => {
    const ensureDetails = jest.fn(async () => {});
    setSuitabilityAllowed(new Set(['stale-product']));
    useStore.setState({
      status: 'idle',
      core: null,
      error: null,
      ensureDetails,
    });
    mockReadBundle.mockResolvedValue({
      meta: {
        manifest: remoteManifest,
        source: 'remote',
        savedAt: '2026-07-24T00:00:00Z',
        coreSha: remoteManifest.files.core.sha256,
        detailsSha: null,
      },
      core: remoteCore,
    });

    await useStore.getState().bootstrap({ skipRefresh: true });
    // Cold-start defers ensureDetails past first paint; flush the queued warm.
    await Promise.resolve();
    await Promise.resolve();

    expect(getSuitabilityAllowed()).toEqual(new Set());
    expect(ensureDetails).toHaveBeenCalledWith({ force: true });
  });

  it.each([
    { label: 'current', schemaVersion: SUITABILITY_INDEX_SCHEMA_VERSION, rebuild: false },
    { label: 'legacy visa false-positive', schemaVersion: 6, rebuild: true },
    { label: 'legacy employment false-positive', schemaVersion: 5, rebuild: true },
    { label: 'legacy over-filtering', schemaVersion: 4, rebuild: true },
    { label: 'legacy unspecified LVR', schemaVersion: 3, rebuild: true },
    { label: 'legacy conditionality', schemaVersion: 2, rebuild: true },
  ])('handles the $label cached suitability index without resetting the payload', async ({ schemaVersion, rebuild }) => {
    const ensureDetails = jest.fn(async () => {});
    useStore.setState({
      status: 'idle',
      core: null,
      error: null,
      ensureDetails,
    });
    mockReadBundle.mockResolvedValue({
      meta: {
        manifest: remoteManifest,
        source: 'remote',
        savedAt: '2026-07-24T00:00:00Z',
        coreSha: remoteManifest.files.core.sha256,
        detailsSha: remoteManifest.files.details.sha256,
      },
      core: remoteCore,
    });
    mockReadSuitabilityIndex.mockResolvedValue({
      schemaVersion,
      runDate: remoteCore.run_date,
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: remoteManifest.files.details.sha256,
      allowed: ['allowed-product'],
    });

    await useStore.getState().bootstrap({ skipRefresh: true });
    await Promise.resolve();
    await Promise.resolve();

    expect(useStore.getState().core).toBe(remoteCore);
    if (rebuild) {
      expect(getSuitabilityAllowed()).toEqual(new Set());
      expect(ensureDetails).toHaveBeenCalledWith({ force: true });
    } else {
      expect(getSuitabilityAllowed()).toEqual(new Set(['allowed-product']));
      expect(ensureDetails).not.toHaveBeenCalled();
    }
  });

  it('bootstrap still paints dated sample in memory when cache seeding fails', async () => {
    useStore.setState({ status: 'idle', core: null, error: null });
    mockReadBundle.mockResolvedValue(null);
    mockWriteBundle.mockRejectedValue(new Error('disk full'));
    jest.useFakeTimers().setSystemTime(new Date(sampleManifest.generated_at));
    try {
      await useStore.getState().bootstrap({ skipRefresh: true });
      const state = useStore.getState();
      expect(state.status).toBe('ready');
      expect(state.source).toBe('sample');
      expect(state.core?.run_date).toBe(sampleManifest.run_date);
      expect(mockWriteBundle).toHaveBeenCalled();
    } finally {
      jest.useRealTimers();
    }
  });

  it('retryDataLoad recovers with a labelled sample instead of staying empty', async () => {
    mockReadBundle.mockResolvedValue(null);
    mockWriteBundle.mockResolvedValue(undefined);
    mockFetchManifest.mockRejectedValue(new Error('network error'));
    jest.useFakeTimers().setSystemTime(new Date(sampleManifest.generated_at));
    const statuses: string[] = [];
    const retrying: boolean[] = [];
    const unsubscribe = useStore.subscribe((state) => {
      statuses.push(state.status);
      retrying.push(state.retrying);
    });
    try {
      await useStore.getState().retryDataLoad({ automatic: true });
    } finally {
      unsubscribe();
      jest.useRealTimers();
    }
    expect(statuses).toContain('ready');
    expect(statuses).not.toContain('idle');
    expect(retrying[0]).toBe(true);
    expect(useStore.getState().retrying).toBe(false);
    expect(useStore.getState().status).toBe('ready');
    expect(useStore.getState().source).toBe('sample');
    expect(useStore.getState().loadFailure).toEqual(expect.objectContaining({ kind: 'network' }));
    expect(useStore.getState().offline).toBe(true);
  });

  it('a server failure keeps online classification while showing dated sample', async () => {
    const { PayloadTransportError } = jest.requireActual('../src/data/loadFailure');
    mockReadBundle.mockResolvedValue(null);
    mockWriteBundle.mockResolvedValue(undefined);
    mockFetchManifest.mockRejectedValue(new PayloadTransportError('http', 500));
    jest.useFakeTimers().setSystemTime(new Date(sampleManifest.generated_at));
    try {
      await useStore.getState().retryDataLoad();
      const state = useStore.getState();
      expect(state.status).toBe('ready');
      expect(state.source).toBe('sample');
      expect(state.offline).toBe(false);
      expect(state.loadFailure).toEqual(expect.objectContaining({ kind: 'server', httpStatus: 500 }));
    } finally {
      jest.useRealTimers();
    }
  });

  it('a successful retry clears the load failure', async () => {
    mockReadBundle.mockResolvedValue(null);
    useStore.setState({ loadFailure: { kind: 'network', httpStatus: null, at: '2026-11-19T00:00:00Z' } });
    await useStore.getState().retryDataLoad();
    expect(useStore.getState().status).toBe('ready');
    expect(useStore.getState().loadFailure).toBeNull();
  });

  it('bootstrap does not fail a load that another refresh already owns', async () => {
    useStore.setState({ status: 'idle', core: null, error: null, refreshing: true });
    mockReadBundle.mockResolvedValue(null);
    await useStore.getState().bootstrap();
    expect(useStore.getState().status).not.toBe('error');
    expect(mockFetchManifest).not.toHaveBeenCalled();
  });
});
