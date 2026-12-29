import { router, usePathname, type Href } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';
import { ARCHIVE_ID, archivedBrowseProduct } from '../data/archive/archivedCdrProductHistory';
import { useStore } from '../data/store';
import { NavigationMenuButton } from './AppNavigationMenu';
import { DataUnavailableScreen } from './DataUnavailableScreen';

/** Routes that work without rates stay reachable while data is unavailable. */
const DATA_INDEPENDENT_ROUTES = ['/settings', '/about', '/debug-log', '/terms', '/third-party-notices'] as const;

/** Only the literal archive root and the verified immutable detail are independent of live rates. */
export function isDataIndependentRoute(pathname: string, allowArchive = false): boolean {
  if (allowArchive && (pathname === '/archive' || pathname === `/archive/${ARCHIVE_ID}`)) return true;
  const path = pathname.split(/[?#]/, 1)[0].toLowerCase();
  return DATA_INDEPENDENT_ROUTES.some((route) => path === route || path.startsWith(`${route}/`));
}

/**
 * The unavailable state sits inside the content pane, so the shell (tab bar,
 * Account menu, Settings, About, Debug log) remains reachable.
 */
export function DataUnavailableOverlay() {
  const theme = useTheme();
  const pathname = usePathname();
  const updateRequired = useStore((s) => s.loadFailure?.kind === 'update');
  // An incompatible client retains its existing update requirement. No current
  // rate data or eligibility is used to admit the hash-verified bundled archive.
  const allowArchive = !updateRequired && archivedBrowseProduct(ARCHIVE_ID) !== null;
  if (isDataIndependentRoute(pathname, allowArchive)) return null;
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: theme.colors.bg, zIndex: 50 }]}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 8, paddingTop: 4 }}>
        <NavigationMenuButton />
      </View>
      <View style={{ flex: 1 }}>
        <DataUnavailableScreen onOpenArchive={allowArchive ? () => router.push('/archive' as Href) : undefined} />
      </View>
    </View>
  );
}
