import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { clearReusableSearchFilterOptions, useSearchFilterOptions } from '../src/hooks/useSearchFilterOptions';
import { EMPTY_SEARCH_FILTER_OPTIONS, type SearchFilterOptions } from '../src/data/searchFilterOptions';
import { debugLog } from '../src/lib/debugLog';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { selectMandatoryEligibility } from '../src/data/mandatoryEligibility';
import type { ProductDetail, RateRow } from '../src/types';

const mockPrepare = jest.fn();
const mockNavigationJobs: { run: () => void; cancelled: boolean }[] = [];
jest.mock('../src/data/searchFilterOptions', () => ({
  ...jest.requireActual('../src/data/searchFilterOptions'),
  prepareSearchFilterOptions: (...args: unknown[]) => mockPrepare(...args),
}));
jest.mock('../src/lib/yieldToUi', () => ({
  scheduleAfterInteractions: (run: () => void) => {
    const job = { run, cancelled: false };
    mockNavigationJobs.push(job);
    return () => { job.cancelled = true; };
  },
  scheduleAfterNavigation: (run: () => void) => {
    const job = { run, cancelled: false };
    mockNavigationJobs.push(job);
    return () => { job.cancelled = true; };
  },
}));

const rows: RateRow[] = [{ provider: 'Macquarie', product_name: 'Term Deposit', product_key: 'macquarie:TD001MBLTDA002', rate: '0.05' }];
let latest: ReturnType<typeof useSearchFilterOptions>;
function Probe({ details, revision = 0 }: { details?: Record<string, ProductDetail>; revision?: number }) {
  latest = useSearchFilterOptions(rows, details, 'TD', revision);
  return null;
}
function pendingPreparation() {
  let resolve!: (value: SearchFilterOptions | null) => void;
  const promise = new Promise<SearchFilterOptions | null>(done => { resolve = done; });
  return { promise, resolve };
}
beforeEach(() => { clearReusableSearchFilterOptions(); mockPrepare.mockReset(); mockNavigationJobs.length = 0; });

test('route render queues facets after navigation and reports readiness only after a complete model', async () => {
  const pending = pendingPreparation();
  mockPrepare.mockReturnValue(pending.promise);
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(mockPrepare).not.toHaveBeenCalled();
    expect(latest.ready).toBe(false);
    expect(latest.options).toBe(EMPTY_SEARCH_FILTER_OPTIONS);
    act(() => mockNavigationJobs[0].run());
    expect(mockPrepare).toHaveBeenCalledTimes(1);
    expect(latest.ready).toBe(false);
    const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Macquarie'] };
    await act(async () => { pending.resolve(options); await pending.promise; });
    expect(latest).toEqual({ ready: true, options, error: null, retry: expect.any(Function) });
  } finally { act(() => tree.unmount()); }
});

test('replaced details cancel a prior preparation and cannot install stale options', async () => {
  const old = pendingPreparation();
  const corrected = pendingPreparation();
  mockPrepare.mockReturnValueOnce(old.promise).mockReturnValueOnce(corrected.promise);
  const originalDetails = { [rows[0].product_key]: { description: 'Original' } };
  const correctedDetails = { [rows[0].product_key]: { description: 'Corrected' } };
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe details={originalDetails} />); });
  try {
    act(() => mockNavigationJobs[0].run());
    const oldControl = mockPrepare.mock.calls[0][3];
    act(() => tree.update(<Probe details={correctedDetails} />));
    expect(mockNavigationJobs[0].cancelled).toBe(true);
    expect(oldControl.cancelled()).toBe(true);
    act(() => mockNavigationJobs[1].run());
    const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Corrected'] };
    await act(async () => { corrected.resolve(options); await corrected.promise; });
    expect(latest).toEqual({ ready: true, options, error: null, retry: expect.any(Function) });
    await act(async () => { old.resolve({ ...options, providers: ['Stale'] }); await old.promise; });
    expect(latest).toEqual({ ready: true, options, error: null, retry: expect.any(Function) });
    act(() => tree.update(<Probe details={correctedDetails} revision={1} />));
    expect(latest.ready).toBe(false);
    expect(latest.options).toBe(EMPTY_SEARCH_FILTER_OPTIONS);
  } finally { act(() => tree.unmount()); }
});

