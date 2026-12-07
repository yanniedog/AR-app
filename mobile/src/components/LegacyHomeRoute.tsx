import { router } from 'expo-router';
import { useCallback } from 'react';
import { useReadyNavigationEffect } from '../hooks/useReadyNavigationEffect';

/**
 * Cold-start / legacy `/` and tabs `index` → Market (N5 behaviour-first home).
 * Intentional Rates adapters keep using `LegacyRatesRoute` → browse.
 */
export function LegacyHomeRoute({ withinTabs = false }: { withinTabs?: boolean } = {}) {
  useReadyNavigationEffect(useCallback(() => {
    const destination = '/(tabs)/market' as const;
    if (withinTabs) router.navigate(destination);
    else router.dismissTo(destination);
  }, [withinTabs]));
  return null;
}
