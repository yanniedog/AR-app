import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import {
  commitVisitEnd,
  getSessionLastVisitBaseline,
  noteVisitRunDate,
  retainVisitSurface,
  type LastVisitState,
} from '../data/lastVisit';

/**
 * Loads the frozen last-visit baseline for this foreground session and retains
 * a Rates/Market visit surface while `active` so leaving both (or backgrounding)
 * persists a new checkpoint.
 */
export function useLastVisitBaseline(active: boolean, runDate: string | null): {
  baseline: LastVisitState | null;
  ready: boolean;
} {
  const [baseline, setBaseline] = useState<LastVisitState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void getSessionLastVisitBaseline().then((value) => {
      if (cancelled) return;
      setBaseline(value);
      setReady(true);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!active) return;
    noteVisitRunDate(runDate);
    return retainVisitSurface(runDate);
  }, [active, runDate]);

  useEffect(() => {
    if (!active) return;
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'background' || state === 'inactive') void commitVisitEnd();
    });
    return () => sub.remove();
  }, [active]);

  return { baseline, ready };
}
