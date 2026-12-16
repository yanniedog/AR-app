import { canonicalSha256 } from '../contracts/v3/contractPrimitives';
import type { PayloadCoverage, ProductDetail, RateRow, StandardizedProductDetail } from '../types';
import { hasValidPublicationContext, type RateConditionContext, validRateConditions } from './rateConditions';
import { isPublishedRateRow, rowsForProductKey } from './rateRowIndex';
import { sourceRowForPublicRow } from './publicRateIntegration';
import { productGuide, safeClues, withinReview, type DecisionGuide } from './disclosureGuide';
import { readMeasurements } from './bonusMeasurements';
import { mandatoryEligibleRows, isMandatoryEligibilityReady } from './eligibilityGate';

export type DecisionFacts = {
  version: 1;
  measurementVersion?: number;
  guideVersion?: number;
  coverage: Record<string, 'observed' | 'missing' | 'linked' | 'document' | 'row'>;
  feeRefs: Record<string, number[]>;
  bonus: { rateIndex: number | null; state: 'unscoped' | 'conflict' | 'missing' | 'review';
    sources: (string | number)[]; signals: string[]; depositCents: number[]; measurements?: unknown;
    unparsedSources?: unknown; unparsedReasons?: unknown;
    rateOnly?: { measurements?: unknown; unparsedSources?: unknown; unparsedReasons?: unknown } }[];
};

// This optional wire extension is specific to live disclosures. It never
// participates in the separately pinned historical rate compiler.
export type DecisionDetail = ProductDetail & {
  standardized?: StandardizedProductDetail & { productKey?: string };
  decisionFacts?: DecisionFacts;
  decisionGuide?: DecisionGuide;
};
export type DecisionCoverage = PayloadCoverage & {
  provider_observations?: readonly { brand_name?: string; state?: string }[];
};

export function bonusEvidence(detail: DecisionDetail | undefined, row: RateRow) {
  const inventory = detail?.decisionFacts;
  if (inventory?.version !== 1 || (inventory.measurementVersion !== undefined && inventory.measurementVersion !== 1) ||
      !Array.isArray(inventory.bonus)) return null;
  const matched = inventory.bonus.filter(item => item?.rateIndex === row.rate_index);
  const evidence = matched[0];
  return matched.length === 1 && evidence && Array.isArray(evidence.signals) &&
    evidence.signals.every(v => typeof v === 'string') &&
    Array.isArray(evidence.depositCents) && evidence.depositCents.every(n => Number.isSafeInteger(n) && n >= 0)
    ? evidence : null;
}

const banks = {
  gsb: { name: 'Great Southern Bank', host: 'www.greatsouthernbank.com.au' },
  boq: { name: 'Bank of Queensland Limited', host: 'www.boq.com.au' },
  bcu: { name: 'BCU Bank', host: 'www.bcu.com.au' },
  pn: { name: 'P&N Bank', host: 'www.pnbank.com.au' },
  mystate: { name: 'MyState Bank', host: 'mystate.com.au' },
  geelong: { name: 'Geelong Bank', host: 'geelongbank.com.au' },
  me: { name: 'ME Bank - ME Go', host: 'www.mebank.com.au' },
  judo: { name: 'Judo Bank', host: 'www.judo.bank' },
};

export type BonusBank = keyof typeof banks;

type Template = {
  bank: BonusBank; name: string; productId: string; index: number; cap: number; minimum: number;
  from: number; to?: number; digest: string; identityDigest?: string;
};

