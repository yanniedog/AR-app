import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';
import type { CorePayload, RateConditionEntry, RateRow } from '../types';
import type { CoreIntegrityContext } from './sectionIntegrity';
import { rateTierSignature } from './deviceRateTierSignature';
import { editions } from './publishedTdCadenceConflicts.registry.json';

// An exact scoped clause is evidence, not the product title or a guessed plan.
// Do not alter the published rate or infer corrected payment cadence.
export function hasExplicitTdPaymentConflict(row: RateRow, entries: readonly RateConditionEntry[]): boolean {
  return entries.some(entry => {
    const text = entry.text.trim().toLowerCase();
    return (text === 'interest paid monthly' && row.interest_payment !== 'monthly') ||
      (text === 'interest paid at maturity' && row.interest_payment !== 'at_maturity');
  });
}

/** Exact historical published editions only: source details were verified at
 * the listed original manifest/digests. This is a movement-only exclusion for
 * core-only views without details; never match a revised or future edition. */
export function knownPublishedTdPaymentConflict(core: CorePayload,
  integrity: Pick<CoreIntegrityContext, 'core' | 'coreSha256'> | null | undefined, row: RateRow): boolean {
  if (integrity?.core !== core || !integrity.coreSha256 || row.rate_index == null) return false;
  const edition = editions.find(item => item.runDate === core.run_date && item.coreSha256 === integrity.coreSha256);
  if (!edition) return false;
  const candidates = edition.conflicts.filter(item => item.productKey === row.product_key &&
    item.rateIndex === row.rate_index && item.publishedPayment === row.interest_payment);
  return candidates.length > 0 && candidates.some(item =>
    item.signatureSha256 === bytesToHex(sha256(utf8ToBytes(rateTierSignature(row)))));
}
