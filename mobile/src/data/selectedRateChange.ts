import { hasBalanceScope, verifiedBalanceScope } from './balanceScopeEvidence';
import { sha256 } from '@noble/hashes/sha256';
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils';

import type { NormalizedProductFact, RateRow, SectionKey } from '../types';
import { SECTION_KEYS } from '../types';
import { legacyRateTierSignature, rateTierSignature } from './deviceRateTierSignature';
import { scopedRateConditions, type RateConditionContext } from './rateConditions';
import { toFraction } from './rateNumbers';
import { consecutiveDays } from '../lib/calendarDate';
import { summarizeProductBestRateSeries } from './productHistoryModel';
import { getStandardizedDetail } from './standardizedProductDetail';
import { hasExplicitTdPaymentConflict } from './tdPaymentCadenceConflict';

export type SelectedRateMetric = 'rate' | 'comparison_rate' | 'ongoing_rate';

export interface SelectedRateObservation {
  termsHash: string;
  rate?: number;
  comparison_rate?: number;
  ongoing_rate?: number;
}

export interface SelectedRateEdition {
  schemaVersion: 3;
  /** Older cached editions predate the versioned projection. */
  tierIdentityVersion?: 1;
  runDate: string;
  /** Exact immutable revision selected for this publication date. */
  sourceIdentity: string;
  /** Exact next published edition proved by the validated dates index. */
  successorRunDate: string | null;
  offers: Record<string, SelectedRateObservation>;
}

const hash = (value: unknown) => bytesToHex(sha256(utf8ToBytes(JSON.stringify(value))));
const offerKey = (section: SectionKey, row: RateRow) =>
  JSON.stringify([section, row.product_key, rateTierSignature(row)]);

type SelectedRateValueRow = {
  rate?: string | number | null;
  comparison_rate?: string | number | null;
  ongoing_rate?: string | number | null;
};

export function selectedRateMetricForRankedValue(
  row: SelectedRateValueRow,
  preferredMetric: SelectedRateMetric,
  rankedValue: string | number | null | undefined,
): SelectedRateMetric {
  if (preferredMetric === 'rate') return 'rate';
  const preferred = toFraction(row[preferredMetric]);
  const ranked = toFraction(rankedValue);
  return preferred !== null && ranked !== null && preferred === ranked ? preferredMetric : 'rate';
}

function rateFactTerms(fact: NormalizedProductFact): unknown {
  if (fact.kind !== 'rate') return fact;
  // The numeric observation may change while the offer remains continuous, but
  // its audience, cadence and qualifying wording are part of the offer terms.
  return {
    id: fact.id,
    groupId: fact.groupId,
    parentId: fact.parentId,
    kind: fact.kind,
    canonicalKey: fact.canonicalKey,
    label: fact.label,
    sourceType: fact.sourceType,
    cadence: fact.cadence,
    appliesTo: fact.appliesTo,
    condition: fact.condition,
    criteriaVersion: fact.criteriaVersion,
  };
}

function detailHash(context: RateConditionContext, row: RateRow, memo: Map<string, string>): string | null {
  const cached = memo.get(row.product_key);
  if (cached) return cached;
  const detail = context.details?.products[row.product_key];
  if (!detail) return null;
  const standardized = getStandardizedDetail(detail);
  const value = standardized
    ? hash([
        standardized.identity,
        standardized.access,
        standardized.links,
        standardized.documents,
        standardized.facts,
      ])
    : hash([
        detail.description,
        detail.fees,
        detail.eligibility,
        detail.constraints,
        detail.features,
        detail.facts?.map(rateFactTerms),
      ]);
  memo.set(row.product_key, value);
  return value;
}

