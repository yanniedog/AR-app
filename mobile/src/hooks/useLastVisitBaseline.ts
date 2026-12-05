import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import {
  beginForegroundVisit,
  commitVisitEnd,
  getFrozenBaseline,
  getSessionLastVisitBaseline,
  noteVisitRunDate,
  retainVisitSurface,
  type LastVisitState,
} from '../data/lastVisit';

/**
 * Loads the frozen last-visit baseline for this visit and retains a Rates/Market
 * surface while `active` so leaving both (or backgrounding) persists a checkpoint.
 */
export function useLastVisitBaseline(active: boolean, runDate: string | null): {
  baseline: LastVisitState | null;
  ready: boolean;
} {
  const [baseline, setBaseline] = useState<LastVisitState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void getSessionLastVisitBaseline()
      .then((value) => {
        if (cancelled) return;
        setBaseline(value);
        setReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setBaseline(null);
        setReady(true);
      });
    return () => { cancelled = true; };
  }, []);

  // Focus alone owns retention so publication-date churn cannot end the visit.
  // Re-read the frozen baseline when focus returns so in-app re-visits (Rates↔Saved↔Market)
  // pick up the checkpoint written on the previous leave without needing AppState churn.
  useEffect(() => {
    if (!active) return;
    const release = retainVisitSurface();
    setBaseline(getFrozenBaseline());
    setReady(true);
    return release;
  }, [active]);

  useEffect(() => {
    if (!active) return;
    noteVisitRunDate(runDate);
  }, [active, runDate]);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background' || state === 'inactive') {
        void commitVisitEnd().catch(() => undefined);
        return;
      }
      if (state === 'active') {
        const next = beginForegroundVisit();
        setBaseline(next ?? getFrozenBaseline());
        setReady(true);
      }
    });
    return () => sub.remove();
  }, []);

  return { baseline, ready };
}
