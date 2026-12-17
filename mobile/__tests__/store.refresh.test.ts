import type { CorePayload, DetailsPayload, Manifest } from '../src/types';
import { sampleCore, sampleCoreIntegrity, sampleManifest } from '../src/data/sample';
import * as bankRateHistorySync from '../src/data/historicalBankRateReadySync';
import { revisionHead, revisionManifest } from '../testUtils/payloadRevision';
import * as payload from '../src/data/payload';
import * as notifications from '../src/data/notifications';
import { bindVerifiedDetails } from '../src/data/detailsIdentity';
import { EMPTY_FILTERS } from '../src/data/selectors';
import * as publicCatalogue from '../src/data/publicRateCatalogue';
import * as referenceAlerts from '../src/data/referenceRateAlerts';
import * as resolvedAlerts from '../src/data/resolvedRateNotifications';
import * as scenarios from '../src/data/userRateScenario';
import { uiJoin } from '../src/lib/uiCopy';

const mockReadBundle = jest.fn();
const mockReadMeta = jest.fn();
const mockWriteBundle = jest.fn();
const mockUpdateMeta = jest.fn(async (_meta?: unknown) => {});
const mockFetchManifest = jest.fn();
const mockDownloadCore = jest.fn();
const mockReadDetails = jest.fn();
const mockReadPreviousRateEdition = jest.fn();
const mockWritePreviousRateEdition = jest.fn();
const mockFetchDatesIndexJson = jest.fn();
const mockEnsureHistoryBanks = jest.fn(async () => {});
const mockEnsureBankInsights = jest.fn(async () => {});
const mockEnsureBankSpreadHistory = jest.fn(async () => {});
const mockEnsureRbaCalendar = jest.fn(async () => {});
const mockEnsureDetails = jest.fn(async () => {});
const mockYieldToUi = jest.fn(async () => {});

// These tests exercise refresh ownership and ordering. Prepared history has
// dedicated semantic/retention tests; keep its deferred boundary controllable.
jest.mock('../src/data/historicalBankRateReadySync', () => ({
  prepareReadyBankRateHistory: jest.fn(async () => true),
}));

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
    readMeta: (...args: unknown[]) => mockReadMeta(...args),
    writeBundle: (...args: unknown[]) => mockWriteBundle(...args),
    readDetails: (...args: unknown[]) => mockReadDetails(...args),
    readPreviousRateEdition: (...args: unknown[]) => mockReadPreviousRateEdition(...args),
    writePreviousRateEdition: (...args: unknown[]) => mockWritePreviousRateEdition(...args),
    writeDetails: jest.fn(async () => {}),
    updateMeta: (meta: unknown) => mockUpdateMeta(meta),
    readSuitabilityIndex: jest.fn(async () => null),
    writeSuitabilityIndex: jest.fn(async () => {}),
    clear: jest.fn(async () => {}),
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
  yieldToUi: () => mockYieldToUi(),
  yieldToPaintFrames: async () => {},
}));

// eslint-disable-next-line import/first -- store import must follow jest mocks
import { useStore } from '../src/data/store';
// eslint-disable-next-line import/first -- suitability module shares the mocked cache
import {
  clearSuitabilityIndex,
  installSuitabilityIndex,
} from '../src/data/suitabilityIndex';
// eslint-disable-next-line import/first -- suitability module shares the mocked cache
import { getSuitabilityAllowed } from '../src/data/suitabilityGate';

const originalEnsureHistoryBanks = useStore.getState().ensureHistoryBanks;
const originalEnsureBankInsights = useStore.getState().ensureBankInsights;
const originalEnsureBankSpreadHistory = useStore.getState().ensureBankSpreadHistory;
const originalEnsureRbaCalendar = useStore.getState().ensureRbaCalendar;
const originalEnsureDetails = useStore.getState().ensureDetails;
const originalEnsureSearchIndex = useStore.getState().ensureSearchIndex;
const originalPrefs = useStore.getState().prefs;

const remoteManifest: Manifest = sampleManifest;
const remoteCore: CorePayload = sampleCore;

function resetStore() {
  useStore.setState({
    status: 'ready',
    refreshing: false,
    source: 'sample',
    manifest: remoteManifest,
    core: remoteCore,
    coreIntegrity: sampleCoreIntegrity,
    coreAssetState: { status: 'sample', data: sampleCoreIntegrity },
    details: null,
    detailsLoading: false,
    error: null,
    offline: false,
    lastCheckedAt: null,
    payloadProgress: null,
    refreshOutcome: null,
    pendingIngestRunDate: null,
    hydrated: true,
    prefs: {
      ...originalPrefs,
      profileFilters: { ...originalPrefs.profileFilters },
    },
    favorites: [],
    subscriptions: [],
    ensureHistoryBanks: originalEnsureHistoryBanks,
    ensureBankInsights: originalEnsureBankInsights,
    ensureBankSpreadHistory: originalEnsureBankSpreadHistory,
    ensureRbaCalendar: originalEnsureRbaCalendar,
    ensureSearchIndex: originalEnsureSearchIndex,
    ensureDetails: originalEnsureDetails,
    bankSpreadHistory: null,
    bankSpreadHistoryError: null,
    searchIndex: null,
    searchIndexStatus: 'idle',
    searchIndexError: null,
  });
}

