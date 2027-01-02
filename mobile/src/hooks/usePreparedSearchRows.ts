import { useEffect, useMemo, useRef, useState } from 'react';

import type { SearchIndexPayload } from '../data/detailSearch';
import { getMandatoryEligibilityRevision } from '../data/eligibilityGate';
import { getSuitabilityRevision } from '../data/suitabilityGate';
import { filterRows, prepareSearchRows, sortRows, sortRowsCooperatively, type Filters, type MortgageRateMetric, type RankMetric, type SortKey } from '../data/selectors';
import { scheduleAfterInteractions, scheduleAfterNavigation } from '../lib/yieldToUi';
import { debugLog } from '../lib/debugLog';
import type { ProductDetail, RateRow, SectionKey } from '../types';

const EMPTY_ROWS: RateRow[] = [];
const SYNCHRONOUS_ROW_LIMIT = 128;

// Bounded lifecycle timing only. No query text, product keys, rates or profile
// content. Process-local ordinals never affect request identity or scheduling.
const MAX_PREPARATION_TRACE_JOBS = 12;
const MAX_PREPARATION_TRACE_LINES = 72;
const MAX_PREPARATION_GATE_LINES = 24;
let preparationTraceJobs = 0;
let preparationTraceLines = 0;
let preparationGateLines = 0;
type PreparationTracePhase = 'scheduled' | 'started' | 'resolved' | 'install' | 'ready-effect' | 'discarded' | 'failed' | 'cancelled' | 'superseded';
type PreparationTrace = (phase: PreparationTracePhase) => void;
function tracePreparation(message: () => string): void {
  try {
    const clock = globalThis.performance;
    const ms = clock?.now();
    if (typeof ms !== 'number' || !Number.isFinite(ms)) return;
    debugLog.warn('rates-readiness', `mono-ms=${Math.round(ms)} ${message()}`);
  } catch { /* Diagnostic failure must not affect work or readiness. */ }
}
function beginPreparationTrace(rows: number, kind: 'sort' | 'filter-sort', lane: 'navigation' | 'interactions'): PreparationTrace | null {
  if (preparationTraceJobs >= MAX_PREPARATION_TRACE_JOBS || preparationTraceLines >= MAX_PREPARATION_TRACE_LINES) return null;
  const ordinal = ++preparationTraceJobs;
  const trace: PreparationTrace = phase => {
    if (preparationTraceLines >= MAX_PREPARATION_TRACE_LINES) return;
    preparationTraceLines += 1;
    tracePreparation(() => `job=${ordinal} phase=${phase} rows=${rows} kind=${kind} lane=${lane}`);
  };
  trace('scheduled');
  return trace;
}
export function traceRatesPreparationGate(focused: boolean, suitabilityReady: boolean, criteriaPending: boolean, indexed: boolean, ready: boolean): void {
  if (preparationGateLines >= MAX_PREPARATION_GATE_LINES) return;
  preparationGateLines += 1;
  tracePreparation(() => `gate focused=${Number(focused)} suitability=${Number(suitabilityReady)} criteria-pending=${Number(criteriaPending)} indexed=${Number(indexed)} ready=${Number(ready)}`);
}
const sameRows = (a: readonly RateRow[], b: readonly RateRow[]) => a === b ||
  a.length === b.length && a.every((row, index) => row === b[index]);
// A route remount must not discard a completed, immutable result. Keep only a
// few recent queries and bind every entry to its source and admission owners.
const REUSABLE_ROW_SLOT_LIMIT = 50_000;
const reusable: { key: readonly unknown[]; result: RateRow[]; rowSlots: number }[] = [];
const sameKey = (a: readonly unknown[], b: readonly unknown[]) => a.length === b.length && a.every((value, i) => Object.is(value, b[i]));
export function clearReusableSearchResults() { reusable.length = 0; }

// Preserve one exact unqueried Savings result during an ordinary search. The
// four-entry completion FIFO and shared LRU may otherwise evict it as typed
// prefixes complete, forcing a full refilter/sort on Clear. This is bounded,
// mount-local, and uses the same owner/revision predicates as ordinary reuse.
const UNQUERIED_SAVINGS_ROW_SLOT_LIMIT = 10_000;
type SearchMembership = { rows: RateRow[]; filters: Filters; section: SectionKey;
  details: Record<string, ProductDetail> | null | undefined; index: SearchIndexPayload | null;
  revision: number; mandatoryRevision: number; suitabilityGateRevision: number };