test('early choices are bounded to their row scope and never count as a completed model', async () => {
  const first = pendingPreparation(), second = pendingPreparation();
  mockPrepare.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  const early = { groups: [{ g: { title: 'Interest paid', field: 'interest_payment', key: 'interestPayments' },
    options: ['MONTHLY'] }], providers: ['Macquarie'] } as const;
  const corrected = { [rows[0].product_key]: { description: 'Corrected' } };
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    act(() => mockNavigationJobs[0].run());
    const old = mockPrepare.mock.calls[0][3];
    act(() => old.onPrimary(early));
    expect(latest.ready).toBe(false);
    expect(latest.options).toEqual({ ...EMPTY_SEARCH_FILTER_OPTIONS, groups: early.groups });
    act(() => tree.update(<Probe details={corrected} />));
    expect(latest.options.groups).toEqual(early.groups);
    act(() => old.onPrimary({ groups: [], providers: ['Stale'] }));
    expect(latest.options.groups).toEqual(early.groups);
    expect(latest.options.providers).toEqual([]);
    act(() => mockNavigationJobs[1].run());
    const current = mockPrepare.mock.calls[1][3];
    act(() => current.onPrimary(early));
    act(() => tree.update(<Probe details={corrected} revision={1} />));
    expect(latest.options).toBe(EMPTY_SEARCH_FILTER_OPTIONS);
    await act(async () => {
      current.onPrimary(early);
      second.resolve({ ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Stale'] });
      first.resolve(null);
      await Promise.all([first.promise, second.promise]);
    });
    expect(latest.ready).toBe(false);
    expect(latest.options).toBe(EMPTY_SEARCH_FILTER_OPTIONS);
  } finally { act(() => tree.unmount()); }
});

test('drafting during mortgage comparison exposes only priced groups and cannot warm the full cache', async () => {
  const first = pendingPreparation(), full = pendingPreparation();
  mockPrepare.mockReturnValueOnce(first.promise).mockReturnValueOnce(full.promise);
  const groups = [{ g: { title: 'Rate type', key: 'rateTypes', field: 'rate_type' }, options: ['FIXED', 'VARIABLE'] }];
  const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, groups, providers: ['Bank'] } as SearchFilterOptions;
  function Draft({ pending }: { pending: boolean }) {
    latest = useSearchFilterOptions(rows, undefined, 'Mortgage', 0, true, pending);
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Draft pending />); });
  try {
    act(() => mockNavigationJobs[0].run());
    await act(async () => { first.resolve(options); await first.promise; });
    expect(latest.options).toEqual({ ...EMPTY_SEARCH_FILTER_OPTIONS, groups });
    expect(latest.ready).toBe(false);
    act(() => tree.update(<Draft pending={false} />));
    expect(latest.options.groups).toBe(groups);
    expect(latest.ready).toBe(false);
    act(() => mockNavigationJobs[1].run());
    await act(async () => { full.resolve(options); await full.promise; });
    expect(latest.ready).toBe(true);
    expect(latest.options).toEqual(options);
  } finally { act(() => tree.unmount()); }
});

test('a failed draft groups-only scan surfaces an error without leaking into the full pass', async () => {
  const log = jest.spyOn(debugLog, 'error').mockImplementation(() => undefined);
  mockPrepare.mockRejectedValueOnce(new Error('Draft scan failed'));
  const groups = [{ g: { title: 'Rate type', key: 'rateTypes', field: 'rate_type' }, options: ['FIXED'] }];
  const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, groups, providers: ['Bank'] } as SearchFilterOptions;
  function Draft({ pending }: { pending: boolean }) {
    latest = useSearchFilterOptions(rows, undefined, 'Mortgage', 0, true, pending);
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Draft pending />); });
  try {
    await act(async () => { mockNavigationJobs[0].run(); });
    expect(latest.ready).toBe(false);
    expect(latest.error).toBe('Filter · Unavailable');
    expect(log).toHaveBeenCalledWith('searchFilterOptions', 'Draft scan failed');
    mockPrepare.mockResolvedValueOnce(options);
    act(() => tree.update(<Draft pending={false} />));
    expect(latest.error).toBeNull();
    await act(async () => { mockNavigationJobs[1].run(); });
    expect(latest.ready).toBe(true);
    expect(latest.options).toEqual(options);
    expect(latest.error).toBeNull();
  } finally { act(() => tree.unmount()); log.mockRestore(); }
});

test('a failed preparation becomes a terminal error and can retry without a route change', async () => {
  const log = jest.spyOn(debugLog, 'error').mockImplementation(() => undefined);
  mockPrepare.mockRejectedValueOnce(new Error('Facet preparation failed'));
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    await act(async () => { mockNavigationJobs[0].run(); });
    expect(latest.ready).toBe(false);
    expect(latest.error).toBe('Filter · Unavailable');
    expect(log).toHaveBeenCalledWith('searchFilterOptions', 'Facet preparation failed');
    expect(latest.options).toBe(EMPTY_SEARCH_FILTER_OPTIONS);
    const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Macquarie'] };
    mockPrepare.mockResolvedValueOnce(options);
    act(() => latest.retry());
    expect(latest.error).toBeNull();
    await act(async () => { mockNavigationJobs[1].run(); });
    expect(latest).toEqual({ ready: true, options, error: null, retry: expect.any(Function) });
  } finally { act(() => tree.unmount()); log.mockRestore(); }
});


test('completed facets survive a route remount and do not repeat the catalogue preparation', async () => {
  const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Macquarie'] };
  mockPrepare.mockResolvedValue(options);
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { mockNavigationJobs[0].run(); });
  expect(latest.ready).toBe(true);
  act(() => tree.unmount());
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.ready).toBe(true);
    expect(latest.options).toBe(options);
    expect(mockPrepare).toHaveBeenCalledTimes(1);
    expect(mockNavigationJobs).toHaveLength(1);
    act(() => latest.retry());
    expect(latest.ready).toBe(false);
    expect(mockNavigationJobs).toHaveLength(2);
  } finally { act(() => tree.unmount()); }
});


test('a changed eligibility owner invalidates retained options and suspended work before parent revision commits', async () => {
  const options = { ...EMPTY_SEARCH_FILTER_OPTIONS, providers: ['Macquarie'] };
  mockPrepare.mockResolvedValueOnce(options);
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { mockNavigationJobs[0].run(); });
  expect(latest.ready).toBe(true);
  act(() => tree.unmount());
  installMandatoryEligibility(selectMandatoryEligibility(null, null, null));
  const pending = pendingPreparation(); mockPrepare.mockReturnValueOnce(pending.promise);
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.ready).toBe(false);
    act(() => mockNavigationJobs[1].run());
    const control = mockPrepare.mock.calls[1][3];
    installMandatoryEligibility(selectMandatoryEligibility(null, null, null));
    expect(control.cancelled()).toBe(true);
    await act(async () => { pending.resolve(options); await pending.promise; });
    expect(latest.ready).toBe(false);
  } finally { act(() => tree.unmount()); }
});
