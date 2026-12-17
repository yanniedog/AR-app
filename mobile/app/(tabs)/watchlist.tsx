import { RatePair } from '../../src/components/viz/RateGraphics';
import { SavingsPlanner } from '../../src/components/viz/SavingsPlanner';
import { TouchTarget } from '../../src/components/TouchTarget';
import { usePublicRateCatalogue } from '../../src/data/publicRateCatalogue';
import { publicOfferSelectionToken } from '../../src/data/publicOfferIdentity';
import { publicComparisonCoreForSelections, publicRateScenario, resolveLocalCurrentRate } from '../../src/data/publicRateIntegration';
import { uiCount, uiDate, uiJoin, uiLabel, uiNumber, uiProductName, uiProviderName, uiSectionName, type UiCopy } from "../../src/lib/uiCopy";
import { mandatoryEligibleRows } from '../../src/data/eligibilityGate';
import { useIsFocused, useScrollToTop } from '@react-navigation/native';
import { router } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, View } from 'react-native';

import { EmptyState, ScreenSkeleton } from '../../src/components/feedback';
import { RateImpact } from '../../src/components/viz/RateImpact';
import { ProductCard } from '../../src/components/ProductCard';
import { Screen, ScreenScrollView } from '../../src/components/Screen';
import { UndoSnackbar } from '../../src/components/Snackbar';
import { SwipeableRow } from '../../src/components/SwipeableRow';
import { AppText, Button, Card, Row, SectionHeading } from '../../src/components/ui';
import { SegmentedControl } from '../../src/components/controls';
import { IconAction } from '../../src/components/IconAction';
import { useRateAlertToggle } from '../../src/hooks/useRateAlertToggle';
import { SECTION_ORDER, SECTIONS } from '../../src/constants';
import { calculatorAmount, computeLvr, MAX_CALCULATOR_DEPOSIT_AMOUNT } from '../../src/data/calc';
import { savedPositionEstimate, type RatePosition } from '../../src/lib/savedPositionEstimate';
import { depositBalanceFitsListedTier } from '../../src/lib/selectedTargetConstraints';
import { toggleCompareSelection, resolveCompareSelections } from '../../src/data/compareSelection';
import { formatRate, toFraction } from '../../src/data/format';
import {
  profileFeaturesForSection,
  scenarioProfileFilterRows,
} from '../../src/data/profile';
import {
  makeSavedRateRef,
  savedRateId,
  resolveSavedRates,
  unresolvedSavedRateRefs,
  type ResolvedSavedRate,
  type SavedRateRef,
} from '../../src/data/savedRates';
import { bestRow } from '../../src/data/selectors';
import { useStore } from '../../src/data/store';
import { isSuitabilityFilterReady } from '../../src/data/suitabilityGate';
import {
  getTrackedRatesWriteRevision,
  normalizeTrackedRates,
  queueTrackedRatesSecureSave,
  type TrackedRate,
} from '../../src/data/trackedRates';
import { useLogoReadiness } from '../../src/hooks/useLogoReadiness';
import { useNavigationContentReady } from '../../src/hooks/useNavigationContentReady';
import { usePerformanceAuditSurface } from '../../src/hooks/usePerformanceAuditReadiness';
import { useResolvedPublicRankingRows } from '../../src/hooks/useResolvedPublicRankingRows';
import { useSuitabilityRevision } from '../../src/hooks/useSuitabilityRevision';
import { useUndoSnackbar } from '../../src/hooks/useUndoSnackbar';
import { useUserRateScenario } from '../../src/hooks/useUserRateScenario';
import { openCompare, openProduct } from '../../src/lib/nav';
import { OpaquePerformanceAuditRenderRevision } from '../../src/lib/performanceAuditReadiness';
import { scheduleAfterInteractions } from '../../src/lib/yieldToUi';
import {
  auditActionString,
  auditActionStrings,
} from '../../src/lib/performanceAuditActionParams';
import { useTheme } from '../../src/theme/ThemeProvider';
import type { RateRow, SectionKey } from '../../src/types';
import { savedEmptyState } from '../../src/lib/savedEmptyState';
import { canonicalSavedAuditToken } from '../../src/lib/savedAuditSelection';

function savedComparisonToken({ ref, row }: ResolvedSavedRate): string | null {
  if (ref.scope !== 'rate') return null;
  if (row.public_offer_id) return publicOfferSelectionToken(row.product_key, row.public_offer_id);
  return row.rate_index == null ? null : `${row.rate_index}#${row.product_key}`;
}


function positionHeadline(position: RatePosition): UiCopy {
  if (!position.ready) return 'Matching';
  if (position.matchedRate == null || position.gapRate == null) {
    return 'Matched rate unavailable';
  }
  if (position.gapRate <= 0) return 'No better matched rate';
  return uiJoin('Gap',': ',uiNumber(position.gapRate*100,2),' ','percentage points');
}

function unavailableRefTitle(ref: SavedRateRef): UiCopy {
  const [provider, , , ...name] = ref.productKey.split('|');
  const productName = name.join('|').trim();
  return provider?.trim() && productName
    ? uiJoin('Choose product', ': ', uiProviderName({ provider }), ' · ', uiProductName({ product_name: productName }))
    : 'Choose product';
}

