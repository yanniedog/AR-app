import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';

import type { PayloadCoverage, ProductDetail, RateRow, StandardizedProductDetail } from '../types';
import { hasValidPublicationContext, type RateConditionContext, validRateConditions } from './rateConditions';
import { isPublishedRateRow, rowsForProductKey } from './rateRowIndex';
import { sourceRowForPublicRow } from './publicRateIntegration';

export type DecisionFacts = {
  version: 1;
  coverage: Record<string, 'observed' | 'missing' | 'linked' | 'document' | 'row'>;
  feeRefs: Record<string, number[]>;
  bonus: { rateIndex: number | null; state: 'unscoped' | 'conflict' | 'missing' | 'review';
    sources: (string | number)[]; signals: string[]; depositCents: number[] }[];
};

// This optional wire extension is specific to live disclosures. It never
// participates in the separately pinned historical rate compiler.
export type DecisionDetail = ProductDetail & {
  standardized?: StandardizedProductDetail & { productKey?: string };
  decisionFacts?: DecisionFacts;
};
export type DecisionCoverage = PayloadCoverage & {
  provider_observations?: readonly { brand_name?: string; state?: string }[];
};

export function bonusEvidence(detail: DecisionDetail | undefined, row: RateRow) {
  const inventory = detail?.decisionFacts;
  if (inventory?.version !== 1 || !Array.isArray(inventory.bonus)) return null;
  const matched = inventory.bonus.filter(item => item?.rateIndex === row.rate_index);
  const evidence = matched[0];
  return matched.length === 1 && evidence && Array.isArray(evidence.signals) &&
    Array.isArray(evidence.depositCents) && evidence.depositCents.every(n => Number.isSafeInteger(n) && n >= 0)
    ? evidence : null;
}

const banks = {
  gsb: { name: 'Great Southern Bank', host: 'www.greatsouthernbank.com.au' },
  boq: { name: 'Bank of Queensland Limited', host: 'www.boq.com.au' },
  bcu: { name: 'BCU Bank', host: 'www.bcu.com.au' },
  pn: { name: 'P&N Bank', host: 'www.pnbank.com.au' },
};

export type BonusBank = keyof typeof banks;

type Template = {
  bank: BonusBank; name: string; id: string; index: number; cap: number; minimum: number;
  from: number; to?: number; digest: string;
};

// Reviewed on 16 Dec 2026. Match the exact first tier, normalized core term
// and every deposit clause for that index. Pricing is deliberately separate.
// https://www.boq.com.au/personal/bank-and-save/{smart-saver,future-saver}
// https://www.greatsouthernbank.com.au/banking/savings-accounts/{home-saver,goal-saver}
const templates: Template[] = [
  // Bundle caps are in both the exact term and scoped deposit wording,
  // instead of balance_max. Added or changed bounds need another review.
  { bank: 'bcu', id: '281', name: 'Boss Saver', index: 1, cap: 10_000_000, minimum: 50_000,
    from: 18, digest: '3830199e576a76855c47d40646039597873ce42b38ac5823c38a4c8c6ebbc11b' },
  { bank: 'pn', id: '280', name: 'Savvy Saver Account', index: 1, cap: 10_000_000, minimum: 50_000,
    from: 18, digest: 'eed95bdaca239607fe9859f2f4e5f7bb3e7c5c4aef041bfb579ec40bb7481353' },
  { bank: 'gsb', id: '2000-3100', name: 'Home Saver', index: 1, cap: 10_000_000,
    minimum: 200_000, from: 18, digest: '97213a53ff4b1020c20162ffc18338abb57592ef239b557981763ed0e2ba35ba' },
  { bank: 'gsb', id: '2000-3200', name: 'Goal Saver', index: 1, cap: 5_000_000,
    minimum: 50_000, from: 18, to: 24, digest: '5c263493871e2618bea6d8d5d80aa07ecfbb5e51de52c36ff1189f4dffaaafb4' },
  { bank: 'boq', id: '19906e88-5c03-ee11-8f6e-00224814d330', name: 'Smart Saver Account', index: 2,
    cap: 25_000_000, minimum: 100_000, from: 36, digest: '15589c72e5f475b0966875ca91017f6789bbaff8d4acc9e65b4fbb62afe04c04' },
  { bank: 'boq', id: '1c906e88-5c03-ee11-8f6e-00224814d330', name: 'Future Saver Account', index: 3,
    cap: 5_000_000, minimum: 100_000, from: 14, to: 35, digest: '1b2f52832f702c2e0eec139950711f38455b32f77e50e53176d8ba97219aa0fd' },
];

