import { router, useGlobalSearchParams, usePathname } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { isMandatoryEligibilityReady, mandatoryProductAllowed } from '../data/eligibilityGate';
import { detailsDisplayIdentity, verifiedCatalogueDetails } from '../data/detailsCatalogue';
import { resolveInterestSection } from '../data/interests';
import { findEligibleByKey } from '../data/selectors';
import { useStore } from '../data/store';
import { useSuitabilityRevision } from '../hooks/useSuitabilityRevision';
import { destinationSectionFromParam } from '../lib/appDestinations';
import { buildBrowseRouteParams } from '../lib/browseRoute';
import { buildBreadcrumbs, shouldShowBreadcrumbs, type BreadcrumbTarget } from '../lib/breadcrumbs';
import { compactBreadcrumbs } from '../lib/compactBreadcrumbs';
import { parseBrowsePath, scalarRouteParam } from '../lib/nav';
import { useTheme } from '../theme/ThemeProvider';
import { navigateToAppDestination, navigateToPrimaryTab } from '../lib/primaryNavigation';
import { useAppUpdateBannerVisible } from './AppUpdateBanner';
import { LedgerIcon } from './icons/LedgerIcon';
import { androidRipple, AppText } from './ui';
import { uiLabel } from '../lib/uiCopy';

