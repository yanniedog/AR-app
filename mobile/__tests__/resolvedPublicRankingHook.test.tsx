import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import { selectMandatoryEligibility } from '../src/data/mandatoryEligibility';
import * as mortgageComparison from '../src/data/mortgageComparison';
import { sortRows } from '../src/data/selectors';
import { clearReusablePublicPricing, useResolvedPublicRankingRows, type LeadingScopeRequest } from '../src/hooks/useResolvedPublicRankingRows';
import { AS_OF, catalogue, product, programme, row } from '../testUtils/publicRateJourney';
import sample from '../assets/sample/core.json';
import type { CorePayload, RateRow } from '../src/types';
import type { RateConditionContext } from '../src/data/rateConditions';

beforeEach(() => {
  clearReusablePublicPricing();
  jest.useFakeTimers();
  jest.setSystemTime(new Date(AS_OF));
  installMandatoryEligibility(selectMandatoryEligibility(null, null, null));
});

test('a remounted section reuses exact completed pricing and rejects changed context, source and gate owners', async () => {
  const source = Array.from({ length: 128 }, () => ({ ...row }));
  const view = catalogue(), scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ input = source, context = 'original' }: { input?: typeof source; context?: string }) {
    latest = useResolvedPublicRankingRows({ candidates: input, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      rowScenario: () => scenario, resolutionContextKey: context, focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(latest.ready).toBe(true);
  const original = latest.resolution;
  act(() => tree.unmount());
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.ready).toBe(true);
    expect(latest.resolution).toBe(original);
    expect(latest.work.pricingSnapshotReused).toBe(true);
    expect(latest.work.workerStarts).toBe(0);
    act(() => tree.update(<Probe context="changed assumptions" />));
    expect(latest.ready).toBe(false);
    act(() => tree.update(<Probe input={source.slice()} />));
    expect(latest.ready).toBe(false);
    installMandatoryEligibility(selectMandatoryEligibility(null, null, null));
    act(() => tree.update(<Probe />));
    expect(latest.ready).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('remounted pricing cannot revive an expired retained quote after clock rollback', async () => {
  const expiry = Date.parse(AS_OF) + 2000;
  const source = Array.from({ length: 128 }, () => ({ ...row }));
  const view = catalogue([programme({ effectiveTo: new Date(expiry).toISOString() })]), scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(128);
  act(() => tree.unmount());
  jest.setSystemTime(expiry);
  act(() => { tree = TestRenderer.create(<Probe />); });
  expect(latest.ready).toBe(false);
  act(() => tree.unmount());
  jest.setSystemTime(new Date(AS_OF));
  act(() => { tree = TestRenderer.create(<Probe />); });
  try { expect(latest.ready).toBe(false); expect(latest.work.pricingSnapshotReused).toBe(false); }
  finally { act(() => tree.unmount()); }
});

test('a gate change while a worker is suspended restarts after the later React render', async () => {
  const host = globalThis as typeof globalThis & { nativeRuntimeScheduler?: { unstable_NormalPriority: number; unstable_scheduleCallback: (priority: number, callback: () => null) => unknown } };
  const previous = host.nativeRuntimeScheduler;
  const callbacks: (() => null)[] = [];
  host.nativeRuntimeScheduler = { unstable_NormalPriority: 3, unstable_scheduleCallback: (_priority, callback) => { callbacks.push(callback); return callbacks.length; } };
  const source = Array.from({ length: 128 }, () => ({ ...row })), view = catalogue(), scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  try {
    act(() => { tree = TestRenderer.create(<Probe />); });
    await act(async () => { await jest.advanceTimersByTimeAsync(49); });
    for (let i = 0; latest.work.pricingStage !== 'resolution' && i < 20; i++) {
      const resume = callbacks.shift(); expect(resume).toBeDefined();
      await act(async () => { resume!(); });
    }
    expect(latest.work.pricingStage).toBe('resolution');
    // The external admission store updates before React commits its subscriber
    // render. Allow the old worker to see that change and terminate first.
    installMandatoryEligibility(selectMandatoryEligibility(null, null, null));
    await act(async () => { await jest.advanceTimersByTimeAsync(100); });
    expect(latest.ready).toBe(false);
    act(() => tree.update(<Probe />));
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true);
    expect(latest.resolution.rows).toHaveLength(128);
    expect(latest.work.workerStarts).toBe(2);
  } finally {
    act(() => tree.unmount());
    if (previous) host.nativeRuntimeScheduler = previous; else delete host.nativeRuntimeScheduler;
  }
});

test.each(['Savings', 'TD'] as const)('published %s rows need no pricing worker without a public catalogue', section => {
  const source = Array.from({ length: 6500 }, () => row);
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() {
    latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: view, section,
      sectionScenario: scenario, rowScenario: () => scenario, focused: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.ready).toBe(true);
    expect(latest.resolution.rows).toBe(source);
    expect(latest.work.workerStarts).toBe(0);
  } finally { act(() => tree.unmount()); }
});

