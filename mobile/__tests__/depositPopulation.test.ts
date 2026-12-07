import type { RateRow } from '../src/types';
import { depositProducts, distinctRateProducts, publishedDepositInventory } from '../src/data/depositCatalogue';
import { depositPopulationAudit } from '../src/lib/depositPopulationAudit';
import type { PublicProduct } from '../src/data/publicRateModel';
import type { AuditCheckDiagnostic } from '../src/lib/performanceAuditDiagnostic';

const row = (key: string, rate: string, tier: number): RateRow =>
  ({ product_key: key, provider: 'Bank', product_name: 'Same name', rate, rate_index: tier });
test('two products with the same name retain every published tier including zero and unknown', () => {
  const rows = [row('a', '0', 0), row('b', '', 0), row('a', '0.04', 1)];
  expect(distinctRateProducts(rows)).toBe(2);
  expect(depositProducts(rows)).toEqual([[rows[0], rows[2]], [rows[1]]]);
});

test('count core and ready public products once across both publication sources', () => {
  const product = (productKey: string, section = 'Savings', status: PublicProduct['status'] = 'current') =>
    ({ productKey, section, status }) as PublicProduct;
  const products = [product('a'), product('b'), product('b'), product('c', 'TD'), product('d', 'Savings', 'legacy'),
    product('e', 'Savings', 'unknown')];
  expect(publishedDepositInventory([row('a', '0', 1)], 'Savings', { status: 'ready', products })).toEqual({
    count: 2, coreProducts: 1, publicOnly: [products[1]],
  });
  expect(publishedDepositInventory([row('a', '0', 1)], 'Savings', { status: 'loading', products }).count).toBe(1);
});

const diagnostic = (matching: number, scoped: number, count: number, section = 'Savings',
  work: Record<string, unknown> = {}) => ({
  readiness: { surfaces: [{ id: 'rates.results', work: {
    depositSection: section, sourceObservation: 'complete', catalogueStatus: 'ready',
    publishedProducts: 729, additionalPublicProducts: 0, coreProducts: 729,
    sourceProvidersFailed: 0, sourceProvidersPartial: 0,
    pricedProducts: work.pricedProducts ?? scoped, scopedProducts: scoped,
    matchingProducts: matching, matchingRateRows: count, ...work,
  },
    probes: [{ id: 'search.list', expected: Math.min(count, 20), actual: Math.min(count, 20), visible: 4 }] }] },
}) as unknown as AuditCheckDiagnostic;

test('a full four-row page cannot pass as catalogue coverage', () => {
  // Matching is far below published while pricing/scope stay complete — sparse, not a scope drop.
  expect(depositPopulationAudit('rates-savings', diagnostic(4, 729, 4))).toMatchObject({
    state: 'sparse', status: 'warn', publishedProducts: 729, matchingProducts: 4, pageRows: 4, viewportRows: 4 });
  expect(depositPopulationAudit('rates-savings', diagnostic(250, 729, 500, 'Savings', { pricedProducts: 729 }))).toMatchObject({
    state: 'measured', status: 'pass', matchingProducts: 250, pageRows: 20, viewportRows: 4 });
});

test('intentional search hierarchy or temporary filters are not sparse catalogue loss', () => {
  const narrowed = { pricedProducts: 729, publishedProducts: 729, coreProducts: 729, additionalPublicProducts: 0 };
  expect(depositPopulationAudit('rates-savings', diagnostic(4, 729, 4, 'Savings', { ...narrowed, searchApplied: true }))?.state).toBe('measured');
  expect(depositPopulationAudit('rates-savings', diagnostic(4, 729, 4, 'Savings', { ...narrowed, hierarchyApplied: true }))?.state).toBe('measured');
  expect(depositPopulationAudit('rates-savings', diagnostic(4, 729, 4, 'Savings', { ...narrowed, temporaryFilterCount: 2 }))?.state).toBe('measured');
});

test('a missing or wrong-section observation stays unverified and impossible counts fail', () => {
  expect(depositPopulationAudit('rates-td')?.state).toBe('unverified');
  expect(depositPopulationAudit('rates-td', diagnostic(729, 729, 729))?.state).toBe('unverified');
  expect(depositPopulationAudit('rates-savings', diagnostic(20, 4, 40))?.status).toBe('fail');
  const observation = diagnostic(200, 200, 300);
  const work = observation.readiness!.surfaces[0].work!;
  expect(depositPopulationAudit('rates-savings', { ...observation, readiness: { ...observation.readiness!,
    surfaces: [{ ...observation.readiness!.surfaces[0], work: { ...work, pricedProducts: 730 } }] } })?.state).toBe('inconsistent');
  expect(depositPopulationAudit('rates-savings', { ...observation, readiness: { ...observation.readiness!,
    surfaces: [{ ...observation.readiness!.surfaces[0], work: { ...work, pricedProducts: 400 } }] } })?.state).toBe('unexplained-loss');
});

test('public-only products are excluded from unexplained pricing loss', () => {
  expect(depositPopulationAudit('rates-savings', diagnostic(700, 700, 700, 'Savings', {
    publishedProducts: 729, coreProducts: 700, additionalPublicProducts: 29, pricedProducts: 700,
  }))).toMatchObject({ state: 'measured', status: 'pass' });
});

test('unavailable catalogues cannot pass measured coverage', () => {
  expect(depositPopulationAudit('rates-savings', diagnostic(729, 729, 729, 'Savings', {
    catalogueStatus: 'unavailable',
  }))).toMatchObject({ state: 'unverified', status: 'warn' });
});

test('scope loss needs hierarchy or mandatory eligibility explanation', () => {
  const population = { publishedProducts: 400, coreProducts: 400, additionalPublicProducts: 0, pricedProducts: 400 };
  expect(depositPopulationAudit('rates-savings', diagnostic(100, 100, 100, 'Savings', {
    ...population, savedRequirementCount: 3,
  }))?.state).toBe('unexplained-loss');
  expect(depositPopulationAudit('rates-savings', diagnostic(100, 100, 100, 'Savings', {
    ...population, mandatoryEligibilityApplied: true,
  }))?.state).toBe('measured');
});

test('a complete list in a partial upstream edition retains its measured count and warns', () => {
  const sample = diagnostic(729, 729, 729);
  const surface = sample.readiness!.surfaces[0];
  expect(depositPopulationAudit('rates-savings', { ...sample, readiness: { ...sample.readiness!,
    surfaces: [{ ...surface, work: { ...surface.work, sourceObservation: 'partial', sourceProvidersFailed: 2 } }] } }))
    .toMatchObject({ state: 'measured', status: 'warn', sourceObservation: 'partial', sourceProvidersFailed: 2 });
});

test('coverage requires observed provider counts and a physically visible list', () => {
  const sample = diagnostic(729, 729, 729);
  const readiness = sample.readiness!;
  const surface = readiness.surfaces[0];
  for (const incomplete of [{ ...surface, work: { ...surface.work, sourceProvidersFailed: undefined } },
    { ...surface, probes: [] }, { ...surface, probes: surface.probes.map(probe => ({ ...probe, visible: 0 })) }]) {
    expect(depositPopulationAudit('rates-savings', { ...sample, readiness: { ...readiness, surfaces: [incomplete] } })?.status).toBe('warn');
  }
});
