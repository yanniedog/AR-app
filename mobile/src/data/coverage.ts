import type { CoverageFailure, PayloadCoverage } from '../types';

export function coverageFailures(coverage: PayloadCoverage | null | undefined): CoverageFailure[] {
  if (Array.isArray(coverage?.provider_failures)) return coverage.provider_failures;
  return coverage?.failures ?? [];
}

export function coverageFailureProvenanceReported(
  coverage: PayloadCoverage | null | undefined,
): boolean {
  return Array.isArray(coverage?.provider_failures) || Array.isArray(coverage?.failures);
}

export function coverageObservedAt(coverage: PayloadCoverage | null | undefined): string | null {
  const value = coverage?.observed_on ?? coverage?.observed_at ?? '';
  const observedDate = String(value).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(observedDate) ? observedDate : null;
}

export function coverageProvidersSucceeded(
  coverage: PayloadCoverage | null | undefined,
): number | null {
  return coverage?.providers_succeeded ?? coverage?.counts?.brands_observed ?? null;
}

/** Failed providers: the producer count, else canonical failure groups (`count`, else 1), else legacy failure rows. */
export function coverageProvidersFailed(coverage: PayloadCoverage | null | undefined): number | null {
  if (coverage?.counts?.providers_failed != null) return coverage.counts.providers_failed;
  if (Array.isArray(coverage?.provider_failures)) {
    return coverage.provider_failures.reduce((sum, failure) => sum + (failure.count ?? 1), 0);
  }
  return Array.isArray(coverage?.failures) ? coverage.failures.length : null;
}

export function coverageProvidersAttempted(
  coverage: PayloadCoverage | null | undefined,
): number | null {
  if (coverage?.providers_attempted != null) return coverage.providers_attempted;
  const succeeded = coverageProvidersSucceeded(coverage);
  if (succeeded == null) return null;
  return succeeded + (coverageProvidersFailed(coverage) ?? 0);
}