test.each(['outputs', 'source owner'] as const)('oversized pricing %s still displays but is not retained across remounts', async kind => {
  const source = Array.from({ length: kind === 'outputs' ? 17_000 : 128 }, () => row);
  const core = { ...sample, sections: { ...sample.sections, Mortgage: { ...sample.sections.Mortgage,
    rates: Array.from({ length: 50_001 }, () => row) } } } as unknown as CorePayload;
  const context: RateConditionContext | undefined = kind === 'source owner'
    ? { core, details: null, manifest: null, coreIntegrity: null } : undefined;
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      mortgageContext: context, rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(source.length);
  act(() => tree.unmount());
  act(() => { tree = TestRenderer.create(<Probe />); });
  try { expect(latest.ready).toBe(false); expect(latest.work.pricingSnapshotReused).toBe(false); }
  finally { act(() => tree.unmount()); }
});

test('published Mortgage repayment edits reuse only the completed comparison before result filtering', async () => {
  const source = Array.from({ length: 256 }, (_, i) => ({ ...row, lvr_tier: 'lvr_60-80%',
    repayment_type: i % 2 ? 'INTEREST_ONLY' : 'PRINCIPAL_AND_INTEREST' }));
  const view = { ...catalogue(), status: 'unavailable' as const };
  const core = { ...sample, sections: { ...sample.sections, Mortgage: { ...sample.sections.Mortgage, rates: source } } } as unknown as CorePayload;
  const context: RateConditionContext = { core, details: null, manifest: null, coreIntegrity: null };
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ repayment, lvr = '70', balance }: { repayment: string; lvr?: string; balance?: string }) {
    const scenario = { repayment, balance };
    latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      mortgageContext: context, mortgageInputs: { loanAmount: '', lvr }, applyMortgageScope: true,
      rowScenario: () => scenario, resolutionContextKey: repayment, focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe repayment="PRINCIPAL_AND_INTEREST" />); });
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(10_000); });
    expect(latest.ready).toBe(true);
    const original = latest.mortgageScope;
    expect(original.rows).toEqual(source);
    act(() => tree.update(<Probe repayment="INTEREST_ONLY" />));
    expect(latest.ready).toBe(true);
    expect(latest.mortgageScope).toBe(original);
    act(() => tree.update(<Probe repayment="INTEREST_ONLY" lvr="85" />));
    expect(latest.ready).toBe(false);
    act(() => tree.update(<Probe repayment="INTEREST_ONLY" lvr="70" />));
    expect(latest.ready).toBe(true);
    expect(latest.mortgageScope).toBe(original);
    act(() => tree.update(<Probe repayment="INTEREST_ONLY" lvr="70" balance="500" />));
    expect(latest.ready).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('a full published mortgage book shares unchanged candidates and ranking so scoped work survives remounts', async () => {
  const source = Array.from({ length: 24_868 }, (_, i) => ({ ...row, lvr_tier: i % 2 ? 'lvr_60-80%' : 'lvr_0-60%' }));
  const core = { ...sample, sections: { ...sample.sections, Mortgage: { ...sample.sections.Mortgage, rates: source } } } as unknown as CorePayload;
  const context: RateConditionContext = { core, details: null, manifest: null, coreIntegrity: null };
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ input = source }: { input?: typeof source }) {
    latest = useResolvedPublicRankingRows({ sourceRows: input, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      mortgageContext: context, mortgageInputs: { loanAmount: '', lvr: '70' }, applyMortgageScope: true,
      rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(10_000); });
  expect(latest.ready).toBe(true);
  expect(latest.candidates).toBe(source);
  expect(latest.resolution.rows).toBe(source);
  expect(latest.mortgageScope.rows).toHaveLength(source.length / 2);
  expect(latest.resolution.complete).toBe(false);
  const original = latest.mortgageScope;
  act(() => tree.unmount());
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.ready).toBe(true);
    expect(latest.mortgageScope).toBe(original);
    expect(latest.work.workerStarts).toBe(0);
    expect(latest.work.pricingSnapshotReused).toBe(true);
    act(() => tree.update(<Probe input={source.slice()} />));
    expect(latest.ready).toBe(false);
  } finally { act(() => tree.unmount()); }
});

