import { cache } from '../src/data/cache';
import { COMPACT_HISTORY_NORMALIZATION_VERSION, HISTORY_DERIVATION_VERSION } from '../src/data/historyDerivation';
import type { CorePayload, Manifest } from '../src/types';
import { needsDetailsForNotifications, shouldWarmDetails } from '../src/data/optionalPrefs';
import { loadSampleDetails, sampleCore, sampleManifest } from '../src/data/sample';
import { DEFAULT_PREFS } from '../src/data/store';
import { MissingPublicPayloadError } from '../src/lib/automaticDataAccess';

const sampleDetails = loadSampleDetails();

const mockReadBundle = jest.fn();
const mockReadMeta = jest.fn();
const mockWriteBundle = jest.fn();
const mockFetchManifest = jest.fn();
const mockDownloadCore = jest.fn();
const mockDownloadDetails = jest.fn();
const mockReadDetails = jest.fn();
const mockReadSearchIndex = jest.fn();
const mockWriteSearchIndex = jest.fn();
const mockDownloadSearchIndex = jest.fn();
const mockDownloadHistoryBanks = jest.fn();
const mockDownloadBankInsights = jest.fn();
const mockReadHistoryBanks = jest.fn();
const mockReadBankInsights = jest.fn();
const mockClearHistoryBanks = jest.fn(async () => {});
const mockSyncHistoryFromDailyPayloads = jest.fn();
const mockReadProductHistory = jest.fn();
const mockWriteProductHistory = jest.fn();
const mockSyncProductHistoryFromDailyPayloads = jest.fn();
const mockGetSuitabilityIndex = jest.fn();
const mockSuitabilityIndexMatches = jest.fn();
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
    readMeta: (...args: unknown[]) => mockReadMeta(...args),
    // Optional-asset hashes live in a sidecar now; the test metas already carry
    // coreSha + the per-asset shas, so delegate to the same mock.
    readOptionalMeta: (...args: unknown[]) => mockReadMeta(...args),
    writeOptionalMeta: jest.fn(async () => {}),
    writeBundle: (...args: unknown[]) => mockWriteBundle(...args),
    readDetails: (...args: unknown[]) => mockReadDetails(...args),
    writeDetails: jest.fn(async () => {}),
    readSearchIndex: (...args: unknown[]) => mockReadSearchIndex(...args),
    writeSearchIndex: (...args: unknown[]) => mockWriteSearchIndex(...args),
    readHistoryBanks: (...args: unknown[]) => mockReadHistoryBanks(...args),
    clearHistoryBanks: () => mockClearHistoryBanks(),
    writeHistoryBanks: jest.fn(async () => {}),
    readBankInsights: (...args: unknown[]) => mockReadBankInsights(...args),
    writeBankInsights: jest.fn(async () => {}),
    clearBankInsights: jest.fn(async () => {}),
    readProductHistory: (...args: unknown[]) => mockReadProductHistory(...args),
    writeProductHistory: (...args: unknown[]) => mockWriteProductHistory(...args),
    clearProductHistory: jest.fn(async () => {}),
    updateMeta: jest.fn(async () => {}),
    readSuitabilityIndex: jest.fn(async () => null),
    writeSuitabilityIndex: jest.fn(async () => {}),
    clear: jest.fn(async () => {}),
  },
}));

jest.mock('../src/data/payload', () => ({
  fetchManifest: (...args: unknown[]) => mockFetchManifest(...args),
  downloadCore: (...args: unknown[]) => mockDownloadCore(...args),
  downloadDetails: (...args: unknown[]) => mockDownloadDetails(...args),
  downloadSearchIndex: (...args: unknown[]) => mockDownloadSearchIndex(...args),
  downloadHistoryBanks: (...args: unknown[]) => mockDownloadHistoryBanks(...args),
  downloadBankInsights: (...args: unknown[]) => mockDownloadBankInsights(...args),
}));

jest.mock('../src/data/historyDaily', () => {
  const actual = jest.requireActual('../src/data/historyDaily') as object;
  return {
    ...actual,
    syncHistoryFromDailyPayloads: (...args: unknown[]) => mockSyncHistoryFromDailyPayloads(...args),
    fetchDatesIndexJson: (...args: unknown[]) => mockFetchDatesIndexJson(...args),
  };
});

jest.mock('../src/data/productHistory', () => {
  const actual = jest.requireActual('../src/data/productHistory') as object;
  return {
    ...actual,
    syncProductHistoryFromDailyPayloads: (...args: unknown[]) =>
      mockSyncProductHistoryFromDailyPayloads(...args),
  };
});

jest.mock('../src/data/suitabilityIndex', () => ({
  getSuitabilityIndex: () => mockGetSuitabilityIndex(),
  clearSuitabilityIndex: jest.fn(),
  closeSuitabilityGateUntilRebuild: jest.fn(),
  hydrateSuitabilityIndex: jest.fn(async () => null),
  suitabilityIndexMatches: (...args: unknown[]) => mockSuitabilityIndexMatches(...args),
  rebuildAndInstallSuitabilityIndex: jest.fn(async () => null),
  buildSuitabilityIndex: jest.fn(async () => ({
    runDate: '2026-05-19',
    coreSha: '',
    detailsSha: '',
    allowed: new Set<string>(),
  })),
  installSuitabilityIndex: jest.fn(),
}));

const { useStore: store } = jest.requireActual<typeof import('../src/data/store')>(
  '../src/data/store',
);
const { historyBanksSyncState, productHistorySyncState } = jest.requireActual<
  typeof import('../src/data/storeHelpers')
>('../src/data/storeHelpers');
const { debugLog } = jest.requireActual<typeof import('../src/lib/debugLog')>(
  '../src/lib/debugLog',
);

const remoteManifest: Manifest = {
  ...sampleManifest,
  files: {
    ...sampleManifest.files,
    search_index: {
      name: 'search-index.json.gz',
      bytes: 1000,
      sha256: 'search-sha',
      url: 'https://example.com/search-index.json.gz',
    },
    history_banks: {
      name: 'history-banks.json.gz',
      bytes: 2000,
      sha256: 'history-sha',
      url: 'https://example.com/history-banks.json.gz',
    },
    bank_history: {
      name: 'bank-history.json.gz',
      bytes: 3000,
      sha256: 'bank-history-sha',
      url: 'https://example.com/bank-history.json.gz',
    },
  },
};
const remoteCore: CorePayload = sampleCore;