type SearchRequest = { membership: SearchMembership; sortKey: SortKey; metric: RankMetric; mortgageMetric: MortgageRateMetric };
export type CompletedSearch = { request: SearchRequest; attempt: number; filtersKey: string; result: RateRow[] };
export function matchesCompletedSearch(item: CompletedSearch, request: SearchRequest, attempt: number, filtersKey: string) {
  const a = item.request.membership, b = request.membership;
  return item.attempt === attempt && item.filtersKey === filtersKey && sameRows(a.rows, b.rows) &&
    a.mandatoryRevision === b.mandatoryRevision && a.suitabilityGateRevision === b.suitabilityGateRevision &&
    a.section === b.section && a.details === b.details && a.index === b.index && a.revision === b.revision &&
    item.request.sortKey === request.sortKey && item.request.metric === request.metric && item.request.mortgageMetric === request.mortgageMetric;
}
export function canPinUnqueriedSavings(item: CompletedSearch): boolean {
  const { rows, filters, section } = item.request.membership;
  return section === 'Savings' && !filters.query.trim() && item.request.membership.index === null && rows.length > SYNCHRONOUS_ROW_LIMIT &&
    rows.length + (item.result === rows ? 0 : item.result.length) <= UNQUERIED_SAVINGS_ROW_SLOT_LIMIT;
}


function samePinOwner(prior: CompletedSearch, membership: SearchMembership, attempt: number): boolean {
  const owner = prior.request.membership;
  return prior.attempt === attempt && owner.section === membership.section && owner.details === membership.details &&
    owner.revision === membership.revision && owner.mandatoryRevision === membership.mandatoryRevision &&
    owner.suitabilityGateRevision === membership.suitabilityGateRevision && sameRows(owner.rows, membership.rows);
}
export function retainUnqueriedSavingsPin(prior: CompletedSearch | null, entry: CompletedSearch): CompletedSearch | null {
  if (canPinUnqueriedSavings(entry)) return entry;
  return prior && canPinUnqueriedSavings(prior) && samePinOwner(prior, entry.request.membership, entry.attempt) ? prior : null;
}