test('three warm requests share a 16,728-row publication without evicting each other', async () => {
  const source = Array.from({ length: 128 }, () => row);
  const core = { ...sample, sections: { ...sample.sections, Mortgage: { ...sample.sections.Mortgage,
    rates: Array.from({ length: 16_728 }, () => row) } } } as unknown as CorePayload;
  const context: RateConditionContext = { core, details: null, manifest: null, coreIntegrity: null };
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ query }: { query: string }) {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      mortgageContext: context, rowScenario: () => scenario, resolutionContextKey: query, focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  const originals = new Map<string, typeof latest.resolution>();
  for (const query of ['first', 'second', 'third']) {
    act(() => { tree = TestRenderer.create(<Probe query={query} />); });
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true);
    originals.set(query, latest.resolution);
    act(() => tree.unmount());
  }
  for (const [query, original] of originals) {
    act(() => { tree = TestRenderer.create(<Probe query={query} />); });
    try {
      expect(latest.ready).toBe(true);
      expect(latest.resolution).toBe(original);
      expect(latest.work.workerStarts).toBe(0);
      expect(latest.work.pricingSnapshotReused).toBe(true);
    } finally { act(() => tree.unmount()); }
  }
});

test('aggregate pricing retention evicts the oldest source and row copies before the entry limit', async () => {
  const sources = Array.from({ length: 2 }, () => Array.from({ length: 9_000 }, () => row));
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ source }: { source: typeof sources[number] }) {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  for (const source of sources) {
    act(() => { tree = TestRenderer.create(<Probe source={source} />); });
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(source.length);
    act(() => tree.unmount());
  }
  act(() => { tree = TestRenderer.create(<Probe source={sources[1]} />); });
  expect(latest.ready).toBe(true); expect(latest.work.pricingSnapshotReused).toBe(true);
  act(() => tree.unmount());
  act(() => { tree = TestRenderer.create(<Probe source={sources[0]} />); });
  try { expect(latest.ready).toBe(false); expect(latest.work.pricingSnapshotReused).toBe(false); }
  finally { act(() => tree.unmount()); }
});
afterEach(() => {
  jest.useRealTimers();
});