const proPrefs = { ...DEFAULT_PREFS, rateIntelligencePro: true };
const historyRibbonPrefs = { ...proPrefs, showHistoryRibbon: true };
const deepSearchPrefs = { ...proPrefs, enableDeepSearch: true };

const originalEnsureHistoryBanks = store.getState().ensureHistoryBanks;
const originalEnsureBankInsights = store.getState().ensureBankInsights;

function resetStore() {
  store.setState({
    status: 'ready',
    refreshing: false,
    source: 'sample',
    manifest: remoteManifest,
    core: remoteCore,
    details: null,
    searchIndex: null,
    searchIndexStatus: 'idle',
    searchIndexError: null,
    historyBanks: null,
    historyBanksError: null,
    bankInsights: null,
    bankInsightsError: null,
    productHistory: null,
    productHistoryError: null,
    detailsLoading: false,
    error: null,
    offline: false,
    lastCheckedAt: null,
    payloadProgress: null,
    hydrated: true,
    prefs: { ...DEFAULT_PREFS },
    favorites: [],
    subscriptions: [],
    ensureHistoryBanks: originalEnsureHistoryBanks,
    ensureBankInsights: originalEnsureBankInsights,
  });
}

describe('optional feature prefs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    resetStore();
    historyBanksSyncState.inFlight = null;
    historyBanksSyncState.inFlightCoreSha = null;
    historyBanksSyncState.inFlightHistorySha = null;
    productHistorySyncState.inFlight = null;
    productHistorySyncState.inFlightCoreSha = null;
    productHistorySyncState.request = 0;
    mockFetchManifest.mockResolvedValue(remoteManifest);
    mockWriteBundle.mockResolvedValue(undefined);
    mockReadProductHistory.mockResolvedValue(null);
    mockWriteProductHistory.mockResolvedValue(undefined);
    mockGetSuitabilityIndex.mockReturnValue(null);
    mockSuitabilityIndexMatches.mockReturnValue(false);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: [remoteManifest.run_date],
      count: 1,
      min_date: remoteManifest.run_date,
      latest_date: remoteManifest.run_date,
    });
    mockDownloadDetails.mockResolvedValue({
      text: JSON.stringify(sampleDetails),
      details: sampleDetails,
    });
    mockReadSearchIndex.mockResolvedValue(null);
    mockWriteSearchIndex.mockResolvedValue(undefined);
  });

  it('defaults deep search and history ribbon on', () => {
    expect(DEFAULT_PREFS.enableDeepSearch).toBe(true);
    expect(DEFAULT_PREFS.showHistoryRibbon).toBe(true);
  });

  it('shouldWarmDetails follows the deep-search preference', () => {
    // Deep search matches fees/features, which only exist in the details
    // payload, so warming it is the cost of that preference being on.
    expect(shouldWarmDetails(DEFAULT_PREFS, [])).toBe(true);
    expect(shouldWarmDetails({ ...DEFAULT_PREFS, enableDeepSearch: false }, [])).toBe(false);
  });

  it('shouldWarmDetails is true when profile has account feature picks', () => {
    expect(
      shouldWarmDetails(
        {
          ...DEFAULT_PREFS,
          profileFilters: { ...DEFAULT_PREFS.profileFilters, accountFeatures: ['OFFSET'] },
        },
        [],
      ),
    ).toBe(true);
  });

  it('warms details for notification searches using normalized fact criteria', () => {
    expect(needsDetailsForNotifications(
      { notificationsEnabled: true },
      [{
        id: 'search:fact', kind: 'search', section: 'Mortgage', path: [], hierarchyScoped: false,
        query: '', sort: 'rate',
        filters: {
          providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [],
          depositKinds: [], interestPayments: [], accountFeatures: [], eligibilityCriteria: [],
          factCriteria: [{ sourceType: 'OFFSET', operator: 'eq', value: true, unit: 'boolean' }],
          includeNonStandard: false,
        },
        label: 'Offset products', createdAt: '2026-08-13T00:00:00Z',
      }],
    )).toBe(true);
  });

  it('builds suitability and warms enabled search after core install while keeping history lazy', async () => {
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'sample',
      savedAt: '2026-06-08T00:00:00Z',
      coreSha: 'old-hash',
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({
      text: JSON.stringify(remoteCore),
      core: remoteCore,
    });

    mockDownloadDetails.mockImplementation(async () => {
      expect(store.getState().refreshing).toBe(false);
      return { text: JSON.stringify(sampleDetails), details: sampleDetails };
    });

    await store.getState().refresh({});

    expect(mockDownloadDetails).toHaveBeenCalledTimes(1);
    expect(mockDownloadSearchIndex).toHaveBeenCalledTimes(1);
    expect(mockDownloadHistoryBanks).not.toHaveBeenCalled();
    expect(mockDownloadBankInsights).not.toHaveBeenCalled();
  });

  it('warms details when notification filters need product-level fields', async () => {
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'sample',
      savedAt: '2026-06-08T00:00:00Z',
      coreSha: 'old-hash',
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });
    mockGetSuitabilityIndex.mockReturnValue({ persisted: true });
    mockSuitabilityIndexMatches.mockReturnValue(true);
    store.setState({
      prefs: { ...DEFAULT_PREFS, notificationsEnabled: true, enableDeepSearch: false },
      subscriptions: [
        {
          id: 'search:eligibility',
          kind: 'search',
          section: 'Mortgage',
          path: [],
          hierarchyScoped: false,
          query: '',
          filters: {
            providers: [], rateTypes: [], lvrTiers: [], repaymentTypes: [], loanPurposes: [],
            depositKinds: [], interestPayments: [], accountFeatures: [],
            eligibilityCriteria: ['EMPLOYMENT_STATUS'], includeNonStandard: false,
          },
          label: 'Eligible mortgage',
          createdAt: '2026-07-16T00:00:00.000Z',
        },
      ],
    });

    await store.getState().refresh({});

    expect(mockDownloadDetails).toHaveBeenCalledTimes(1);
    expect(mockDownloadSearchIndex).not.toHaveBeenCalled();
  });

  it('ensureSearchIndex downloads when deep search is enabled', async () => {
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      searchIndexSha: null,
    });
    mockDownloadSearchIndex.mockResolvedValue({
      text: '{"schema_version":1,"run_date":"2026-05-19","products":{}}',
      searchIndex: { schema_version: 1, run_date: remoteCore.run_date, products: {} },
    });

    await store.getState().ensureSearchIndex();

    expect(mockDownloadSearchIndex).toHaveBeenCalled();
    expect(store.getState().searchIndex).not.toBeNull();
    expect(store.getState().searchIndexStatus).toBe('ready');
    expect(store.getState().searchIndexError).toBeNull();
  });

  it('coalesces same-edition deep-search requests before cache IO settles', async () => {
    let finishDownload!: (value: unknown) => void;
    const download = new Promise((resolve) => {
      finishDownload = resolve;
    });
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      coreSha: remoteManifest.files.core.sha256,
      searchIndexSha: null,
    });
    mockDownloadSearchIndex.mockReturnValueOnce(download);

    const first = store.getState().ensureSearchIndex();
    const second = store.getState().ensureSearchIndex();
    finishDownload({
      text: '{"schema_version":1,"run_date":"2026-05-19","products":{}}',
      searchIndex: { schema_version: 1, run_date: remoteCore.run_date, products: {} },
    });
    await Promise.all([first, second]);

    expect(mockDownloadSearchIndex).toHaveBeenCalledTimes(1);
    expect(store.getState().searchIndexStatus).toBe('ready');
  });

  it('does not install a deep-search result after the user disables it', async () => {
    let finishDownload!: (value: unknown) => void;
    const download = new Promise((resolve) => {
      finishDownload = resolve;
    });
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      coreSha: remoteManifest.files.core.sha256,
      searchIndexSha: null,
    });
    mockDownloadSearchIndex.mockReturnValueOnce(download);

    const pending = store.getState().ensureSearchIndex();
    for (let attempt = 0; attempt < 5 && !mockDownloadSearchIndex.mock.calls.length; attempt += 1) {
      await Promise.resolve();
    }
    expect(mockDownloadSearchIndex).toHaveBeenCalledTimes(1);
    store.getState().setPref('enableDeepSearch', false);
    finishDownload({
      text: '{"schema_version":1,"run_date":"2026-05-19","products":{}}',
      searchIndex: { schema_version: 1, run_date: remoteCore.run_date, products: {} },
    });
    await pending;

    expect(store.getState().searchIndex).toBeNull();
    expect(store.getState().searchIndexStatus).toBe('idle');
  });

  it('reports a terminal unavailable state when the manifest has no deep-search asset', async () => {
    const files = { ...remoteManifest.files };
    delete files.search_index;
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: { ...remoteManifest, files },
      core: remoteCore,
    });

    await store.getState().ensureSearchIndex();

    expect(mockDownloadSearchIndex).not.toHaveBeenCalled();
    expect(store.getState().searchIndexStatus).toBe('unavailable');
    expect(store.getState().searchIndexError).toMatch(/not available/i);
  });

  it('restores a matching cached index without network access', async () => {
    const cached = { schema_version: 1 as const, run_date: remoteCore.run_date, products: {} };
    store.setState({
      prefs: deepSearchPrefs,
      source: 'cache',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      coreSha: remoteManifest.files.core.sha256,
      searchIndexSha: remoteManifest.files.search_index?.sha256,
    });
    mockReadSearchIndex.mockResolvedValue(cached);

    await store.getState().ensureSearchIndex();

    expect(mockDownloadSearchIndex).not.toHaveBeenCalled();
    expect(store.getState().searchIndex).toEqual(cached);
    expect(store.getState().searchIndexStatus).toBe('ready');
  });

  it('moves from a bounded error state to ready after a successful retry', async () => {
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      coreSha: remoteManifest.files.core.sha256,
      searchIndexSha: null,
    });
    mockDownloadSearchIndex
      .mockRejectedValueOnce(new Error('private upstream host detail'))
      .mockResolvedValueOnce({
        text: '{"schema_version":1,"run_date":"2026-05-19","products":{}}',
        searchIndex: { schema_version: 1, run_date: remoteCore.run_date, products: {} },
      });

    await store.getState().ensureSearchIndex();
    expect(store.getState().searchIndexStatus).toBe('error');
    expect(store.getState().searchIndexError).not.toContain('private upstream');

    await store.getState().ensureSearchIndex();
    expect(store.getState().searchIndexStatus).toBe('ready');
    expect(store.getState().searchIndexError).toBeNull();
  });

  it('ensureDetails claims the load before metadata IO and coalesces same-frame callers', async () => {
    let finishDownload!: (value: unknown) => void;
    const download = new Promise((resolve) => {
      finishDownload = resolve;
    });
    store.setState({
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      details: null,
      detailsLoading: false,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
    mockDownloadDetails.mockReturnValueOnce(download);

    const first = store.getState().ensureDetails({ force: true });
    const second = store.getState().ensureDetails({ force: true });
    finishDownload({ text: JSON.stringify(sampleDetails), details: sampleDetails });
    await Promise.all([first, second]);

    expect(mockDownloadDetails).toHaveBeenCalledTimes(1);
    expect(store.getState().details).toEqual(sampleDetails);
    expect(store.getState().detailsLoading).toBe(false);
  });

  it('ensureSearchIndex no-ops when deep search is off', async () => {
    await store.getState().ensureSearchIndex();
    expect(mockDownloadSearchIndex).not.toHaveBeenCalled();
  });

  it('does not parse a stale cached details payload before downloading the current one', async () => {
    store.setState({
      prefs: deepSearchPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      details: null,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-08T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: 'stale-details-sha',
    });
    mockDownloadDetails.mockResolvedValue({
      text: JSON.stringify(sampleDetails),
      details: sampleDetails,
    });

    await store.getState().ensureDetails({ force: true });

    expect(mockReadDetails).not.toHaveBeenCalled();
    expect(mockDownloadDetails).toHaveBeenCalledTimes(1);
    expect(store.getState().details).toBe(sampleDetails);
  });

  it('ensureProductHistory stays gated when history is turned off', async () => {
    store.setState({
      prefs: { ...DEFAULT_PREFS, showHistoryRibbon: false },
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    await store.getState().ensureProductHistory();
    expect(mockSyncProductHistoryFromDailyPayloads).not.toHaveBeenCalled();
  });

  it('refreshes independently of stalled optional reads and never clears history from a speculative read', async () => {
    const { refresh, ensureDetails } = store.getState();
    const refreshNow = jest.fn(async () => false);
    let finish!: (value: null) => void;
    mockReadProductHistory.mockReturnValueOnce(new Promise<null>(resolve => { finish = resolve; }));
    mockReadHistoryBanks.mockResolvedValueOnce({ broken: true });
    mockReadBundle.mockResolvedValueOnce({ core: remoteCore, meta: { source: 'remote', manifest: remoteManifest,
      coreSha: remoteManifest.files.core.sha256 } });
    store.setState({ status: 'idle', core: null, prefs: historyRibbonPrefs, refresh: refreshNow, ensureDetails: jest.fn() });
    try {
      await store.getState().bootstrap();
      expect(mockReadProductHistory).toHaveBeenCalled();
      expect(mockReadHistoryBanks).toHaveBeenCalled();
      expect(store.getState().status).toBe('ready');
      expect(refreshNow).toHaveBeenCalledTimes(1);
      expect(mockClearHistoryBanks).not.toHaveBeenCalled();
    } finally {
      finish(null);
      store.setState({ refresh, ensureDetails });
    }
  });

  it('never fans out dated cores during bootstrap, even with history on', async () => {
    // History is on by default, so the guarantee that matters is that the
    // expensive build stays screen-lazy rather than running at startup.
    store.setState({ prefs: { ...DEFAULT_PREFS }, source: 'remote', manifest: remoteManifest, core: remoteCore });
    await store.getState().bootstrap({ skipRefresh: true });
    expect(mockSyncProductHistoryFromDailyPayloads).not.toHaveBeenCalled();
  });

  it('ensureProductHistory runs the on-device build when history is enabled', async () => {
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockSyncProductHistoryFromDailyPayloads.mockResolvedValue({
      schema_version: 1,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      products: {},
    });
    await store.getState().ensureProductHistory();
    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalled();
  });

  it('allows an exact bank-move drill-down for Pro when the history ribbon is off', async () => {
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockSyncProductHistoryFromDailyPayloads.mockResolvedValue({
      schema_version: 2,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      products: {},
    });

    await store.getState().ensureProductHistory({ purpose: 'bank_move' });

    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalledTimes(1);
  });

  it.each(['missing', 'matching', 'other-core', 'old-derivation'] as const)(
    'legacy summary without a prepared asset avoids dated-core downloads with %s cache', async cacheState => {
      const legacy = { ...remoteManifest, files: { ...remoteManifest.files } };
      delete legacy.payload_revision;
      delete legacy.files.history_banks;
      const saved = {
        schema_version: 1,
        derivation_version: cacheState === 'old-derivation' ? 'old' : HISTORY_DERIVATION_VERSION,
        run_date: remoteCore.run_date, run_dates: [remoteCore.run_date],
        source_identities: { [remoteCore.run_date]: `core:${remoteManifest.files.core.sha256}` },
        sections: { Mortgage: { points: [
          { date: remoteCore.run_date, min: .03, max: .08, mean: .05, median: .05, count: 1 },
        ] } },
      };
      mockReadHistoryBanks.mockResolvedValue(cacheState === 'missing' ? null : saved);
      mockReadMeta.mockResolvedValue({
        coreSha: cacheState === 'other-core' ? 'previous-core' : legacy.files.core.sha256,
        historyBanksSha: `daily:${remoteCore.run_date}`,
      });
      store.setState({ prefs: historyRibbonPrefs, source: 'remote', manifest: legacy, core: remoteCore });

      await store.getState().ensureHistoryBanks({ force: true });

      expect(mockSyncHistoryFromDailyPayloads).not.toHaveBeenCalled();
      expect(mockFetchDatesIndexJson).not.toHaveBeenCalled();
      expect(mockFetchManifest).not.toHaveBeenCalled();
      expect(mockDownloadCore).not.toHaveBeenCalled();
      expect(mockDownloadHistoryBanks).not.toHaveBeenCalled();
      expect(cache.writeHistoryBanks).not.toHaveBeenCalled();
      expect(store.getState().historyBanksError).toMatch(/refresh data/i);
      if (cacheState === 'matching') expect(store.getState().historyBanks?.source_identities).toEqual(saved.source_identities);
      else expect(store.getState().historyBanks).toBeNull();
    },
  );

  it('a missing old optional companion settles its ensure before requesting one current refresh', async () => {
    const originalRefresh = store.getState().refresh;
    const refresh = jest.fn(async () => false);
    const manifest = { ...remoteManifest, tag: 'app-payload-2026-05-18' };
    mockReadMeta.mockResolvedValue(null);
    mockReadSearchIndex.mockResolvedValue(null);
    mockDownloadSearchIndex.mockRejectedValue(new MissingPublicPayloadError(manifest.files.search_index!.url));
    store.setState({ prefs: deepSearchPrefs, source: 'remote', manifest, core: remoteCore,
      postRefreshWarming: false, refresh });
    try {
      await store.getState().ensureSearchIndex();
      expect(store.getState().searchIndexStatus).toBe('error');
      await new Promise(resolve => setTimeout(resolve, 5));
      expect(refresh).toHaveBeenCalledTimes(1);
      expect(refresh).toHaveBeenCalledWith({ background: true });
      expect(mockDownloadSearchIndex).toHaveBeenCalledTimes(1);
    } finally { store.setState({ refresh: originalRefresh }); }
  });

  it('ensureHistoryBanks downloads the compact asset without daily fallback', async () => {
    const infoSpy = jest.spyOn(debugLog, 'info').mockImplementation(() => {});
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      historyBanksError: 'previous error',
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });
    mockDownloadHistoryBanks.mockResolvedValue({
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: ['2026-05-13', remoteCore.run_date],
        sections: {
          Mortgage: {
            points: [
              { date: '2026-05-13', min: 0.03, max: 0.08, mean: 0.05, median: 0.05, count: 1 },
              {
                date: remoteCore.run_date,
                min: 0.031,
                max: 0.081,
                mean: 0.051,
                median: 0.051,
                count: 1,
              },
            ],
          },
        },
      },
    });

    await store.getState().ensureHistoryBanks();

    expect(mockDownloadHistoryBanks).toHaveBeenCalledTimes(1);
    expect(mockSyncHistoryFromDailyPayloads).not.toHaveBeenCalled();
    expect(store.getState().historyBanks?.run_dates).toHaveLength(2);
    expect(store.getState().historyBanksError).toBeNull();
    expect(infoSpy).toHaveBeenCalledWith(
      'store',
      expect.stringContaining(`ensureHistoryBanks ok run_date=${remoteCore.run_date}`),
    );
    infoSpy.mockRestore();
  });

  it('ensureHistoryBanks logs start and validation failure to debugLog', async () => {
    const infoSpy = jest.spyOn(debugLog, 'info').mockImplementation(() => {});
    const errorSpy = jest.spyOn(debugLog, 'error').mockImplementation(() => {});
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockSyncHistoryFromDailyPayloads.mockRejectedValue(new Error('daily sync failed'));
    global.fetch = jest.fn(async () => ({ ok: false })) as unknown as typeof fetch;
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });
    mockDownloadHistoryBanks.mockResolvedValue({
      text: '{"schema_version":1,"run_date":"2026-05-19","run_dates":[],"sections":{}}',
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: [],
        sections: {},
      },
    });

    await store.getState().ensureHistoryBanks();

    expect(infoSpy).toHaveBeenCalledWith('store', 'ensureHistoryBanks start');
    expect(errorSpy).toHaveBeenCalledWith(
      'store',
      'ensureHistoryBanks rejected payload after download (validation failed)',
    );
    expect(store.getState().historyBanksError).toMatch(/validation/i);

    infoSpy.mockRestore();
    errorSpy.mockRestore();
  });

  it('ensureHistoryBanks records error when download validation fails', async () => {
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockSyncHistoryFromDailyPayloads.mockRejectedValue(new Error('daily sync failed'));
    global.fetch = jest.fn(async () => ({ ok: false })) as unknown as typeof fetch;
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });
    mockDownloadHistoryBanks.mockRejectedValue(new Error('history_banks payload failed validation'));

    await store.getState().ensureHistoryBanks();

    expect(store.getState().historyBanks).toBeNull();
    expect(store.getState().historyBanksError).toMatch(/validation/i);
  });


  it('ensureHistoryBanks discards invalid cached payload and clears cache', async () => {
    mockReadHistoryBanks.mockResolvedValue({ run_date: '2026-05-19', sections: { Mortgage: { points: 'bad' } } });
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockSyncHistoryFromDailyPayloads.mockRejectedValue(new Error('daily sync failed'));
    global.fetch = jest.fn(async () => ({ ok: false })) as unknown as typeof fetch;
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });

    await store.getState().ensureHistoryBanks();

    expect(mockClearHistoryBanks).toHaveBeenCalled();
    expect(store.getState().historyBanks).toBeNull();
    expect(mockDownloadHistoryBanks).toHaveBeenCalled();
  });

  it('turning history ribbon off keeps the compact cache warm and clears its error', () => {
    store.setState({
      prefs: historyRibbonPrefs,
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: [remoteCore.run_date],
        sections: {},
      },
      historyBanksError: 'some error',
    });

    store.getState().setPref('showHistoryRibbon', false);

    expect(store.getState().prefs.showHistoryRibbon).toBe(false);
    expect(store.getState().historyBanks).not.toBeNull();
    expect(store.getState().historyBanksError).toBeNull();
  });

  it('turning history ribbon on starts history and bank-insights ensures', () => {
    const ensureHistoryBanks = jest.fn(async () => {});
    const ensureBankInsights = jest.fn(async () => {});
    store.setState({
      // The ribbon ships on, so start from off to observe the transition.
      prefs: { ...proPrefs, showHistoryRibbon: false },
      ensureHistoryBanks,
      ensureBankInsights,
    });

    store.getState().setPref('showHistoryRibbon', true);

    expect(store.getState().prefs.showHistoryRibbon).toBe(true);
    expect(ensureHistoryBanks).toHaveBeenCalledTimes(1);
    expect(ensureBankInsights).toHaveBeenCalledTimes(1);
  });

  it('treats omitted optional history_banks in a revisioned publication without error', async () => {
    const omittedManifest: Manifest = {
      ...remoteManifest,
      payload_revision: {
        schema_version: 1,
        revision: 1,
        generation_id: 'rev-2026-11-15',
        bundle_sha256: 'a'.repeat(64),
        parent_revision: null,
      },
      files: { ...remoteManifest.files },
    };
    delete omittedManifest.files.history_banks;
    mockReadHistoryBanks.mockResolvedValue(null);
    mockReadMeta.mockResolvedValue({
      manifest: omittedManifest,
      source: 'remote',
      savedAt: '2026-11-15T00:00:00Z',
      coreSha: omittedManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: omittedManifest,
      core: remoteCore,
      historyBanksError: 'stale error',
    });

    await store.getState().ensureHistoryBanks();

    expect(mockDownloadHistoryBanks).not.toHaveBeenCalled();
    expect(store.getState().historyBanks).toBeNull();
    expect(store.getState().historyBanksError).toBeNull();
  });

  it('ensureProductHistory rechecks for newly indexed dates even when the core revision is unchanged', async () => {
    const cached = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      productHistory: cached,
      productHistoryError: 'stale sync failure',
    });
    mockSyncProductHistoryFromDailyPayloads.mockResolvedValue(cached);

    await store.getState().ensureProductHistory();

    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalledTimes(1);
  });

  it('does not rewrite an unchanged exact product-history ledger', async () => {
    const cached = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      productHistory: cached,
    });
    mockSyncProductHistoryFromDailyPayloads.mockResolvedValue(cached);

    await store.getState().ensureProductHistory();

    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalledTimes(1);
    expect(mockWriteProductHistory).not.toHaveBeenCalled();
    expect(store.getState().productHistory).toBe(cached);
    expect(store.getState().productHistoryError).toBeNull();
  });

  it('revalidates historical identities even when the loaded timeline is unchanged', async () => {
    const cached = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: [remoteCore.run_date],
        sections: {},
      },
      productHistory: cached,
      productHistoryError: 'stale sync failure',
    });

    mockSyncProductHistoryFromDailyPayloads.mockResolvedValue(cached);
    await store.getState().ensureProductHistory();

    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalledTimes(1);
    expect(store.getState().productHistory).toBe(cached);
    expect(store.getState().productHistoryError).toBeNull();
  });

  it('does not install an exact cached ledger after the core revision changes during cache read', async () => {
    const cached = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    let finishRead!: (value: typeof cached) => void;
    const pendingRead = new Promise<typeof cached>((resolve) => {
      finishRead = resolve;
    });
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: [remoteCore.run_date],
        sections: {},
      },
      productHistory: null,
    });
    mockReadProductHistory.mockReturnValueOnce(pendingRead);

    const pending = store.getState().ensureProductHistory();
    store.setState({
      manifest: {
        ...remoteManifest,
        files: {
          ...remoteManifest.files,
          core: { ...remoteManifest.files.core, sha256: 'new-core-sha' },
        },
      },
      productHistory: null,
    });
    finishRead(cached);
    await pending;

    expect(mockSyncProductHistoryFromDailyPayloads).not.toHaveBeenCalled();
    expect(store.getState().productHistory).toBeNull();
  });

  it('ensureProductHistory coalesces concurrent calls into one sync', async () => {
    let finishSync!: (value: unknown) => void;
    const sync = new Promise((resolve) => {
      finishSync = resolve;
    });
    const history = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      productHistory: null,
    });
    mockSyncProductHistoryFromDailyPayloads.mockReturnValueOnce(sync);

    const first = store.getState().ensureProductHistory();
    const second = store.getState().ensureProductHistory();
    finishSync(history);
    await Promise.all([first, second]);

    expect(mockSyncProductHistoryFromDailyPayloads).toHaveBeenCalledTimes(1);
    expect(store.getState().productHistory).toEqual(history);
    expect(mockWriteProductHistory).toHaveBeenCalledTimes(1);
  });

  it('keeps the last installed checkpoint when a later checkpoint write fails', async () => {
    const first = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { product: [0.05] },
    };
    const later = {
      ...first,
      run_dates: ['2026-06-09', remoteCore.run_date],
      products: { product: [0.051, 0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      productHistory: null,
    });
    mockWriteProductHistory
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error('checkpoint write failed'));
    mockSyncProductHistoryFromDailyPayloads.mockImplementationOnce(
      async (options: {
        onCheckpoint: (
          payload: typeof first,
          progress: { successfulDates: number; totalMissingDates: number; done: boolean },
        ) => Promise<void>;
      }) => {
        await options.onCheckpoint(first, { successfulDates: 1, totalMissingDates: 2, done: false });
        await options.onCheckpoint(later, { successfulDates: 2, totalMissingDates: 2, done: true });
        return later;
      },
    );

    await store.getState().ensureProductHistory();

    expect(store.getState().productHistory).toEqual(first);
    expect(store.getState().productHistoryError).toContain('checkpoint write failed');
  });

  it('ensureProductHistory does not install a result from a superseded core revision', async () => {
    let finishOldSync!: (value: unknown) => void;
    const oldSync = new Promise((resolve) => {
      finishOldSync = resolve;
    });
    const oldHistory = {
      schema_version: 2,
      run_date: remoteCore.run_date,
      core_sha: remoteManifest.files.core.sha256,
      run_dates: [remoteCore.run_date],
      products: { old: [0.05] },
    };
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      productHistory: null,
    });
    mockSyncProductHistoryFromDailyPayloads.mockReturnValueOnce(oldSync);

    const pending = store.getState().ensureProductHistory();
    store.setState({
      manifest: {
        ...remoteManifest,
        files: {
          ...remoteManifest.files,
          core: { ...remoteManifest.files.core, sha256: 'new-core-sha' },
        },
      },
      productHistory: null,
    });
    finishOldSync(oldHistory);
    await pending;

    expect(mockWriteProductHistory).not.toHaveBeenCalled();
    expect(store.getState().productHistory).toBeNull();
  });

  it('ensureHistoryBanks coalesces concurrent calls into one download', async () => {
    let finishDownload!: (value: unknown) => void;
    const download = new Promise((resolve) => {
      finishDownload = resolve;
    });
    store.setState({
      prefs: historyRibbonPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      historyBanksSha: null,
    });
    mockDownloadHistoryBanks.mockReturnValueOnce(download);

    const first = store.getState().ensureHistoryBanks();
    const second = store.getState().ensureHistoryBanks();
    finishDownload({
      historyBanks: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        run_dates: ['2026-05-13', remoteCore.run_date],
        sections: {
          Mortgage: {
            points: [
              { date: '2026-05-13', min: 0.03, max: 0.08, mean: 0.05, median: 0.05, count: 1 },
              {
                date: remoteCore.run_date,
                min: 0.031,
                max: 0.081,
                mean: 0.051,
                median: 0.051,
                count: 1,
              },
            ],
          },
        },
      },
    });
    await Promise.all([first, second]);

    expect(mockDownloadHistoryBanks).toHaveBeenCalledTimes(1);
  });

  it('ensureHistoryBanks no-ops when history ribbon pref is off', async () => {
    await store.getState().ensureHistoryBanks();
    expect(mockDownloadHistoryBanks).not.toHaveBeenCalled();
  });

  it('ensureBankInsights no-ops without Pro', async () => {
    await store.getState().ensureBankInsights();
    expect(mockDownloadBankInsights).not.toHaveBeenCalled();
  });

  describe('cache-only bank intelligence preparation', () => {
    const insights = {
      schema_version: 1,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      banks: { AlphaBank: { Mortgage: { median: [0.06], best: [0.055], count: [4] } } },
      events: [],
    };
    const meta = {
      coreSha: remoteManifest.files.core.sha256,
      bankInsightsSha: remoteManifest.files.bank_history!.sha256,
    };
    beforeEach(() => {
      store.setState({ prefs: proPrefs, source: 'remote', manifest: remoteManifest, core: remoteCore });
      mockReadMeta.mockResolvedValue(meta);
      mockReadBankInsights.mockResolvedValue(insights);
    });
    afterEach(() => { mockReadBankInsights.mockReset(); });

    it('installs fresh saved intelligence before audit availability is assessed without transport or cache writes', async () => {
      await store.getState().ensureBankInsights({ cacheOnly: true });
      expect(store.getState().bankInsights).toMatchObject(insights);
      expect(store.getState().bankInsightsError).toBeNull();
      expect(mockReadBankInsights).toHaveBeenCalledTimes(1);
      expect(mockDownloadBankInsights).not.toHaveBeenCalled();
      expect(cache.writeBankInsights).not.toHaveBeenCalled();
      expect(cache.writeOptionalMeta).not.toHaveBeenCalled();
    });

    it.each(['core', 'asset', 'date', 'missing', 'sample', 'undeclared'])(
      'does not install or fetch unavailable %s evidence', async (condition) => {
        if (condition === 'core') mockReadMeta.mockResolvedValue({ ...meta, coreSha: 'other-core' });
        if (condition === 'asset') mockReadMeta.mockResolvedValue({ ...meta, bankInsightsSha: 'other-bank-history' });
        if (condition === 'date') mockReadBankInsights.mockResolvedValue({ ...insights, run_date: '2000-01-01' });
        if (condition === 'missing') mockReadBankInsights.mockResolvedValue(null);
        if (condition === 'sample') store.setState({ source: 'sample' });
        if (condition === 'undeclared') store.setState({
          manifest: { ...remoteManifest, files: { ...remoteManifest.files, bank_history: undefined } },
        });
        await store.getState().ensureBankInsights({ cacheOnly: true });
        expect(store.getState().bankInsights).toBeNull();
        expect(store.getState().bankInsightsError).toBeNull();
        expect(mockDownloadBankInsights).not.toHaveBeenCalled();
      },
    );

    it('cache-only remains a no-transport contract even with force requested', async () => {
      await store.getState().ensureBankInsights({ cacheOnly: true, force: true });
      expect(store.getState().bankInsights).toMatchObject(insights);
      expect(mockDownloadBankInsights).not.toHaveBeenCalled();
    });

    it.each(['core', 'asset', 'date'])('does not install an old cache completion after the %s edition changes', async (condition) => {
      let finish!: (value: typeof insights) => void;
      mockReadBankInsights.mockReturnValue(new Promise<typeof insights>((resolve) => { finish = resolve; }));
      const pending = store.getState().ensureBankInsights({ cacheOnly: true });
      await Promise.resolve();
      expect(mockReadBankInsights).toHaveBeenCalledTimes(1);
      store.setState({
        bankInsightsError: 'new edition pending',
        ...(condition === 'core' ? {
          manifest: { ...remoteManifest, files: { ...remoteManifest.files, core: { ...remoteManifest.files.core, sha256: 'new-core' } } },
        } : {}),
        ...(condition === 'asset' ? {
          manifest: { ...remoteManifest, files: { ...remoteManifest.files, bank_history: { ...remoteManifest.files.bank_history!, sha256: 'new-history' } } },
        } : {}),
        ...(condition === 'date' ? { core: { ...remoteCore, run_date: '2026-10-13' } } : {}),
      });
      finish(insights);
      await pending;
      expect(store.getState().bankInsights).toBeNull();
      expect(store.getState().bankInsightsError).toBe('new edition pending');
      expect(mockDownloadBankInsights).not.toHaveBeenCalled();
    });
  });

  it('shows a recoverable message instead of spinning forever on sample data', async () => {
    store.setState({ prefs: proPrefs, source: 'sample', manifest: remoteManifest, core: remoteCore });

    await store.getState().ensureBankInsights();

    expect(store.getState().bankInsights).toBeNull();
    expect(store.getState().bankInsightsError).toMatch(/latest online dataset/i);
  });

  it('ensureBankInsights downloads and installs the asset for Pro users', async () => {
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      bankInsightsSha: null,
    });
    const insights = {
      schema_version: 1,
      run_date: remoteCore.run_date,
      run_dates: ['2026-05-13', remoteCore.run_date],
      banks: {
        AlphaBank: { Mortgage: { median: [0.06, 0.059], best: [0.055, 0.054], count: [4, 4] } },
      },
      events: [
        {
          date: remoteCore.run_date,
          provider: 'AlphaBank',
          section: 'Mortgage',
          dir: 'cut',
          moved: 2,
          total: 4,
          avg_bps: -10,
        },
      ],
    };
    mockDownloadBankInsights.mockResolvedValue({ text: JSON.stringify(insights), bankInsights: insights });

    await store.getState().ensureBankInsights();

    expect(mockDownloadBankInsights).toHaveBeenCalledTimes(1);
    expect(store.getState().bankInsights?.events).toHaveLength(1);
    expect(store.getState().bankInsightsError).toBeNull();
  });

  it('ensureBankInsights drops a download whose bank-history edition was replaced mid-flight', async () => {
    store.setState({ prefs: proPrefs, source: 'remote', manifest: remoteManifest, core: remoteCore, bankInsights: null });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest, source: 'remote', savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256, detailsSha: null, bankInsightsSha: null,
    });
    const insights = { schema_version: 1, run_date: remoteCore.run_date, run_dates: [remoteCore.run_date], banks: {}, events: [] };
    mockDownloadBankInsights.mockImplementation(async () => {
      const asset = remoteManifest.files.bank_history!;
      store.setState({ manifest: { ...remoteManifest, files: { ...remoteManifest.files, bank_history: { ...asset, sha256: 'next-edition' } } } });
      return { text: JSON.stringify(insights), bankInsights: insights };
    });

    await store.getState().ensureBankInsights();

    expect(mockDownloadBankInsights).toHaveBeenCalledTimes(1);
    expect(store.getState().bankInsights).toBeNull();
  });

  it('ensureBankInsights surfaces an error and keeps state null when download fails', async () => {
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
      bankInsightsSha: null,
    });
    mockDownloadBankInsights.mockRejectedValue(new Error('bank_history payload failed validation'));

    await store.getState().ensureBankInsights();

    expect(store.getState().bankInsights).toBeNull();
    expect(store.getState().bankInsightsError).toMatch(/validation/i);
  });

  it('ensureBankInsights reports unavailable when the manifest lacks the asset', async () => {
    const { bank_history: _omit, ...files } = remoteManifest.files;
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: { ...remoteManifest, files } as Manifest,
      core: remoteCore,
    });

    await store.getState().ensureBankInsights();

    expect(mockDownloadBankInsights).not.toHaveBeenCalled();
    expect(store.getState().bankInsightsError).toMatch(/unavailable/i);
  });

  it('ensureBankInsights force bypasses fresh cache and re-downloads', async () => {
    const insights = {
      schema_version: 1,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      banks: {},
      events: [],
    };
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: remoteManifest,
      core: remoteCore,
      bankInsights: insights,
      bankInsightsError: 'stale error',
    });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      bankInsightsSha: remoteManifest.files.bank_history!.sha256,
    });
    mockDownloadBankInsights.mockResolvedValue({
      text: JSON.stringify(insights),
      bankInsights: insights,
    });

    await store.getState().ensureBankInsights();
    expect(mockDownloadBankInsights).not.toHaveBeenCalled();

    await store.getState().ensureBankInsights({ force: true });
    expect(mockDownloadBankInsights).toHaveBeenCalledTimes(1);
    expect(store.getState().bankInsightsError).toBeNull();
  });

  it('retryBankInsights refreshes manifest when bank_history is missing then downloads', async () => {
    const { bank_history: _bankHistoryAsset, ...filesWithoutHistory } = remoteManifest.files;
    const manifestWithoutHistory = { ...remoteManifest, files: filesWithoutHistory } as Manifest;
    store.setState({
      prefs: proPrefs,
      source: 'remote',
      manifest: manifestWithoutHistory,
      core: remoteCore,
      bankInsights: null,
      bankInsightsError: 'bank history unavailable',
    });
    mockFetchManifest.mockResolvedValue(remoteManifest);
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      bankInsightsSha: null,
    });
    const insights = {
      schema_version: 1,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      banks: {
        AlphaBank: { Mortgage: { median: [0.06], best: [0.055], count: [4] } },
      },
      events: [],
    };
    mockDownloadBankInsights.mockResolvedValue({
      text: JSON.stringify(insights),
      bankInsights: insights,
    });

    await store.getState().retryBankInsights();

    expect(mockFetchManifest).toHaveBeenCalled();
    expect(mockDownloadBankInsights).toHaveBeenCalled();
    expect(store.getState().bankInsights?.banks.AlphaBank).toBeDefined();
    expect(store.getState().bankInsightsError).toBeNull();
  });
});