function observation(
  context: RateConditionContext,
  row: RateRow,
  section: SectionKey,
  memo: Map<string, string>,
): SelectedRateObservation | null {
  if (hasBalanceScope(row) && !verifiedBalanceScope(row)) return null;
  if (row.exact_alert_eligible === false) return null;
  if (section === 'TD' && (!(row.term || row.term_months) || !row.interest_payment)) return null;
  // A missing bound is not proof that two deposit amounts qualify for the same tier.
  if (section !== 'Mortgage' && row.balance_min == null && row.balance_max == null) return null;
  const conditions = scopedRateConditions(row, section, context);
  if (conditions.status !== 'available') return null;
  if (section === 'TD' && hasExplicitTdPaymentConflict(row, conditions.entries)) return null;
  const productTerms = detailHash(context, row, memo);
  if (!productTerms) return null;
  const values: Partial<Record<SelectedRateMetric, number>> = {};
  for (const metric of ['rate', 'comparison_rate', 'ongoing_rate'] as const) {
    const value = toFraction(row[metric]);
    if (value !== null) values[metric] = value;
  }
  if (!Object.keys(values).length) return null;
  return {
    termsHash: hash([
      productTerms,
      conditions.entries
        .map(entry => [entry.tierSourcePointer ? 'tier' : 'rate', entry.text])
        .sort(),
    ]),
    ...values,
  };
}

/** The same verified condition gate for a core-only published move shown
 * after details become available. Unknown details do not invent a conflict. */
export function verifiedTdPaymentCadenceConflict(context: RateConditionContext, row: RateRow): boolean {
  const conditions = scopedRateConditions(row, 'TD', context);
  return conditions.status === 'available' && hasExplicitTdPaymentConflict(row, conditions.entries);
}

