import { getMandatoryEligibilityRevision, hasMandatoryRequirements } from './eligibilityGate';
import type {
  CorePayload,
  ProductDetail,
  SectionKey,
} from '../types';
import { SECTION_KEYS } from '../types';
import { consecutiveDays, isValidCalendarDate } from '../lib/calendarDate';
import { toFraction, visibleAccountRows } from './format';
import { yieldToUi } from '../lib/yieldToUi';
import { getSuitabilityAllowed, getSuitabilityRevision } from './suitabilityGate';
import {
  bankHistoryPairKey,
  quarantinedBankHistoryPairs,
  type CoreIntegrityContext,
} from './sectionIntegrity';
import {
  DEFAULT_PASS_THROUGH_WINDOW_DAYS,
  MOVE_DIRS,
  type BankInsightsPayload,
  type BankRateEvent,
  type BankSectionSeries,
  type BehaviourDirectionSummary,
  type BehaviourProviderSummary,
  type BehaviourSectionSummary,
  type PassThroughConfidence,
} from './bankInsightsTypes';

export type {
  BankInsightsPayload,
  BankMoveDir,
  BankRateEvent,
  BankSectionSeries,
  BehaviourDirectionSummary,
  BehaviourProviderSummary,
  BehaviourSectionSummary,
  PassThroughConfidence,
} from './bankInsightsTypes';

export {
  comparePassThroughRows,
  decisionsFromRbaSeries,
  passThroughDaysLabel,
  rbaPassThrough,
  rbaPassThroughDecisionList,
  rbaPassThroughMultiSection,
  rbaResponseWindowList,
  resolvePassThroughDecisions,
  scorablePassThroughDecisions,
} from './bankPassThrough';
export type {
  MultiSectionPassThroughModel,
  MultiSectionPassThroughRow,
  PassThroughModel,
  PassThroughOpts,
  PassThroughRow,
  PassThroughSourceDecision,
  PassThroughStatus,
  RbaDecisionRef,
  RbaResponseWindowRef,
} from './bankPassThrough';

export {
  bankEventMedianContext,
  bankSnapshotAt,
  bankTrendChartModel,
  eventsOnDate,
  marketPulse,
  recentBankEvents,
  topMovers,
} from './bankInsightsQuery';
export type {
  BankEventRateContext,
  BankSnapshotRow,
  BankTrendModel,
  MarketPulse,
  MoverRow,
  RecentEventsOpts,
} from './bankInsightsQuery';

/**
 * Apply the app's shared standard-product gate to pre-aggregated bank insights.
 *
 * The history feed has no product keys, so an aggregate cannot be split safely
 * after download. Standard-only mode retains complete history only for
 * provider/sections whose current catalogue is entirely visible. Mixed
 * catalogues get a product-row-derived snapshot at the current run date, so the
 * Explorer remains useful without leaking their unfilterable historical rates.
 */
function explorerVisibleRows(
  rows: CorePayload['sections'][SectionKey]['rates'],
  detailsProducts?: Record<string, ProductDetail> | null,
) {
  return visibleAccountRows(rows, false, detailsProducts);
}