test('a large public catalogue does not expand during the Rates render', () => {
  const products = Array.from({ length: 60 }, (_, index) => ({
    ...product,
    productId: `p-${index}`,
    productKey: `k-${index}`,
    programmeIds: [`prog-${index}`],
    section: 'Savings' as const,
  }));
  const view = catalogue([], products.map(item => ({ ...item })));
  let ready = true;
  let count = -1;
  function Probe() {
    const result = useResolvedPublicRankingRows({
      sourceRows: [{ ...row, product_key: 'k-0', category: 'TRANS_AND_SAVINGS_ACCOUNTS' }],
      catalogue: view,
      section: 'Savings',
      sectionScenario: {},
      rowScenario: () => ({}),
      focused: true,
      interactive: true,
      revision: 1,
    });
    ready = result.ready;
    count = result.candidates.length;
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  expect(ready).toBe(false);
  expect(count).toBe(0);
  act(() => { tree.unmount(); });
});

test('a small public catalogue still resolves during render', () => {
  const view = catalogue([programme({ section: 'Savings' })], [{ ...product, section: 'Savings' }]);
  let ready = false;
  function Probe() {
    const result = useResolvedPublicRankingRows({
      sourceRows: [{ ...row, category: 'TRANS_AND_SAVINGS_ACCOUNTS' }],
      catalogue: view,
      section: 'Savings',
      sectionScenario: {},
      rowScenario: () => ({}),
      focused: true,
      interactive: true,
      revision: 1,
    });
    ready = result.ready;
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  expect(ready).toBe(true);
  act(() => { tree.unmount(); });
});

test('large pricing converges after repeated renders and interrupted navigation', async () => {
  const products = Array.from({ length: 1200 }, (_, index) => ({ ...product,
    productId: `p-${index}`, productKey: `k-${index}`, programmeIds: [`prog-${index}`], section: 'Savings' as const }));
  const programmes = products.map((item, index) => programme({ productId: item.productId,
    programmeId: `prog-${index}`, offerId: `offer-${index}`, section: 'Savings',
    components: programme().components.map(component => ({ ...component, scopeId: `offer-${index}` })) }));
  const view = catalogue(programmes, products);
  const source = products.map(item => ({ ...row, product_key: item.productKey,
    category: 'TRANS_AND_SAVINGS_ACCOUNTS' }));
  const scenario = {};
  let latest: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ focused, revision }: { focused: boolean; revision: number }) {
    latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: view, section: 'Savings',
      sectionScenario: scenario, rowScenario: () => scenario, focused, interactive: true, revision });
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe focused revision={1} />); });
  expect(latest!.ready).toBe(false);
  act(() => { tree.update(<Probe focused={false} revision={2} />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(latest!.ready).toBe(false);
  act(() => { tree.update(<Probe focused revision={3} />); });
  act(() => { tree.update(<Probe focused revision={4} />); });
  await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
  expect(latest!.ready).toBe(true);
  expect(latest!.candidates).toHaveLength(1200);
  expect(latest!.resolution.rows).toHaveLength(1200);
  expect(latest!.resolution.unresolved).toBe(0);
  const warm = latest!.resolution;
  act(() => { tree.update(<Probe focused revision={4} />); });
  expect(latest!.ready).toBe(true);
  expect(latest!.resolution).toBe(warm);
  act(() => { tree.unmount(); });
}, 30000);


test('an asynchronous pricing error is terminal and retry can produce usable rows', async () => {
  const source = Array.from({ length: 128 }, () => ({ ...row }));
  const view = catalogue(); const scenario = {};
  let fail = true;
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() {
    latest = useResolvedPublicRankingRows({ candidates: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      rowScenario: () => { if (fail) throw new Error('Pricing test failure'); return scenario; }, focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.error).toBe('Pricing test failure');
    expect(latest.ready).toBe(false);
    fail = false; act(() => latest.retry());
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.error).toBeNull(); expect(latest.ready).toBe(true);
    expect(latest.resolution.rows).toHaveLength(128);
  } finally { act(() => tree.unmount()); }
});

test.each(['candidates', 'resolution', 'scope'] as const)('generation replacement while %s is suspended restarts and publishes the current request', async stage => {
  const host = globalThis as typeof globalThis & { nativeRuntimeScheduler?: { unstable_NormalPriority: number; unstable_scheduleCallback: (priority: number, callback: () => null) => unknown } };
  const previous = host.nativeRuntimeScheduler;
  const callbacks: (() => null)[] = [];
  host.nativeRuntimeScheduler = { unstable_NormalPriority: 3, unstable_scheduleCallback: (_priority, callback) => { callbacks.push(callback); return callbacks.length; } };
  const source = Array.from({ length: 128 }, () => ({ ...row })), view = catalogue();
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ version }: { version: number }) {
    const book = React.useMemo(() => ({ ...view, generationId: `generation-${version}` }), [version]);
    const inputs = React.useMemo(() => ({ loanAmount: version === 1 ? '500000' : '600000', lvr: '75' }), [version]);
    const scenario = React.useMemo(() => ({ amount: inputs.loanAmount, lvr: '0.75', purpose: 'OWNER_OCCUPIED', repayment: 'PRINCIPAL_AND_INTEREST' }), [inputs]);
    latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: book, section: 'Mortgage',
      sectionScenario: scenario, rowScenario: () => scenario, mortgageInputs: inputs, applyMortgageScope: true,
      focused: true, interactive: true, revision: version });
    return null;
  }
  let tree!: ReactTestRenderer;
  try {
    act(() => { tree = TestRenderer.create(<Probe version={1} />); });
    await act(async () => { await jest.advanceTimersByTimeAsync(49); });
    for (let step = 0; latest.work.pricingStage !== stage && step < 20; step++) {
      const resume = callbacks.shift(); expect(resume).toBeDefined();
      await act(async () => { resume!(); });
    }
    expect(latest.work.pricingStage).toBe(stage);
    expect(latest.ready).toBe(false);
    act(() => tree.update(<Probe version={2} />));
    // The old callback remains abandoned. Acknowledgement fallbacks must let
    // the current generation finish without publishing the old request.
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true); expect(latest.error).toBeNull();
    expect(latest.work.workerRestarts).toBeGreaterThanOrEqual(1);
    expect(latest.work.pricingRequestRevision).toBe(2);
    expect(latest.mortgageScope.rows.length).toBeGreaterThan(0);
    const published = latest.resolution;
    await act(async () => { callbacks.forEach(resume => resume()); });
    expect(latest.ready).toBe(true); expect(latest.resolution).toBe(published);
  } finally { act(() => tree?.unmount()); if (previous) host.nativeRuntimeScheduler = previous; else delete host.nativeRuntimeScheduler; }
});

test('a same-day freshness boundary invalidates cached section prices on rerender', () => {
  jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  const view = catalogue([programme({ freshness: { state: 'current', checkedAt: '2026-10-24T12:00:00Z', lastSuccessAt: '2026-10-24T12:00:00Z', reasonCodes: [] } })]);
  const rows = [row], scenario = {}; let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() { latest = useResolvedPublicRankingRows({ sourceRows: rows, catalogue: view, section: 'Mortgage', sectionScenario: scenario, rowScenario: () => scenario, focused: true, revision: 1 }); return null; }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.resolution.rows).toHaveLength(1);
    jest.setSystemTime(new Date('2026-10-26T12:00:00.001Z'));
    act(() => tree.update(<Probe />));
    expect(latest.resolution.rows).toHaveLength(0);
  } finally { act(() => tree.unmount()); }
});