/** Templates describe linked-account paths for a what-if only. No inference
 * that a customer or a return transfer qualifies. Drift disables the path. */
export function bonusTemplate(row: RateRow, detail: DecisionDetail) {
  const rule = templates.find(t => t.id === row.product_id && t.index === row.rate_index && banks[t.bank].name === row.provider);
  if (!rule || row.ribbon_deposit_kind !== 'bonus' || !row.term ||
      row.account_class !== 'standard' || row.public_offer_id || row.balance_scope_evidence ||
      row.product_name !== rule.name ||
      row.product_key !== [row.provider, rule.id, 'TRANS_AND_SAVINGS_ACCOUNTS', rule.name].join('|') ||
      detail.standardized?.identity?.productId !== rule.id || detail.standardized.productKey !== row.product_key ||
      typeof detail.links?.terms !== 'string' || !detail.links.terms.startsWith('https://' + banks[rule.bank].host + '/') ||
      !Array.isArray(detail.eligibility)) return null;
  if (rule.bank === 'bcu' || rule.bank === 'pn') {
    if (row.rate_type !== 'BUNDLE_BONUS' || row.balance_min != null || row.balance_max != null) return null;
  } else if (row.rate_type !== 'BONUS' || String(row.balance_min) !== (rule.from === 14 ? '0' : '1') ||
      String(row.balance_max) !== String(rule.cap / 100)) return null;
  const age = (label: string) => detail.eligibility!.filter(e => e?.label === label).map(e => e.value);
  if (JSON.stringify(age('MIN_AGE')) !== JSON.stringify([String(rule.from)]) ||
      JSON.stringify(age('MAX_AGE')) !== JSON.stringify(rule.to ? [String(rule.to)] : [])) return null;
  if (detail.rateConditions !== undefined && !validRateConditions(detail.rateConditions)) return null;
  const clauses = detail.rateConditions?.entries.filter(e => e.rateFamily === 'deposit' && e.rateIndex === rule.index) ?? [];
  if (clauses.some(e => e.tierSourcePointer)) return null;
  const digest = bytesToHex(sha256(utf8ToBytes(JSON.stringify([row.term, ...clauses.map(e => e.text)]))));
  if (rule.digest !== digest) return null;
  if (detail.decisionFacts !== undefined) {
    const facts = bonusEvidence(detail, row);
    if (facts?.state !== 'review' || facts.depositCents.length !== 1 || facts.depositCents[0] !== rule.minimum ||
        facts.signals.some(s => ['growth', 'withdrawals', 'newFunds', 'salary', 'restricted'].includes(s))) return null;
  }
  return rule;
}

export function currentTemplate(context: RateConditionContext, selection: RateRow, today: string) {
  const row = sourceRowForPublicRow(selection);
  const { core, details } = context;
  if (!core || !details || core.run_date !== today || core.coverage?.observed_on !== today ||
      !hasValidPublicationContext('Savings', context) ||
      !isPublishedRateRow(core.sections.Savings.rates, row) ||
      rowsForProductKey(core.sections.Savings.rates, row.product_key).filter(r => r.rate_index === row.rate_index).length !== 1) return null;
  const coverage: DecisionCoverage = core.coverage;
  const observations = coverage.provider_observations;
  if (!Array.isArray(observations)) return null;
  const providers = observations.filter(p => p?.brand_name === row.provider);
  if (providers.length !== 1 || providers[0]?.state !== 'complete') return null;
  const detail = details.products[row.product_key];
  return detail ? bonusTemplate(row, detail) : null;
}
