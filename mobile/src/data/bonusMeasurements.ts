import type { RateRow } from '../types';
import type { DecisionDetail } from './bonusEvidence';
import { validRateConditions } from './rateConditions';

const kinds = {
  dailyMonthly: 'flag', tiered: 'flag', wholeBalance: 'flag', dailyClosing: 'flag', paidLastDay: 'flag',
  calculatedToPenultimate: 'flag', paidLastBusinessDay: 'flag', existingCustomers: 'flag',
  newCustomers: 'flag', newAccounts: 'flag', nonNegative: 'flag', additionalToBase: 'flag',
  glideOrBasic: 'flag', applicableUpToCents: 'money', portionAboveCents: 'money', introMonths: 'months',
  priorHoldingMonths: 'months', baseOtherwise: 'flag', baseMilliPercent: 'rate',
  fixedBonusMilliPercent: 'rate', unconditionalMilliPercent: 'rate', openedBefore: 'date', minAge: 'count',
  maxAge: 'count', positiveBalance: 'flag', creditThroughout: 'flag', closureForfeit: 'flag',
  noTransfers: 'flag', loseBoth: 'flag', combinedGrowth: 'flag', excludeOffsets: 'flag', onlineOpening: 'flag',
  newToProduct: 'flag', standardAbove: 'flag',
  deposit: 'flag', spendMeCents: 'money', singleCents: 'money',
  growth: 'flag', growthCents: 'money', growthUnder21Cents: 'money', growthFrom21Cents: 'money',
  activity: 'count', withdrawals: 'allowance', withdrawalCents: 'money', interestExcluded: 'flag',
  interestNotDeposit: 'flag',
  penultimateBankingDay: 'boundary', lastBusinessDay: 'boundary',
  fundsOlderDays: 'days', firstMonths: 'months', linkedByDays: 'days', noticeDays: 'days',
  noBonusAboveCents: 'money', bonusCapCents: 'money', combinedAboveCents: 'money', combinedCapCents: 'money',
  seasonalForfeit: 'flag', lowestBalance: 'flag', tierPortions: 'flag', invitation: 'flag',
  community: 'flag', fallback: 'flag', locked: 'flag',
} as const;
export type MeasureKind = keyof typeof kinds;
type Source = 'term' | number;
type Item = { kind: MeasureKind; value: number; sources: Source[] };
type Scope = { rateIndex: number | null; state?: string; measurements?: unknown; unparsedSources?: unknown;
  unparsedReasons?: unknown;
  sources: (string | number)[]; tierSourcePointer?: string };

function valid(kind: MeasureKind, value: number) {
  if (!Number.isSafeInteger(value) || value < 0) return false;
  switch (kinds[kind]) {
    case 'money': return value <= 100_000_000_000;
    case 'rate': return value <= 100_000;
    case 'date': {
      if (value < 19000101 || value > 21991231) return false;
      const date = String(value).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
      const time = Date.parse(date);
      return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date;
    }
    case 'allowance': return value < 100;
    case 'boundary': return value <= 1;
    case 'flag': return value === 1;
    case 'days': return value > 0 && value < 1000;
    default: return value > 0 && value < 100;
  }
}

/** A clue must point back to a real source from the selected rate or the
 * exact tier. Never convert an extension or a missing value into eligibility.
 * null is malformed evidence, [] is a legacy or unmeasured disclosure. */
export function readMeasurements(scope: Scope, detail: DecisionDetail, row: RateRow, rateOnly = false): Item[] | null {
  const list = scope.measurements;
  if (list === undefined && scope.unparsedSources === undefined && scope.unparsedReasons === undefined) return [];
  if (!Array.isArray(list) || list.length > 64 ||
      !Number.isSafeInteger(row.rate_index) || !row.rate_index || row.rate_index < 1 || scope.rateIndex !== row.rate_index ||
      !Array.isArray(scope.sources) || new Set(scope.sources).size !== scope.sources.length) return null;
  const tier = scope.tierSourcePointer;
  if (rateOnly) {
    if (scope.state !== 'unscoped' || tier !== undefined) return null;
  } else if (tier === undefined ? scope.state !== 'review' && scope.state !== 'conflict' :
    typeof tier !== 'string' || !tier) return null;
  const conditions = detail.rateConditions;
  if (conditions !== undefined && !validRateConditions(conditions)) return null;
  const entries = conditions?.entries ?? [];
  const refs = new Set(scope.sources);
  const unmatched = scope.unparsedSources === undefined ? [] : scope.unparsedSources;
  if (!Array.isArray(unmatched) || unmatched.length > refs.size || new Set(unmatched).size !== unmatched.length ||
      !unmatched.every(n => refs.has(n))) return null;
  const missed = new Set(unmatched);
  if (scope.unparsedReasons !== undefined && (!Array.isArray(scope.unparsedReasons) ||
      scope.unparsedReasons.length !== unmatched.length || !scope.unparsedReasons.every(reason =>
        ['label', 'periodCode', 'unspecified', 'durationWithoutSubject', 'website', 'review'].includes(reason)))) return null;
  if (tier === undefined && (typeof row.term === 'string' && !!row.term.trim()) !== refs.has('term')) return null;
  if (entries.some((entry, n) => entry.rateFamily === 'deposit' && entry.rateIndex === row.rate_index &&
      (entry.tierSourcePointer ?? undefined) === tier && entry.text.trim() && !refs.has(n))) return null;
  for (const n of refs) {
    if (n === 'term' && tier === undefined && typeof row.term === 'string' && row.term.trim()) continue;
    const entry = typeof n === 'number' && Number.isSafeInteger(n) && n >= 0 && entries[n];
    if (!entry || entry.rateIndex !== row.rate_index || entry.rateFamily !== 'deposit' ||
        (entry.tierSourcePointer ?? undefined) !== tier || !entry.text.trim() ||
        (tier && (!entry.sourcePointer.startsWith(tier + '/') ||
          entry.rateSourcePointer !== tier.split('/tiers/')[0]))) return null;
  }
  const seen = new Set<string>();
  for (const item of list) {
    if (typeof item?.kind !== 'string' || !Object.prototype.hasOwnProperty.call(kinds, item.kind) ||
        !valid(item.kind, item.value) || !Array.isArray(item.sources) || !item.sources.length ||
        new Set(item.sources).size !== item.sources.length ||
        !item.sources.every((n: Source) => refs.has(n) && !missed.has(n))) return null;
    const key = item.kind + ':' + item.value;
    if (seen.has(key)) return null;
    seen.add(key);
  }
  return list;
}

export function measurementGroups(items: Item[]) {
  const groups = new Map<MeasureKind, number[]>();
  for (const { kind, value } of items) {
    const values = groups.get(kind) ?? [];
    values.push(value);
    groups.set(kind, values);
  }
  return [...groups].map(([kind, values]) => ({ kind, values, unit: kinds[kind], conflict: values.length > 1 }));
}