function median(values: number[]): number {
  const sorted = values.slice().sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

function currentStandardSeries(
  rows: CorePayload['sections'][SectionKey]['rates'],
  section: SectionKey,
  length: number,
  currentIndex: number,
): BankSectionSeries | null {
  if (currentIndex < 0) return null;
  const values = rows
    .map((row) => toFraction(row.rate))
    .filter((value): value is number => value != null && value > 0);
  if (!values.length) return null;

  const medians: (number | null)[] = Array(length).fill(null);
  const best: (number | null)[] = Array(length).fill(null);
  const count: (number | null)[] = Array(length).fill(null);
  medians[currentIndex] = median(values);
  best[currentIndex] = section === 'Mortgage' ? Math.min(...values) : Math.max(...values);
  count[currentIndex] = values.length;
  return { median: medians, best, count };
}

let suitabilityFilterCache: {
  payload: BankInsightsPayload;
  core: CorePayload;
  detailsProducts: Record<string, ProductDetail> | null | undefined;
  integrity: CoreIntegrityContext | null | undefined;
  revision: number;
  mandatoryRevision: number;
  includeNonStandard: boolean;
  result: BankInsightsPayload | null;
} | null = null;

function filterBankInsightsForSectionIntegrity(
  payload: BankInsightsPayload,
  integrity: CoreIntegrityContext | null | undefined,
): BankInsightsPayload {
  const quarantinedPairs = quarantinedBankHistoryPairs(integrity);
  if (!quarantinedPairs.size) return payload;

  const banks: BankInsightsPayload['banks'] = {};
  for (const [provider, sections] of Object.entries(payload.banks)) {
    const retained = Object.fromEntries(
      Object.entries(sections).filter(([key]) => {
        const section = SECTION_KEYS.find(section => section === key);
        return !section || !quarantinedPairs.has(bankHistoryPairKey(provider, section));
      }),
    ) as Partial<Record<SectionKey, BankSectionSeries>>;
    if (Object.keys(retained).length) banks[provider] = retained;
  }

  const behaviour: BankInsightsPayload['behaviour'] = {};
  for (const section of SECTION_KEYS) {
    const summary = payload.behaviour?.[section];
    if (!summary) continue;
    const providers = Object.fromEntries(
      Object.entries(summary.providers).filter(([provider]) =>
        !quarantinedPairs.has(bankHistoryPairKey(provider, section)),
      ),
    );
    if (Object.keys(providers).length) behaviour[section] = { ...summary, providers };
  }

  return {
    ...payload,
    banks,
    events: payload.events.filter((event) =>
      !quarantinedPairs.has(bankHistoryPairKey(event.provider, event.section)),
    ),
    behaviour: Object.keys(behaviour).length ? behaviour : undefined,
  };
}

type SuitabilityPairIndex = {
  historicalPairs: Set<string>;
  visibleByPair: Map<string, CorePayload['sections'][SectionKey]['rates']>;
};

type SuitabilityFilterArgs = {
  payload: BankInsightsPayload;
  core: CorePayload;
  includeNonStandard: boolean;
  detailsProducts?: Record<string, ProductDetail> | null;
  suitabilityRevision: number;
  integrity?: CoreIntegrityContext | null;
};

function suitabilityFilterArguments(
  payload: BankInsightsPayload | null | undefined,
  core: CorePayload | null | undefined,
  includeNonStandard: boolean,
  detailsProducts: Record<string, ProductDetail> | null | undefined,
  suitabilityRevision: number,
  integrity: CoreIntegrityContext | null | undefined,
): SuitabilityFilterArgs | null {
  if (!payload || !core) return null;
  return { payload, core, includeNonStandard, detailsProducts, suitabilityRevision, integrity };
}

function readSuitabilityFilterCache(args: SuitabilityFilterArgs): BankInsightsPayload | null | undefined {
  const mandatoryRevision = getMandatoryEligibilityRevision();
  if (
    suitabilityFilterCache?.payload === args.payload &&
    suitabilityFilterCache.core === args.core &&
    suitabilityFilterCache.detailsProducts === args.detailsProducts &&
    suitabilityFilterCache.integrity === args.integrity &&
    suitabilityFilterCache.revision === args.suitabilityRevision &&
    suitabilityFilterCache.mandatoryRevision === mandatoryRevision &&
    suitabilityFilterCache.includeNonStandard === args.includeNonStandard
  ) return suitabilityFilterCache.result;
  return undefined;
}

function rememberSuitabilityFilter(args: SuitabilityFilterArgs, result: BankInsightsPayload | null): BankInsightsPayload | null {
  suitabilityFilterCache = {
    payload: args.payload,
    core: args.core,
    detailsProducts: args.detailsProducts,
    integrity: args.integrity,
    revision: args.suitabilityRevision,
    mandatoryRevision: getMandatoryEligibilityRevision(),
    includeNonStandard: args.includeNonStandard,
    result,
  };
  return result;
}

function visibleSectionRows(
  rows: CorePayload['sections'][SectionKey]['rates'],
  includeNonStandard: boolean,
  detailsProducts?: Record<string, ProductDetail> | null,
) {
  return includeNonStandard ? visibleAccountRows(rows, true, detailsProducts) : explorerVisibleRows(rows, detailsProducts);
}

function collectSectionPairs(
  index: SuitabilityPairIndex,
  section: SectionKey,
  rows: CorePayload['sections'][SectionKey]['rates'],
  visibleRows: CorePayload['sections'][SectionKey]['rates'],
): void {
  // Row-level: a hidden conditional or non-standard row can share its product key with a visible base row.
  const visibleSet = new Set(visibleRows);
  const byProvider = new Map<string, typeof rows>();
  const visibleByProvider = new Map<string, typeof rows>();
  for (const row of rows) {
    const providerRows = byProvider.get(row.provider);
    if (providerRows) providerRows.push(row);
    else byProvider.set(row.provider, [row]);
  }
  for (const row of visibleRows) {
    const providerRows = visibleByProvider.get(row.provider);
    if (providerRows) providerRows.push(row);
    else visibleByProvider.set(row.provider, [row]);
  }
  for (const [provider, providerRows] of byProvider) {
    const key = bankHistoryPairKey(provider, section);
    const visibleProviderRows = visibleByProvider.get(provider) ?? [];
    if (visibleProviderRows.length) index.visibleByPair.set(key, visibleProviderRows);
    if (
      !hasMandatoryRequirements() && providerRows.length > 0 &&
      providerRows.every((row) => visibleSet.has(row))
    ) {
      index.historicalPairs.add(key);
    }
  }
}

function projectFilteredBankInsights(
  integrityPayload: BankInsightsPayload,
  core: CorePayload,
  index: SuitabilityPairIndex,
): BankInsightsPayload {
  const banks: BankInsightsPayload['banks'] = {};
  const currentIndex = integrityPayload.run_dates.indexOf(core.run_date);
  for (const [provider, sections] of Object.entries(integrityPayload.banks)) {
    const filteredSections: Partial<Record<SectionKey, BankSectionSeries>> = {};
    for (const section of SECTION_KEYS) {
      const series = sections[section];
      if (!series) continue;
      const key = bankHistoryPairKey(provider, section);
      if (index.historicalPairs.has(key)) {
        filteredSections[section] = series;
        continue;
      }
      const current = currentStandardSeries(
        index.visibleByPair.get(key) ?? [],
        section,
        integrityPayload.run_dates.length,
        currentIndex,
      );
      if (current) filteredSections[section] = current;
    }
    if (Object.keys(filteredSections).length) banks[provider] = filteredSections;
  }

  const behaviour: BankInsightsPayload['behaviour'] = {};
  for (const section of SECTION_KEYS) {
    const summary = integrityPayload.behaviour?.[section];
    if (!summary) continue;
    const providers = Object.fromEntries(
      Object.entries(summary.providers).filter(([provider]) =>
        index.historicalPairs.has(bankHistoryPairKey(provider, section)),
      ),
    );
    if (Object.keys(providers).length) behaviour[section] = { ...summary, providers };
  }

  return {
    ...integrityPayload,
    banks,
    events: integrityPayload.events.filter((event) =>
      index.historicalPairs.has(bankHistoryPairKey(event.provider, event.section)),
    ),
    behaviour: Object.keys(behaviour).length ? behaviour : undefined,
  };
}

function beginSuitabilityFilter(args: SuitabilityFilterArgs):
  { done: BankInsightsPayload | null } | { integrityPayload: BankInsightsPayload } {
  const integrityPayload = filterBankInsightsForSectionIntegrity(args.payload, args.integrity);
  if (args.includeNonStandard && !hasMandatoryRequirements()) return { done: rememberSuitabilityFilter(args, integrityPayload) };
  if (getSuitabilityAllowed()?.size === 0) return { done: rememberSuitabilityFilter(args, null) };
  return { integrityPayload };
}

export function filterBankInsightsForSuitability(
  payload: BankInsightsPayload | null | undefined,
  core: CorePayload | null | undefined,
  includeNonStandard: boolean,
  detailsProducts?: Record<string, ProductDetail> | null,
  suitabilityRevision = getSuitabilityRevision(),
  integrity?: CoreIntegrityContext | null,
): BankInsightsPayload | null {
  const args = suitabilityFilterArguments(payload, core, includeNonStandard, detailsProducts, suitabilityRevision, integrity);
  if (!args) return null;
  // Product and bank screens share this immutable projection. Profile changes
  // install a new mandatory-gate revision; bypassing reuse for every active
  // profile rescanned the complete catalogue on each screen mount.
  const cached = readSuitabilityFilterCache(args);
  if (cached !== undefined) return cached;
  const began = beginSuitabilityFilter(args);
  if ('done' in began) return began.done;
  const index: SuitabilityPairIndex = { historicalPairs: new Set(), visibleByPair: new Map() };
  for (const section of SECTION_KEYS) {
    const rows = args.core.sections[section]?.rates ?? [];
    collectSectionPairs(index, section, rows, visibleSectionRows(rows, args.includeNonStandard, args.detailsProducts));
  }
  return rememberSuitabilityFilter(args, projectFilteredBankInsights(began.integrityPayload, args.core, index));
}

/** Same projection as {@link filterBankInsightsForSuitability}, yielding through a full catalogue scan. */
export async function filterBankInsightsForSuitabilityCooperatively(
  payload: BankInsightsPayload | null | undefined,
  core: CorePayload | null | undefined,
  includeNonStandard: boolean,
  detailsProducts?: Record<string, ProductDetail> | null,
  suitabilityRevision = getSuitabilityRevision(),
  integrity?: CoreIntegrityContext | null,
  control: { cancelled?: () => boolean; yieldControl?: () => Promise<void>; now?: () => number } = {},
): Promise<BankInsightsPayload | null> {
  const yieldControl = control.yieldControl ?? (() => yieldToUi(0));
  const now = control.now ?? (() => performance.now());
  const cancelled = control.cancelled ?? (() => false);
  const args = suitabilityFilterArguments(payload, core, includeNonStandard, detailsProducts, suitabilityRevision, integrity);
  if (!args) return null;
  const cached = readSuitabilityFilterCache(args);
  if (cached !== undefined) return cached;
  await yieldControl();
  if (cancelled()) return null;
  const began = beginSuitabilityFilter(args);
  if ('done' in began) return began.done;
  const mandatoryAtStart = getMandatoryEligibilityRevision();
  const index: SuitabilityPairIndex = { historicalPairs: new Set(), visibleByPair: new Map() };
  let started = now();
  const chunk = 24;
  const eligibilityMoved = () => getMandatoryEligibilityRevision() !== mandatoryAtStart;
  for (const section of SECTION_KEYS) {
    const rows: CorePayload['sections'][SectionKey]['rates'] = args.core.sections[section]?.rates ?? [];
    const visible: CorePayload['sections'][SectionKey]['rates'] = [];
    for (let offset = 0; offset < rows.length; offset += chunk) {
      if (cancelled()) return null;
      visible.push(...visibleSectionRows(rows.slice(offset, offset + chunk), args.includeNonStandard, args.detailsProducts));
      if (now() - started >= 8) {
        await yieldControl();
        started = now();
        if (cancelled() || eligibilityMoved()) return null;
      }
    }
    collectSectionPairs(index, section, rows, visible);
    if (now() - started >= 8) {
      await yieldControl();
      started = now();
      if (cancelled() || eligibilityMoved()) return null;
    }
  }
  if (cancelled() || eligibilityMoved()) return null;
  await yieldControl();
  if (cancelled() || eligibilityMoved()) return null;
  return rememberSuitabilityFilter(args, projectFilteredBankInsights(began.integrityPayload, args.core, index));
}

function numberOrNull(value: unknown): number | null {
  if (value == null || value === '') return null; // Number(null) === 0 — keep gaps as gaps
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function alignedSeries(raw: unknown, length: number): (number | null)[] | null {
  if (!Array.isArray(raw)) return null;
  const out: (number | null)[] = [];
  for (let i = 0; i < length; i += 1) {
    out.push(i < raw.length ? numberOrNull(raw[i]) : null);
  }
  return out;
}

function emptyBehaviourDirection(): BehaviourDirectionSummary {
  return {
    n: 0,
    days_median: null,
    bps_median: null,
    ratio_median: null,
    confidence: 'insufficient',
  };
}

function normalizeBehaviourDirection(raw: unknown): BehaviourDirectionSummary {
  if (!raw || typeof raw !== 'object') return emptyBehaviourDirection();
  const obj = raw as Record<string, unknown>;
  const n = Math.max(0, Math.round(numberOrNull(obj.n) ?? 0));
  const confidenceRaw = typeof obj.confidence === 'string' ? obj.confidence : '';
  const confidence: PassThroughConfidence =
    confidenceRaw === 'early' ||
    confidenceRaw === 'emerging' ||
    confidenceRaw === 'established' ||
    confidenceRaw === 'insufficient'
      ? confidenceRaw
      : n >= 10
        ? 'established'
        : n >= 6
          ? 'emerging'
          : n >= 3
            ? 'early'
            : 'insufficient';
  return {
    n,
    days_median: numberOrNull(obj.days_median),
    bps_median: numberOrNull(obj.bps_median),
    ratio_median: numberOrNull(obj.ratio_median),
    confidence,
  };
}

function normalizeBehaviour(
  raw: unknown,
): Partial<Record<SectionKey, BehaviourSectionSummary>> | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const out: Partial<Record<SectionKey, BehaviourSectionSummary>> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    const section = SECTION_KEYS.find(section => section === key);
    if (!section || !value || typeof value !== 'object') {
      continue;
    }
    const obj = value as Record<string, unknown>;
    const providersRaw = obj.providers;
    const providers: Record<string, BehaviourProviderSummary> = {};
    if (providersRaw && typeof providersRaw === 'object') {
      for (const [provider, dirs] of Object.entries(providersRaw as Record<string, unknown>)) {
        if (!provider || !dirs || typeof dirs !== 'object') continue;
        const d = dirs as Record<string, unknown>;
        providers[provider] = {
          hike: normalizeBehaviourDirection(d.hike),
          cut: normalizeBehaviourDirection(d.cut),
        };
      }
    }
    out[section] = {
      section,
      window_days: Math.max(1, Math.round(numberOrNull(obj.window_days) ?? DEFAULT_PASS_THROUGH_WINDOW_DAYS)),
      providers,
    };
  }
  return Object.keys(out).length ? out : undefined;
}

