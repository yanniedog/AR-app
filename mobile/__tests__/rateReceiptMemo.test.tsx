import React from 'react';
import { Share } from 'react-native';
import type { BalanceScopeEvidence } from '../src/data/balanceScopeEvidence';
import * as publicPricing from '../src/data/publicRateIntegration';
import type { PublicCatalogueView } from '../src/data/publicRateIntegration';
import { AS_OF, catalogue, programme, product as publicProduct, core as publicCore, row as publicRow } from '../testUtils/publicRateJourney';
import TestRenderer, { act } from 'react-test-renderer';
import RateReceiptScreen from '../app/rate-receipt';
import { makeHealthyCore } from '../__fixtures__/appHealth';
import * as selectors from '../src/data/selectors';
import * as receipt from '../src/data/rateReceipt';
import { EMPTY_USER_RATE_SCENARIO as mockScenario } from '../src/data/userRateScenario';
import { installMandatoryEligibility } from '../src/data/eligibilityGate';
import * as Clipboard from 'expo-clipboard';

type TestNode = { props: Record<string, any>; findByProps: (props: Record<string, unknown>) => TestNode;
  findByType: (type: string) => TestNode; findAllByType: (type: string) => TestNode[] };
type InspectableRenderer = ReturnType<typeof TestRenderer.create> & { root: TestNode };
let mockActiveScenario = mockScenario;
let mockCatalogueView: PublicCatalogueView | undefined;
let mockRevision = 0;
let mockParams = { key: 'mortgage-1', ri: '0' };
let mockState = { core: makeHealthyCore(), details: null, manifest: null, coreIntegrity: null,
  ensureDetails: jest.fn(async () => undefined) };
jest.mock('@react-navigation/native', () => ({ useIsFocused: () => true }));
jest.mock('../src/data/publicRateCatalogue', () => {
  const unavailable = { status: 'unavailable', allLoaded: true, products: [], references: [], getProduct: () => undefined, getProgrammes: () => [], loadAll: async () => {} };
  return { usePublicRateCatalogue: () => mockCatalogueView ?? unavailable };
});
jest.mock('expo-router', () => ({ Stack: { Screen: 'StackScreen' }, router: {}, useLocalSearchParams: () => mockParams }));
jest.mock('expo-clipboard', () => ({ setStringAsync: jest.fn() }));
jest.mock('../src/data/store', () => ({ useStore: (selector: (state: typeof mockState) => unknown) => selector(mockState) }));
jest.mock('../src/hooks/useSuitabilityRevision', () => ({ useSuitabilityRevision: () => mockRevision }));
jest.mock('../src/hooks/useUserRateScenario', () => ({ useUserRateScenario: () => ({ scenario: mockActiveScenario, storageStatus: 'ready' }) }));
jest.mock('../src/hooks/usePerformanceAuditReadiness', () => ({ usePerformanceAuditSurface: jest.fn() }));
jest.mock('../src/hooks/useAuditExternalLinks', () => ({ useAuditExternalLinks: jest.fn() }));
jest.mock('../src/components/ExternalLinkConfirmation', () => ({ useTrustedExternalUrl: () => ({ requestExternalUrl: jest.fn() }) }));
jest.mock('../src/components/icons/AppIcon', () => 'Icon');
jest.mock('../src/components/feedback', () => ({ EmptyState: 'EmptyState', ScreenSkeleton: 'ScreenSkeleton' }));
jest.mock('../src/components/product/ProductDetailParts', () => ({ SectionTitle: 'SectionTitle' }));
jest.mock('../src/components/scenario/PublicRateEvidence', () => ({ PublicRateEvidence: 'PublicRateEvidence' }));
jest.mock('../src/components/product/RateConditionsDisclosure', () => ({ RateConditionsDisclosure: 'RateConditionsDisclosure' }));
jest.mock('../src/components/Screen', () => ({ ScreenScrollView: 'ScreenScrollView' }));
jest.mock('../src/components/ui', () => ({ AppText: 'AppText', Button: 'Button', Card: 'Card', Disclosure: 'Disclosure', Divider: 'Divider', Row: 'Row' }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => ({ colors: { primary: 'blue', success: 'green' } }) }));