export function AppBreadcrumbBar() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width, height: screenHeight, fontScale } = useWindowDimensions();
  const pathname = usePathname();
  const params = useGlobalSearchParams<{
    section?: string | string[]; path?: string | string[]; view?: string | string[];
    provider?: string | string[]; key?: string | string[]; ri?: string | string[];
  }>();
  const hydrated = useStore((state) => state.hydrated);
  const interests = useStore((state) => state.prefs.interests);
  const activeSection = useStore((state) => state.activeSection);
  const core = useStore((state) => state.core);
  const coreIntegrity = useStore((state) => state.coreIntegrity);
  const manifest = useStore((state) => state.manifest);
  const details = useStore((state) => state.details);
  const suitabilityRevision = useSuitabilityRevision();
  const updateBannerVisible = useAppUpdateBannerVisible();
  const [openTrail, setOpenTrail] = useState<string | null>(null);
  const key = scalarRouteParam(params.key);
  const rateIndex = scalarRouteParam(params.ri);
  const { product, catalogueProductName } = useMemo(() => {
    // Eligibility changes must invalidate labels even when core data is unchanged.
    void suitabilityRevision;
    const unavailable = { product: null, catalogueProductName: null };
    if (!key || !core || !isMandatoryEligibilityReady() || !mandatoryProductAllowed(key)) return unavailable;
    const found = findEligibleByKey(core.sections, key);
    const exactRateRequested = rateIndex != null && rateIndex !== '';
    if (!found) {
      if (exactRateRequested) return unavailable;
      const catalogue = verifiedCatalogueDetails(core, coreIntegrity, manifest, details);
      const detail = catalogue && Object.hasOwn(catalogue.products, key) ? catalogue.products[key] : null;
      return { product: null, catalogueProductName: detail ? detailsDisplayIdentity(detail).name ?? 'Product' : null };
    }
    if (!exactRateRequested) return { product: found, catalogueProductName: null };
    const parsedIndex = Number(rateIndex);
    const row = Number.isInteger(parsedIndex)
      ? found.siblings.find((candidate) => candidate.rate_index === parsedIndex)
      : null;
    return row ? { product: { section: found.section, row }, catalogueProductName: null } : unavailable;
  }, [key, core, coreIntegrity, manifest, details, rateIndex, suitabilityRevision]);
  const requestedSection = destinationSectionFromParam(params.section);
  const scenarioRoute = pathname === '/calculator' || pathname === '/projections';
  const section = scenarioRoute
    ? requestedSection ?? (pathname === '/projections' ? 'Mortgage' : activeSection)
    : resolveInterestSection(interests, requestedSection ?? activeSection);
  const crumbs = buildBreadcrumbs({
    pathname, section, path: parseBrowsePath(params.path), catalogueView: scalarRouteParam(params.view),
    provider: scalarRouteParam(params.provider), product, catalogueProductName, rateIndex,
  });
  const trailKey = JSON.stringify({ pathname, params, crumbs });
  const { hidden, visible } = compactBreadcrumbs(crumbs, width - insets.left - insets.right, fontScale);
  // A changed route or eligibility result dismisses the menu before stale labels can render.
  if (openTrail !== null && (openTrail !== trailKey || hidden.length === 0)) setOpenTrail(null);
  const menuOpen = openTrail === trailKey && hidden.length > 0;
  const closeMenu = () => setOpenTrail(null);

  if (!shouldShowBreadcrumbs(pathname, hydrated)) return null;

  const navigate = (target: BreadcrumbTarget) => {
    closeMenu();
    if ('href' in target) navigateToAppDestination(target.href, pathname);
    else router.navigate({
      pathname: '/(tabs)/browse',
      params: { ...buildBrowseRouteParams(target.section, target.path), path: target.path.join('.') },
    });
  };
  const height = Math.max(48, Math.ceil(20 * fontScale + 12));
  return (
    <View
      testID="app-breadcrumb-bar"
      style={{
        paddingTop: updateBannerVisible ? 0 : insets.top,
        paddingLeft: insets.left, paddingRight: insets.right,
        backgroundColor: theme.ledger.raised,
        borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.ledger.rule,
      }}
    >
      <View style={{ flexDirection: 'row', height }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Rates"
          android_ripple={androidRipple(theme.colors.primaryMuted)}
          onPress={() => navigateToPrimaryTab('browse', pathname)}
          style={({ pressed }) => ({ width: 48, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}
        >
          <LedgerIcon name="explore" size={18} color={theme.ledger.mutedInk} />
        </Pressable>
        {hidden.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Show parent sections"
            accessibilityState={{ expanded: menuOpen }}
            android_ripple={androidRipple(theme.colors.primaryMuted)}
            onPress={() => setOpenTrail(trailKey)}
            style={({ pressed }) => ({ width: 48, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}
          >
          <View accessible={false} importantForAccessibility="no-hide-descendants">
              <AppText variant="small" style={{ color: theme.ledger.mutedInk }}>{uiLabel('…')}</AppText>
          </View>
          </Pressable>
        ) : null}
        <View testID="breadcrumb-visible-path" style={{ flexDirection: 'row', alignItems: 'center', flex: 1, minWidth: 0, overflow: 'hidden', paddingRight: 8 }}>
          {visible.map((crumb, index) => (
            <View key={index} style={{ flexDirection: 'row', alignItems: 'center', height: '100%', flexShrink: 1, minWidth: crumb.target ? 60 : 0 }}>
              <View accessible={false} importantForAccessibility="no-hide-descendants">
                <LedgerIcon name="chevron-right" size={12} color={theme.ledger.mutedInk} />
              </View>
              <Pressable
                accessibilityRole={crumb.target ? 'button' : 'text'}
                accessibilityLabel={crumb.label}
                accessibilityState={{ selected: !crumb.target }}
                disabled={!crumb.target}
                onPress={() => { if (crumb.target) navigate(crumb.target); }}
                android_ripple={androidRipple(theme.colors.primaryMuted)}
                style={({ pressed }) => ({ height: '100%', minWidth: crumb.target ? 48 : 0, flexShrink: 1, justifyContent: 'center', paddingHorizontal: 8, opacity: pressed ? 0.6 : 1 })}
              >
                <AppText variant="small" numberOfLines={1} ellipsizeMode="tail" style={{ color: crumb.target ? theme.ledger.mutedInk : theme.ledger.ink }}>
                  {crumb.label}
                </AppText>
              </Pressable>
            </View>
          ))}
        </View>
      </View>
      <Modal visible={menuOpen} transparent animationType="none" onRequestClose={closeMenu} statusBarTranslucent>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: Math.max(insets.top, 8), paddingHorizontal: Math.max(insets.left, insets.right, 8), paddingBottom: Math.max(insets.bottom, 8) }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dismiss parent sections"
            onPress={closeMenu}
            style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(0,0,0,0.32)' }]}
          />
          <View
            accessibilityViewIsModal
            style={{ maxHeight: screenHeight * 0.65, width: 360, maxWidth: '100%', borderRadius: theme.radius.sm, backgroundColor: theme.ledger.raised, borderWidth: StyleSheet.hairlineWidth, borderColor: theme.ledger.rule }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: 16 }}>
              <AppText variant="small" style={{ flexShrink: 1 }}>{uiLabel('Parent sections')}</AppText>
              <Pressable accessibilityRole="button" accessibilityLabel="Close parent sections" onPress={closeMenu}
                android_ripple={androidRipple(theme.colors.primaryMuted)}
                style={({ pressed }) => ({ minHeight: 48, width: 48, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.75 : 1 })}>
                <LedgerIcon name="close" size={20} color={theme.ledger.ink} />
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 8 }}>
              {hidden.map((crumb, index) => (
                <Pressable
                  key={index}
                  accessibilityRole={crumb.target ? 'button' : 'text'}
                  accessibilityLabel={crumb.label}
                  disabled={!crumb.target}
                  onPress={() => { if (crumb.target) navigate(crumb.target); }}
                  android_ripple={androidRipple(theme.colors.primaryMuted)}
                  style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 16, paddingVertical: 12, justifyContent: 'center', opacity: pressed ? 0.6 : 1 })}
                >
                  <AppText variant="small">{crumb.label}</AppText>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}