// Reviewed on 16 Dec 2026. Match the exact reviewed tier, normalized core term
// and every deposit clause for that index. Pricing is deliberately separate.
// https://www.boq.com.au/personal/bank-and-save/{smart-saver,future-saver}
// https://www.greatsouthernbank.com.au/banking/savings-accounts/{home-saver,goal-saver}
const templates: Template[] = [
  { bank: 'me', productId: '98f3781e-102c-ee11-9966-002248e1d7d5', name: 'HomeME', index: 3,
    cap: 10_000_000, minimum: 200_000, from: 18, digest: '4d9f9c4770f81763b8bf9c2c6fa670df957c53c56d8aa72d3d4c773d7ec8a824',
    identityDigest: 'c218e04a1fd922d195968486591386f000e080b2c3da611a9f7f323ae002722e' },
  { bank: 'judo', productId: '63e5a9e5-f73c-434a-9221-f6f1574e4554', name: 'Personal Savings Account', index: 2,
    cap: 25_000_000, minimum: 30_000, from: 18, digest: 'edeedb63a20929b2f47ca736c0ea3a24cac67d449fcc91aa010986fe0403d4a0',
    identityDigest: 'b22524e2a1ba9c71ee0e2defe14342f504a7ebfd6f0f4534a8128644c268e882' },
  // Deposit into the saver itself. Pin the bank's membership/linked-account
  // disclosures and every overview/terms link as well as the exact bonus.
  { bank: 'mystate', productId: 'f2c94853-abb7-4c8e-ae43-66427d186380', name: 'Bonus Saver', index: 2,
    cap: 50_000_000, minimum: 2000, from: 13,
    identityDigest: '1dc8105d21bffd389c10c383c1a7e358aeab50bb7734151ec0646fbb4e5570ce',
    digest: '4f5889200b138c2d120bf0cb01cecd581b46518d728fc2d68a7d705a7b809b0e' },
  { bank: 'geelong', productId: 'S80', name: 'iSaver', index: 3,
    cap: 24_999_999, minimum: 20000, from: 18,
    identityDigest: '530cef47c5b6631b878ea25a96a74c5311030bf68129b13654955907b2e0dad4',
    digest: 'c24eb44f774bf96cbe41982a5831bf983e2da9a3984baa465a7a13291bd64295' },
  // Bundle caps are in both the exact term and scoped deposit wording,
  // instead of balance_max. Added or changed bounds need another review.
  { bank: 'bcu', productId: '281', name: 'Boss Saver', index: 1, cap: 10_000_000, minimum: 50_000,
    from: 18, digest: '5db5f9cc8bf063af0c8f232c2b230c1db62d4bdd4d2a6155e696cbfa72ad7e6e' },
  { bank: 'pn', productId: '280', name: 'Savvy Saver Account', index: 1, cap: 10_000_000, minimum: 50_000,
    from: 18, digest: 'eedd68b4f5674d7d951bf7bf76834a19ae40288f47b98efa18c5733e3b74fda2' },
  { bank: 'gsb', productId: '2000-3100', name: 'Home Saver', index: 1, cap: 10_000_000,
    minimum: 200_000, from: 18, digest: '97213a53ff4b1020c20162ffc18338abb57592ef239b557981763ed0e2ba35ba' },
  { bank: 'gsb', productId: '2000-3200', name: 'Goal Saver', index: 1, cap: 5_000_000,
    minimum: 50_000, from: 18, to: 24, digest: '5c263493871e2618bea6d8d5d80aa07ecfbb5e51de52c36ff1189f4dffaaafb4' },
  { bank: 'boq', productId: '19906e88-5c03-ee11-8f6e-00224814d330', name: 'Smart Saver Account', index: 2,
    cap: 25_000_000, minimum: 100_000, from: 36, digest: 'b1761396425bd9b28c1e84c563facf3f3c7ed058d2dd98a00085c47a7a24ff53' },
  { bank: 'boq', productId: '1c906e88-5c03-ee11-8f6e-00224814d330', name: 'Future Saver Account', index: 3,
    cap: 5_000_000, minimum: 100_000, from: 14, to: 35, digest: '1b2f52832f702c2e0eec139950711f38455b32f77e50e53176d8ba97219aa0fd' },
];

/** Templates describe linked-account paths for a what-if only. No inference
 * that a customer or a return transfer qualifies. Drift disables the path. */