const ADD_SECTION_OPTIONS = SECTION_ORDER.map(value => ({ value, label: uiSectionName(value, true) }));

function AddMyRate({ initial, onAdd, illustrate }: { initial: SectionKey; onAdd: (section: SectionKey) => void; illustrate?: boolean }) {
  const [section, setSection] = useState<SectionKey>(initial);
  return (
    <View style={{ gap: 8 }}>
      <SegmentedControl options={ADD_SECTION_OPTIONS} value={section} onChange={setSection} />
      {illustrate ? <RateImpact section={section} /> : null}
      <Button title="Add my rate" onPress={() => onAdd(section)} />
    </View>
  );
}

function SavedAlertAction({ row, scope }: { row: RateRow; scope: SavedRateRef['scope'] }) {
  const { subscribed, toggle } = useRateAlertToggle(row, scope);
  return (
    <IconAction word="Alerts" icon={subscribed ? 'notifications' : 'notifications-outline'} active={subscribed}
      accessibilityLabel={uiJoin(subscribed ? 'Disable alerts' : 'Enable alerts', ' · ', uiProviderName(row), ' · ', uiProductName(row))}
      accessibilityState={{ checked: subscribed }} onPress={() => void toggle()} />
  );
}

let auditSavedFixtureSnapshot: {
  savedRates: SavedRateRef[];
  trackedRates: TrackedRate[];
  favorites: string[];
  writeRevision: number;
} | null = null;
let auditSavedFixtureAliases = new Map<string, string>();

const EMPTY_POSITION_ROWS: RateRow[] = [];