test.each(['freshness', 'effective-end', 'effective-start'] as const)('idle pricing wakes at the exact %s boundary', async kind => {
  jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  const p = programme({ freshness: { state: 'current', checkedAt: kind === 'freshness' ? '2026-10-24T12:00:00Z' : '2026-10-26T11:00:00Z', lastSuccessAt: kind === 'freshness' ? '2026-10-24T12:00:00Z' : '2026-10-26T11:00:00Z', reasonCodes: [] },
    ...(kind === 'effective-end' ? { effectiveTo: '2026-10-26T12:00:00Z' } : kind === 'effective-start' ? { effectiveFrom: '2026-10-26T12:00:00Z' } : {}) });
  const view = catalogue([p]), rows = [row], scenario = {}; let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() { latest = useResolvedPublicRankingRows({ sourceRows: rows, catalogue: view, section: 'Mortgage', sectionScenario: scenario, rowScenario: () => scenario, focused: true, revision: 1 }); return null; }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    expect(latest.resolution.rows).toHaveLength(kind === 'effective-start' ? 0 : 1);
    await act(async () => { await jest.advanceTimersByTimeAsync(61_002); });
    expect(latest.ready).toBe(true);
    expect(latest.resolution.rows).toHaveLength(kind === 'effective-start' ? 1 : 0);
  } finally { act(() => tree.unmount()); }
});

test('a large suspended pricing pass cannot publish stale rows across its freshness boundary', async () => {
  jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  const host = globalThis as typeof globalThis & { nativeRuntimeScheduler?: { unstable_NormalPriority: number; unstable_scheduleCallback: (priority: number, callback: () => null) => unknown } };
  const previousScheduler = host.nativeRuntimeScheduler;
  const callbacks: (() => null)[] = [];
  host.nativeRuntimeScheduler = { unstable_NormalPriority: 3, unstable_scheduleCallback: (_priority, callback) => { callbacks.push(callback); return callbacks.length; } };
  const expiry = Date.parse('2026-10-26T12:00:00.001Z');
  const p = programme({ freshness: { state: 'current', checkedAt: '2026-10-24T12:00:00Z', lastSuccessAt: '2026-10-24T12:00:00Z', reasonCodes: [] } });
  const view = catalogue([p]), rows = Array.from({ length: 128 }, () => ({ ...row })), scenario = {};
  const observed: { at: number; ready: boolean; rows: number }[] = []; let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() { latest = useResolvedPublicRankingRows({ candidates: rows, catalogue: view, section: 'Mortgage', sectionScenario: scenario, rowScenario: () => scenario, focused: true, interactive: true, revision: 1 }); observed.push({ at: Date.now(), ready: latest.ready, rows: latest.resolution.rows.length }); return null; }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(49); });
    for (let step = 0; latest.work.pricingStage !== 'resolution' && step < 10; step++) {
      const resume = callbacks.shift(); expect(resume).toBeDefined();
      await act(async () => { resume!(); });
    }
    expect(latest.work.pricingStage).toBe('resolution');
    jest.setSystemTime(new Date(expiry));
    for (let step = 0; step < 20; step++) {
      await act(async () => { await jest.advanceTimersByTimeAsync(100); });
      if (Date.now() >= expiry && latest.ready) break;
    }
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(0);
    expect(latest.work.workerRestarts).toBeGreaterThanOrEqual(1);
    expect(observed.filter(value => value.at >= expiry && value.ready).every(value => value.rows === 0)).toBe(true);
  } finally { act(() => tree.unmount()); if (previousScheduler) host.nativeRuntimeScheduler = previousScheduler; else delete host.nativeRuntimeScheduler; }
});