export function bonusTemplate(row: RateRow, detail: DecisionDetail) {
  const rule = templates.find(t => t.productId === row.product_id && t.index === row.rate_index && banks[t.bank].name === row.provider);
  if (!rule || row.ribbon_deposit_kind !== 'bonus' || !row.term ||
      row.account_class !== 'standard' || row.public_offer_id || row.balance_scope_evidence ||
      row.product_name !== rule.name ||
      row.product_key !== [row.provider, rule.productId, 'TRANS_AND_SAVINGS_ACCOUNTS', rule.name].join('|') ||
      detail.standardized?.identity?.productId !== rule.productId || detail.standardized.productKey !== row.product_key ||
      !detail.links ||
      !Array.isArray(detail.eligibility)) return null;
  // HomeME publishes an eligibility page but no separate CDR terms link.
  // Require that exact link in both representations and the reviewed PDF.
  if (rule.bank === 'me') {
    if (detail.links.terms !== undefined ||
        detail.links.eligibility !== 'https://www.mebank.com.au/banking/home-deposit-savings-account/' ||
        detail.standardized.links?.eligibility !== detail.links.eligibility) return null;
  } else if (typeof detail.links.terms !== 'string' ||
      !detail.links.terms.startsWith('https://' + banks[rule.bank].host + '/')) return null;
  if (rule.identityDigest) {
    if (row.rate_type !== (rule.bank === 'mystate' ? 'BUNDLE_BONUS' : 'BONUS') ||
        String(row.balance_min) !== (rule.bank === 'judo' ? '1' : '0') ||
        String(row.balance_max) !== String(rule.cap / 100)) return null;
    try {
      if (canonicalSha256([detail.eligibility, detail.links]) !== rule.identityDigest) return null;
    } catch { return null; }
  } else if (rule.bank === 'bcu' || rule.bank === 'pn') {
    if (row.rate_type !== 'BUNDLE_BONUS' || row.balance_min != null || row.balance_max != null) return null;
  } else if (row.rate_type !== 'BONUS' || String(row.balance_min) !== (rule.from === 14 ? '0' : '1') ||
      String(row.balance_max) !== String(rule.cap / 100)) return null;
  const age = (label: string) => detail.eligibility!.filter(e => e?.label === label).map(e => e.value);
  if (JSON.stringify(age('MIN_AGE')) !== JSON.stringify(['geelong', 'me'].includes(rule.bank) ? [] : [String(rule.from)]) ||
      JSON.stringify(age('MAX_AGE')) !== JSON.stringify(rule.to ? [String(rule.to)] : [])) return null;
  if (detail.rateConditions !== undefined && !validRateConditions(detail.rateConditions)) return null;
  const clauses = detail.rateConditions?.entries.filter(e => e.rateFamily === 'deposit' && e.rateIndex === rule.index) ?? [];
  if (clauses.some(e => e.tierSourcePointer)) return null;
  // A v2 clause can veto a reviewed route even when unrelated document
  // metadata prevents admitting the entire standardized product. Never
  // infer a qualification from its parsed fields or a generated fact ID.
  const standard = detail.standardized;
  if (standard.schemaVersion !== 2 || !Array.isArray(standard.facts) ||
      standard.identity.accountClass !== 'standard' || standard.links?.terms !== detail.links.terms ||
      standard.facts.some(f => !f || typeof f.kind !== 'string')) return null;
  const conditions = standard.facts.filter(f => f.kind === 'condition');
  if (conditions.some(f => f.scope?.rateFamily !== 'deposit' || !Array.isArray(f.scope.rateIndices) ||
      !f.scope.rateIndices.length || !f.scope.rateIndices.every(i => Number.isSafeInteger(i) && i > 0))) return null;
  const scoped = conditions.filter(f => f.scope!.rateIndices!.includes(rule.index));
  if (scoped.length !== clauses.length ||
      (scoped.length && standard.sourceProvenance?.sourceSha256 !== detail.rateConditions?.sourceSha256) ||
      scoped.some(f => typeof f.id !== 'string' || !f.id.trim()) ||
      new Set(scoped.map(f => f.id)).size !== scoped.length) return null;
  try {
    const digest = canonicalSha256([row.term,
      ...clauses.map(e => [e.rateSourcePointer, e.sourcePointer, e.text]),
      ...scoped.map(f => [f.canonicalKey, f.scope, f.provenance?.sourcePathBasis ?? null,
        f.provenance?.rateSourcePointer ?? null, f.provenance?.sourcePointer ?? null, f.provenance?.tierSourcePointer ?? null,
        f.conditionStatus, f.evidenceState, f.valueType, f.value ?? null, f.condition ?? null,
        f.parsedCondition ?? null, f.range ?? null, f.unit ?? null]),
    ]);
    if (rule.digest !== digest) return null;
  } catch { return null; }
  if (detail.decisionFacts !== undefined) {
    const facts = bonusEvidence(detail, row);
    if (facts?.state !== 'review' || facts.depositCents.length !== 1 || facts.depositCents[0] !== rule.minimum ||
        facts.signals.some(s => ['growth', 'withdrawals', 'newFunds', 'salary', 'restricted'].includes(s))) return null;
    // A newer edition can contradict an older reviewed path. Never broaden
    // a path in response to a parsed amount, absent metric or unknown kind.
    if (facts.rateOnly !== undefined) return null;
    if (facts.measurements !== undefined || facts.unparsedSources !== undefined || facts.unparsedReasons !== undefined) {
      const metrics = readMeasurements(facts, detail, row);
      if (!metrics || metrics.some(m => !matchesReviewedMetric(rule, m))) return null;
    }
  }
  const guide = detail.decisionGuide;
  // The shared P&N / BCU description explicitly permits withdrawals.
  // Accept just that reviewed sentence, never a substring or a new clause.
  const withdrawalText = (rule.bank === 'pn' || rule.bank === 'bcu') && typeof detail.description === 'string' &&
    canonicalSha256(detail.description) === 'db5fc241ce7a8144b56f1e47654a19ea46acafbc927e3b7d75cf405f9a46e9e2';
  if (detail.decisionFacts?.guideVersion !== undefined && (!guide || detail.decisionFacts.guideVersion !== 1)) return null;
  if (guide !== undefined && (!guide || guide.version !== 1 || guide.conflict !== undefined ||
      guide.tiers !== undefined || (guide.productRule !== undefined && !rule.identityDigest) ||
      (guide.context !== undefined && (!safeClues(guide.context) || guide.context.source !== 'description' ||
        !!guide.context.withdrawalLimits?.length ||
        guide.context.depositCents.some(n => n !== rule.minimum) ||
        guide.context.signals.some(s => s === 'withdrawals' ? !withdrawalText : !['external', 'linked', 'purchases'].includes(s)))))) return null;
  return rule;
}