afterEach(() => {
  mockActiveScenario = mockScenario;
  mockCatalogueView = undefined;
  jest.useRealTimers();
  jest.restoreAllMocks();
  installMandatoryEligibility({ active: false, loading: false, rows: new WeakSet(), productKeys: new Set() });
});

test('comparable mortgage comparison rates reach the rendered brief and its copied text', () => {
  mockParams = { key: 'mortgage-1', ri: '0' };
  const core = makeHealthyCore();
  const selected = core.sections.Mortgage.rates[0];
  core.sections.Mortgage.rates.push({ ...selected, product_key: 'mortgage-comparable', provider: 'Comparable bank', product_name: 'Comparable home loan', rate: '0.05', comparison_rate: '0.0657', account_class: 'standard', lvr_tier: 'LVR_70_80' });
  mockState = { ...mockState, core };
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(tree.root.findAllByType('AppText').some(node => node.props.children === 'Comparison rate: 6.57%')).toBe(true);
    act(() => tree.root.findByProps({ title: 'Copy' }).props.onPress());
    expect(Clipboard.setStringAsync).toHaveBeenLastCalledWith(expect.stringContaining('Comparable bank: 5.00% · Comparison rate: 6.57% · Comparable home loan'));
    delete core.sections.Mortgage.rates[1].comparison_rate;
    mockState = { ...mockState, core: { ...core } };
    act(() => tree.update(<RateReceiptScreen />));
    expect(tree.root.findAllByType('AppText').some(node => node.props.children === 'Comparison rate: 6.57%')).toBe(false);
    act(() => tree.root.findByProps({ title: 'Copy' }).props.onPress());
    expect(Clipboard.setStringAsync).toHaveBeenLastCalledWith(expect.not.stringContaining('Comparison rate:'));
  } finally { act(() => tree.unmount()); }
});

test('layout and disclosure commits reuse receipt work, while core, product and eligibility changes invalidate it', () => {
  mockRevision = 0;
  mockParams = { key: 'mortgage-1', ri: '0' };
  mockState = { ...mockState, core: makeHealthyCore() };
  const find = jest.spyOn(selectors, 'findEligibleByKey');
  const buildReceipt = jest.spyOn(receipt, 'buildRateReceipt');
  const buildBrief = jest.spyOn(receipt, 'buildNegotiationBrief');
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(find).toHaveBeenCalledTimes(1);
    expect(buildReceipt).toHaveBeenCalledTimes(1);
    expect(buildBrief).toHaveBeenCalledTimes(1);
    act(() => tree.root.findByType('ScreenScrollView').props.onLayout());
    act(() => tree.root.findByProps({ title: 'Published evidence' }).props.onToggle());
    act(() => tree.update(<RateReceiptScreen />));
    expect(find).toHaveBeenCalledTimes(1);
    expect(buildReceipt).toHaveBeenCalledTimes(1);
    expect(buildBrief).toHaveBeenCalledTimes(1);

    mockState = { ...mockState, core: { ...mockState.core, run_date: '2026-10-12' } };
    act(() => tree.update(<RateReceiptScreen />));
    expect(buildReceipt).toHaveBeenCalledTimes(2);
    expect(buildBrief).toHaveBeenCalledTimes(2);
    expect(buildReceipt.mock.results[1].value.evidenceDate).toBe('2026-10-12');

    mockParams = { key: 'savings-2', ri: '0' };
    act(() => tree.update(<RateReceiptScreen />));
    expect(buildReceipt).toHaveBeenCalledTimes(3);
    expect(buildBrief).toHaveBeenCalledTimes(3);
    expect(buildReceipt.mock.results[2].value.productKey).toBe('savings-2');

    installMandatoryEligibility({ active: true, loading: false, rows: new WeakSet(), productKeys: new Set() });
    mockRevision++;
    act(() => tree.update(<RateReceiptScreen />));
    expect(find).toHaveBeenCalledTimes(4);
    expect(tree.root.findByProps({ title: 'Exact rate no longer available' })).toBeDefined();
    expect(buildBrief).toHaveBeenCalledTimes(3);
  } finally { act(() => tree.unmount()); }
});