test('exact completed 650000/72 request is immediate, but changed callback context and catalogue owner invalidate it', async () => {
  const products = Array.from({ length: 96 }, (_, n) => ({ ...product, productId: `cache-p-${n}`, productKey: `cache-k-${n}`, programmeIds: [`cache-prog-${n}`] }));
  const programmes = products.map((p, n) => programme({ productId: p.productId, programmeId: `cache-prog-${n}`, offerId: `cache-offer-${n}`,
    conditions: [{ conditionId: 'amount', field: 'amount', operator: 'eq', value: '650000', evidenceIds: [] },
      { conditionId: 'lvr', field: 'lvr', operator: 'bounds', maximum: '0.8', evidenceIds: [] }],
    components: programme().components.map(c => ({ ...c, scopeId: `cache-offer-${n}` })) }));
  const source = products.map(p => ({ ...row, product_key: p.productKey }));
  const view = catalogue(programmes, products), sectionScenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ amount, lvr = '0.72', selected = view }: { amount: string; lvr?: string; selected?: typeof view }) {
    latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: selected, section: 'Mortgage', sectionScenario,
      rowScenario: () => ({ amount, lvr }), resolutionContextKey: JSON.stringify([amount, lvr]), focused: true, interactive: true, revision: 1 });
    return null;
  }
  let tree!: ReactTestRenderer;
  try {
    act(() => { tree = TestRenderer.create(<Probe amount="650000" />); });
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(96);
    const originalRows = latest.resolution.rows;
    act(() => tree.update(<Probe amount="650001" />));
    expect(latest.ready).toBe(false);
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.resolution.rows).toHaveLength(0);
    act(() => tree.update(<Probe amount="650000" />));
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toBe(originalRows);
    expect(latest.work.pricingSnapshotReused).toBe(true);
    act(() => tree.update(<Probe amount="650000" lvr="0.9" />));
    expect(latest.ready).toBe(false);
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.resolution.rows).toHaveLength(0);
    const corrected = catalogue(programmes.map(p => ({ ...p, components: p.components.map(c => ({ ...c, value: '0.02' })) })), products);
    act(() => tree.update(<Probe amount="650000" selected={corrected} />));
    expect(latest.ready).toBe(false);
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.resolution.rows.every(r => r.rate === '0.02')).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test.each([1, 32])('a generated sibling cannot hide the expiry of a source-bound programme (%i source rows)', async count => {
  jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  const freshness = { state: 'current' as const, checkedAt: '2026-10-26T11:00:00Z', lastSuccessAt: '2026-10-26T11:00:00Z', reasonCodes: [] };
  const base = programme({ freshness, effectiveTo: '2026-10-26T12:00:00Z' });
  const sibling = programme({ freshness, programmeId: 'sibling', offerId: 'sibling', effectiveTo: '2026-10-26T12:30:00Z',
    sourceBindings: [{ rateIndex: 1, pointer: '/lendingRates/1' }], components: [{ ...base.components[0], value: '0.07', scopeId: 'sibling' }] });
  const view = catalogue([base, sibling], [{ ...product, programmeIds: [base.programmeId, sibling.programmeId] }]);
  const rows = Array.from({ length: count }, () => ({ ...row })), scenario = {};
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe() { latest = useResolvedPublicRankingRows({ sourceRows: rows, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
    rowScenario: () => scenario, focused: true, revision: 1 }); return null; }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(2000); });
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(2);
    await act(async () => { await jest.advanceTimersByTimeAsync(61_002); });
    expect(latest.ready).toBe(true); expect(latest.resolution.rows.map(value => value.public_offer_id)).toEqual(['sibling']);
  } finally { act(() => tree.unmount()); }
});

test('shard hydration retains warm programme quotes and revalidates corrected content in the new snapshot', async () => {
  const products = Array.from({ length: 96 }, (_, n) => ({ ...product, productId: `warm-p-${n}`, productKey: `warm-k-${n}`, programmeIds: [`warm-prog-${n}`] }));
  const programmes = products.map((p, n) => programme({ productId: p.productId, programmeId: `warm-prog-${n}`, offerId: `warm-offer-${n}`,
    components: programme().components.map(c => ({ ...c, source: { ...c.source }, scopeId: `warm-offer-${n}` })) }));
  const source = products.map(p => ({ ...row, product_key: p.productKey })), scenario = {};
  let loaded = programmes.slice(0, 48);
  const initial = { ...catalogue(programmes, products), allLoaded: false, getProgrammes: (id: string) => loaded.filter(p => p.productId === id) };
  let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
  function Probe({ view = initial }: { view?: typeof initial }) { latest = useResolvedPublicRankingRows({ sourceRows: source, catalogue: view,
    section: 'Mortgage', sectionScenario: scenario, rowScenario: () => scenario, focused: true, revision: 1 }); return null; }
  let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.resolution.rows).toHaveLength(48);
    programmes[0].components[0].value = '0.03'; programmes[0].components[0].source.rawValue = '0.03';
    loaded = programmes;
    act(() => tree.update(<Probe view={{ ...initial, allLoaded: true }} />));
    await act(async () => { await jest.advanceTimersByTimeAsync(1000); });
    expect(latest.ready).toBe(true); expect(latest.resolution.rows).toHaveLength(96);
    expect(latest.resolution.rows.find(value => value.product_key === products[0].productKey)?.rate).toBe('0.03');
    expect(latest.work.pricingIndexHits).toBeGreaterThanOrEqual(47);
  } finally { act(() => tree.unmount()); }
});

