import type { Prefs } from '../data/store';

/**
 * Feature availability for the installable app.
 *
 * Today every consumer feature ships free; helpers read preference toggles
 * only. There is no live entitlement, Play Billing, or Stripe path.
 *
 * Monetisation sketch (not live — see docs/MONETISATION_STUB.md):
 * - Primary cash: B2B Bank Response Ledger (CSV / history / pass-through),
 *   outside this module.
 * - Secondary: thin Play Pro (`Prefs.rateIntelligencePro` dormant stub) for
 *   habit extras after Play — never gates Bank response, provenance, or
 *   Unknowns.
 * Ladder shape Free / Pro / Enterprise mirrors competitive published-tier
 * shape; free MCP and paid ranking / affiliate are explicitly out of SKU.
 */

export function effectiveDeepSearch(prefs: Pick<Prefs, 'enableDeepSearch'>): boolean {
  return prefs.enableDeepSearch;
}

export function effectiveHistoryRibbon(prefs: Pick<Prefs, 'showHistoryRibbon'>): boolean {
  return prefs.showHistoryRibbon;
}

/** Bank intelligence (per-bank history + rate-move events) has no separate pref. */
export function effectiveBankInsights(): boolean {
  return true;
}