test('ready public pricing keeps selected receipt and prepared brief stable across layout/disclosure, and invalidates a corrected edition', () => {
  jest.useFakeTimers(); jest.setSystemTime(new Date(AS_OF));
  mockActiveScenario = { ...mockScenario, mortgage: { ...mockScenario.mortgage, currentRate: '7' } };
  mockCatalogueView = catalogue(); mockParams = { key: publicRow.product_key, ri: '0' };
  mockState = { ...mockState, core: publicCore(), details: null, manifest: null };
  const buildReceipt = jest.spyOn(receipt, 'buildRateReceipt'), buildBrief = jest.spyOn(receipt, 'buildNegotiationBrief');
  let tree!: InspectableRenderer; act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(buildReceipt).toHaveBeenCalledTimes(1); expect(buildBrief).toHaveBeenCalledTimes(1);
    act(() => tree.root.findByType('ScreenScrollView').props.onLayout());
    act(() => tree.root.findByProps({ title: 'Published evidence' }).props.onToggle());
    act(() => tree.root.findByProps({ title: 'Your entered scenario' }).props.onToggle());
    act(() => tree.update(<RateReceiptScreen />));
    expect(buildReceipt).toHaveBeenCalledTimes(1); expect(buildBrief).toHaveBeenCalledTimes(1);
    mockCatalogueView = { ...mockCatalogueView!, generationId: 'corrected' };
    act(() => tree.update(<RateReceiptScreen />));
    expect(buildReceipt).toHaveBeenCalledTimes(2); expect(buildBrief).toHaveBeenCalledTimes(2);
  } finally { act(() => tree.unmount()); }
});

test.each(['rolling-freshness', 'effective-end'] as const)('same-day %s boundary invalidates the selected public receipt', boundary => {
  jest.useFakeTimers(); jest.setSystemTime(new Date('2026-10-26T11:59:00Z'));
  const p = programme({ freshness: { state: 'current', checkedAt: '2026-10-24T12:00:00Z', lastSuccessAt: '2026-10-24T12:00:00Z', reasonCodes: [] },
    ...(boundary === 'effective-end' ? { effectiveTo: '2026-10-26T12:00:00Z', freshness: { state: 'current', checkedAt: '2026-10-26T11:00:00Z', lastSuccessAt: '2026-10-26T11:00:00Z', reasonCodes: [] } } : {}) });
  mockCatalogueView = catalogue([p]); mockParams = { key: publicRow.product_key, ri: '0' };
  mockState = { ...mockState, core: publicCore(), details: null, manifest: null };
  const resolve = jest.spyOn(publicPricing, 'resolveRowPublicRate');
  let tree!: InspectableRenderer; act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(resolve.mock.results.at(-1)?.value.verifiedCurrent).toBe(true);
    jest.setSystemTime(new Date('2026-10-26T12:00:00.001Z'));
    act(() => tree.update(<RateReceiptScreen />));
    expect(resolve.mock.results.at(-1)?.value.verifiedCurrent).toBe(false);
    expect(tree.root.findAllByType('AppText').some(node => String(node.props.children).includes('Pricing unresolved'))).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('large receipt comparison work waits for its current request and shows a loading state', async () => {
  mockRevision = 0;
  const core = makeHealthyCore(), selected = core.sections.Savings.rates[0];
  mockParams = { key: selected.product_key, ri: '0' };
  core.sections.Savings.rates = Array.from({ length: 80 }, (_, i) => ({ ...selected,
    product_key: i ? `comparison-${i}` : selected.product_key, rate_index: 0 }));
  mockState = { ...mockState, core, details: null, manifest: null };
  let finish!: (value: ReturnType<typeof receipt.buildNegotiationBrief>) => void;
  const prepare = jest.spyOn(receipt, 'buildNegotiationBriefCooperatively')
    .mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(tree.root.findAllByType('ScreenSkeleton')).toHaveLength(1);
    expect(tree.root.findAllByType('EmptyState')).toHaveLength(0);
    const input = prepare.mock.calls[0][0];
    await act(async () => { finish(receipt.buildNegotiationBrief(input)); });
    expect(tree.root.findAllByType('ScreenSkeleton')).toHaveLength(0);
    expect(tree.root.findAllByType('ScreenScrollView')).toHaveLength(1);
  } finally { act(() => tree.unmount()); }
});

test.each(['loading', 'error'] as const)('comparison catalogue %s cannot render a completed empty brief', status => {
  mockRevision = 0;
  jest.useFakeTimers(); jest.setSystemTime(new Date(AS_OF));
  const core = publicCore();
  mockParams = { key: publicRow.product_key, ri: '0' };
  mockState = { ...mockState, core, details: null, manifest: null };
  mockCatalogueView = Object.assign({ ...catalogue(), status: status === 'loading' ? 'ready' as const : 'error' as const, allLoaded: false },
    { loadAll: jest.fn(async () => {}) });
  const sync = jest.spyOn(receipt, 'buildNegotiationBrief');
  const asyncBuild = jest.spyOn(receipt, 'buildNegotiationBriefCooperatively');
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(sync).not.toHaveBeenCalled(); expect(asyncBuild).not.toHaveBeenCalled();
    expect(tree.root.findAllByType('ScreenScrollView')).toHaveLength(0);
    if (status === 'loading') expect(tree.root.findAllByType('ScreenSkeleton')).toHaveLength(1);
    else expect(tree.root.findByProps({ title: 'Unavailable' })).toBeDefined();
  } finally { act(() => tree.unmount()); }
});