describe('leading scope', () => {
  const lead: LeadingScopeRequest = { limit: 60, sortKey: 'rate', metric: 'base', mortgageMetric: 'headline' };
  const source = Array.from({ length: 3_000 }, (_, i) => ({ ...row, product_key: `k${i}`, product_name: `Loan ${i}`,
    rate: String(0.05 + ((i * 7919) % 3000) / 100_000), lvr_tier: i % 2 ? 'lvr_60-80%' : 'lvr_0-60%' }));
  const core = { ...sample, sections: { ...sample.sections, Mortgage: { ...sample.sections.Mortgage, rates: source } } } as unknown as CorePayload;
  const context: RateConditionContext = { core, details: null, manifest: null, coreIntegrity: null };
  const view = { ...catalogue(), status: 'unavailable' as const }, scenario = {};
  const renders: ReturnType<typeof useResolvedPublicRankingRows>[] = [];
  function Probe({ leadingScope = lead, lvr = '70', focused = true }: {
    leadingScope?: LeadingScopeRequest | null; lvr?: string; focused?: boolean;
  }) {
    const inputs = React.useMemo(() => ({ loanAmount: '', lvr }), [lvr]);
    const value = useResolvedPublicRankingRows({ sourceRows: source, catalogue: view, section: 'Mortgage', sectionScenario: scenario,
      mortgageContext: context, mortgageInputs: inputs, applyMortgageScope: true, leadingScope,
      rowScenario: () => scenario, resolutionContextKey: '{}', focused, interactive: true, revision: 1 });
    renders.push(value);
    return null;
  }
  const settle = async (until: () => boolean) => {
    for (let step = 0; step < 300 && !until(); step++) await act(async () => { await jest.advanceTimersByTimeAsync(10); });
  };
  // Hold the result of every full-book scope call (more rows than the prefix limit) until released.
  let gates: (() => void)[] = [];
  const releaseAll = () => { const open = gates; gates = []; open.forEach(resolve => resolve()); };
  beforeEach(() => {
    renders.length = 0; gates = [];
    const real = mortgageComparison.mortgageComparisonRowsCooperatively;
    jest.spyOn(mortgageComparison, 'mortgageComparisonRowsCooperatively').mockImplementation(async (...args) => {
      // One call prepares the prefix and the full book: let it publish the prefix, then hold the full selection.
      const scope = await real(...args);
      if (args[0].length > lead.limit) await new Promise<void>(resolve => { gates.push(resolve); });
      return scope;
    });
  });
  afterEach(() => { jest.restoreAllMocks(); });

  test('publishes a verified ranked prefix before the full scope, then the full scope keeps the same leaders', async () => {
    let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
    try {
      await settle(() => renders.some(value => value.leadingScope != null));
      const early = renders.find(value => !value.ready && value.leadingScope != null);
      expect(early).toBeDefined();
      expect(early!.work.pricingStage).toBe('scope');
      expect(early!.candidates).toHaveLength(0);
      expect(early!.resolution.rows).toHaveLength(0);
      expect(early!.pendingFilterRows).toBe(source);
      expect(early!.pendingFilterRows).toHaveLength(3_000);
      expect(early!.leadingCandidates).toHaveLength(source.length);
      act(() => releaseAll());
      await settle(() => renders.some(value => value.ready));
      const final = renders[renders.length - 1];
      expect(final.ready).toBe(true);
      // The prefix stays available after the full scope so the caller can keep showing it until its own results land.
      expect(final.leadingScope).toBe(early!.leadingScope);
      expect(early!.leadingCandidates).toBe(final.candidates);
      expect(final.resolution.rows).toBe(early!.pendingFilterRows);
      expect(final.pendingFilterRows).toBeNull();
      expect(early!.leadingScope!.rows.length).toBeLessThanOrEqual(lead.limit);
      for (const item of early!.leadingScope!.rows) expect(final.mortgageScope.rows).toContain(item);
      const page = (rows: RateRow[]) => sortRows(rows, 'rate', 'Mortgage', 'base', 'headline').slice(0, 25);
      expect(page(early!.leadingScope!.rows)).toEqual(page(final.mortgageScope.rows));
      expect(final.mortgageScope.rows).toHaveLength(source.length / 2);
    } finally { act(() => tree.unmount()); }
  });

  test('leaving the screen removes draft groups even if the old comparison completes', async () => {
    let tree!: ReactTestRenderer;
    act(() => { tree = TestRenderer.create(<Probe leadingScope={null} />); });
    try {
      await settle(() => gates.length > 0);
      expect(renders.at(-1)?.pendingFilterRows).toBe(source);
      act(() => tree.update(<Probe leadingScope={null} focused={false} />));
      expect(renders.at(-1)?.pendingFilterRows).toBeNull();
      await act(async () => { releaseAll(); await jest.advanceTimersByTimeAsync(100); });
      expect(renders.at(-1)?.pendingFilterRows).toBeNull();
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
  });

  test('changing LVR removes draft groups before the replacement comparison', async () => {
    let tree!: ReactTestRenderer;
    act(() => { tree = TestRenderer.create(<Probe leadingScope={null} />); });
    try {
      await settle(() => gates.length > 0);
      expect(renders.at(-1)?.pendingFilterRows).toBe(source);
      expect(renders.at(-1)?.ready).toBe(false);
      act(() => tree.update(<Probe leadingScope={null} lvr="60" />));
      expect(renders.at(-1)?.pendingFilterRows).toBeNull();
      expect(renders.at(-1)?.resolution.rows).toEqual([]);
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
  });

  test('never publishes a prefix without a request, and each limit or sort change hides it on its own', async () => {
    let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe leadingScope={null} />); });
    try {
      await settle(() => gates.length > 0);
      expect(renders.every(value => value.leadingScope === null)).toBe(true);
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
    renders.length = 0; clearReusablePublicPricing();
    act(() => { tree = TestRenderer.create(<Probe />); });
    try {
      await settle(() => renders.some(value => value.leadingScope != null));
      expect(renders[renders.length - 1].leadingScope).not.toBeNull();
      act(() => tree.update(<Probe leadingScope={{ ...lead, limit: 61 }} />));
      expect(renders[renders.length - 1].leadingScope).toBeNull();
      expect(renders[renders.length - 1].leadingCandidates).toBeNull();
      act(() => tree.update(<Probe />));
      expect(renders[renders.length - 1].leadingScope).not.toBeNull();
      act(() => tree.update(<Probe leadingScope={{ ...lead, sortKey: 'bank' }} />));
      expect(renders[renders.length - 1].leadingScope).toBeNull();
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
  });

  test('an input change discards the earlier prefix and the new request publishes its own before its full pass', async () => {
    let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Probe />); });
    try {
      await settle(() => renders.some(value => value.leadingScope != null));
      const stale = renders[renders.length - 1].leadingScope;
      expect(stale).not.toBeNull();
      act(() => tree.update(<Probe lvr="50" />));
      expect(renders[renders.length - 1].leadingScope).toBeNull();
      // Let the superseded full pass end; the new request then runs its own prefix first and holds its own full pass.
      act(() => releaseAll());
      await settle(() => renders[renders.length - 1].leadingScope != null && gates.length > 0);
      const fresh = renders[renders.length - 1];
      expect(fresh.ready).toBe(false);
      expect(fresh.leadingScope).not.toBe(stale);
      // At 50% the 0-60% tiers now apply, and 60-80% products stay available at that tier as an upper bound.
      expect(fresh.leadingScope!.rows.some(item => item.lvr_tier === 'lvr_0-60%')).toBe(true);
      act(() => releaseAll());
      await settle(() => renders[renders.length - 1].ready);
      const final = renders[renders.length - 1];
      expect(final.mortgageScope.rows).toHaveLength(source.length);
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
  });

  test('a prefix is dropped when its pricing validity ends before the full pass', async () => {
    const expiry = Date.parse(AS_OF) + 2000;
    const timed = catalogue([programme({ effectiveTo: new Date(expiry).toISOString() })]);
    const timedSource = source.map(item => ({ ...item, product_key: row.product_key }));
    let latest!: ReturnType<typeof useResolvedPublicRankingRows>;
    function Timed() {
      const inputs = React.useMemo(() => ({ loanAmount: '', lvr: '70' }), []);
      latest = useResolvedPublicRankingRows({ candidates: timedSource, catalogue: timed, section: 'Mortgage', sectionScenario: scenario,
        mortgageContext: context, mortgageInputs: inputs, applyMortgageScope: true, leadingScope: lead,
        rowScenario: () => scenario, resolutionContextKey: '{}', focused: true, interactive: true, revision: 1 });
      return null;
    }
    let tree!: ReactTestRenderer; act(() => { tree = TestRenderer.create(<Timed />); });
    try {
      await settle(() => latest.leadingScope != null);
      expect(latest.leadingScope).not.toBeNull();
      act(() => { jest.setSystemTime(expiry); });
      act(() => tree.update(<Timed />));
      expect(latest.leadingScope).toBeNull();
    } finally { act(() => { releaseAll(); tree.unmount(); }); }
  });
});
