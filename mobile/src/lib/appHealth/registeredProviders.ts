import type { PayloadCoverage } from '../../types';
import type { AccountingResult } from './payloadAccounting';

// These are optional fields from the live provider-register receipt, consumed
// only by app-health checks. Keep this diagnostic view separate from the
// shipping history compiler's pinned PayloadCoverage source.
export type ProviderRegisterCoverage = PayloadCoverage & {
  provider_observations?: readonly { provider_uid?: string; state?: string; prd_availability?: string }[];
  counts?: NonNullable<PayloadCoverage['counts']> & {
    provider_counts_source?: string;
    providers_registered?: number;
    providers_attempted?: number;
    providers_succeeded?: number;
    providers_complete?: number;
    providers_empty?: number;
    providers_prd_unavailable?: number;
    providers_with_products?: number;
    providers_with_published_rates?: number;
  };
};

/** The v2 export counts registered holder IDs, including providers without
 * a PRD endpoint. Published rate rows and product counts use provider names.
 * A name can be shared by several registered IDs. Reconcile each population
 * against its own evidence before comparing the manifest with the register. */
export function registeredProviderCount(
  coverage: ProviderRegisterCoverage | undefined,
  manifestCounts: Record<string, number> | undefined,
  accounting: Pick<AccountingResult, 'valid' | 'providersWithRates' | 'providersWithoutRates' | 'sourceProducts'>,
): number | null {
  const counts = coverage?.counts;
  const observations = coverage?.provider_observations;
  if (!coverage || !manifestCounts || counts?.provider_counts_source !== 'export_contract_v2' || !accounting.valid ||
      !Array.isArray(observations) || !observations.length ||
      observations.length !== counts.providers_registered) return null;

  const ids = new Set<string>();
  let complete = 0, empty = 0, partial = 0, failed = 0, unavailable = 0;
  for (const entry of observations) {
    if (typeof entry?.provider_uid !== 'string' || !entry.provider_uid.trim() ||
        entry.provider_uid !== entry.provider_uid.trim() || ids.has(entry.provider_uid)) return null;
    if (entry.state !== 'not_attempted' && entry.prd_availability === 'UNAVAILABLE') return null;
    ids.add(entry.provider_uid);
    switch (entry.state) {
      case 'empty': empty++; break;
      case 'complete': complete++; break;
      case 'partial': partial++; break;
      case 'failed': failed++; break;
      case 'not_attempted':
        if (entry.prd_availability !== 'UNAVAILABLE') return null;
        unavailable++;
        break;
      default: return null;
    }
  }
  const succeeded = complete + empty + partial;
  const attempted = succeeded + failed;
  const withProducts = accounting.providersWithRates + accounting.providersWithoutRates;
  if (manifestCounts.providers !== ids.size || manifestCounts.holder_attempts !== attempted ||
      manifestCounts.prd_unavailable !== unavailable ||
      counts.providers_complete !== complete || counts.providers_partial !== partial ||
      (counts.providers_empty !== undefined && counts.providers_empty !== empty) ||
      counts.providers_failed !== failed || counts.providers_prd_unavailable !== unavailable ||
      counts.providers_attempted !== attempted || coverage.providers_attempted !== attempted ||
      counts.providers_succeeded !== succeeded || coverage.providers_succeeded !== succeeded ||
      counts.providers_with_products !== withProducts || counts.brands_observed !== withProducts ||
      counts.providers_with_published_rates !== accounting.providersWithRates ||
      withProducts > succeeded - empty || withProducts > accounting.sourceProducts) return null;
  return ids.size;
}