describe('store refresh lifecycle', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.mocked(bankRateHistorySync.prepareReadyBankRateHistory).mockResolvedValue(true);
    clearSuitabilityIndex();
    resetStore();
    mockFetchManifest.mockResolvedValue(remoteManifest);
    mockWriteBundle.mockResolvedValue(undefined);
    mockReadDetails.mockResolvedValue(null);
    mockReadPreviousRateEdition.mockResolvedValue(null);
    mockWritePreviousRateEdition.mockResolvedValue(undefined);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: [remoteManifest.run_date],
      count: 1,
      min_date: remoteManifest.run_date,
      latest_date: remoteManifest.run_date,
    });
  });

  it('lazy remote details pass declared bytes and unchanged bounds after cache loss', async () => {
    const manifest = { ...remoteManifest, files: { ...remoteManifest.files,
      details: { ...remoteManifest.files.details, bytes: 5102102 } } };
    useStore.setState({ source: 'remote', manifest, details: null });
    jest.mocked(payload.downloadDetails).mockRejectedValueOnce(new Error('deliberate transport failure control'));
    await useStore.getState().ensureDetails({ force: true });
    expect(payload.downloadDetails).toHaveBeenCalledWith(manifest.files.details.url, manifest.files.details.sha256,
      { expectedBytes: 5102102, requireExactBytes: !!manifest.payload_revision,
        maxCompressedBytes: 64 * 1024 * 1024, maxInflatedBytes: 192 * 1024 * 1024 });
  });

  it.each(['master', 'watch'] as const)('rechecks %s opt-out after protected scenario loading during public refresh', async kind => {
    const previous = { ...remoteManifest, public_rate_catalogue: {} } as Manifest;
    const next = { ...previous, files: { ...previous.files, core: { ...previous.files.core, sha256: 'c'.repeat(64) } } };
    const view: Awaited<ReturnType<typeof publicCatalogue.ensurePublicRateCatalogueLoaded>> = { status: 'ready', products: [], references: [],
      coverage: [], evidence: [], error: null, generationId: 'current', allLoaded: true, getProduct: () => undefined, getProgrammes: () => [],
      loadProduct: async () => {}, loadAll: async () => {} };
    const ensure = jest.spyOn(publicCatalogue, 'ensurePublicRateCatalogueLoaded').mockResolvedValue(view);
    const references = jest.spyOn(referenceAlerts, 'checkPublicReferenceChanges').mockResolvedValue();
    const message = { title: uiJoin('Rate changed'), body: uiJoin('Rate changed'), productKey: 'watched' };
    const rates = jest.spyOn(resolvedAlerts, 'resolvedRateNotificationChanges').mockImplementation(options => options.subscriptions.length ? [message] : []);
    const economic = jest.spyOn(notifications, 'computeChanges').mockReturnValue([]);
    const notify = jest.spyOn(notifications, 'notify').mockResolvedValue();
    const scenario = jest.spyOn(scenarios, 'loadUserRateScenario').mockImplementation(async () => {
      if (kind === 'master') useStore.setState(state => ({ prefs: { ...state.prefs, notificationsEnabled: false } }));
      else useStore.setState({ subscriptions: [] });
      return scenarios.normalizeUserRateScenario({});
    });
    try {
      useStore.setState({ source: 'remote', manifest: previous, prefs: { ...useStore.getState().prefs, notificationsEnabled: true },
        subscriptions: [{ id: 'watched', kind: 'product', productKey: 'watched', rateIndex: null, label: 'Watched', createdAt: previous.generated_at }],
        ensureDetails: mockEnsureDetails, ensureRbaCalendar: mockEnsureRbaCalendar, ensureHistoryBanks: mockEnsureHistoryBanks,
        ensureBankInsights: mockEnsureBankInsights, ensureBankSpreadHistory: mockEnsureBankSpreadHistory });
      mockReadMeta.mockResolvedValue({ manifest: previous, source: 'remote', savedAt: previous.generated_at, coreSha: previous.files.core.sha256 });
      mockFetchManifest.mockResolvedValue(next);
      mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
      await expect(useStore.getState().refresh({ background: true })).resolves.toBe(true);
      expect(scenario).toHaveBeenCalled();
      expect(notify.mock.calls.every(([messages]) => messages.length === 0)).toBe(true);
      if (kind === 'watch') expect(rates.mock.calls[0][0].subscriptions).toEqual([]);
    } finally { ensure.mockRestore(); references.mockRestore(); rates.mockRestore(); economic.mockRestore(); notify.mockRestore(); scenario.mockRestore(); }
  });

  it.each([
    ['cached', 'matching'], ['cached', 'wrong same-day revision'], ['cached', 'unverified'], ['live', 'wrong same-day revision'],
  ] as const)('uses only previous-publication details for notifications (%s, %s)', async (location, identity) => {
    const previous: Manifest = { ...remoteManifest, files: { ...remoteManifest.files,
      core: { ...remoteManifest.files.core, sha256: 'a'.repeat(64) },
      details: { ...remoteManifest.files.details, sha256: 'b'.repeat(64) } } };
    const next: Manifest = { ...previous, files: { ...previous.files,
      core: { ...previous.files.core, sha256: 'c'.repeat(64) },
      details: { ...previous.files.details, sha256: 'd'.repeat(64) } } };
    const details: DetailsPayload = { schema_version: 1, run_date: remoteCore.run_date, products: {} };
    if (identity !== 'unverified') bindVerifiedDetails(details,
      identity === 'matching' ? previous.files.details.sha256 : next.files.details.sha256);
    const compute = jest.spyOn(notifications, 'computeChanges').mockReturnValue([]);
    const notify = jest.spyOn(notifications, 'notify').mockResolvedValue(undefined);
    try {
      useStore.setState({ source: 'remote', manifest: previous, details: location === 'live' ? details : null,
        prefs: { ...useStore.getState().prefs, notificationsEnabled: true },
        subscriptions: [{ id: 'filtered-search', kind: 'search', section: 'Mortgage', path: [], hierarchyScoped: false,
          query: '', label: 'Feature search', createdAt: previous.generated_at,
          filters: { ...EMPTY_FILTERS, accountFeatures: ['OFFSET'] } }],
        ensureDetails: mockEnsureDetails, ensureRbaCalendar: mockEnsureRbaCalendar,
        ensureHistoryBanks: mockEnsureHistoryBanks, ensureBankInsights: mockEnsureBankInsights,
        ensureBankSpreadHistory: mockEnsureBankSpreadHistory });
      mockReadMeta.mockResolvedValue({ manifest: previous, source: 'remote', savedAt: previous.generated_at,
        coreSha: previous.files.core.sha256, detailsSha: previous.files.details.sha256 });
      mockReadDetails.mockResolvedValue(location === 'cached' ? details : null);
      mockFetchManifest.mockResolvedValue(next);
      mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
      await expect(useStore.getState().refresh({ background: true })).resolves.toBe(true);
      expect(compute).toHaveBeenCalledTimes(1);
      expect(compute.mock.calls[0][5]).toBe(identity === 'matching' ? details.products : null);
      expect(mockReadDetails).toHaveBeenCalledTimes(1);
      expect(useStore.getState().details).toBeNull();
    } finally { compute.mockRestore(); notify.mockRestore(); }
  });

  it.each([false, true])('installs current rates before history finishes (quiet refresh=%s)', async background => {
    mockReadMeta.mockResolvedValue(null);
    mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
    let release!: () => void;
    let entered!: () => void;
    const waiting = new Promise<boolean>(resolve => { release = () => resolve(true); });
    const started = new Promise<void>(resolve => { entered = resolve; });
    const prepare = jest.spyOn(bankRateHistorySync, 'prepareReadyBankRateHistory').mockImplementationOnce(() => {
      entered();
      return waiting;
    });
    useStore.setState({ status: 'loading', core: null, manifest: null,
      ensureDetails: mockEnsureDetails, ensureRbaCalendar: mockEnsureRbaCalendar,
      ensureHistoryBanks: mockEnsureHistoryBanks, ensureBankInsights: mockEnsureBankInsights,
      ensureBankSpreadHistory: mockEnsureBankSpreadHistory });
    const refreshing = useStore.getState().refresh({ background });
    await started;
    expect(useStore.getState()).toMatchObject({ core: remoteCore, status: 'ready', refreshing: false,
      payloadProgress: null, bankRateHistoryLoading: true, postRefreshWarming: true });
    release();
    await refreshing;
    expect(useStore.getState().bankRateHistoryLoading).toBe(false);
    expect(useStore.getState().postRefreshWarming).toBe(false);
    prepare.mockRestore();
  });

  it('recovers the selected predecessor when a manual same-day update beats hydration', async () => {
    const manifest = revisionManifest(2, { files: { core: remoteManifest.files.core, details: remoteManifest.files.details } });
    const day = manifest.run_date, prior = new Date(Date.parse(day) - 86_400_000).toISOString().slice(0, 10);
    const head = { ...revisionHead(manifest), manifest_url: revisionHead(manifest).manifest_url.replace(day, prior) };
    const index = { schema_version: 1, revision_protocol: 1, dates: [prior, day], count: 2,
      min_date: prior, latest_date: day, revision_heads: { [prior]: head, [day]: revisionHead(manifest) } };
    const retained = { schemaVersion: 3, runDate: prior, successorRunDate: day, offers: {},
      sourceIdentity: `revision:${head.revision}:${head.bundle_sha256}:${head.manifest_sha256}` };
    mockReadPreviousRateEdition.mockResolvedValueOnce(retained);
    mockReadMeta.mockResolvedValue(null);
    mockFetchManifest.mockResolvedValue(manifest);
    mockFetchDatesIndexJson.mockResolvedValue(index);
    mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
    jest.mocked(payload.downloadDetails).mockResolvedValue({ text: '{}', details: { schema_version: 1, run_date: day, products: {} } });
    useStore.setState({ source: 'remote', manifest: revisionManifest(1), core: remoteCore, previousRateEdition: undefined,
      ensureDetails: mockEnsureDetails, ensureRbaCalendar: mockEnsureRbaCalendar });
    expect(await useStore.getState().refresh({ manual: true })).toBe(true);
    expect(mockWritePreviousRateEdition).toHaveBeenCalledWith(retained, expect.any(Function));
    expect(useStore.getState().previousRateEdition).toEqual(retained);
  });

  it.each([false, true])('persists the selected history index before deferring history (same core=%s)', async sameCore => {
    const manifest = revisionManifest(1, { files: { core: remoteManifest.files.core, details: remoteManifest.files.details } });
    const day = manifest.run_date;
    const priorDay = new Date(Date.parse(day) - 86_400_000).toISOString().slice(0, 10);
    const oldHead = { ...revisionHead(manifest), manifest_url: revisionHead(manifest).manifest_url.replace(day, priorDay) };
    const oldIndex = { schema_version: 1, revision_protocol: 1 as const, dates: [priorDay, day], count: 2,
      min_date: priorDay, latest_date: day, revision_heads: { [priorDay]: oldHead, [day]: revisionHead(manifest) } };
    const index = { ...oldIndex, revision_heads: { ...oldIndex.revision_heads, [priorDay]: {
      ...oldHead, revision: 2, generation_id: 'corrected', manifest_sha256: 'f'.repeat(64),
      manifest_url: oldHead.manifest_url.replace('r000001', 'r000002'),
    } } };
    // Today's core/assets are unchanged; only a prior day's selected head changes.
    mockReadMeta.mockResolvedValue(sameCore ? { manifest, source: 'remote', savedAt: manifest.generated_at,
      coreSha: manifest.files.core.sha256, detailsSha: manifest.files.details.sha256, historyDatesIndex: oldIndex } : null);
    mockFetchManifest.mockResolvedValue(manifest);
    mockFetchDatesIndexJson.mockResolvedValue(index);
    mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
    jest.mocked(payload.downloadDetails).mockResolvedValue({ text: '{}', details: { schema_version: 1, run_date: day, products: {} } });
    useStore.setState({ source: 'remote', manifest: sameCore ? manifest : null,
      core: sameCore ? remoteCore : null, ensureDetails: mockEnsureDetails, ensureRbaCalendar: mockEnsureRbaCalendar,
      ensureHistoryBanks: mockEnsureHistoryBanks, ensureBankInsights: mockEnsureBankInsights,
      ensureBankSpreadHistory: mockEnsureBankSpreadHistory });
    let finish!: () => void;
    const pending = new Promise<boolean>(resolve => { finish = () => resolve(true); });
    let entered!: () => void;
    const started = new Promise<void>(resolve => { entered = resolve; });
    const prepare = jest.spyOn(bankRateHistorySync, 'prepareReadyBankRateHistory').mockImplementationOnce(() => {
      entered(); return pending;
    });
    const refreshing = useStore.getState().refresh({});
    await started;
    const writer = sameCore ? mockUpdateMeta : mockWriteBundle;
    expect(writer.mock.calls[0][0]).toMatchObject({ manifest, historyDatesIndex: index });
    expect(useStore.getState()).toMatchObject({ status: 'ready', bankRateHistoryLoading: true });
    finish();
    await refreshing;
    prepare.mockRestore();
  });

  it.each([false, true])('discards a stale calendar when the selected legacy edition has no calendar (same core=%s)', async sameCore => {
    const previous: Manifest = { ...remoteManifest, files: { core: remoteManifest.files.core, details: remoteManifest.files.details } };
    const next = sameCore ? previous : { ...previous, files: { ...previous.files,
      core: { ...previous.files.core, sha256: 'c'.repeat(64) } } };
    useStore.setState({ source: 'remote', manifest: previous, core: remoteCore,
      rbaCalendar: { timezone: 'Australia/Sydney', decisions: [], schedule: [] }, rbaCalendarSha: 'e'.repeat(64) });
    mockReadMeta.mockResolvedValue({ manifest: previous, source: 'remote', coreSha: previous.files.core.sha256, detailsSha: null });
    mockFetchManifest.mockResolvedValue(next);
    mockDownloadCore.mockResolvedValue({ core: remoteCore, text: JSON.stringify(remoteCore), integrity: sampleCoreIntegrity });
    expect(await useStore.getState().refresh({})).toBe(!sameCore);
    expect(useStore.getState().rbaCalendar).toBeNull();
    expect(useStore.getState().rbaCalendarSha).toBeNull();
  });

  it('syncs source to remote on up-to-date refresh and clears refreshing', async () => {
    const prepareHistory = jest.spyOn(bankRateHistorySync, 'prepareReadyBankRateHistory');
    useStore.setState({ productHistory: { schema_version: 1, run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date], products: {} } });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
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

    const changed = await useStore.getState().refresh({});

    expect(prepareHistory).toHaveBeenCalledWith(remoteCore, remoteManifest, expect.any(Object), null, expect.any(Function));
    expect(changed).toBe(false);
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(mockReadBundle).not.toHaveBeenCalled();
    const state = useStore.getState();
    expect(state.source).toBe('remote');
    expect(state.productHistory).toBeNull();
    expect(state.refreshing).toBe(false);
    expect(state.payloadProgress).toBeNull();
    expect(state.offline).toBe(false);
    // Automatic unchanged checks do not raise a snackbar.
    expect(state.refreshOutcome).toBeNull();
  });

  it('confirms an unchanged edition only to an explicit refresh', async () => {
    const history = { schema_version: 1, core_sha: remoteManifest.files.core.sha256,
      run_date: remoteCore.run_date, run_dates: [remoteCore.run_date], products: {} };
    useStore.setState({ core: null, productHistory: history });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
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
    await useStore.getState().refresh({ manual: true });
    expect(mockReadBundle).toHaveBeenCalled();
    expect(useStore.getState().productHistory).toBe(history);
    expect(useStore.getState().refreshOutcome).toBe('success');
    useStore.setState({ refreshOutcome: null });
    await useStore.getState().refresh({ background: true });
    expect(useStore.getState().refreshOutcome).toBeNull();
  });

  it('preserves failed-provider partial truth on unchanged live and cached cores', async () => {
    const incompleteCore: CorePayload = {
      ...remoteCore,
      coverage: {
        ...remoteCore.coverage,
        counts: {
          ...remoteCore.coverage?.counts,
          providers_partial: 0,
          providers_failed: 2,
        },
      },
    };
    const matchingMeta = {
      manifest: remoteManifest,
      source: 'remote' as const,
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    };
    mockReadMeta.mockResolvedValue(matchingMeta);
    useStore.setState({
      source: 'remote',
      core: incompleteCore,
      coreIntegrity: sampleCoreIntegrity,
      coreAssetState: { status: 'partial', data: sampleCoreIntegrity, reason: 'existing' },
    });

    await useStore.getState().refresh({});
    expect(useStore.getState().coreAssetState).toEqual({
      status: 'partial',
      data: sampleCoreIntegrity,
      reason: '2 provider observation(s) failed.',
    });
    expect(mockReadBundle).not.toHaveBeenCalled();

    useStore.setState({
      core: null,
      coreIntegrity: null,
      coreAssetState: { status: 'loading', data: null },
      manifest: null,
    });
    mockReadBundle.mockResolvedValue({
      meta: matchingMeta,
      core: incompleteCore,
      integrity: sampleCoreIntegrity,
    });
    await useStore.getState().refresh({});
    expect(mockReadBundle).toHaveBeenCalledTimes(1);
    expect(useStore.getState().coreAssetState).toEqual({
      status: 'partial',
      data: sampleCoreIntegrity,
      reason: '2 provider observation(s) failed.',
    });
  });

  it('refreshes optional assets when a same-core manifest revises their hashes', async () => {
    const asset = (name: string, sha256: string) => ({
      name,
      bytes: 100,
      sha256,
      url: `https://example.com/${name}`,
    });
    const previousManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        history_banks: asset('history.json.gz', 'history-old'),
        bank_history: asset('banks.json.gz', 'banks-old'),
        rba_calendar: asset('calendar.json.gz', 'calendar-old'),
      },
    };
    const revisedManifest: Manifest = {
      ...previousManifest,
      files: {
        ...previousManifest.files,
        history_banks: asset('history.json.gz', 'history-new'),
        bank_history: asset('banks.json.gz', 'banks-new'),
        rba_calendar: asset('calendar.json.gz', 'calendar-new'),
      },
    };
    useStore.setState({
      source: 'remote',
      manifest: previousManifest,
      ensureHistoryBanks: mockEnsureHistoryBanks,
      ensureBankInsights: mockEnsureBankInsights,
      ensureRbaCalendar: mockEnsureRbaCalendar,
    });
    mockFetchManifest.mockResolvedValue(revisedManifest);
    mockReadMeta.mockResolvedValue({
      manifest: previousManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: revisedManifest.files.core.sha256,
      detailsSha: revisedManifest.files.details.sha256,
    });

    await expect(useStore.getState().refresh({})).resolves.toBe(false);

    expect(mockEnsureHistoryBanks).toHaveBeenCalledTimes(1);
    expect(mockEnsureBankInsights).toHaveBeenCalledTimes(1);
    expect(mockEnsureRbaCalendar).toHaveBeenCalledTimes(1);
  });

  it('invalidates a loaded deep-search index when a same-core manifest revises its hash', async () => {
    const prepareSearch = jest.fn(async () => {
      expect(useStore.getState().searchIndex).toBeNull();
      expect(useStore.getState().manifest?.files.search_index?.sha256).toBe('search-new');
    });
    useStore.setState({ ensureSearchIndex: prepareSearch });
    const searchAsset = (sha256: string) => ({
      name: 'search-index.json.gz',
      bytes: 100,
      sha256,
      url: `https://example.com/search-index-${sha256}.json.gz`,
    });
    const previousManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        search_index: searchAsset('search-old'),
      },
    };
    const revisedManifest: Manifest = {
      ...previousManifest,
      files: {
        ...previousManifest.files,
        search_index: searchAsset('search-new'),
      },
    };
    useStore.setState({
      source: 'remote',
      manifest: previousManifest,
      searchIndex: {
        schema_version: 1,
        run_date: remoteCore.run_date,
        products: { stale: 'previous index' },
      },
      searchIndexStatus: 'ready',
      searchIndexError: null,
    });
    mockFetchManifest.mockResolvedValue(revisedManifest);
    mockReadMeta.mockResolvedValue({
      manifest: previousManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: revisedManifest.files.core.sha256,
      detailsSha: revisedManifest.files.details.sha256,
    });

    await expect(useStore.getState().refresh({})).resolves.toBe(false);

    expect(useStore.getState().manifest?.files.search_index?.sha256).toBe('search-new');
    expect(useStore.getState().searchIndex).toBeNull();
    expect(useStore.getState().searchIndexStatus).toBe('idle');
    expect(useStore.getState().searchIndexError).toBeNull();
    expect(prepareSearch).toHaveBeenCalledTimes(1);
  });

  it('keeps OS-scheduled refresh bounded when optional asset hashes change', async () => {
    const asset = (name: string, sha256: string) => ({
      name,
      bytes: 100,
      sha256,
      url: `https://example.com/${name}`,
    });
    const previousManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        history_banks: asset('history.json.gz', 'history-old'),
        bank_history: asset('banks.json.gz', 'banks-old'),
        rba_calendar: asset('calendar.json.gz', 'calendar-old'),
      },
    };
    const revisedManifest: Manifest = {
      ...previousManifest,
      files: {
        ...previousManifest.files,
        history_banks: asset('history.json.gz', 'history-new'),
        bank_history: asset('banks.json.gz', 'banks-new'),
        rba_calendar: asset('calendar.json.gz', 'calendar-new'),
      },
    };
    useStore.setState({
      source: 'remote',
      manifest: previousManifest,
      prefs: {
        ...useStore.getState().prefs,
        profileFilters: {
          ...useStore.getState().prefs.profileFilters,
          accountFeatures: ['OFFSET'],
        },
      },
      ensureHistoryBanks: mockEnsureHistoryBanks,
      ensureBankInsights: mockEnsureBankInsights,
      ensureRbaCalendar: mockEnsureRbaCalendar,
      ensureDetails: mockEnsureDetails,
    });
    mockFetchManifest.mockResolvedValue(revisedManifest);
    mockReadMeta.mockResolvedValue({
      manifest: previousManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: revisedManifest.files.core.sha256,
      detailsSha: revisedManifest.files.details.sha256,
    });

    const prepareHistory = jest.spyOn(bankRateHistorySync, 'prepareReadyBankRateHistory');
    await expect(useStore.getState().refresh({ background: true })).resolves.toBe(false);

    expect(prepareHistory).toHaveBeenCalledWith(expect.any(Object), revisedManifest, expect.any(Object), null, expect.any(Function));
    expect(mockEnsureHistoryBanks).not.toHaveBeenCalled();
    expect(mockEnsureBankInsights).not.toHaveBeenCalled();
    expect(mockEnsureRbaCalendar).toHaveBeenCalledTimes(1);
    expect(mockEnsureDetails).not.toHaveBeenCalled();
    expect(mockYieldToUi).not.toHaveBeenCalled();
  });

  it('manual refresh checks the manifest but preserves an identical live core', async () => {
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
    const liveCore = useStore.getState().core;

    const changed = await useStore.getState().refresh({ manual: true });

    expect(changed).toBe(false);
    expect(mockFetchManifest).toHaveBeenCalledTimes(1);
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(mockWriteBundle).not.toHaveBeenCalled();
    expect(mockReadBundle).not.toHaveBeenCalled();
    expect(useStore.getState().core).toBe(liveCore);
  });

  it('supports an explicit cache repair without overloading manual refresh', async () => {
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });

    const changed = await useStore.getState().refresh({ manual: true, repairCache: true });

    expect(changed).toBe(true);
    expect(mockDownloadCore).toHaveBeenCalledTimes(1);
    expect(mockWriteBundle).toHaveBeenCalledTimes(1);
  });

  it('repairs an unreadable cached bundle even when metadata is current', async () => {
    useStore.setState({ core: null });
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'remote',
      savedAt: '2026-06-09T00:00:00Z',
      coreSha: remoteManifest.files.core.sha256,
      detailsSha: null,
    });
    mockReadBundle.mockImplementationOnce(async () => {
      expect(useStore.getState().payloadProgress).toMatchObject({ phase: 'finalize', phaseComplete: true });
      return null;
    });
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });

    const changed = await useStore.getState().refresh({ manual: true });

    expect(changed).toBe(true);
    expect(mockReadBundle).toHaveBeenCalledTimes(1);
    expect(mockDownloadCore).toHaveBeenCalledTimes(1);
    expect(mockWriteBundle).toHaveBeenCalledTimes(1);
  });

  it('closes a stale suitability gate before publishing a replacement core', async () => {
    const previousManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'previous-core-sha' },
      },
    };
    useStore.setState({ source: 'remote', manifest: previousManifest, productHistory: {
      schema_version: 1, core_sha: 'previous-core-sha', run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date], products: {},
    } });
    installSuitabilityIndex({
      runDate: remoteCore.run_date,
      coreSha: 'previous-core-sha',
      detailsSha: previousManifest.files.details.sha256,
      allowed: new Set(['previously-allowed-product']),
    });
    mockReadMeta.mockResolvedValue({
      manifest: previousManifest,
      source: 'remote',
      savedAt: '2026-06-08T00:00:00Z',
      coreSha: 'previous-core-sha',
      detailsSha: previousManifest.files.details.sha256,
    });
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });

    await useStore.getState().refresh({});

    // Refresh closes the stale allowlist before publish, then post-warm rebuilds
    // a fresh gate. The previous payload's product must not remain allowed.
    expect(getSuitabilityAllowed()?.has('previously-allowed-product')).toBe(false);
    expect(useStore.getState().productHistory?.core_sha).not.toBe('previous-core-sha');
  });

  it('atomically clears same-day spread state when installing a replacement core', async () => {
    const spreadAsset = (sha256: string) => ({
      name: 'bank-spread-history.json.gz',
      bytes: 100,
      sha256,
      url: 'https://example.com/bank-spread-history.json.gz',
    });
    const previousManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'a'.repeat(64) },
        bank_spread_history: spreadAsset('c'.repeat(64)),
      },
    };
    const replacementManifest: Manifest = {
      ...remoteManifest,
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'b'.repeat(64) },
        bank_spread_history: spreadAsset('d'.repeat(64)),
      },
    };
    const oldSpread = {
      schema_version: 1 as const,
      run_date: remoteCore.run_date,
      run_dates: [remoteCore.run_date],
      method: 'mean_rate_rows_per_product_then_mean_products_per_provider' as const,
      cohorts: { mortgage: 'old-mortgage', savings: 'old-savings' },
      banks: {},
    };
    useStore.setState({
      source: 'remote',
      manifest: previousManifest,
      core: remoteCore,
      bankSpreadHistory: oldSpread,
      bankSpreadHistoryError: 'old error',
      ensureBankSpreadHistory: mockEnsureBankSpreadHistory,
    });
    mockFetchManifest.mockResolvedValue(replacementManifest);
    mockReadMeta.mockResolvedValue({
      manifest: previousManifest,
      source: 'remote',
      savedAt: '2026-08-14T00:00:00Z',
      coreSha: previousManifest.files.core.sha256,
      detailsSha: previousManifest.files.details.sha256,
    });
    mockDownloadCore.mockResolvedValue({
      text: JSON.stringify(remoteCore),
      core: remoteCore,
      integrity: sampleCoreIntegrity,
    });

    const prepareHistory = jest.spyOn(bankRateHistorySync, 'prepareReadyBankRateHistory');
    await expect(useStore.getState().refresh({ background: true })).resolves.toBe(true);

    expect(prepareHistory).toHaveBeenCalledWith(remoteCore, replacementManifest, expect.any(Object), null, expect.any(Function));
    expect(useStore.getState().manifest?.files.core.sha256).toBe('b'.repeat(64));
    expect(useStore.getState().bankSpreadHistory).toBeNull();
    expect(useStore.getState().bankSpreadHistoryError).toBeNull();
    expect(mockEnsureBankSpreadHistory).not.toHaveBeenCalled();
  });

  it('holds the prior day while rolling ingest is ahead of dates-index', async () => {
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    const priorCore = { ...remoteCore, run_date: '2026-07-27' } as CorePayload;
    const priorManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
    };
    useStore.setState({
      source: 'remote',
      core: priorCore,
      manifest: priorManifest,
      pendingIngestRunDate: null,
    });
    mockFetchManifest
      .mockResolvedValueOnce(rollingManifest)
      // Dated release for rolling day not ready yet → hold prior day.
      .mockRejectedValueOnce(new Error('dated 28 not ready'))
      .mockResolvedValue(priorManifest);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    mockReadMeta.mockResolvedValue({
      manifest: priorManifest,
      source: 'remote',
      savedAt: '2026-07-27T00:00:00Z',
      coreSha: priorManifest.files.core.sha256,
      detailsSha: null,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(useStore.getState().core?.run_date).toBe('2026-07-27');
    expect(useStore.getState().pendingIngestRunDate).toBe('2026-07-28');
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(useStore.getState().refreshing).toBe(false);
  });

  it('adopts dated rolling day when dates-index lags a completed publish', async () => {
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    const datedManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      tag: 'app-payload-2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'dated-28-core-sha' },
      },
    };
    const datedCore = { ...remoteCore, run_date: '2026-07-28' } as CorePayload;
    const priorCore = { ...remoteCore, run_date: '2026-07-27' } as CorePayload;
    const priorManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
    };
    useStore.setState({
      source: 'remote',
      core: priorCore,
      manifest: priorManifest,
      pendingIngestRunDate: null,
    });
    mockFetchManifest
      .mockResolvedValueOnce(rollingManifest)
      .mockResolvedValueOnce(datedManifest);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    mockReadMeta.mockResolvedValue({
      manifest: priorManifest,
      source: 'remote',
      savedAt: '2026-07-27T00:00:00Z',
      coreSha: priorManifest.files.core.sha256,
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({
      text: JSON.stringify(datedCore),
      core: datedCore,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(true);
    expect(useStore.getState().core?.run_date).toBe('2026-07-28');
    expect(useStore.getState().pendingIngestRunDate).toBeNull();
    expect(useStore.getState().manifest?.files.core.sha256).toBe('dated-28-core-sha');
    expect(mockDownloadCore).toHaveBeenCalled();
    expect(useStore.getState().refreshing).toBe(false);
  });

  it('keeps bank_history when adopting a core/details-only dated release', async () => {
    const bankHistory = {
      name: 'bank-history.json.gz',
      bytes: 100,
      sha256: 'bank-history-sha',
      url: 'https://example.com/bank-history.json.gz',
    };
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'same-core-sha' },
        bank_history: bankHistory,
        rba_calendar: {
          name: 'rba-calendar.json.gz',
          bytes: 50,
          sha256: 'rba-calendar-sha',
          url: 'https://example.com/rba-calendar.json.gz',
        },
      },
    };
    const datedCoreOnly: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      tag: 'app-payload-2026-07-28',
      files: {
        core: rollingManifest.files.core,
        details: rollingManifest.files.details,
      },
    };
    const datedCore = { ...remoteCore, run_date: '2026-07-28' } as CorePayload;
    const priorCore = { ...remoteCore, run_date: '2026-07-27' } as CorePayload;
    const priorManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
    };
    useStore.setState({
      source: 'remote',
      core: priorCore,
      manifest: priorManifest,
      pendingIngestRunDate: null,
    });
    mockFetchManifest
      .mockResolvedValueOnce(rollingManifest)
      .mockResolvedValueOnce(datedCoreOnly);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    mockReadMeta.mockResolvedValue({
      manifest: priorManifest,
      source: 'remote',
      savedAt: '2026-07-27T00:00:00Z',
      coreSha: priorManifest.files.core.sha256,
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({
      text: JSON.stringify(datedCore),
      core: datedCore,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(true);
    expect(useStore.getState().manifest?.files.bank_history).toEqual(bankHistory);
    expect(useStore.getState().manifest?.files.rba_calendar?.sha256).toBe('rba-calendar-sha');
    expect(useStore.getState().manifest?.tag).toBe('app-payload-2026-07-28');
    expect(useStore.getState().pendingIngestRunDate).toBeNull();
  });

  it('preserves installed optional assets when re-adopting the same prior dated day', async () => {
    const bankHistory = {
      name: 'bank-history.json.gz',
      bytes: 100,
      sha256: 'installed-bank-history',
      url: 'https://example.com/bank-history.json.gz',
    };
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    const priorCore = { ...remoteCore, run_date: '2026-07-27' } as CorePayload;
    const priorManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
      files: {
        ...remoteManifest.files,
        bank_history: bankHistory,
      },
    };
    const datedPriorCoreOnly: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
      tag: 'app-payload-2026-07-27',
      files: {
        core: priorManifest.files.core,
        details: priorManifest.files.details,
      },
    };
    useStore.setState({
      source: 'remote',
      core: priorCore,
      manifest: priorManifest,
      pendingIngestRunDate: null,
    });
    mockFetchManifest
      .mockResolvedValueOnce(rollingManifest)
      .mockRejectedValueOnce(new Error('dated 28 not ready'))
      .mockResolvedValueOnce(datedPriorCoreOnly);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    mockReadMeta.mockResolvedValue({
      manifest: priorManifest,
      source: 'remote',
      savedAt: '2026-07-27T00:00:00Z',
      coreSha: priorManifest.files.core.sha256,
      detailsSha: null,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(useStore.getState().core?.run_date).toBe('2026-07-27');
    expect(useStore.getState().pendingIngestRunDate).toBe('2026-07-28');
    expect(useStore.getState().manifest?.files.bank_history).toEqual(bankHistory);
    expect(mockDownloadCore).not.toHaveBeenCalled();
  });

  it('persists enriched optional assets onto cache meta on up-to-date refresh', async () => {
    const bankHistory = {
      name: 'bank-history.json.gz',
      bytes: 100,
      sha256: 'bank-history-sha',
      url: 'https://example.com/bank-history.json.gz',
    };
    const coreSha = 'same-core-sha';
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: coreSha },
        bank_history: bankHistory,
      },
    };
    const datedCoreOnly: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      tag: 'app-payload-2026-07-28',
      files: {
        core: rollingManifest.files.core,
        details: rollingManifest.files.details,
      },
    };
    const liveCore = { ...remoteCore, run_date: '2026-07-28' } as CorePayload;
    useStore.setState({
      source: 'remote',
      core: liveCore,
      manifest: datedCoreOnly,
      pendingIngestRunDate: null,
      ensureBankInsights: mockEnsureBankInsights,
    });
    mockFetchManifest.mockResolvedValueOnce(rollingManifest);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    mockReadMeta.mockResolvedValue({
      manifest: datedCoreOnly,
      source: 'remote',
      savedAt: '2026-07-28T00:00:00Z',
      coreSha,
      detailsSha: null,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(mockFetchManifest).toHaveBeenCalledTimes(1);
    expect(useStore.getState().manifest?.files.bank_history).toEqual(bankHistory);
    expect(useStore.getState().refreshOutcome).toBeNull();
    expect(mockUpdateMeta).toHaveBeenCalledWith(
      expect.objectContaining({
        coreSha,
        manifest: expect.objectContaining({
          files: expect.objectContaining({ bank_history: bankHistory }),
        }),
      }),
    );
    expect(mockEnsureBankInsights).toHaveBeenCalled();
  });

  it('drops revision-bound optional state whose hashes changed on up-to-date adoption', async () => {
    const bankHistory = { name: 'bank-history.json.gz', bytes: 100, sha256: 'new-bank-history-sha', url: 'https://example.com/bank-history.json.gz' };
    const coreSha = 'same-core-sha';
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: { ...remoteManifest.files, core: { ...remoteManifest.files.core, sha256: coreSha }, bank_history: bankHistory },
    };
    const previous: Manifest = {
      ...rollingManifest,
      files: { ...rollingManifest.files, bank_history: { ...bankHistory, sha256: 'old-bank-history-sha' } },
    };
    useStore.setState({
      source: 'remote',
      core: { ...remoteCore, run_date: '2026-07-28' } as CorePayload,
      manifest: previous,
      pendingIngestRunDate: null,
      bankInsights: { stale: true } as never,
      ensureBankInsights: mockEnsureBankInsights,
    });
    mockFetchManifest.mockResolvedValueOnce(rollingManifest);
    mockFetchDatesIndexJson.mockResolvedValue({
      schema_version: 1, dates: ['2026-07-28'], count: 1, min_date: '2026-07-28', latest_date: '2026-07-28',
    });
    mockReadMeta.mockResolvedValue({ manifest: rollingManifest, source: 'remote', savedAt: '2026-07-28T00:00:00Z', coreSha, detailsSha: null });

    await useStore.getState().refresh({});

    expect(useStore.getState().manifest?.files.bank_history).toEqual(bankHistory);
    expect(useStore.getState().bankInsights).toBeNull();
  });

  it('holds cached day when dates-index is unavailable and rolling is newer', async () => {
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    const priorCore = { ...remoteCore, run_date: '2026-07-27' } as CorePayload;
    const priorManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-27',
    };
    useStore.setState({
      source: 'remote',
      core: priorCore,
      manifest: priorManifest,
      pendingIngestRunDate: null,
      status: 'ready',
      error: null,
    });
    mockFetchManifest.mockResolvedValueOnce(rollingManifest);
    mockFetchDatesIndexJson.mockRejectedValueOnce(new Error('dates-index 503'));
    mockReadMeta.mockResolvedValue({
      manifest: priorManifest,
      source: 'remote',
      savedAt: '2026-07-27T00:00:00Z',
      coreSha: priorManifest.files.core.sha256,
      detailsSha: null,
    });

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(useStore.getState().core?.run_date).toBe('2026-07-27');
    expect(useStore.getState().pendingIngestRunDate).toBe('2026-07-28');
    expect(useStore.getState().status).toBe('ready');
    expect(useStore.getState().error).toBeNull();
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(useStore.getState().refreshing).toBe(false);
  });

  it('surfaces an error on cold start when dates-index is unavailable', async () => {
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    useStore.setState({
      source: 'sample',
      core: null,
      manifest: null,
      pendingIngestRunDate: null,
      status: 'idle',
      error: null,
    });
    mockFetchManifest.mockResolvedValueOnce(rollingManifest);
    mockFetchDatesIndexJson.mockRejectedValueOnce(new Error('dates-index 503'));

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(useStore.getState().core).toBeNull();
    expect(useStore.getState().error).toMatch(/cannot verify ingest finalisation/i);
    expect(useStore.getState().status).toBe('error');
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(useStore.getState().refreshing).toBe(false);
  });

  it('surfaces an error on cold start when rolling ingest is not yet finalised', async () => {
    const rollingManifest: Manifest = {
      ...remoteManifest,
      run_date: '2026-07-28',
      files: {
        ...remoteManifest.files,
        core: { ...remoteManifest.files.core, sha256: 'rolling-core-sha' },
      },
    };
    useStore.setState({
      source: 'sample',
      core: null,
      manifest: null,
      pendingIngestRunDate: null,
      status: 'idle',
      error: null,
    });
    mockFetchManifest.mockResolvedValueOnce(rollingManifest);
    mockFetchDatesIndexJson.mockResolvedValueOnce({
      schema_version: 1,
      dates: ['2026-07-27'],
      count: 1,
      min_date: '2026-07-27',
      latest_date: '2026-07-27',
    });
    // Dated rolling day + prior-day fallback both unavailable → pending null.
    mockFetchManifest
      .mockRejectedValueOnce(new Error('dated 28 missing'))
      .mockRejectedValueOnce(new Error('dated 27 missing'));

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    expect(useStore.getState().core).toBeNull();
    expect(useStore.getState().error).toMatch(/still uploading/i);
    expect(useStore.getState().status).toBe('error');
    expect(mockDownloadCore).not.toHaveBeenCalled();
    expect(useStore.getState().refreshing).toBe(false);
  });

  it('sets source remote after download and clears refreshing', async () => {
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

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(true);
    expect(mockReadDetails).not.toHaveBeenCalled();
    expect(useStore.getState().source).toBe('remote');
    expect(useStore.getState().refreshing).toBe(false);
    expect(useStore.getState().payloadProgress).toBeNull();
    expect(useStore.getState().refreshOutcome).toBe('success');
    expect(mockWriteBundle.mock.invocationCallOrder[0])
      .toBeLessThan(mockWritePreviousRateEdition.mock.invocationCallOrder[0]);
  });

  it('keeps a committed refresh when the optional selected-rate sidecar fails', async () => {
    mockReadMeta.mockResolvedValue({
      manifest: remoteManifest,
      source: 'sample',
      savedAt: '2026-06-08T00:00:00Z',
      coreSha: 'old-hash',
      detailsSha: null,
    });
    mockDownloadCore.mockResolvedValue({ text: JSON.stringify(remoteCore), core: remoteCore });
    mockWritePreviousRateEdition.mockRejectedValueOnce(new Error('sidecar unavailable'));

    await expect(useStore.getState().refresh({})).resolves.toBe(true);
    expect(useStore.getState()).toMatchObject({ source: 'remote', refreshing: false, error: null });
  });

  it('clears refreshing and flags offline on fetch failure', async () => {
    mockFetchManifest.mockRejectedValue(new Error('network error'));

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    const state = useStore.getState();
    expect(state.refreshing).toBe(false);
    expect(state.payloadProgress).toBeNull();
    expect(state.offline).toBe(true);
    expect(state.source).toBe('sample');
    expect(state.refreshOutcome).toBe('failure');
    expect(state.coreAssetState).toEqual({
      status: 'error',
      data: sampleCoreIntegrity,
      error: 'network error',
    });
  });

  it.each([null, '2026-12-08'])('preserves the known pending date %s when the manifest cannot be fetched', async pending => {
    const installed = revisionManifest(1);
    useStore.setState({ source: 'remote', manifest: installed, pendingIngestRunDate: pending });
    mockFetchManifest.mockRejectedValueOnce(new Error('network error'));
    await expect(useStore.getState().refresh({})).resolves.toBe(false);
    expect(useStore.getState()).toMatchObject({ manifest: installed, pendingIngestRunDate: pending, refreshOutcome: 'failure' });
  });

  it('clears refreshing without claiming offline on a non-network downloadCore failure', async () => {
    mockDownloadCore.mockRejectedValueOnce(new Error('download failure'));

    const changed = await useStore.getState().refresh({});

    expect(changed).toBe(false);
    const state = useStore.getState();
    expect(state.refreshing).toBe(false);
    expect(state.payloadProgress).toBeNull();
    expect(state.offline).toBe(false);
    expect(state.loadFailure?.kind).toBe('error');
    expect(state.source).toBe('sample');
    expect(state.refreshOutcome).toBe('failure');
    expect(state.coreAssetState).toEqual({
      status: 'error',
      data: sampleCoreIntegrity,
      error: 'download failure',
    });
  });

  it('clearRefreshOutcome resets snackbar state', () => {
    useStore.setState({ refreshOutcome: 'success' });
    useStore.getState().clearRefreshOutcome();
    expect(useStore.getState().refreshOutcome).toBeNull();
  });
});
