import { publicAuditWorkDiagnostic } from './performanceAuditWorkDiagnostic';
import type { AuditCheckDiagnostic } from './performanceAuditDiagnostic';

/** A sparse personalised result is actionable even when every result on page one rendered. */
export function depositPopulationAudit(id: string, diagnostic?: AuditCheckDiagnostic) {
  const section = id === 'rates-savings' ? 'Savings' : id === 'rates-td' ? 'TD' : null;
  if (!section) return null;
  const surface = diagnostic?.readiness?.surfaces.find(surface => surface.id === 'rates.results');
  const work = publicAuditWorkDiagnostic(surface?.work);
  const list = surface?.probes.find(probe => probe.id === 'search.list');
  if (!work || work.depositSection !== section || work.publishedProducts == null || work.pricedProducts == null ||
      work.scopedProducts == null || work.matchingProducts == null || work.matchingRateRows == null) {
    return { section, state: 'unverified' as const, status: 'warn' as const };
  }
  const { publishedProducts, pricedProducts, scopedProducts, matchingProducts, matchingRateRows,
    savedRequirementCount, temporaryFilterCount, searchApplied, hierarchyApplied, includeRestricted } = work;
  const sourceObservation = work.sourceObservation ?? 'unverified';
  const sourceGap = sourceObservation !== 'complete' || work.sourceProvidersFailed !== 0 || work.sourceProvidersPartial !== 0;
  const visibleEvidenceMissing = matchingRateRows > 0 && !(list && (list.expected ?? 0) > 0
    && (list.actual ?? 0) > 0 && (list.visible ?? 0) > 0);
  const sparse = publishedProducts > 0 && matchingProducts * 10 < publishedProducts;
  const unexplainedPricingLoss = pricedProducts < publishedProducts;
  const unexplainedScopeLoss = scopedProducts < pricedProducts && savedRequirementCount === 0 && hierarchyApplied === false;
  const invalid = pricedProducts > publishedProducts || scopedProducts > pricedProducts || matchingProducts > scopedProducts || matchingProducts > matchingRateRows;
  const state = invalid ? 'inconsistent' : publishedProducts === 0 ? 'unverified' : unexplainedPricingLoss || unexplainedScopeLoss ? 'unexplained-loss' : sparse ? 'sparse' : 'measured';
  const largestDrop = [
    { stage: 'pricing', productsRemoved: publishedProducts - pricedProducts },
    { stage: 'saved-requirements-and-hierarchy', productsRemoved: pricedProducts - scopedProducts },
    { stage: 'suitability-and-result-filters', productsRemoved: scopedProducts - matchingProducts },
  ].sort((a, b) => b.productsRemoved - a.productsRemoved)[0];
  return { section, state, largestDrop: largestDrop.productsRemoved > 0 ? largestDrop : null, status: invalid ? 'fail' as const : (state !== 'measured' || sourceGap || visibleEvidenceMissing) ? 'warn' as const : 'pass' as const,
    visibleEvidenceMissing,
    sourceObservation, sourceProvidersFailed: work.sourceProvidersFailed ?? null, sourceProvidersPartial: work.sourceProvidersPartial ?? null,
    publishedProducts, coreProducts: work.coreProducts ?? null, additionalPublicProducts: work.additionalPublicProducts ?? null,
    pricedProducts, scopedProducts, matchingProducts, matchingRateRows, savedRequirementCount,
    temporaryFilterCount, searchApplied, hierarchyApplied, includeRestricted, pageRows: list?.expected ?? null,
    committedRows: list?.actual ?? null, viewportRows: list?.visible ?? null };
}