/** Changed membership immediately invalidates results; cancelled work never installs. */
export function usePreparedSearchRows(
  rows: RateRow[], filters: Filters, sortKey: SortKey, section: SectionKey,
  details: Record<string, ProductDetail> | null | undefined, index: SearchIndexPayload | null,
  metric: RankMetric, mortgageMetric: MortgageRateMetric, revision: number, focused: boolean,
) {
  const mandatoryRevision = getMandatoryEligibilityRevision();
  const suitabilityGateRevision = getSuitabilityRevision();
  const filtersKey = JSON.stringify(filters);
  const stableFilters = useMemo(() => JSON.parse(filtersKey) as Filters, [filtersKey]);
  const membership = useMemo(() => ({ rows, filters: stableFilters, section, details, index, revision, mandatoryRevision, suitabilityGateRevision }),
    [rows, stableFilters, section, details, index, revision, mandatoryRevision, suitabilityGateRevision]);
  const request = useMemo(() => ({ membership, sortKey, metric, mortgageMetric }),
    [membership, sortKey, metric, mortgageMetric]);
  const [attempt, setAttempt] = useState(0);
  const preparedWhileFocused = useRef(false);
  type Snapshot = { request: typeof request; attempt: number; rows: RateRow[]; error: string | null };
  const [storedSnapshot, setSnapshot] = useState<Snapshot | null>(null);
  const preparationTraceReady = useRef<{ request: typeof request; attempt: number; trace: PreparationTrace } | null>(null);
  const completed = useRef<CompletedSearch[]>([]);
  const pinnedUnqueriedSavings = useRef<CompletedSearch | null>(null);
  useEffect(() => {
    const prior = pinnedUnqueriedSavings.current;
    if (!prior) return;
    // A query-specific index may appear while typing; it is deliberately not
    // an owner of the pinned blank result. Release source/details immediately
    // on generation, admission, section or retry change.
    if (!samePinOwner(prior, membership, attempt)) {
      pinnedUnqueriedSavings.current = null;
    }
  }, [membership, attempt]);
  const reuseKey = useMemo(() => [rows, filtersKey, section, details, index, revision, mandatoryRevision,
    suitabilityGateRevision, sortKey, metric, mortgageMetric] as const,
  [rows, filtersKey, section, details, index, revision, mandatoryRevision, suitabilityGateRevision, sortKey, metric, mortgageMetric]);
  const pinned = pinnedUnqueriedSavings.current;
  const cached = completed.current.find(item => matchesCompletedSearch(item, request, attempt, filtersKey))
    ?? (section === 'Savings' && !stableFilters.query.trim() && pinned &&
      matchesCompletedSearch(pinned, request, attempt, filtersKey) ? pinned : undefined)
    ?? (attempt === 0 ? reusable.find(item => sameKey(item.key, reuseKey)) : undefined);
  const snapshot = useMemo(() => storedSnapshot?.request === request && storedSnapshot.attempt === attempt ? storedSnapshot
    : cached ? { request, attempt, rows: cached.result, error: null } : storedSnapshot,
  [storedSnapshot, request, attempt, cached]);
  const current = snapshot?.request === request && snapshot.attempt === attempt;
  const currentMembership = snapshot?.request.membership === membership && snapshot.attempt === attempt && snapshot.error === null;
  const sortInput = useMemo(() => {
    if (!currentMembership || current) return null;
    // Earlier sorting must not become the tie order of the next sort. Rebuild
    // the same admitted membership in the original section/scope row order.
    const matches = new Set(snapshot.rows);
    return rows.filter(row => matches.has(row));
  }, [currentMembership, current, snapshot, rows]);
  const synchronous = useMemo(() => {
    const { rows, filters, section, details, index } = membership;
    return rows.length <= SYNCHRONOUS_ROW_LIMIT
      ? filterRows(sortRows(rows, sortKey, section, metric, mortgageMetric), filters, details, index, section)
      : sortInput && sortInput.length <= SYNCHRONOUS_ROW_LIMIT
        ? sortRows(sortInput, sortKey, section, metric, mortgageMetric) : null;
  }, [membership, sortKey, metric, mortgageMetric, sortInput]);
  useEffect(() => {
    if (!focused) preparedWhileFocused.current = false;
    else if (synchronous || current) preparedWhileFocused.current = true;
  }, [focused, synchronous, current]);
  useEffect(() => {
    const pending = preparationTraceReady.current;
    if (!pending) return;
    if (pending.request !== request || pending.attempt !== attempt) {
      preparationTraceReady.current = null;
      pending.trace('superseded');
    } else if (current && snapshot?.error === null) {
      preparationTraceReady.current = null;
      pending.trace('ready-effect');
    }
  }, [request, attempt, current, snapshot?.error]);
  useEffect(() => {
    if (synchronous || !focused || current) return;
    let cancelled = false;
    const eligibilityRevision = getMandatoryEligibilityRevision();
    const suitabilityRevision = getSuitabilityRevision();
    // Only entry to the route needs the navigation animation delay. Applying
    // it to every query/sort/filter added 300 ms to mounted search controls.
    const schedule = preparedWhileFocused.current ? scheduleAfterInteractions
      : (work: () => void) => scheduleAfterNavigation(work, 100);
    const trace = beginPreparationTrace(sortInput?.length ?? rows.length, sortInput ? 'sort' : 'filter-sort',
      preparedWhileFocused.current ? 'interactions' : 'navigation');
    let traceFinished = false;
    const cancelNavigation = schedule(() => {
      trace?.('started');
      const control = { cancelled: () => cancelled || getMandatoryEligibilityRevision() !== eligibilityRevision ||
        getSuitabilityRevision() !== suitabilityRevision };
      const work = sortInput
        ? sortRowsCooperatively(sortInput, sortKey, section, metric, mortgageMetric, control)
        : prepareSearchRows(rows, stableFilters, sortKey, section, details, index, metric, mortgageMetric, control);
      void work
        .then(result => {
          traceFinished = true;
          trace?.('resolved');
          if (!control.cancelled() && result) {
          if (completed.current.length >= 4) completed.current.shift();
          const entry = { request, attempt, filtersKey, result };
          completed.current.push(entry);
          if (request.membership.section === 'Savings' && !request.membership.filters.query.trim()) {
            // An ineligible blank must not evict a still-valid exact prior pin.
            pinnedUnqueriedSavings.current = retainUnqueriedSavingsPin(pinnedUnqueriedSavings.current, entry);
          }
          const previous = reusable.findIndex(item => sameKey(item.key, reuseKey));
          if (previous >= 0) reusable.splice(previous, 1);
          // Include the source owner retained by the key, even when filtering
          // leaves a tiny result. Oversized results still install for this
          // mounted screen; only their cross-remount retention is skipped.
          const rowSlots = rows.length + (result === rows ? 0 : result.length);
          if (rowSlots <= REUSABLE_ROW_SLOT_LIMIT) {
            reusable.push({ key: reuseKey, result, rowSlots });
            while (reusable.length > 6 || reusable.reduce((sum, item) => sum + item.rowSlots, 0) > REUSABLE_ROW_SLOT_LIMIT) reusable.shift();
          }
          if (trace) preparationTraceReady.current = { request, attempt, trace };
          trace?.('install');
          setSnapshot({ request, attempt, rows: result, error: null });
        } else trace?.('discarded'); })
        .catch(error => {
          traceFinished = true;
          trace?.('failed');
          if (!cancelled) setSnapshot({ request, attempt, rows: EMPTY_ROWS,
            error: error instanceof Error ? error.message : 'Could not prepare search results' });
        });
    });
    return () => { cancelled = true; cancelNavigation(); if (!traceFinished) trace?.('cancelled'); };
  }, [request, synchronous, focused, attempt, current, sortInput, rows, stableFilters, filtersKey, sortKey, section, details, index, metric, mortgageMetric, reuseKey]);
  // Large reorders keep membership only as input to the worker. Withholding
  // rows preserves the list's new-result commit/measurement lifecycle.
  return { rows: synchronous ?? (current ? snapshot.rows : EMPTY_ROWS),
    ready: synchronous !== null || (current && snapshot.error === null),
    reused: cached != null && storedSnapshot?.request !== request,
    error: current ? snapshot.error : null, retry: () => setAttempt(value => value + 1) };
}