describe('history edition and normalization boundaries', () => {
  beforeEach(() => { jest.clearAllMocks(); mockReadMeta.mockResolvedValue(null); });
  const compact = () => ({ schema_version: 1, run_date: remoteCore.run_date, run_dates: ['2026-05-13', remoteCore.run_date],
    sections: { Mortgage: { points: [{ date: remoteCore.run_date, min: 0.03, max: 0.06, mean: 0.04, median: 0.04, count: 1 }] } } });
  it.each([undefined, 'old-normalizer'])('refreshes same compact SHA when cached normalization is%s', async normalization_version => {
    const cached = { ...compact(), normalization_version };
    store.setState({ prefs: historyRibbonPrefs, source: 'remote', manifest: remoteManifest, core: remoteCore, historyBanks: cached });
    mockReadMeta.mockResolvedValue({ coreSha: remoteManifest.files.core.sha256, historyBanksSha: remoteManifest.files.history_banks!.sha256 });
    mockDownloadHistoryBanks.mockResolvedValue({ historyBanks: compact() });
    await store.getState().ensureHistoryBanks();
    expect(mockDownloadHistoryBanks).toHaveBeenCalledTimes(1);
    expect(store.getState().historyBanks?.normalization_version).toBe(COMPACT_HISTORY_NORMALIZATION_VERSION);
    expect(store.getState().historyBanks?.derivation_version).toBeUndefined();
    await store.getState().ensureHistoryBanks(); expect(mockDownloadHistoryBanks).toHaveBeenCalledTimes(1);
  });
  it('does not endorse mismatched compact cache after a failed refresh', async () => {
    const cached = { ...compact(), normalization_version: COMPACT_HISTORY_NORMALIZATION_VERSION };
    store.setState({ prefs: historyRibbonPrefs, source: 'remote', manifest: remoteManifest, core: remoteCore, historyBanks: cached });
    mockReadMeta.mockResolvedValue({ coreSha: remoteManifest.files.core.sha256, historyBanksSha: 'different-history' });
    mockDownloadHistoryBanks.mockRejectedValueOnce(new Error('refresh failed'));
    await store.getState().ensureHistoryBanks();
    expect(store.getState().historyBanks).toBeNull();
    expect(store.getState().historyBanksError).toBe('refresh failed');
  });
  it.each(['resolve', 'reject'])('superseded aggregate%s cannot overwrite adopted state or cache', async action => {
    let resolve!: (value: unknown) => void, reject!: (reason: unknown) => void;
    mockDownloadHistoryBanks.mockReturnValue(new Promise((yes, no) => { resolve = yes; reject = no; }));
    store.setState({ prefs: historyRibbonPrefs, source: 'remote', manifest: remoteManifest, core: remoteCore, historyBanks: null });
    const pending = store.getState().ensureHistoryBanks();
    for (let i = 0; i < 12 && !mockDownloadHistoryBanks.mock.calls.length; i++) await Promise.resolve();
    expect(mockDownloadHistoryBanks).toHaveBeenCalledTimes(1);
    const adopted = compact();
    store.setState({ manifest: { ...remoteManifest, tag: 'different-edition' }, historyBanks: adopted, historyBanksError: 'new-edition-status' });
    jest.mocked(cache.writeHistoryBanks).mockClear(); jest.mocked(cache.writeOptionalMeta).mockClear();
    if (action === 'resolve') resolve({ historyBanks: compact() }); else reject(new Error('old request failed'));
    await pending;
    expect(store.getState().historyBanks).toBe(adopted); expect(store.getState().historyBanksError).toBe('new-edition-status');
    expect(cache.writeHistoryBanks).not.toHaveBeenCalled(); expect(cache.writeOptionalMeta).not.toHaveBeenCalled();
  });
});