export function buildSelectedRateEdition(
  context: RateConditionContext,
  sourceIdentity: string,
): SelectedRateEdition | null {
  if (!context.core || !context.details || !context.manifest || !context.coreIntegrity) return null;
  if (!/^revision:[1-9]\d*:[a-f0-9]{64}:[a-f0-9]{64}$/.test(sourceIdentity)) return null;
  const counts = new Map<string, number>();
  for (const section of SECTION_KEYS) {
    for (const row of context.core.sections[section].rates) {
      const key = offerKey(section, row);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  }
  const offers: Record<string, SelectedRateObservation> = {};
  const memo = new Map<string, string>();
  for (const section of SECTION_KEYS) {
    for (const row of context.core.sections[section].rates) {
      const key = offerKey(section, row);
      if (counts.get(key) !== 1) continue;
      const value = observation(context, row, section, memo);
      if (value) offers[key] = value;
    }
  }
  return { schemaVersion: 3, tierIdentityVersion: 1, runDate: context.core.run_date, sourceIdentity, successorRunDate: null, offers };
}

export async function buildSelectedRateEditionCooperatively(
  context: RateConditionContext,
  sourceIdentity: string,
  options: {
    shouldContinue: () => boolean;
    yieldControl: () => Promise<void>;
    chunkSize?: number;
  },
): Promise<SelectedRateEdition | null> {
  if (!context.core || !context.details || !context.manifest || !context.coreIntegrity) return null;
  if (!/^revision:[1-9]\d*:[a-f0-9]{64}:[a-f0-9]{64}$/.test(sourceIdentity)) return null;
  if (!options.shouldContinue()) return null;
  const chunkSize = Math.max(1, Math.floor(options.chunkSize ?? 256));
  let processed = 0;
  const checkpoint = async () => {
    processed++;
    if (processed % chunkSize !== 0) return options.shouldContinue();
    await options.yieldControl();
    return options.shouldContinue();
  };
  const counts = new Map<string, number>();
  for (const section of SECTION_KEYS) {
    for (const row of context.core.sections[section].rates) {
      const key = offerKey(section, row);
      counts.set(key, (counts.get(key) ?? 0) + 1);
      if (!(await checkpoint())) return null;
    }
  }
  const offers: Record<string, SelectedRateObservation> = {};
  const memo = new Map<string, string>();
  for (const section of SECTION_KEYS) {
    for (const row of context.core.sections[section].rates) {
      const key = offerKey(section, row);
      if (counts.get(key) === 1) {
        const value = observation(context, row, section, memo);
        if (value) offers[key] = value;
      }
      if (!(await checkpoint())) return null;
    }
  }
  if (!options.shouldContinue()) return null;
  return { schemaVersion: 3, tierIdentityVersion: 1, runDate: context.core.run_date, sourceIdentity, successorRunDate: null, offers };
}

export function previousRateEditionForRefresh(
  retained: SelectedRateEdition | undefined,
  previousRunDate: string | undefined,
  incomingRunDate: string,
  adjacent: SelectedRateEdition | undefined,
  isAdjacentPublication: boolean,
  selectedPreviousSourceIdentity: string | undefined,
): SelectedRateEdition | undefined {
  if (previousRunDate === incomingRunDate) {
    // The retained sidecar holds yesterday's offers. Its successor is the installed edition.
    return retained?.successorRunDate === incomingRunDate && consecutiveDays(retained.runDate, incomingRunDate) &&
      retained.sourceIdentity === selectedPreviousSourceIdentity ? retained : undefined;
  }
  if (!isAdjacentPublication || !adjacent || adjacent.runDate !== previousRunDate ||
      !consecutiveDays(adjacent.runDate, incomingRunDate) ||
      adjacent.sourceIdentity !== selectedPreviousSourceIdentity) return undefined;
  return { ...adjacent, successorRunDate: incomingRunDate };
}

export function validSelectedRateEdition(value: unknown): value is SelectedRateEdition {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const edition = value as Partial<SelectedRateEdition>;
  if (edition.schemaVersion !== 3 || (edition.tierIdentityVersion !== undefined && edition.tierIdentityVersion !== 1) ||
      typeof edition.runDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}/.test(edition.runDate) || !edition.offers ||
      typeof edition.offers !== 'object' || Array.isArray(edition.offers)) return false;
  if (typeof edition.sourceIdentity !== 'string' ||
      !/^revision:[1-9]\d*:[a-f0-9]{64}:[a-f0-9]{64}$/.test(edition.sourceIdentity)) return false;
  if (edition.successorRunDate !== null &&
      (typeof edition.successorRunDate !== 'string' ||
       !/^\d{4}-\d{2}-\d{2}/.test(edition.successorRunDate) ||
       edition.successorRunDate <= edition.runDate)) return false;
  return Object.values(edition.offers).every(item => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return false;
    const observation = item as SelectedRateObservation;
    if (!/^[a-f0-9]{64}$/.test(observation.termsHash)) return false;
    return (['rate', 'comparison_rate', 'ongoing_rate'] as const).every(metric =>
      observation[metric] === undefined ||
      (typeof observation[metric] === 'number' && Number.isFinite(observation[metric])),
    );
  });
}

export function selectedRateChange(
  previous: SelectedRateEdition | undefined,
  current: RateConditionContext,
  selected: RateRow,
  section: SectionKey,
  metric: SelectedRateMetric,
  displayed: number | string | null | undefined,
) {
  if (!previous || !current.core || previous.successorRunDate !== current.core.run_date ||
      !consecutiveDays(previous.runDate, current.core.run_date)) return null;
  const rows = current.core.sections[section].rates;
  const signature = rateTierSignature(selected);
  const matches = rows.filter(row =>
    row.product_key === selected.product_key && rateTierSignature(row) === signature);
  if (matches.length !== 1 || matches[0] !== selected) return null;
  const after = observation(current, selected, section, new Map());
  const key = previous.tierIdentityVersion === undefined
    ? JSON.stringify([section, selected.product_key, legacyRateTierSignature(selected)])
    : offerKey(section, selected);
  const before = previous.offers[key];
  const beforeRate = before?.[metric];
  const afterRate = after?.[metric];
  const displayedRate = toFraction(displayed);
  if (!before || !after || before.termsHash !== after.termsHash ||
      beforeRate === undefined || afterRate === undefined ||
      displayedRate === null || displayedRate !== afterRate) return null;
  return summarizeProductBestRateSeries(
    [previous.runDate, current.core.run_date],
    [beforeRate, afterRate],
  );
}
