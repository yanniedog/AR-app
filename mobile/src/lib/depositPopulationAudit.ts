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
    savedRequirementCount, temporaryFilterCount, searchApplied, hierarchyApplied, includeRestricted,
    mandatoryEligibilityApplied } = work;
  const sourceObservation = work.sourceObservation ?? 'unverified';
  const sourceGap = sourceObservation !== 'complete' || work.sourceProvidersFailed !== 0 || work.sourceProvidersPartial !== 0;
  // Measured coverage requires a ready public catalogue; unavailable/error/loading stay unverified.
  const catalogueReady = work.catalogueStatus === 'ready';
  const visibleEvidenceMissing = matchingRateRows > 0 && !(list && (list.expected ?? 0) > 0
    && (list.actual ?? 0) > 0 && (list.visible ?? 0) > 0);
  const intentionalNarrowing = Boolean(searchApplied) || Boolean(hierarchyApplied) || (temporaryFilterCount ?? 0) > 0
    || (savedRequirementCount ?? 0) > 0 || includeRestricted === false || mandatoryEligibilityApplied === true;
  const additionalPublic = work.additionalPublicProducts ?? 0;
  const pricedCoreFloor = Math.max(0, publishedProducts - additionalPublic);
  const sparse = !intentionalNarrowing && publishedProducts > 0 && matchingProducts * 10 < publishedProducts;
  // Public-only catalogue members are published without core prices; only a core shortfall is unexplained.
  const unexplainedPricingLoss = pricedProducts < pricedCoreFloor;
  // Saved-requirement count alone does not prove the scope drop; only hierarchy or mandatory eligibility does.
  const unexplainedScopeLoss = scopedProducts < pricedProducts
    && hierarchyApplied !== true && mandatoryEligibilityApplied !== true;
  const invalid = pricedProducts > publishedProducts || scopedProducts > pricedProducts || matchingProducts > scopedProducts || matchingProducts > matchingRateRows;
  const state = invalid ? 'inconsistent'
    : publishedProducts === 0 || !catalogueReady ? 'unverified'
      : unexplainedPricingLoss || unexplainedScopeLoss ? 'unexplained-loss'
        : sparse ? 'sparse' : 'measured';
  const largestDrop = [
    { stage: 'pricing', productsRemoved: Math.max(0, pricedCoreFloor - pricedProducts) },
    { stage: 'saved-requirements-and-hierarchy', productsRemoved: pricedProducts - scopedProducts },
    { stage: 'suitability-and-result-filters', productsRemoved: scopedProducts - matchingProducts },
  ].sort((a, b) => b.productsRemoved - a.productsRemoved)[0];
  return { section, state, largestDrop: largestDrop.productsRemoved > 0 ? largestDrop : null, status: invalid ? 'fail' as const : (state !== 'measured' || sourceGap || visibleEvidenceMissing || !catalogueReady) ? 'warn' as const : 'pass' as const,
    visibleEvidenceMissing,
    sourceObservation, sourceProvidersFailed: work.sourceProvidersFailed ?? null, sourceProvidersPartial: work.sourceProvidersPartial ?? null,
    catalogueStatus: work.catalogueStatus ?? null,
    publishedProducts, coreProducts: work.coreProducts ?? null, additionalPublicProducts: work.additionalPublicProducts ?? null,
    pricedProducts, scopedProducts, matchingProducts, matchingRateRows, savedRequirementCount,
    temporaryFilterCount, searchApplied, hierarchyApplied, includeRestricted, mandatoryEligibilityApplied,
    pageRows: list?.expected ?? null,
    committedRows: list?.actual ?? null, viewportRows: list?.visible ?? null };
}
