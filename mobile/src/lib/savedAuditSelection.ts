import { parsePublicOfferSelectionToken } from '../data/publicOfferIdentity';
import { reconcilePublicCompareSelectionTokens } from '../data/publicCompareSelectionTokens';
import type { PublicCatalogueView } from '../data/publicRateIntegration';
import type { CorePayload } from '../types';

function exactToken(token: unknown): token is string {
  return typeof token === 'string' && (Boolean(parsePublicOfferSelectionToken(token)) || /^\d+#[\s\S]+$/.test(token));
}

/** Only a current, unambiguous source occurrence may upgrade to an offer tuple. */
export function canonicalSavedAuditToken(core: CorePayload | null, catalogue: PublicCatalogueView, token: unknown): string | null {
  if (!core || !exactToken(token)) return null;
  const [canonical] = reconcilePublicCompareSelectionTokens(core, catalogue, [token]);
  return exactToken(canonical) ? canonical : null;
}

/** Repeated audit-only state settings require matching action-specific evidence.
 * First invocations still have to change the mounted render revision. */
export function isVerifiedSavedComparisonSelection(actionId: string, requestedToken: unknown, result: unknown): boolean {
  if (!result || typeof result !== 'object' || Array.isArray(result)) return false;
  const evidence = result as Record<string, unknown>;
  if (evidence.selectionModeBefore !== true) return false;
  if (actionId === 'saved.compare.mode') return evidence.requestedSelectionMode === true;
  if (!['saved.compare.select.0', 'saved.compare.select.1'].includes(actionId) ||
      !exactToken(requestedToken) || evidence.selectionToken !== requestedToken ||
      !exactToken(evidence.resolvedSelectionToken) || evidence.selectedBefore !== true) return false;
  if (evidence.resolvedSelectionToken === requestedToken) return true;
  // A legacy source index may be upgraded by the mounted Saved surface,
  // but never accept a different exact index or a different product.
  const legacyKey = /^\d+#([\s\S]+)$/.exec(requestedToken)?.[1];
  const semantic = parsePublicOfferSelectionToken(evidence.resolvedSelectionToken);
  return legacyKey != null && semantic?.productKey === legacyKey;
}
