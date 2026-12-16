import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { hobartCalendarDate, nextHobartMidnightUtcMs } from '../lib/nextIngest';

/** Recheck edition-bound facts at local midnight and after suspended timers. */
export function useHobartDay(enabled: boolean): string {
  const [day, setDay] = useState(() => hobartCalendarDate());
  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      clearTimeout(timer);
      const now = Date.now();
      setDay(hobartCalendarDate(now));
      timer = setTimeout(refresh, Math.max(1, nextHobartMidnightUtcMs(now) - now));
    };
    refresh();
    const sub = AppState.addEventListener('change', state => { if (state === 'active') refresh(); });
    return () => { clearTimeout(timer); sub.remove(); };
  }, [enabled]);
  return day;
}