/** Drop corrupt bank-history JSON before it reaches insights/chart code. */
export function normalizeBankInsightsPayload(raw: unknown, options: { fromCache?: boolean } = {}): BankInsightsPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  // Older normalizers could promote an undeclared source ledger to complete.
  // Refetch its genuine source instead of treating that cached inference as proof.
  if (options.fromCache && obj.eventLedgerNormalizationVersion !== 1) return null;
  const run_date = typeof obj.run_date === 'string' ? obj.run_date.slice(0, 10) : '';
  if (!run_date) return null;

  // Sorting or deduplicating dates alone would reassign the aligned rate series.
  const run_dates = Array.isArray(obj.run_dates)
    ? obj.run_dates.map(d => (typeof d === 'string' ? d.slice(0, 10) : '')) : [];
  if (!run_dates.length || !run_dates.every((day, i) =>
    isValidCalendarDate(day) && (!i || day > run_dates[i - 1]))) return null;
  const positions = new Map<string, number>();
  const gapEnds = new Set<string>();
  run_dates.forEach((day, i) => {
    if (i > 0) {
      positions.set(day, i);
      if (!consecutiveDays(run_dates[i - 1], day)) gapEnds.add(day);
    }
  });

  const banksRaw = obj.banks;
  if (!banksRaw || typeof banksRaw !== 'object') return null;
  const banks: BankInsightsPayload['banks'] = {};
  for (const [provider, sectionsRaw] of Object.entries(banksRaw as Record<string, unknown>)) {
    if (!provider || !sectionsRaw || typeof sectionsRaw !== 'object') continue;
    const sections: Partial<Record<SectionKey, BankSectionSeries>> = {};
    for (const [key, value] of Object.entries(sectionsRaw as Record<string, unknown>)) {
      const section = SECTION_KEYS.find(section => section === key);
      if (!section || !value || typeof value !== 'object') continue;
      const series = value as Record<string, unknown>;
      const median = alignedSeries(series.median, run_dates.length);
      const best = alignedSeries(series.best, run_dates.length);
      const count = alignedSeries(series.count, run_dates.length);
      if (!median || !best || !median.some((v) => v != null) &&
          !count?.some((value, index) => value === 0 && median[index] == null && best[index] == null)) continue;
      sections[section] = {
        median,
        best,
        count: count ?? median.map(() => null),
      };
    }
    if (Object.keys(sections).length) banks[provider] = sections;
  }
  if (!Object.keys(banks).length) return null;

  const events: BankRateEvent[] = [];
  const excluded = new Set<string>();
  let excludedCount = 0;
  let eventCountsComplete = true;
  if (Array.isArray(obj.events)) {
    for (const item of obj.events) {
      if (!item || typeof item !== 'object') continue;
      const e = item as Record<string, unknown>;
      const date = typeof e.date === 'string' ? e.date.slice(0, 10) : '';
      const provider = typeof e.provider === 'string' ? e.provider : '';
      const section = SECTION_KEYS.find(section => section === e.section);
      const dir = MOVE_DIRS.find(dir => dir === e.dir);
      const avg_bps = typeof e.avg_bps === 'number' && Number.isFinite(e.avg_bps) ? e.avg_bps : null;
      if (avg_bps === null || !Number.isSafeInteger(e.moved) || Number(e.moved) <= 0 ||
          !Number.isSafeInteger(e.total) || Number(e.total) <= 0 || Number(e.moved) > Number(e.total)) {
        // Invalid raw movement/counts prove neither completeness nor an observed fact.
        eventCountsComplete = false;
        continue;
      }
      const index = positions.get(date);
      if (index === undefined || !provider || !section || !dir || avg_bps == null) continue;
      const series = banks[provider]?.[section];
      if (!series || [index - 1, index].some(i => series.count[i] === 0 ||
          (series.median[i] == null && series.best[i] == null))) continue;
      if (gapEnds.has(date)) {
        excluded.add(date);
        excludedCount++;
        continue;
      }
      events.push({
        date,
        provider,
        section,
        dir,
        moved: Number(e.moved),
        total: Number(e.total),
        avg_bps,
      });
    }
  }

  // Only a complete, well-formed source may prove disjoint windows. A cache
  // round trip can retain that proof only for gaps visible on the same axis.
  const cached = obj.excludedGapEventDates;
  const restored = options.fromCache && obj.eventLedgerComplete === false &&
    Array.isArray(cached) && cached.length > 0 && cached.length <= gapEnds.size &&
    cached.every(day => gapEnds.has(day)) && new Set(cached).size === cached.length;
  if (restored) for (const day of cached) excluded.add(day);
  const trusted = (cached === undefined && obj.eventLedgerComplete === true) || restored;
  const accounted = trusted && eventCountsComplete && Array.isArray(obj.events) &&
    events.length + excludedCount === obj.events.length;
  return {
    schema_version: typeof obj.schema_version === 'number' ? obj.schema_version : 1,
    run_date,
    run_dates,
    banks,
    events,
    eventLedgerNormalizationVersion: 1,
    eventLedgerComplete: !!accounted && excluded.size === 0,
    ...(accounted && excluded.size ? { excludedGapEventDates: [...excluded].sort() } : {}),
    behaviour: normalizeBehaviour(obj.behaviour),
  };
}