export default function MyRates() {
  const theme = useTheme();
  const focused = useIsFocused();
  // Latch after first preparation so blur (web continues rendering inactive
  // tabs) does not unmount ScreenScrollView and reset scroll offset.
  const contentReady = useNavigationContentReady(focused, { latchAfterReady: true });
  const core = useStore((s) => s.core);
  const manifest = useStore((s) => s.manifest);
  const publicCatalogue = usePublicRateCatalogue(manifest);
  const coreSha = useStore((s) => s.manifest?.files.core.sha256 ?? '');
  const storeStatus = useStore((s) => s.status);
  const storeError = useStore((s) => s.error);
  const savedRates = useStore((s) => s.savedRates);
  const trackedRates = useStore((s) => s.trackedRates);
  const removeSavedRate = useStore((s) => s.removeSavedRate);
  const restoreSavedRate = useStore((s) => s.restoreSavedRate);
  const subscriptions = useStore((s) => s.subscriptions);
  const setActiveSection = useStore((s) => s.setActiveSection);
  const activeSection = useStore((s) => s.activeSection);
  const ensureDetails = useStore((s) => s.ensureDetails);
  const detailsLoading = useStore((s) => s.detailsLoading);
  const detailsProducts = useStore((s) => s.details?.products ?? null);
  const details = useStore((s) => s.details);
  const coreIntegrity = useStore((s) => s.coreIntegrity);
  const includeNonStandard = useStore((s) => s.prefs.includeNonStandard);
  const depositRankMetric = useStore((s) => s.prefs.depositRankMetric);
  const mortgageRateMetric = useStore((s) => s.prefs.mortgageRateMetric);
  const profileFilters = useStore((s) => s.prefs.profileFilters);
  const { scenario, storageStatus: scenarioStatus } = useUserRateScenario();
  const suitabilityRevision = useSuitabilityRevision();
  const { snack, showUndo, undo } = useUndoSnackbar();
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [layoutReady, setLayoutReady] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  useScrollToTop(scrollRef);

  const items = useMemo(() => {
    if (!contentReady) return [];
    void suitabilityRevision;
    return core ? resolveSavedRates(core, savedRates, publicCatalogue, section => publicRateScenario(section, scenario, profileFilters)).filter(item => mandatoryEligibleRows([item.row]).length > 0) : [];
  }, [contentReady, core, savedRates, suitabilityRevision, publicCatalogue, scenario, profileFilters]);
  const unavailableRefs = useMemo(
    () => unresolvedSavedRateRefs(savedRates, items),
    [items, savedRates],
  );
  const savingsBalance = calculatorAmount(scenario.savings.balance, MAX_CALCULATOR_DEPOSIT_AMOUNT);
  const termDepositBalance = calculatorAmount(scenario.termDeposit.balance, MAX_CALCULATOR_DEPOSIT_AMOUNT);
  const depositInputValid = useMemo(() => ({
    Savings: !scenario.savings.balance.trim() || savingsBalance !== null,
    TD: !scenario.termDeposit.balance.trim() || termDepositBalance !== null,
  }), [savingsBalance, scenario.savings.balance, scenario.termDeposit.balance, termDepositBalance]);
  const rateConditionContext = useMemo(
    () => ({ core, details, manifest, coreIntegrity }),
    [core, coreIntegrity, details, manifest],
  );
  const eligibleComparisonToken = useCallback((item: ResolvedSavedRate): string | null => {
    const token = savedComparisonToken(item);
    if (!token) return null;
    if (item.section === 'Mortgage') return token;
    const balance = item.section === 'TD' ? termDepositBalance : savingsBalance;
    if (!depositInputValid[item.section]) return null;
    return balance === null || depositBalanceFitsListedTier(item.row, balance, item.section, rateConditionContext)
      ? token : null;
  }, [depositInputValid, rateConditionContext, savingsBalance, termDepositBalance]);
  const comparisonTokens = useMemo(() => new Set(items.flatMap(item => {
    const token = eligibleComparisonToken(item);
    return token ? [token] : [];
  })), [eligibleComparisonToken, items]);
  // Comparison mode intentionally omits product-only and ineligible saves.
  // The rendered list and its audit denominator must use the same membership.
  const visibleItems = useMemo(() => selectMode ? items.filter(item => {
    const token = savedComparisonToken(item);
    return token !== null && comparisonTokens.has(token);
  }) : items, [comparisonTokens, items, selectMode]);
  const activeSelection = useMemo(() => selected.filter(token => comparisonTokens.has(token)), [comparisonTokens, selected]);
  useEffect(() => {
    setSelected(current => current.every(token => comparisonTokens.has(token))
      ? current : current.filter(token => comparisonTokens.has(token)));
  }, [comparisonTokens]);
  const trackedById = useMemo(
    () => new Map(trackedRates.map((tracked) => [tracked.id, tracked])),
    [trackedRates],
  );

  const profileDetailsPending = SECTION_ORDER.some(
    (section) => profileFeaturesForSection(profileFilters, section).length > 0 && !detailsProducts,
  );
  useEffect(() => {
    if (!contentReady || !profileDetailsPending) return;
    void ensureDetails();
  }, [contentReady, ensureDetails, profileDetailsPending]);

  const currentRates = SECTION_ORDER.map(section => [section,
    resolveLocalCurrentRate(section, scenario, publicCatalogue.references, undefined, publicCatalogue, profileFilters)] as const);
  const currentRatesSignature = JSON.stringify(currentRates);
  const stableCurrentRates = useRef({ signature: currentRatesSignature, values: new Map(currentRates) });
  if (stableCurrentRates.current.signature !== currentRatesSignature) stableCurrentRates.current = {
    signature: currentRatesSignature, values: new Map(currentRates),
  };
  const localCurrentRates = stableCurrentRates.current.values;
  const hasPosition = (section: SectionKey) => { const local = localCurrentRates.get(section); return local?.status === 'exact' && local.payableRate != null; };
  const shouldDeferPositions = SECTION_ORDER.some(
    (section) => hasPosition(section) && (core?.sections[section]?.rates?.length ?? 0) > 250,
  );

  const [deferredPositionsReady, setDeferredPositionsReady] = useState(false);
  useEffect(() => {
    if (!contentReady || !shouldDeferPositions) {
      setDeferredPositionsReady(false);
      return;
    }
    if (!focused || deferredPositionsReady) return;
    let mounted = true;
    const cancel = scheduleAfterInteractions(() => {
      if (mounted) setDeferredPositionsReady(true);
    });
    return () => {
      mounted = false;
      cancel();
    };
  }, [focused, contentReady, shouldDeferPositions, deferredPositionsReady]);

  const positionsReady = !shouldDeferPositions || deferredPositionsReady;
  const positionsFocused = focused && contentReady && positionsReady && scenarioStatus === 'ready';
  const mortgageLvr = computeLvr(scenario.mortgage).lvr;
  const mortgageSectionScenario = useMemo(
    () => publicRateScenario('Mortgage', scenario, profileFilters),
    [scenario, profileFilters],
  );
  const savingsSectionScenario = useMemo(
    () => publicRateScenario('Savings', scenario, profileFilters),
    [scenario, profileFilters],
  );
  const tdSectionScenario = useMemo(
    () => publicRateScenario('TD', scenario, profileFilters),
    [scenario, profileFilters],
  );
  const mortgageRowScenario = useCallback(
    (row: RateRow) => publicRateScenario('Mortgage', scenario, profileFilters, row),
    [scenario, profileFilters],
  );
  const savingsRowScenario = useCallback(
    (row: RateRow) => publicRateScenario('Savings', scenario, profileFilters, row),
    [scenario, profileFilters],
  );
  const tdRowScenario = useCallback(
    (row: RateRow) => publicRateScenario('TD', scenario, profileFilters, row),
    [scenario, profileFilters],
  );
  const pricingContextKey = useMemo(
    () => JSON.stringify([scenario, profileFilters]),
    [scenario, profileFilters],
  );
  // One cooperative expand+price pass at a time — never run Mortgage/Savings/TD
  // simultaneously on the JS thread, and keep resolutionContextKey warm across blur.
  const savingsPricing = useResolvedPublicRankingRows({
    sourceRows: core?.sections.Savings?.rates ?? [],
    catalogue: publicCatalogue,
    section: 'Savings',
    candidates: positionsReady && hasPosition('Savings') ? null : EMPTY_POSITION_ROWS,
    sectionScenario: savingsSectionScenario,
    rowScenario: savingsRowScenario,
    focused: positionsFocused && hasPosition('Savings'),
    revision: suitabilityRevision,
    resolutionContextKey: pricingContextKey,
  });
  const tdPricing = useResolvedPublicRankingRows({
    sourceRows: core?.sections.TD?.rates ?? [],
    catalogue: publicCatalogue,
    section: 'TD',
    candidates: positionsReady && hasPosition('TD') ? null : EMPTY_POSITION_ROWS,
    sectionScenario: tdSectionScenario,
    rowScenario: tdRowScenario,
    focused: positionsFocused && hasPosition('TD') && (!hasPosition('Savings') || savingsPricing.ready),
    revision: suitabilityRevision,
    resolutionContextKey: pricingContextKey,
  });
  const mortgagePricing = useResolvedPublicRankingRows({
    sourceRows: core?.sections.Mortgage?.rates ?? [],
    catalogue: publicCatalogue,
    section: 'Mortgage',
    candidates: positionsReady && hasPosition('Mortgage') ? null : EMPTY_POSITION_ROWS,
    sectionScenario: mortgageSectionScenario,
    rowScenario: mortgageRowScenario,
    focused: positionsFocused && hasPosition('Mortgage')
      && (!hasPosition('Savings') || savingsPricing.ready)
      && (!hasPosition('TD') || tdPricing.ready),
    revision: suitabilityRevision,
    resolutionContextKey: pricingContextKey,
  });
  const sectionPricing = useMemo(() => ({
    Mortgage: { resolution: mortgagePricing.resolution, ready: mortgagePricing.ready },
    Savings: { resolution: savingsPricing.resolution, ready: savingsPricing.ready },
    TD: { resolution: tdPricing.resolution, ready: tdPricing.ready },
  }), [mortgagePricing.resolution, mortgagePricing.ready, savingsPricing.resolution, savingsPricing.ready, tdPricing.resolution, tdPricing.ready]);

  const positions = useMemo<RatePosition[]>(() => {
    if (!contentReady) return [];
    void suitabilityRevision;
    if (!core || scenarioStatus !== 'ready') return [];
    return SECTION_ORDER.flatMap((section): RatePosition[] => {
      const local = localCurrentRates.get(section)!;
      const currentRate = local.status === 'exact' && local.payableRate != null ? Number(local.payableRate) : null;
      if (currentRate == null) return [];
      const catalogueReady = publicCatalogue.status === 'unavailable'
        || (publicCatalogue.status === 'ready' && publicCatalogue.allLoaded);
      const gateReady = isSuitabilityFilterReady(includeNonStandard)
        && !(profileFeaturesForSection(profileFilters, section).length > 0 && !detailsProducts)
        && catalogueReady;
      const priced = sectionPricing[section];
      if (!positionsReady || !gateReady || !priced.ready) {
        return [{
          section,
          currentRate,
          matchedRate: null,
          matchedRow: null,
          gapRate: null,
          ready: false,
        }];
      }
      const ranked = scenarioProfileFilterRows(
        priced.resolution.rows,
        profileFilters,
        section,
        section === 'Mortgage' ? mortgageLvr : null,
        detailsProducts,
      );
      const balance = section === 'TD' ? termDepositBalance : section === 'Savings' ? savingsBalance : null;
      const invalidDepositBalance = section !== 'Mortgage' && !depositInputValid[section];
      const match = bestRow(
        invalidDepositBalance ? [] : balance === null ? ranked
          : ranked.filter(row => depositBalanceFitsListedTier(row, balance, section as 'Savings' | 'TD', rateConditionContext)),
        section,
        includeNonStandard,
        depositRankMetric,
        detailsProducts,
        mortgageRateMetric,
      );
      // A comparison-rate ranking may select the mortgage product, but its
      // observed interest rate is the like-for-like input for dollar impact.
      const matchedRate = match ? toFraction(match.rate) : null;
      const gapRate = matchedRate == null
        ? null
        : Math.max(0, section === 'Mortgage' ? currentRate - matchedRate : matchedRate - currentRate);
      return [{
        section,
        currentRate,
        matchedRate,
        matchedRow: match ?? null,
        gapRate,
        ready: true,
      }];
    });
  }, [
    contentReady,
    core,
    depositRankMetric,
    depositInputValid,
    detailsProducts,
    includeNonStandard,
    mortgageLvr,
    mortgageRateMetric,
    profileFilters,
    publicCatalogue,
    rateConditionContext,
    scenarioStatus,
    localCurrentRates,
    positionsReady,
    savingsBalance,
    sectionPricing,
    suitabilityRevision,
    termDepositBalance,
  ]);

  const openRateEditor = useCallback((section: SectionKey) => {
    setActiveSection(section);
    router.push({ pathname: '/calculator', params: { intent: 'check', section } });
  }, [setActiveSection]);

  const toggleCompareMode = useCallback(() => {
    setSelectMode((value) => !value);
    setSelected([]);
  }, []);
  const toggleSelection = useCallback((token: string, showAlert = true) => {
    if (!core || !comparisonTokens.has(token)) return 'unavailable' as const;
    const update = toggleCompareSelection(publicComparisonCoreForSelections(core, publicCatalogue,
      section => publicRateScenario(section, scenario, profileFilters), [...activeSelection, token]), activeSelection, token);
    if (update.rejection === 'limit_reached') {
      if (showAlert) Alert.alert('Maximum 4 rates');
      return update.rejection;
    }
    if (update.rejection === 'category_mismatch') {
      if (showAlert) Alert.alert('Mixed rate categories');
      return update.rejection;
    }
    if (update.rejection === 'unavailable') {
      if (showAlert) Alert.alert('Rate unavailable');
      return update.rejection;
    }
    setSelected(update.tokens);
    return null;
  }, [activeSelection, comparisonTokens, core, publicCatalogue, scenario, profileFilters]);
  const findExactRow = useCallback((token: string): RateRow | null => {
    if (!core) return null;
    const effectiveCore = publicComparisonCoreForSelections(core, publicCatalogue,
      section => publicRateScenario(section, scenario, profileFilters), [token]);
    return resolveCompareSelections(effectiveCore, [token])[0]?.row ?? null;
  }, [core, publicCatalogue, scenario, profileFilters]);
  const ensureExactPair = useCallback((...args: unknown[]) => {
    const tokens = auditActionStrings(args, 'selectionTokens');
    const canonical = tokens.map(token => canonicalSavedAuditToken(core, publicCatalogue, token));
    if (!core || canonical.length !== 2 || canonical.some(token => token === null) || new Set(canonical).size !== 2) {
      return { unavailableReason: 'The selected exact comparison pair is absent from the eligible current catalogue' };
    }
    const rows = mandatoryEligibleRows(canonical.map(token => findExactRow(token!)).filter((row): row is RateRow => row != null));
    if (rows.length !== 2 ||
      rows.some(row => row.exact_alert_eligible === false || (!row.public_offer_id && !Number.isInteger(row.rate_index)))) {
      return { unavailableReason: 'The selected exact comparison pair is absent from the eligible current catalogue' };
    }
    const additions = rows.map(row => makeSavedRateRef(row, 'rate'));
    // Validate what this device will actually resolve and render before
    // changing Saved. A product-only or out-of-balance fixture must not claim
    // to provide the two exact controls required by the following journey.
    const resolved = resolveSavedRates(core, additions, publicCatalogue,
      section => publicRateScenario(section, scenario, profileFilters));
    const comparable = resolved.map(eligibleComparisonToken);
    if (resolved.length !== 2 || resolved[0].section !== resolved[1].section ||
      mandatoryEligibleRows(resolved.map(item => item.row)).length !== 2 ||
      !canonical.every(token => comparable.includes(token))) {
      return { unavailableReason: 'The selected exact comparison pair is not available in Saved under the current criteria' };
    }
    auditSavedFixtureSnapshot ??= {
      savedRates: JSON.parse(JSON.stringify(useStore.getState().savedRates)) as SavedRateRef[],
      trackedRates: JSON.parse(JSON.stringify(useStore.getState().trackedRates)) as TrackedRate[],
      favorites: [...useStore.getState().favorites],
      writeRevision: getTrackedRatesWriteRevision(),
    };
    // The prepared plan can still address a source-index Saved ID. Scope the
    // exact equivalence to this validated fixture, not ordinary Saved entries.
    auditSavedFixtureAliases = new Map(tokens.flatMap((token, index) => {
      const legacy = /^(\d+)#([\s\S]+)$/.exec(token);
      return legacy ? [[savedRateId(legacy[2], Number(legacy[1]), 'rate'), additions[index].id] as const] : [];
    }));
    useStore.setState((state) => {
      const fixtureKeys = new Set(rows.map((row) => row.product_key));
      const retained = state.savedRates.filter((ref) => !fixtureKeys.has(ref.productKey));
      const next = [...retained, ...additions];
      return {
        savedRates: next,
        trackedRates: normalizeTrackedRates(state.trackedRates, next),
        favorites: [...new Set(next.map((ref) => ref.productKey))],
      };
    });
    // The comparison fixture needs only public catalogue rows and temporary
    // store state. User-entered dates stay in SecureStore; the run's durable
    // rollback journal restores the real Saved state even after interruption.
    return { fixtureReady: true, selectionTokens: tokens };
  }, [core, eligibleComparisonToken, findExactRow, profileFilters, publicCatalogue, scenario]);
  const restoreSavedFixture = useCallback(() => {
    const snapshot = auditSavedFixtureSnapshot;
    if (!snapshot) return;
    useStore.setState({
      savedRates: JSON.parse(JSON.stringify(snapshot.savedRates)) as SavedRateRef[],
      trackedRates: JSON.parse(JSON.stringify(snapshot.trackedRates)) as TrackedRate[],
      favorites: [...snapshot.favorites],
    });
    auditSavedFixtureSnapshot = null;
    auditSavedFixtureAliases = new Map();
    setSelectMode(false);
    setSelected([]);
    // A Saved edit may have queued a write while the fixture was active.
    // Restore after that write using the same queue so the edit cannot win.
    if (getTrackedRatesWriteRevision() !== snapshot.writeRevision) {
      return queueTrackedRatesSecureSave(snapshot.trackedRates);
    }
  }, []);
  const enterAuditCompareMode = useCallback(() => {
    if (comparisonTokens.size < 2) {
      return { unavailableReason: 'Fewer than two comparable saved rates are available' };
    }
    if (!selectMode) toggleCompareMode();
    return { selectionModeBefore: selectMode, requestedSelectionMode: true };
  }, [comparisonTokens, selectMode, toggleCompareMode]);
  const selectAuditToken = useCallback((...args: unknown[]) => {
    const requestedToken = auditActionString(args, 'selectionToken');
    const token = canonicalSavedAuditToken(core, publicCatalogue, requestedToken);
    if (!selectMode || !token || !comparisonTokens.has(token)) {
      return { unavailableReason: 'The exact saved rate is not available in comparison selection' };
    }
    const selectedBefore = activeSelection.includes(token);
    if (!selectedBefore) {
      const rejection = toggleSelection(token, false);
      if (rejection) return { unavailableReason: 'Saved comparison selection rejected: ' + rejection };
    }
    return { selectionModeBefore: selectMode, selectionToken: requestedToken, resolvedSelectionToken: token, selectedBefore };
  }, [activeSelection, comparisonTokens, core, publicCatalogue, selectMode, toggleSelection]);
  const openSelectedCompare = useCallback(() => {
    if (!selectMode || activeSelection.length < 2) {
      return { unavailableReason: 'Fewer than two exact saved rates are selected' };
    }
    openCompare(activeSelection);
    return { expectedPath: '/compare' };
  }, [activeSelection, selectMode]);
  const coreRevision = core ? `${core.run_date}:${coreSha}` : null;
  const [focusSection, setFocusSection] = useState<SectionKey | null>(null);
  const groups = useMemo(() => SECTION_ORDER.map(section => ({
    section, count: items.filter(item => item.section === section).length,
  })).filter(group => group.count > 0), [items]);
  const showMix = !selectMode && groups.length > 1;
  const activeGroup = showMix && groups.some(group => group.section === focusSection) ? focusSection : null;
  const displayedItems = useMemo(() => activeGroup ? items.filter(item => item.section === activeGroup) : visibleItems,
    [items, visibleItems, activeGroup]);
  const savedRenderTracker = useRef(new OpaquePerformanceAuditRenderRevision());
  // Selection changes are real rendered state changes even when the number
  // of saved rows is unchanged. Keep saved identities private in the tracker.
  const savedRenderRevision = savedRenderTracker.current.update([coreRevision,
    positions.length, displayedItems.map(({ ref }) => ref.id), unavailableRefs.map(ref => ref.id),
    subscriptions.length, selectMode, activeSelection]);
  const savedLogoIds = useMemo(
    () => displayedItems.map(({ ref }) => `saved:${ref.id}`),
    [displayedItems],
  );
  // Selection-only changes do not invalidate already measured logo identities.
  const savedLogos = useLogoReadiness(JSON.stringify([coreRevision, savedLogoIds]), savedLogoIds);
  const openSavedProduct = useCallback(({ ref, row }: ResolvedSavedRate) => {
    if (ref.scope === 'product') openProduct(row.product_key);
    else if (row.public_programme_id) openProduct(row.product_key, row.rate_index, row.public_programme_id);
    else openProduct(row.product_key, row.rate_index);
    return { expectedPath: `/product/${encodeURIComponent(row.product_key)}` };
  }, []);
  const openSavedProductForAudit = useCallback((...args: unknown[]) => {
    if (selectMode) return { unavailableReason: 'Saved product is unavailable during comparison selection' };
    const id = auditActionString(args, 'savedId');
    const exactId = id ? auditSavedFixtureAliases.get(id) ?? id : null;
    const item = exactId ? displayedItems.find(value => value.ref.id === exactId) : displayedItems[0];
    if (!item) return { unavailableReason: 'Selected saved rate is unavailable' };
    return openSavedProduct(item);
  }, [displayedItems, openSavedProduct, selectMode]);
  const auditActions = useMemo(() => ({
    'saved.open': () => undefined,
    'saved.product.open': openSavedProductForAudit,
    'saved.fixture.ensure-exact-pair': ensureExactPair,
    'saved.compare.mode': enterAuditCompareMode,
    'saved.compare.select.0': selectAuditToken,
    'saved.compare.select.1': selectAuditToken,
    'saved.compare.open': openSelectedCompare,
    'saved.fixture.restore': restoreSavedFixture,
  }), [openSavedProductForAudit, ensureExactPair, openSelectedCompare, restoreSavedFixture, selectAuditToken, enterAuditCompareMode]);
  usePerformanceAuditSurface({
    id: 'saved.list',
    routeKey: '/watchlist',
    datasetRevision: coreRevision,
    renderRevision: savedRenderRevision,
    actions: auditActions,
    probes: [
      {
        id: 'saved.data',
        kind: 'data',
        status: core ? 'ready' : storeStatus === 'error' ? 'error' : 'pending',
        error: !core && storeStatus === 'error' ? storeError ?? 'Core data unavailable' : null,
        expectedCount: 1,
        actualCount: core ? 1 : 0,
        datasetRevision: coreRevision,
      },
      {
        id: 'saved.items',
        kind: 'list',
        status: core && contentReady ? 'ready' : 'pending',
        expectedCount: activeGroup ? groups.find(group => group.section === activeGroup)?.count ?? 0 : visibleItems.length,
        actualCount: displayedItems.length,
      },
      {
        id: 'saved.logos',
        kind: 'logo',
        status: savedLogos.ready ? 'ready' : 'pending',
        expectedCount: savedLogos.expectedCount,
        actualCount: savedLogos.terminalCount,
        fallbackCount: savedLogos.fallbackCount,
      },
      {
        id: 'saved.layout',
        kind: 'layout',
        status: layoutReady ? 'ready' : 'pending',
        layoutMeasured: layoutReady,
        renderRevision: savedRenderRevision,
      },
    ],
  });

  const remove = useCallback((id: string) => {
    const item = items.find((candidate) => candidate.ref.id === id);
    const tracked = trackedById.get(id);
    if (!item) return;
    removeSavedRate(id);
    setSelected((prev) => prev.filter(token => token !== savedComparisonToken(item)));
    showUndo('Removed', () => {
      restoreSavedRate(item.ref, tracked);
    });
  }, [items, removeSavedRate, restoreSavedRate, showUndo, trackedById]);

  const positionAmount = (position: RatePosition) => savedPositionEstimate(position, scenario);

  const removeUnavailable = () => {
    const refs = [...unavailableRefs];
    const tracked = refs.map(ref => trackedById.get(ref.id));
    refs.forEach(ref => removeSavedRate(ref.id));
    showUndo('Removed', () => refs.forEach((ref, index) => restoreSavedRate(ref, tracked[index])));
  };

  if (!core) return <ScreenSkeleton />;
  if (!contentReady) {
    return (
      <Screen onLayout={() => setLayoutReady(true)}>
        <ScreenSkeleton />
      </Screen>
    );
  }

  const emptyState = !items.length && !positions.length && scenarioStatus === 'ready'
    ? savedEmptyState({ savedCount: savedRates.length, unavailableCount: unavailableRefs.length })
    : null;

  return (
    <Screen onLayout={() => setLayoutReady(true)}>
      <ScreenScrollView
        ref={scrollRef}
        showDataHealthBanner={false}
        contentContainerStyle={{ paddingBottom: snack ? 96 : 48, gap: 16 }}
      >
        <View style={selectMode && !emptyState ? { display: 'none' } : undefined}>
          <SavingsPlanner items={items} context={rateConditionContext} balance={scenario.savings.balance}
            current={positions.find(p => p.section === 'Savings')?.currentRate} load={() => void ensureDetails({ force: true })} />
        </View>
        {emptyState ? <View style={{ gap: 12 }}>
          <EmptyState compact icon="star-outline" title={uiLabel(emptyState === 'unavailable'
            ? 'Saved rate unavailable' : emptyState === 'hiddenByProfile' ? 'Hidden by profile' : 'No saved rates')} />
          {emptyState === 'unavailable' ? (
            <Button
              title="Remove unavailable save"
              variant="secondary"
              onPress={removeUnavailable}
            />
          ) : null}
          {emptyState === 'hiddenByProfile' ? (
            <Button title="Edit profile" variant="secondary" onPress={() => router.push('/profile')} />
          ) : null}
          <AddMyRate initial={activeSection} onAdd={openRateEditor} illustrate={!savedRates.length} />
          <Button title="Browse rates" variant="secondary" onPress={() => router.push('/(tabs)/browse')} />
        </View> : <>
        {profileDetailsPending && !detailsLoading ? (
          <Card variant="outlined" style={{ gap: theme.spacing(2) }}>
            <AppText variant="small" weight="700">{uiLabel("Matching details unavailable")}</AppText>
            <Button
              title="Retry matching"
              variant="secondary"
              onPress={() => void ensureDetails({ force: true, abandonInFlight: true })}
            />
          </Card>
        ) : null}

        <View style={{ gap: 8 }}>
          <SectionHeading title="Your entered rates" />
          {positions.length ? positions.map((position) => {
            const meta = SECTIONS[position.section];
            const amount = positionAmount(position);
            return (
              <Pressable
                key={position.section}
                onPress={() => openRateEditor(position.section)}
                accessibilityRole="button"
                accessibilityLabel={uiJoin('Calculate', ' · ', uiSectionName(position.section),
                  ' · ', 'Current entered rate', ' ', formatRate(position.currentRate),
                  position.matchedRate != null && position.ready ? uiJoin(' · ', 'Matched observed rate', ' ', formatRate(position.matchedRate)) : null,
                  ' · ', positionHeadline(position), amount ? uiJoin(' · ', amount.text) : null)}
              >
                <Card variant="outlined" style={{ gap: theme.spacing(3) }}>
                  <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <AppText variant="small" weight="700">{uiSectionName(position.section)}</AppText>
                    <AppText variant="small" color="primary" weight="700">{uiLabel("Calculate")}</AppText>
                  </Row>
                  {position.matchedRate != null && position.ready ?
                    <RatePair current={position.currentRate} other={position.matchedRate}
                      otherLabel="Matched observed rate" color={meta.lowerIsBetter ? theme.colors.rateLoan : theme.colors.rateDeposit} />
                    : <View><AppText variant="tiny" color="textMuted">{uiLabel("Current entered rate")}</AppText>
                      <AppText variant="h3">{formatRate(position.currentRate)}</AppText></View>}
                  {amount ? amount.unavailable
                    ? <AppText variant="tiny" color="textMuted">{amount.text}</AppText>
                    : <AppText variant="h3" style={{ color: theme.colors.success }}>
                      {position.section === 'Savings' ? uiJoin('Before costs', ' · ', amount.text) : amount.text}
                    </AppText> : null}
                  <AppText variant="body" weight="700">{positionHeadline(position)}</AppText>
                  {position.ready ? (
                    <AppText variant="tiny" color="textMuted">{uiJoin('Observed',': ',uiDate(core.run_date))}</AppText>
                  ) : null}
                  {position.section === 'Mortgage' && mortgageRateMetric === 'comparison' ? (
                    <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                      <AppText variant="tiny" color="textMuted">{uiLabel("Match / gap basis")}</AppText>
                      <AppText variant="tiny">{uiLabel("Comparison / advertised")}</AppText>
                    </Row>
                  ) : null}
                </Card>
              </Pressable>
            );
          }) : (
            <Card variant="outlined">
              <AddMyRate initial={activeSection} onAdd={openRateEditor} />
            </Card>
          )}
          <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <AppText variant="tiny" color="textMuted">{uiLabel("Entered rates")}</AppText>
            <AppText variant="tiny">{uiLabel("This device")}</AppText>
          </Row>
        </View>

        <SectionHeading
          title="Saved rates"
          action={selectMode || comparisonTokens.size >= 2 ? (
            <Button
              title={uiLabel(selectMode ? 'Done' : 'Compare')}
              variant="secondary"
              onPress={toggleCompareMode}
            />
          ) : undefined}
        />
        {showMix ? <View style={{ flexDirection: 'row', gap: 6 }}>
          {groups.map(({ section, count }) => {
            const active = activeGroup === section;
            const label = uiJoin(uiSectionName(section, true), ' · ', uiCount(count));
            return <TouchTarget key={section} accessibilityRole="button" accessibilityLabel={label}
              accessibilityState={{ selected: active }} onPress={() => setFocusSection(active ? null : section)}
              style={{ flex: 1, borderRadius: 10, justifyContent: 'flex-end',
                backgroundColor: active ? theme.colors.primaryMuted : theme.colors.surfaceAlt }}
              contentStyle={{ alignSelf: 'stretch', alignItems: 'stretch', gap: 6, padding: 8 }}>
              <AppText variant="tiny" weight="700" style={{ textAlign: 'center' }}>{label}</AppText>
              <View style={{ height: 6, borderRadius: 3, backgroundColor: theme.colors.border }}>
                <View style={{ height: 6, borderRadius: 3, backgroundColor: theme.colors.primary, width: `${100 * count / items.length}%` }} />
              </View>
            </TouchTarget>;
          })}
        </View> : null}
        {unavailableRefs.length ? (
          <View style={{ gap: 8 }}>
            <AppText variant="small" color="textMuted">
              {uiJoin('Unavailable tiers',': ',uiCount(unavailableRefs.length))}
            </AppText>
            {unavailableRefs.map(ref => <Button key={ref.id} title={unavailableRefTitle(ref)}
              variant="ghost" onPress={() => openProduct(ref.productKey)} />)}
            <Button
              title="Remove unavailable saves"
              variant="secondary"
              onPress={removeUnavailable}
            />
          </View>
        ) : null}
        {selectMode && activeSelection.length >= 2 ? (
          <Button title={uiJoin('Compare',' ',uiCount(activeSelection.length))} icon="git-compare" onPress={openSelectedCompare} />
        ) : null}
        {!items.length ? (
          <Card variant="outlined" style={{ gap: theme.spacing(3) }}>
            <AppText variant="small" color="textMuted">{uiLabel("No saved tiers")}</AppText>
            <Button title="Rates" variant="secondary" onPress={() => router.push('/(tabs)/browse')} />
          </Card>
        ) : null}
        {SECTION_ORDER.map((groupSection) => {
          const sectionItems = displayedItems.filter(item => item.section === groupSection);
          if (!sectionItems.length) return null;
          return (
            <View key={groupSection} style={{ gap: 8 }}>
              <AppText variant="small" weight="700" color="textMuted">
                {uiSectionName(groupSection)}
              </AppText>
              <View testID="saved-product-rows">
              {sectionItems.map((item) => {
                const { ref, row, section } = item;
                const token = savedComparisonToken(item);
                return <SwipeableRow key={ref.id} onDelete={() => remove(ref.id)} deleteLabel="Remove">
                  <Row style={{ alignItems: 'center' }}>
                    <View style={{ flex: 1 }}>
                      <ProductCard row={row} section={section} selectMode={selectMode} selected={token !== null && activeSelection.includes(token)}
                        logoRenderStateId={`saved:${ref.id}`} onLogoRenderStateChange={savedLogos.onLogoRenderStateChange}
                        onPress={() => { if (selectMode && token !== null) toggleSelection(token); else openSavedProduct(item); }} />
                    </View>
                    {selectMode ? null : <SavedAlertAction row={row} scope={ref.scope} />}
                  </Row>
                </SwipeableRow>;
              })}
              </View>
            </View>
          );
        })}
        </>}
      </ScreenScrollView>
      <UndoSnackbar snack={snack} onUndo={undo} />

    </Screen>
  );
}
