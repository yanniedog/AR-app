import type { RateRow, SectionKey } from '../types';
import type { DecisionDetail } from './bonusEvidence';
import { canonicalSha256 } from '../contracts/v3/contractPrimitives';
import catalog from './disclosureSources.json';
import aliases from './disclosureProviderPins.json';
import { publishedAttributeGroups, type PublishedAttributeGroups } from './publishedAttributeGroups';

/** Keep product and comparison cells on the same definition, including
 * admitted standardised fields on editions without the optional inventory. */
export function disclosureCoverage(detail: DecisionDetail, groups: PublishedAttributeGroups = publishedAttributeGroups(detail)) {
  const inventory = detail.decisionFacts?.version === 1 ? detail.decisionFacts.coverage : undefined;
  const seen = (key: keyof PublishedAttributeGroups | 'terms' | 'pricing') => {
    if (inventory) {
      const evidence = inventory[key];
      return key === 'terms' || key === 'pricing' ? evidence === 'linked' || evidence === 'document'
        : evidence === 'observed' || evidence === 'row';
    }
    if (key === 'terms' || key === 'pricing') {
      const url = detail.links?.[key === 'pricing' ? 'fees' : 'terms'];
      return typeof url === 'string' && /^https?:\/\/[^\s/]+/i.test(url);
    }
    const group = groups[key];
    return !!(group.items?.length || group.normalizedFacts?.length || group.standardizedFacts?.length);
  };
  return { eligibility: seen('eligibility'), constraints: seen('constraints'), fees: seen('fees'),
    pricing: seen('pricing'), terms: seen('terms'), features: seen('features') };
}

export type AccountRule = {
  url: string; overview: string; terms?: string; deposit?: number; withdrawals?: number; depositRequired?: boolean;
  minimumBalance?: number; cutoff?: string; linkedVisa?: number; internalExit?: boolean; maxAge?: number;
  transfersIncluded?: boolean; cap?: number; spendMe?: boolean; nominatedOnly?: boolean;
  minimumHeld?: number; dailyWithdrawal?: number;
  reviewed?: string; memberLimit?: number;
};
type Clues = { depositCents: number[]; signals: string[]; withdrawalLimits?: number[]; measurements?: unknown;
  unparsedSources?: unknown; unparsedReasons?: unknown };
export type DecisionGuide = {
  version: 1; reviewed?: string; reviewBy?: string; productRule?: AccountRule;
  context?: Clues & { source: 'description' }; providerReference?: string; conflict?: boolean;
  tiers?: (Clues & { rateIndex: number; tierSourcePointer: string; sources: number[] })[];
};
const rules: Record<string, AccountRule> = catalog.rules;
const reviewedBrand: Record<string, string> = aliases;
const libraries: Record<string, { all?: string; Mortgage?: string; deposit?: string }> = catalog.libraries;

export const evidenceReview = catalog.reviewed;
export function withinReview(date: string) {
  return /^\d{4}-\d\d-\d\d$/.test(date) && date >= catalog.reviewed && date <= catalog.reviewBy;
}

/** Never follow a URL from an arbitrary payload extension. The app and producer
 * pin the same review. Only editions inside the review window can
 * use these rules, even when identity and bank overview match. */
export function productGuide(detail: DecisionDetail, row: RateRow, section: SectionKey, day: string, today: string) {
  const standard = detail.standardized, identity = standard?.identity;
  const guide = detail.decisionGuide;
  if (!withinReview(day) || !withinReview(today) || day > today ||
      !identity || identity.isTailored !== false || identity.dataset !== section ||
      !row.provider || !row.product_name || !row.product_id || !identity.productCategory ||
      row.product_key !== [row.provider, row.product_id, identity.productCategory, row.product_name].join('|') ||
      standard.productKey !== row.product_key || standard.schemaVersion !== 2 ||
      identity.name !== row.product_name || identity.productId !== row.product_id ||
      !identity.provider || (identity.provider !== row.provider && reviewedBrand[row.provider] !== identity.provider) ||
      (detail.displayIdentity?.provider !== undefined && detail.displayIdentity.provider !== identity.provider)) return null;
  const dated = guide?.reviewed === catalog.reviewed && guide.reviewBy === catalog.reviewBy;
  if (guide !== undefined && (!guide || guide.version !== 1 || (guide.reviewed !== undefined && !dated))) return null;
  if (detail.decisionFacts?.guideVersion != null && (!guide || detail.decisionFacts.guideVersion !== 1)) return null;
  const source = libraries[row.provider];
  const url = source?.all ?? (section === 'Mortgage' ? source?.Mortgage : source?.deposit);
  const library = url && (!guide || (dated && guide.providerReference === url)) ? url : undefined;
  const rule = section === 'Savings' ? rules[row.product_key] : undefined;
  if (!rule || (rule.reviewed && day < rule.reviewed) || rule.overview !== detail.links?.overview ||
      rule.overview !== standard.links?.overview) {
    return library ? { library } : null;
  }
  try {
    if (guide && (!dated || !guide.productRule || canonicalSha256(rule) !== canonicalSha256(guide.productRule))) return null;
  } catch { return null; }
  return { rule, library, conflict: guide?.conflict === true };
}

export function safeClues(value: Clues | undefined): value is Clues {
  return !!value && Array.isArray(value.signals) && value.signals.every(s => typeof s === 'string') &&
    (value.withdrawalLimits === undefined || (Array.isArray(value.withdrawalLimits) &&
      value.withdrawalLimits.every(n => Number.isSafeInteger(n) && n >= 0 && n < 1000))) &&
    Array.isArray(value.depositCents) && value.depositCents.every(n => Number.isSafeInteger(n) && n > 0 && n <= 1e10);
}