// Compatible measurements may accompany the exact signed-off wording
// above. Any new restriction or conflicting value needs another review.
function matchesReviewedMetric(rule: Template, m: NonNullable<ReturnType<typeof readMeasurements>>[number]) {
  switch (m.kind) {
    case 'spendMeCents': return rule.bank === 'me' && m.value === rule.minimum;
    case 'baseMilliPercent':
      return (rule.bank === 'me' || (rule.bank === 'boq' && rule.index === 2)) && m.value === 50;
    case 'activity': return !['me', 'judo', 'geelong'].includes(rule.bank) && m.value === 5;
    case 'dailyMonthly': case 'tiered': return rule.bank === 'judo';
    case 'glideOrBasic': return rule.bank === 'mystate';
    case 'bonusCapCents': return (rule.bank === 'bcu' || rule.bank === 'pn') && m.value === rule.cap;
    case 'existingCustomers': case 'newCustomers': case 'newAccounts': case 'standardAbove':
      return rule.bank === 'bcu' || rule.bank === 'pn';
    default: return false;
  }
}

function currentSaver(context: RateConditionContext, selection: RateRow, today: string) {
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
  if (!detail || !withinReview(today)) return null;
  const marker = (details as { decision_measurement_version?: unknown }).decision_measurement_version;
  if (marker !== undefined && (marker !== 1 || (detail as DecisionDetail).decisionFacts?.measurementVersion !== 1)) return null;
  return { row, detail, day: core.run_date };
}

export function currentWithdrawalLimit(context: RateConditionContext, selection: RateRow, today: string) {
  const match = currentSaver(context, selection, today);
  if (!match) return null;
  const guide = productGuide(match.detail, match.row, 'Savings', match.day, today);
  return guide && !guide.conflict ? guide.rule?.withdrawals ?? null : null;
}

export function currentTemplate(context: RateConditionContext, selection: RateRow, today: string) {
  const match = currentSaver(context, selection, today);
  if (!match) return null;
  const { row, detail, day } = match;
  const rule = bonusTemplate(row, detail);
  if (rule?.identityDigest) {
    const guide = productGuide(detail, row, 'Savings', day, today);
    if (!guide?.rule || guide.conflict || guide.rule.deposit !== rule.minimum ||
        guide.rule.withdrawals !== undefined) return null;
    if (rule.bank === 'me' && (!guide.rule.spendMe || !guide.rule.terms)) return null;
    if (rule.bank === 'judo' && (!guide.rule.nominatedOnly || guide.rule.minimumHeld !== 100_000 ||
        guide.rule.dailyWithdrawal !== 2_000_000)) return null;
  }
  return rule;
}

/** Identity picker for existing account holders. Same mandatory profile
 * gate as Saved, with no suggested rates, new applications or auto-selection. */
export function heldAccountOptions(context: RateConditionContext, today: string) {
  const rows = context.core?.sections.Savings?.rates;
  if (!rows || !context.details || context.core?.run_date !== today || !isMandatoryEligibilityReady()) return [];
  const matches = templates.flatMap(rule => {
    const key = [banks[rule.bank].name, rule.productId, 'TRANS_AND_SAVINGS_ACCOUNTS', rule.name].join('|');
    return rowsForProductKey(rows, key).filter(row => row.rate_index === rule.index && row.exact_alert_eligible !== false);
  });
  return mandatoryEligibleRows(matches).flatMap(row => {
    const rule = currentTemplate(context, row, today);
    return rule ? [{ row, rule }] : [];
  }).sort((a, b) => a.rule.minimum - b.rule.minimum || a.row.product_key.localeCompare(b.row.product_key));
}
