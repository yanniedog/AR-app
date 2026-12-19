import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import {
  EMPTY_SEARCH_FILTER_OPTIONS,
  prepareSearchFilterOptions,
  type SearchFilterOptions,
} from '../data/searchFilterOptions';
import { scheduleAfterInteractions, scheduleAfterNavigation } from '../lib/yieldToUi';
import type { ProductDetail, RateRow, SectionKey } from '../types';
import { uiJoin, type UiCopy } from '../lib/uiCopy';
import { debugLog } from '../lib/debugLog';
import { getMandatoryEligibilityRevision } from '../data/eligibilityGate';

interface FacetSnapshot {
  rows: RateRow[]; details: Record<string, ProductDetail> | null | undefined;
  section: SectionKey; revision: number; mandatoryRevision: number; attempt: number;
  options: SearchFilterOptions | null; error: UiCopy | null;
  groupsOnly?: boolean;
  primary?: Pick<SearchFilterOptions, 'groups' | 'providers'>;
}
const reusable: FacetSnapshot[] = [];
const sameRows = (a: readonly RateRow[], b: readonly RateRow[]) =>
  a === b || (a.length === b.length && a.every((row, index) => row === b[index]));
export function clearReusableSearchFilterOptions() { reusable.length = 0; }
function retain(snapshot: FacetSnapshot) {
  if (snapshot.rows.length > 50_000) return;
  const previous = reusable.findIndex(item => sameRows(item.rows, snapshot.rows) && item.details === snapshot.details &&
    item.section === snapshot.section && item.revision === snapshot.revision && item.mandatoryRevision === snapshot.mandatoryRevision);
  if (previous >= 0) reusable.splice(previous, 1);
  reusable.push(snapshot);
  const rowSlots = () => [...new Set(reusable.map(item => item.rows))].reduce((sum, rows) => sum + rows.length, 0);
  while (reusable.length > 6 || rowSlots() > 50_000) reusable.shift();
}

/** Warm search facets after paint, never on the synchronous route render.
 * Replaced payloads/profile gates immediately invalidate the visible model. */
export function useSearchFilterOptions(
  rows: RateRow[],
  details: Record<string, ProductDetail> | null | undefined,
  section: SectionKey,
  revision: number,
  enabled = true,
  groupsOnly = false,
) {
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt(value => value + 1), []);
  const warmed = useRef(false);
  const mandatoryRevision = getMandatoryEligibilityRevision();
  const [stored, setSnapshot] = useState<FacetSnapshot | null>(null);
  const sameScope = (value: FacetSnapshot) => value.section === section && value.revision === revision &&
    value.mandatoryRevision === mandatoryRevision && sameRows(value.rows, rows);
  const matches = (value: FacetSnapshot) => value.details === details && sameScope(value);
  const snapshot: FacetSnapshot | null = stored && matches(stored) && stored.attempt === attempt ? stored
    : attempt === 0 ? reusable.find(matches) ?? null : null;
  const ready = !groupsOnly && snapshot?.options != null;
  // The criteria sidecar can replace the detail lookup part-way through a
  // draft. Keep only the unchanged row groups during that second pass.
  // Lender targets sit below the incoming detail groups and must wait.
  const basic = enabled && !ready && stored && stored.attempt === attempt && !stored.error && sameScope(stored)
    ? stored.primary ?? stored.options : null;
  const primary = useMemo(() => basic
    ? { ...EMPTY_SEARCH_FILTER_OPTIONS, groups: basic.groups }
    : EMPTY_SEARCH_FILTER_OPTIONS, [basic]);
  useEffect(() => {
    if (!enabled || ready) return;
    let cancelled = false;
    const stale = () => cancelled || mandatoryRevision !== getMandatoryEligibilityRevision();
    // First Rates entry: short paint deferral. Later filter/scope rebuilds must
    // not re-add a 300ms navigation wait on top of cooperative pricing.
    const schedule = warmed.current ? scheduleAfterInteractions : ((work: () => void) => scheduleAfterNavigation(work, 100));
    const cancelNavigation = schedule(() => {
      void prepareSearchFilterOptions(rows, groupsOnly ? undefined : details, section, {
        cancelled: stale,
        onPrimary: first => {
          if (!stale()) setSnapshot({ rows, details, section, revision, mandatoryRevision, attempt,
            options: null, primary: first, error: null });
        },
      }).then(options => {
        if (!stale() && options) {
          if (groupsOnly) {
            setSnapshot({ rows, details, section, revision, mandatoryRevision, attempt,
              options: null, primary: options, error: null });
            return;
          }
          warmed.current = true;
          const value = { rows, details, section, revision, mandatoryRevision, attempt, options, error: null };
          retain(value);
          setSnapshot(value);
        }
      }).catch(error => {
        if (!stale()) {
          debugLog.error('searchFilterOptions', error instanceof Error ? error.message : String(error));
          setSnapshot({ rows, details, section, revision, mandatoryRevision, attempt,
            options: null, error: uiJoin('Filter', ' · ', 'Unavailable'), groupsOnly });
        }
      });
    });
    return () => { cancelled = true; cancelNavigation(); };
  }, [rows, details, section, revision, mandatoryRevision, attempt, enabled, ready, groupsOnly]);
  const error = snapshot && (snapshot.groupsOnly ?? false) === groupsOnly ? snapshot.error : null;
  return { ready, options: ready ? snapshot.options! : primary, error, retry };
}