test.each([false, true])('an exact scoped Savings receipt retains its published rate and shares the source bounds (brochure available: %s)', hasBrochure => {
  const productKey = 'Traditional Credit Union|TCU004|TRANS_AND_SAVINGS_ACCOUNTS|S4 Family/Clan/Group Account';
  const evidence: BalanceScopeEvidence = {
    schemaVersion: 1, status: 'conflict', minimumStatus: 'conflict', maximumStatus: 'unverified',
    cdr: { minimum: '1000', maximum: '0', minimumKind: 'inclusive', maximumKind: 'unknown', sourceSha256: 'a'.repeat(64) },
    retail: { minimum: '10000', maximum: null, maximumKind: 'open', precision: 'cent',
      url: 'https://example.com/rates.pdf', sha256: 'b'.repeat(64), page: 2, observedOn: '2026-12-03' },
  };
  const source = { product_key: productKey, provider: 'Traditional Credit Union', product_name: 'S4 Family/Clan/Group Account',
    rate_type: 'VARIABLE', rate_index: 2, rate: '0.0225', balance_min: '1000', balance_max: '0',
    ...(hasBrochure ? { balance_scope_evidence: evidence } : {}) };
  const core = publicCore([]);
  core.sections.Savings.rates.push(source);
  mockActiveScenario = { ...mockScenario, savings: { ...mockScenario.savings, balance: '15000' } };
  mockCatalogueView = catalogue([], [{ ...publicProduct, productKey, section: 'Savings' }]);
  mockState = { ...mockState, core, details: null, manifest: null };
  mockParams = { key: productKey, ri: '2' };
  const build = jest.spyOn(receipt, 'buildRateReceipt');
  const share = jest.spyOn(Share, 'share').mockResolvedValue({ action: Share.sharedAction });
  let tree!: InspectableRenderer;
  act(() => { tree = TestRenderer.create(<RateReceiptScreen />) as InspectableRenderer; });
  try {
    expect(build).toHaveBeenCalledWith(expect.objectContaining({ row: source, section: 'Savings' }));
    expect(build.mock.results[0].value.balance_scope_evidence.status).toBe(hasBrochure ? 'conflict' : 'unverified');
    const displayed = tree.root.findAllByType('AppText').map(node => node.props.children);
    expect(displayed).toContain('2.25%');
    expect(displayed).toContain(source.product_name);
    act(() => tree.root.findByProps({ title: 'Copy' }).props.onPress());
    act(() => tree.root.findByProps({ title: 'Share' }).props.onPress());
    const text = jest.mocked(Clipboard.setStringAsync).mock.lastCall?.[0];
    expect(text).toContain('2.25%');
    expect(text).toContain(hasBrochure ? 'CDR balance: ≥$1000' : 'Listed balance: Minimum balance $1000');
    expect(text).toContain('Maximum balance $0 · Unverified');
    expect(text).toContain(hasBrochure ? 'Bank brochure balance: ≥$10000 · No upper limit' : 'Bank brochure balance: Unverified');
    expect(text).toContain('Balance scope: Unverified');
    expect(share).toHaveBeenCalledWith({ title: 'Negotiation summary', message: text });
  } finally { act(() => tree.unmount()); }
});
