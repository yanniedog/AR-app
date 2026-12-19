import { useProductCriteria } from '../../src/hooks/useProductCriteria';
import { ProductDocuments } from '../../src/components/product/ProductDocuments';
import { DisclosureMap } from '../../src/components/product/DisclosureMap';
import { ProductPageLinks, ProductWebLink } from '../../src/components/product/ProductPageLink';
import type { RateRow, SectionKey } from '../../src/types';
import { useRatesSession } from '../../src/data/ratesSession';
import { useMortgageComparison } from '../../src/data/mortgageComparison';
import { ratesComparisonScenario } from '../../src/data/mortgageComparisonScenario';
import { ActivityPeriodCalculation } from '../../src/components/product/ActivityPeriodCalculation';
import { MortgagePeriodCalculation } from '../../src/components/product/MortgagePeriodCalculation';
import { SavingsPeriodCalculation } from '../../src/components/product/SavingsPeriodCalculation';
import { EligibilityAssessment } from '../../src/components/product/EligibilityAssessment';
import { DetailsOnlyProduct } from '../../src/components/product/DetailsOnlyProduct';
import { FixedDepositCalculation } from '../../src/components/product/FixedDepositCalculation';
import { ProductTermsDisclosure } from '../../src/components/product/ProductTermsDisclosure';
import { ProductEvidenceDisclosure } from '../../src/components/product/ProductEvidenceDisclosure';
import { SavedRateActions } from '../../src/components/product/SavedRateActions';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HeaderTitle } from '@react-navigation/elements';
import {
  Share,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type TextStyle,
} from 'react-native';

import { ProductProviderLink } from '../../src/components/product/ProductProviderLink';
import { BankAvatar } from '../../src/components/BankAvatar';
import { NavigationMenuButton } from '../../src/components/AppNavigationMenu';
import {
  BankHistoryChart,
  type BankHistoryChartAuditActions,
} from '../../src/components/BankHistoryChart';
import { ChartErrorBoundary } from '../../src/components/ChartErrorBoundary';
import { EmptyState } from '../../src/components/feedback';
import { ProductRateChangeLine } from '../../src/components/product/ProductRateChangeLine';
import { ProductPersistence, ProductSpread } from '../../src/components/product/ProductSignals';
import {
  AccessNotice,
  DetailGroup,
  ProductFacts,
  ProductSpecs,
  SectionTitle,
  SelectedRateConditions,
} from '../../src/components/product/ProductDetailParts';
import { ScreenScrollView } from '../../src/components/Screen';
import { AppText, Button, Card, IconButton, Row } from '../../src/components/ui';
import { ProductBankBehaviour } from '../../src/components/passthrough/BankBehaviour';
import { filterBankInsightsForSuitability, filterBankInsightsForSuitabilityCooperatively } from '../../src/data/bankInsights';
import { uiDate, uiJoin, uiLabel, uiProductName, uiProviderName, uiPublishedDepositRate, uiSectionName } from '../../src/lib/uiCopy';
import { selectedTargetConstraint, targetConstraintBlocksCalculation } from '../../src/lib/selectedTargetConstraints';
import { uiTargetConstraint } from '../../src/lib/financialUiCopy';
import { formatRate, isNonStandard, toFraction } from '../../src/data/format';
import { publishedAttributeGroups } from '../../src/data/publishedAttributeGroups';
import { verifiedDetailsSha } from '../../src/data/detailsIdentity';
import { isPublicProductEligible } from '../../src/data/publicProductEligibility';
import { isMandatoryEligibilityReady, mandatoryProductAllowed } from '../../src/data/eligibilityGate';
import { findEligibleByKey } from '../../src/data/selectors';
import { hasBalanceScope, sourcedBalanceMatch } from '../../src/data/balanceScopeEvidence';
import { rowsForProductKey } from '../../src/data/rateRowIndex';
import { selectBankHistoryChartModel, selectBankHistoryChartModelCooperatively } from '../../src/data/historySelectors';
import { mortgageHistoryLvr, mortgageHistoryLvrLabel, profileLvrPercent, userLvrPercent } from '../../src/data/mortgageHistoryLvr';
import { mergeProductHistoryTimeline, rateHistoryChartModel } from '../../src/data/rateHistoryCharts';
import {
  countFiniteSeriesPoints,
  productSeriesRecordForChart,
  bestRateForProduct,
  productSeriesRecordWithCurrent,
} from '../../src/data/productHistory';
import { useStore } from '../../src/data/store';
import { isSavedRate } from '../../src/data/savedRates';
import { usePerformanceAuditSurface } from '../../src/hooks/usePerformanceAuditReadiness';
import { useLogoReadiness } from '../../src/hooks/useLogoReadiness';
import { useSuitabilityRevision } from '../../src/hooks/useSuitabilityRevision';
import { useBankRateHistory } from '../../src/hooks/useBankRateHistory';
import { useProductHistoryViewport } from '../../src/hooks/useProductHistoryViewport';
import { useDeferredHistorySurface } from '../../src/hooks/useDeferredHistorySurface';
import { useUserRateScenario } from '../../src/hooks/useUserRateScenario';
import { StaySwitchChart } from '../../src/components/scenario/StaySwitchChart';
import { OptionStrip } from '../../src/components/selectors';
import { DEFAULT_MORTGAGE_HORIZON_YEARS, PROJECTION_HORIZONS, projectionHorizonValue } from '../../src/data/projectionHorizons';
import { buildStaySwitchProjection } from '../../src/data/staySwitchProjection';
import { NOT_LISTED_PROVIDER } from '../../src/data/userRateScenario';
import { openBank, openRateReceipt } from '../../src/lib/nav';
import { buildCalculationRoute } from '../../src/lib/calculationTarget';
import { rateQualifier } from '../../src/lib/rateQualifier';
import { buildRateReceipt, rateReceiptShareText } from '../../src/data/rateReceipt';
import { logSwallowedError } from '../../src/lib/degradationLog';
import {
  effectiveBankInsights,
  effectiveHistoryRibbon,
} from '../../src/lib/proAccess';
import { scheduleAfterInteractions, yieldToPaintFrames, yieldToUi } from '../../src/lib/yieldToUi';
import {
  auditActionString,
} from '../../src/lib/performanceAuditActionParams';
import { ratePresentation } from '../../src/data/ratePresentation';
import { usePublicRateCatalogue } from '../../src/data/publicRateCatalogue';
import { selectedOfferIdentityIds } from '../../src/data/exactRateMove';
import { sourceRowForPublicRow, bindCurrentPublicRow, publicOfferDedupKey, publicProductOfferRows, publicRateScenario, publicScenarioForRow, resolveLocalCurrentRate, resolveRowPublicRate, scenarioWithLocalCurrentRate } from '../../src/data/publicRateIntegration';
import { publicRateOriginLabel, publicRateText } from '../../src/data/publicRatePresentation';
import { PublicRateEvidence } from '../../src/components/scenario/PublicRateEvidence';
import { PublicCostComparison } from '../../src/components/scenario/PublicCostComparison';
import { useTheme } from '../../src/theme/ThemeProvider';
import { HEADER_TYPOGRAPHY } from '../../src/theme/typography';
import {
  isCurrentHistoryGraphicEvidence,
  type HistoryGraphicEvidence,
} from '../../src/lib/historyGraphicEvidence';

/** Back button plus title margins in the JS stack header. */
const HEADER_BACK_RESERVE = 72;
/** Below this width the labelled Menu button leaves too little room for the title. */
const COMPACT_HEADER_WIDTH = 400;
/** Above this, insight filtering and ribbon assembly leave the opening frames. */
const HEAVY_OPEN_ROW_LIMIT = 400;

const MemoProductSpecs = React.memo(ProductSpecs);
const MemoProductFacts = React.memo(ProductFacts);
const MemoSelectedRateConditions = React.memo(SelectedRateConditions);
const MemoEligibilityAssessment = React.memo(EligibilityAssessment);
const MemoFixedDepositCalculation = React.memo(FixedDepositCalculation);
const MemoSavingsPeriodCalculation = React.memo(SavingsPeriodCalculation);
const MemoActivityPeriodCalculation = React.memo(ActivityPeriodCalculation);
const MemoMortgagePeriodCalculation = React.memo(MortgagePeriodCalculation);

function SaveOfferButton({ row, exactSaveEligible }: { row: RateRow; exactSaveEligible: boolean }) {
  const toggleSavedRate = useStore(s => s.toggleSavedRate);
  const favorite = useStore(s => isSavedRate(s.savedRates, row.product_key,
    exactSaveEligible ? row.rate_index ?? null : null, row.public_offer_id));
  return <Button
    title={favorite ? 'Saved' : 'Save'}
    icon={favorite ? 'star' : 'star-outline'}
    style={{ flex: 1 }}
    accessibilityState={{ selected: favorite }}
    onPress={() => toggleSavedRate(row, exactSaveEligible ? 'rate' : 'product')}
  />;
}

function SaveAllRatesButton({ row }: { row: RateRow }) {
  const toggleSavedRate = useStore(s => s.toggleSavedRate);
  const productWideSaved = useStore(s => s.savedRates.some(ref =>
    ref.scope === 'product' && ref.productKey === row.product_key));
  return <Button
    title={productWideSaved ? 'Remove all rates' : 'Save all rates'}
    icon={productWideSaved ? 'star' : 'star-outline'}
    variant="ghost"
    style={{ marginBottom: 16 }}
    onPress={() => toggleSavedRate(row, 'product')}
  />;
}

export default function ProductDetail() {
  const suitabilityRevision = useSuitabilityRevision();
  const theme = useTheme();
  const { key, ri, programme: requestedProgramme, origin } = useLocalSearchParams<{ key: string; ri?: string; programme?: string; origin?: string }>();
  const fromRatesComparison = origin === 'rates-comparison';
  const comparisonInputs = useMortgageComparison();
  const mortgageFilters = useRatesSession(state => state.sections.Mortgage.filters);
  const productKey = key ?? '';
  const exactRateRequested = ri != null && ri !== '';
  const parsedRateIndex = exactRateRequested ? Number(ri) : null;
  const rateIndex = parsedRateIndex != null && Number.isInteger(parsedRateIndex) ? parsedRateIndex : null;
  const core = useStore((s) => s.core);
  const manifest = useStore((s) => s.manifest);
  const profile = useStore((s) => s.prefs?.profileFilters);
  const publicCatalogue = usePublicRateCatalogue(manifest);
  const publicProduct = publicCatalogue.getProduct(productKey);
  const { scenario } = useUserRateScenario();
  const pricingScenario = publicProduct ? scenario : undefined;
  const scenarioFor = useCallback((section: SectionKey, row?: RateRow) => {
    const saved = publicRateScenario(section, pricingScenario, profile, row);
    const scoped = fromRatesComparison ? ratesComparisonScenario(section, saved, comparisonInputs, mortgageFilters) : saved;
    return publicScenarioForRow(row, publicCatalogue, scoped);
  }, [pricingScenario, profile, fromRatesComparison, comparisonInputs, mortgageFilters, publicCatalogue]);
  const found = useMemo(
    () => {
      void suitabilityRevision;
      if (!core) return null;
      // Prefer core identity. Never call section-wide publicRecommendationRows on
      // product.open — that sync-expanded the whole day catalogue. Expand only
      // this product's programmes, and merge them with core rows so a selected
      // public programme id still resolves when the product also has core rates.
      const fromCore = findEligibleByKey(core.sections, productKey);
      if (!publicProduct) return fromCore;
      const offers = publicProductOfferRows(
        publicProduct,
        publicCatalogue,
        scenarioFor(publicProduct.section), undefined, rowsForProductKey(core.sections[publicProduct.section].rates, productKey),
      );
      if (!offers.length) return fromCore;
      const section = publicProduct.section;
      const coreProductRates = rowsForProductKey(core.sections[section].rates, productKey)
        .map((row) => bindCurrentPublicRow(row, publicCatalogue));
      const seen = new Set<string>();
      const firstOffer = (row: RateRow) => {
        if (!row.public_offer_id) return true;
        const dedupeKey = publicOfferDedupKey(row.product_key, row.public_offer_id);
        if (seen.has(dedupeKey)) return false;
        seen.add(dedupeKey);
        return true;
      };
      // A single public offer can bind several distinct published balance tiers.
      const published = coreProductRates.filter(row => firstOffer(row) || hasBalanceScope(row));
      const mergedProductRates = [...published, ...offers.filter(firstOffer)];
      // Lookup only this product. Copying the rest of the section rebuilt a
      // full-catalogue index on every product open.
      return findEligibleByKey(
        {
          ...core.sections,
          [section]: {
            ...core.sections[section],
            rates: mergedProductRates,
          },
        },
        productKey,
      );
    },
    [core, productKey, publicCatalogue, publicProduct, scenarioFor, suitabilityRevision],
  );
  const coreIntegrity = useStore((s) => s.coreIntegrity);
  const rateConditionManifest = useStore(s => s.manifest);
  const coreSha = useStore((s) => s.manifest?.files.core.sha256);
  const detailsSha = useStore((s) => s.manifest?.files.details.sha256);
  const historyBanksSha = useStore((s) => s.manifest?.files.history_banks?.sha256 ?? null);
  const bankInsightsSha = useStore((s) => s.manifest?.files.bank_history?.sha256 ?? null);
  const ensureDetails = useStore((s) => s.ensureDetails);
  const detailsPayload = useStore((s) => s.details);
  const detail = detailsPayload?.products[productKey] ?? null;
  const productCriteria = useProductCriteria(manifest, detailsPayload?.products, true, [productKey]);
  const descriptiveDetail = productCriteria.lookup?.[productKey] ?? detail;
  const attributeFacts = useMemo(
    () => publishedAttributeGroups(detail, descriptiveDetail),
    [detail, descriptiveDetail],
  );
  const detailsProducts = useStore((s) => s.details?.products ?? null);
  const detailsLoading = useStore((s) => s.detailsLoading);
  const detailsRequestIdentity = `${core?.run_date ?? ''}|${coreSha ?? ''}|${detailsSha ?? ''}|${productKey}`;
  const [settledDetailsRequest, setSettledDetailsRequest] = useState<string | null>(null);
  const setPref = useStore((s) => s.setPref);
  const includeNonStandard = useStore((s) => s.prefs.includeNonStandard);
  const mortgageRateMetric = useStore((s) => s.prefs.mortgageRateMetric);
  const historyEnabled = useStore((s) => effectiveHistoryRibbon(s.prefs));
  // Keep rich history prep + BankHistoryChart off the first product paint so
  // catalogue product.open / product.lender.open chains stay under lag limits.
  const historyViewport = useProductHistoryViewport(productKey);
  const { scrollToHistory } = historyViewport;
  const historySurfaceReady = useDeferredHistorySurface(historyViewport.near ? productKey : null);
  const showBankInsights = effectiveBankInsights();
  const historyBanks = useStore((s) => (historySurfaceReady ? s.historyBanks : null));
  const bankInsights = useStore((s) => (historySurfaceReady ? s.bankInsights : null));
  const bankInsightsError = useStore((s) => s.bankInsightsError);
  // Gate the multi-MB productHistory subscription until the deferred surface is
  // allowed — eager subscription re-rendered the whole product tree on open.
  const [productHistoryReady, setProductHistoryReady] = useState(false);
  const productHistory = useStore((s) => (productHistoryReady ? s.productHistory : null));
  const productHistoryInstalled = useStore.getState().productHistory != null;
  const ledgerRevision = useRef({ payload: productHistory, version: 0 });
  if (ledgerRevision.current.payload !== productHistory) {
    ledgerRevision.current = { payload: productHistory, version: ledgerRevision.current.version + 1 };
  }
  const productHistoryError = useStore((s) => s.productHistoryError);
  const ensureHistoryBanks = useStore((s) => s.ensureHistoryBanks);
  const ensureBankInsights = useStore((s) => s.ensureBankInsights);
  const ensureProductHistory = useStore((s) => s.ensureProductHistory);
  const insightsRequestKey = useRef<string | null>(null);
  const historyAuditActionsRef = useRef<BankHistoryChartAuditActions | null>(null);
  const [layoutReady, setLayoutReady] = useState(false);
  const { width: windowWidth } = useWindowDimensions();
  const [headerActionsWidth, setHeaderActionsWidth] = useState(0);
  const [historyGraphicEvidence, setHistoryGraphicEvidence] =
    useState<HistoryGraphicEvidence | null>(null);

  useEffect(() => {
    let current = true;
    const settled = () => { if (current) setSettledDetailsRequest(detailsRequestIdentity); };
    void ensureDetails({ forProductView: true }).then(settled, (error) => {
      logSwallowedError('product.ensureDetails', error);
      settled();
    });
    return () => { current = false; };
  }, [ensureDetails, detailsRequestIdentity]);

  useEffect(() => {
    if (!showBankInsights || !found || !historySurfaceReady) {
      insightsRequestKey.current = null;
      return;
    }
    const key = core?.run_date ?? null;
    if (!key || insightsRequestKey.current === key) return;
    insightsRequestKey.current = key;
    void ensureBankInsights();
  }, [core?.run_date, ensureBankInsights, found, historySurfaceReady, showBankInsights]);

  useEffect(() => {
    if (!historyEnabled || !found || !historySurfaceReady) {
      setProductHistoryReady(false);
      return;
    }
    // Product-history dated-core fan-out is expensive; wait until the deferred
    // history surface is allowed so open checks never subscribe to the ledger.
    let cancelled = false;
    const cancelSchedule = scheduleAfterInteractions(() => {
      void yieldToUi().then(() => {
        if (cancelled) return;
        setProductHistoryReady(true);
        void ensureHistoryBanks().then(() => {
          if (cancelled) return;
          if (showBankInsights) void ensureBankInsights();
          void ensureProductHistory();
        });
      });
    });
    return () => {
      cancelled = true;
      cancelSchedule();
    };
  }, [
    core?.run_date,
    coreSha,
    historyEnabled,
    historySurfaceReady,
    showBankInsights,
    ensureHistoryBanks,
    ensureBankInsights,
    ensureProductHistory,
    found,
    productKey,
  ]);

  const unboundRow = found
    ? requestedProgramme ? found.siblings.find(candidate => {
      const balance = scenarioFor(found.section, candidate).balance;
      return (balance == null || sourcedBalanceMatch(candidate, balance) !== false)
        && bindCurrentPublicRow(candidate, publicCatalogue).public_programme_id === requestedProgramme;
    }) ?? null
    : exactRateRequested
      ? rateIndex == null
        ? null
        : found.siblings.find((candidate) => candidate.rate_index === rateIndex) ?? null
      : found.row
    : null;
  const boundRow = useMemo(() => unboundRow ? bindCurrentPublicRow(unboundRow, publicCatalogue) : null, [unboundRow, publicCatalogue]);
  const publicResolution = useMemo(() => boundRow && found ? resolveRowPublicRate(boundRow, publicCatalogue, scenarioFor(found.section, boundRow)) : undefined,
    [boundRow, found, publicCatalogue, scenarioFor]);
  const row = useMemo(() => {
    if (!boundRow || !publicResolution) return boundRow;
    if (hasBalanceScope(boundRow)) return boundRow;
    return { ...boundRow, rate: publicResolution.status === 'exact' && publicResolution.verifiedCurrent ? publicResolution.payableRate ?? '' : '' };
  },
    [boundRow, publicResolution]);
  // The saved scenario sets the benchmark LVR whether or not the public catalogue lists this product.
  const benchmarkScenarioLvr = useMemo(() => {
    if (found?.section !== 'Mortgage') return undefined;
    const saved = publicRateScenario('Mortgage', scenario, profile, row ?? undefined);
    return (fromRatesComparison ? ratesComparisonScenario('Mortgage', saved, comparisonInputs, mortgageFilters) : saved).lvr;
  }, [found?.section, scenario, profile, row, fromRatesComparison, comparisonInputs, mortgageFilters]);
  const userLvr = found?.section === 'Mortgage'
    ? userLvrPercent(benchmarkScenarioLvr) ?? profileLvrPercent(profile?.lvrTiers) : null;
  const mortgageLvr = found?.section === 'Mortgage' ? mortgageHistoryLvr(userLvr) : undefined;
  const rateHistory = useBankRateHistory(historyEnabled && !!found && historySurfaceReady, mortgageLvr);
  const calculationScenario = useMemo(() => found ? scenarioWithLocalCurrentRate(found.section, scenario,
    resolveLocalCurrentRate(found.section, scenario, publicCatalogue.references, undefined, publicCatalogue, profile)) : scenario,
  [found, scenario, publicCatalogue, profile]);
  // The all-tier chart uses the same unfiltered catalogue as its historical series.
  const currentBest = useMemo(() => bestRateForProduct(core, productKey), [core, productKey]);
  const selectedRate = row ? toFraction(row.rate) : null;
  const plotSelectedOnly = found?.section === 'Mortgage' && selectedRate != null
    && currentBest != null && selectedRate !== currentBest;
  const auditProductError = core && isMandatoryEligibilityReady() && !row
    ? !mandatoryProductAllowed(productKey)
      ? 'The selected product does not meet the current mandatory profile requirements'
      : 'The selected exact rate is absent from the eligible current catalogue'
    : null;
  const selectedConstraint = useMemo(() => row && found && !(fromRatesComparison && found.section === 'Mortgage')
    ? selectedTargetConstraint(row, found.section, scenario,
      { core, details: detailsPayload, manifest: rateConditionManifest, coreIntegrity })
    : null, [row, found, fromRatesComparison, scenario, core, detailsPayload, rateConditionManifest, coreIntegrity]);
  // Timeframe chosen on this page; the saved scenario keeps its own.
  const [switchHorizon, setSwitchHorizon] = useState<string | null>(null);
  const staySwitchProjection = useMemo(() => {
    // This legacy model compares the persisted current account and principal.
    // Its assumptions cannot consume a target priced for exploratory inputs.
    if (fromRatesComparison || !row || found?.section !== 'Mortgage' || !detail || !detailsProducts) return null;
    if (selectedConstraint && targetConstraintBlocksCalculation(selectedConstraint)) return null;
    const currentRef = scenario.currentProducts.mortgage;
    const horizonScenario = switchHorizon == null ? calculationScenario : {
      ...calculationScenario,
      projections: { ...calculationScenario.projections,
        mortgage: { ...calculationScenario.projections.mortgage, horizonYears: switchHorizon } },
    };
    return buildStaySwitchProjection({
      scenario: horizonScenario,
      target: row,
      currentDetail: currentRef?.productKey && mandatoryProductAllowed(currentRef.productKey) ? detailsProducts[currentRef.productKey] : null,
      targetDetail: detail,
    });
  }, [fromRatesComparison, detail, detailsProducts, found?.section, row, scenario, calculationScenario, selectedConstraint, switchHorizon]);
  const currentBankLabel = (!scenario.currentProducts.mortgage.productKey || mandatoryProductAllowed(scenario.currentProducts.mortgage.productKey)) && scenario.currentProducts.mortgage.provider
    && scenario.currentProducts.mortgage.provider !== NOT_LISTED_PROVIDER
    ? scenario.currentProducts.mortgage.provider
    : 'Current bank';

  const heavyHistory = (core?.sections.Mortgage.rates.length ?? 0) > HEAVY_OPEN_ROW_LIMIT
    || (core?.sections.Savings.rates.length ?? 0) > HEAVY_OPEN_ROW_LIMIT
    || (core?.sections.TD.rates.length ?? 0) > HEAVY_OPEN_ROW_LIMIT
    || publicCatalogue.products.length > HEAVY_OPEN_ROW_LIMIT;
  const [deferredHistory, setDeferredHistory] = useState<{
    core: NonNullable<typeof core>;
    bankInsights: typeof bankInsights;
    suitabilityRevision: number;
    insights: ReturnType<typeof filterBankInsightsForSuitability>;
    market: ReturnType<typeof selectBankHistoryChartModel>;
  } | null>(null);
  const currentDeferredHistory = deferredHistory
    && deferredHistory.core === core
    && deferredHistory.bankInsights === bankInsights
    && deferredHistory.suitabilityRevision === suitabilityRevision
    ? deferredHistory : null;
  useEffect(() => {
    if (found?.section === 'Mortgage' || !heavyHistory || !historySurfaceReady || !historyEnabled || !core || !found || rateHistory.failed || rateHistory.updating) {
      setDeferredHistory(null);
      return;
    }
    let cancelled = false;
    setDeferredHistory(null);
    const control = { cancelled: () => cancelled, yieldControl: () => yieldToUi(0) };
    void (async () => {
      await yieldToPaintFrames(2);
      if (cancelled) return;
      const insights = rateHistory.historyAvailable || rateHistory.richHistory
        ? null
        : await filterBankInsightsForSuitabilityCooperatively(
          bankInsights, core, includeNonStandard, detailsProducts, suitabilityRevision, coreIntegrity, control,
        );
      if (cancelled) return;
      const market = rateHistory.historyAvailable
        ? rateHistoryChartModel(rateHistory.snapshots, found.section)
        : rateHistory.richHistory
          ? null
          : await selectBankHistoryChartModelCooperatively({
            core, coreIntegrity, historyBanks, bankInsights: insights, includeNonStandard, detailsProducts,
          }, found.section, 'All', control);
      if (!cancelled && core) setDeferredHistory({ core, bankInsights, suitabilityRevision, insights, market });
    })();
    return () => { cancelled = true; };
  }, [
    bankInsights, core, coreIntegrity, detailsProducts, found, heavyHistory, historyBanks, historyEnabled,
    historySurfaceReady, includeNonStandard, suitabilityRevision, rateHistory.failed, rateHistory.historyAvailable,
    rateHistory.richHistory, rateHistory.snapshots, rateHistory.updating,
  ]);

  const explorerInsights = useMemo(() => {
    void suitabilityRevision;
    if (!historySurfaceReady) return null;
    if (heavyHistory) return currentDeferredHistory?.insights ?? null;
    return filterBankInsightsForSuitability(
      bankInsights,
      core,
      includeNonStandard,
      detailsProducts,
      suitabilityRevision,
      coreIntegrity,
    );
  }, [
    bankInsights,
    core,
    coreIntegrity,
    currentDeferredHistory,
    detailsProducts,
    heavyHistory,
    historySurfaceReady,
    includeNonStandard,
    suitabilityRevision,
  ]);

  const marketHistoryModel = useMemo(() => {
    void suitabilityRevision;
    if (!historySurfaceReady || !historyEnabled || !core || !found) return null;
    if (rateHistory.updating || rateHistory.failed) return null;
    if (found.section === 'Mortgage') {
      return mortgageLvr && rateHistory.richHistory ? rateHistoryChartModel(rateHistory.snapshots, 'Mortgage') : null;
    }
    if (heavyHistory) return currentDeferredHistory?.market ?? null;
    const detailed = rateHistory.historyAvailable ? rateHistoryChartModel(rateHistory.snapshots, found.section) : null;
    if (rateHistory.historyAvailable || rateHistory.richHistory) return detailed;
    return selectBankHistoryChartModel(
      {
        core,
        coreIntegrity,
        historyBanks,
        bankInsights: explorerInsights,
        includeNonStandard,
        detailsProducts,
      },
      found.section,
      'All',
    );
  }, [
    core,
    coreIntegrity,
    currentDeferredHistory,
    detailsProducts,
    explorerInsights,
    found,
    heavyHistory,
    historyBanks,
    historyEnabled,
    historySurfaceReady,
    includeNonStandard,
    suitabilityRevision,
    mortgageLvr,
    rateHistory.snapshots,
    rateHistory.historyAvailable,
    rateHistory.richHistory,
    rateHistory.updating,
    rateHistory.failed,
  ]);
  const historyModel = useMemo(() => (
    !historySurfaceReady || !historyEnabled || !found
      ? null
      : mergeProductHistoryTimeline(
          marketHistoryModel, found.section, productHistory?.run_dates, core?.run_date,
        )
  ), [marketHistoryModel, found, historyEnabled, historySurfaceReady, productHistory, core?.run_date]);
  const seededProductValues = useMemo(() => (
    !historySurfaceReady
      ? {}
      : productSeriesRecordWithCurrent(productHistory, productKey, core?.run_date, currentBest)
  ), [historySurfaceReady, productHistory, productKey, core?.run_date, currentBest]);
  const productSeries = useMemo(() => ({
    values: plotSelectedOnly
      ? productSeriesRecordForChart(null, productKey, historyModel?.allDates ?? historyModel?.dates ?? [], core?.run_date, selectedRate)
      : productSeriesRecordForChart(productHistory, productKey,
        historyModel?.allDates ?? historyModel?.dates ?? [], core?.run_date, currentBest),
    label: row ? uiProductName(row) : uiLabel('Product'),
    valueScope: plotSelectedOnly ? uiLabel('Selected rate') : uiJoin('Leading advertised', ' · ', 'All tiers'),
    color: theme.ledger.info,
  }), [plotSelectedOnly, selectedRate, productHistory, productKey, historyModel, core?.run_date, currentBest, row, theme.ledger.info]);

  // Single-day fallback is a misleading solid RBA block; wait for multi-day context
  // when Standard-only mode is relying on bank insights that have not arrived yet.
  // Stop waiting once insights fail so the empty/collecting copy can show.
  const historyWaitingForInsights =
    historySurfaceReady &&
    historyEnabled &&
    found?.section !== 'Mortgage' &&
    !rateHistory.historyAvailable &&
    !rateHistory.updating &&
    !rateHistory.failed &&
    !includeNonStandard &&
    showBankInsights &&
    !explorerInsights &&
    !bankInsightsError &&
    (!historyModel || historyModel.dates.length < 2);
  const historyPreparing = heavyHistory && historySurfaceReady && historyEnabled && !!found && found.section !== 'Mortgage'
    && !currentDeferredHistory && !rateHistory.failed;
  const historyContentRevision = [
    rateHistory.revision,
    ledgerRevision.current.version,
    coreSha ?? core?.run_date ?? 'no-core',
    historyBanksSha ?? 'no-history-banks',
    bankInsightsSha ?? 'no-bank-history',
    productHistory?.core_sha ?? 'no-product-history-core',
    productHistory?.run_dates.at(-1) ?? 'no-product-history-date',
    productHistory?.run_dates.length ?? 0,
    productKey,
    historyModel?.dates.at(-1) ?? 'none',
    historyModel?.dates.length ?? 0,
  ].join(':');
  const openCalculate = useCallback(() => {
    const selectedSection = found?.section;
    if (!row || !selectedSection) return { unavailableReason: 'Selected product has no eligible rate' };
    router.push(buildCalculationRoute(row, selectedSection));
    return { expectedPath: '/calculator' };
  }, [row, found?.section]);
  const auditActions = useMemo(() => {
    const actions: Record<string, (...args: unknown[]) => unknown> = {
      'product.open': () => undefined,
      'product.calculate.open': openCalculate,
      'product.receipt.open': () => {
        if (row) openRateReceipt(productKey, row.rate_index, hasBalanceScope(row) ? undefined : row.public_programme_id, fromRatesComparison ? 'rates-comparison' : undefined);
      },
      'product.lender.open': (...args: unknown[]) => {
        const provider = auditActionString(args, 'provider') || row?.provider || null;
        if (!provider) {
          return { unavailableReason: 'The mounted product has no lender provider to open' };
        }
        openBank(provider);
        return { expectedPath: `/bank/${encodeURIComponent(provider)}` };
      },
      'calculator.candidate.back': () => router.back(),
      'product.history.open': async () => {
        if (!scrollToHistory()) return { unavailableReason: 'Published product history has no measured scroll destination' };
        await yieldToPaintFrames(2);
      },
      'product.history.window.30d': () => {
        if (!historyAuditActionsRef.current) {
          return { unavailableReason: 'The mounted product has no rendered history window control' };
        }
        if (historyGraphicEvidence?.window !== '30D') setHistoryGraphicEvidence(null);
        historyAuditActionsRef.current.select30DayWindow();
      },
      'product.history.date.previous': () => historyAuditActionsRef.current
        ? historyAuditActionsRef.current.selectPreviousDate()
        : { unavailableReason: 'The mounted product has no multi-date history chart' },
    };
    return actions;
  }, [historyGraphicEvidence?.window, productKey, row, openCalculate, fromRatesComparison, scrollToHistory]);
  const productLogoIds = useMemo(
    () => row ? [`product:${row.rate_index ?? 'default'}#${row.product_key}`] : [],
    [row],
  );
  const logoReadiness = useLogoReadiness(productLogoIds.join('|'), productLogoIds);
  const currentHistoryGraphicEvidence = isCurrentHistoryGraphicEvidence(
    historyGraphicEvidence,
    historyContentRevision,
  ) ? historyGraphicEvidence : null;
  const productRenderRevision = historySurfaceReady
    ? `${productKey}:${row?.rate_index ?? 'none'}:${detailsLoading ? 'loading' : 'settled'}:${historyContentRevision}:${currentHistoryGraphicEvidence?.graphicRevision ?? 'graphic-pending'}`
    : `${productKey}:${row?.rate_index ?? 'none'}:${detailsLoading ? 'loading' : 'settled'}:history-deferred`;
  const detailsRequestSettled = settledDetailsRequest === detailsRequestIdentity && !detailsLoading;
  const auditDetailsError = !detailsRequestSettled ? null
    : !core || !detailsSha || detailsPayload?.run_date !== core.run_date ||
        verifiedDetailsSha(detailsPayload) !== detailsSha
      ? 'Product details are unavailable for the active rates publication after loading finished'
      : !detail ? 'The selected product is absent from the verified details payload' : null;
  const onHistoryGraphicReady = React.useCallback((evidence: HistoryGraphicEvidence) => {
    setHistoryGraphicEvidence((current) => {
      return current?.graphicRevision === evidence.graphicRevision &&
        current.availability === evidence.availability &&
        current.pointCount === evidence.pointCount &&
        current.accessibleSummary === evidence.accessibleSummary &&
        current.layoutMeasured === evidence.layoutMeasured &&
        current.emptyStateRendered === evidence.emptyStateRendered &&
        current.expectedCount === evidence.expectedCount
        ? current
        : evidence;
    });
  }, []);
  usePerformanceAuditSurface({
    id: 'product.details',
    routeKey: '/product/[key]',
    datasetRevision: core?.run_date ?? null,
    renderRevision: productRenderRevision,
    actions: auditActions,
    probes: [
      {
        id: 'product.data',
        kind: 'data',
        status: auditProductError ? 'error' : core && row ? 'ready' : 'pending',
        error: auditProductError,
        expectedCount: 1,
        actualCount: !auditProductError && core && row ? 1 : 0,
        datasetRevision: core?.run_date ?? null,
      },
      {
        id: 'product.details-data',
        kind: 'data',
        status: !detailsRequestSettled ? 'pending' : auditDetailsError ? 'error' : 'ready',
        error: auditDetailsError,
        expectedCount: 1,
        actualCount: detailsRequestSettled && !auditDetailsError ? 1 : 0,
        datasetRevision: core?.run_date ?? null,
      },
      {
        id: 'product.rate-tiers',
        kind: 'list',
        status: found ? 'ready' : 'pending',
        expectedCount: found?.siblings.length ?? 0,
        actualCount: found?.siblings.length ?? 0,
      },
      {
        id: 'product.layout',
        kind: 'layout',
        status: layoutReady ? 'ready' : 'pending',
        layoutMeasured: layoutReady,
        renderRevision: productRenderRevision,
      },
      {
        id: 'product.logo',
        kind: 'logo',
        status: row && logoReadiness.ready ? 'ready' : 'pending',
        expectedCount: logoReadiness.expectedCount,
        actualCount: logoReadiness.terminalCount,
        fallbackCount: logoReadiness.fallbackCount,
      },
      {
        id: 'product.history-graphic',
        kind: 'graphic',
        required: false,
        status: !historySurfaceReady
          ? historyViewport.near && historyEnabled ? 'pending' : 'ready'
          : rateHistory.failed
            ? 'error'
            : historyPreparing || historyWaitingForInsights || rateHistory.updating
              ? 'pending'
              : !historyModel
                ? 'ready'
                : !currentHistoryGraphicEvidence
                  ? 'pending'
                  : currentHistoryGraphicEvidence.availability === 'rendered'
                    ? 'ready'
                    : 'error',
        error: rateHistory.failed ? 'Market history could not be prepared'
          : !historyWaitingForInsights && currentHistoryGraphicEvidence?.availability === 'unavailable'
          ? 'Product history has no finite values to plot'
          : null,
        expectedCount: currentHistoryGraphicEvidence?.expectedCount ?? 0,
        actualCount: currentHistoryGraphicEvidence?.pointCount ?? 0,
        accessibleSummary: currentHistoryGraphicEvidence?.accessibleSummary ?? false,
        layoutMeasured: currentHistoryGraphicEvidence?.layoutMeasured ?? false,
        emptyStateRendered: currentHistoryGraphicEvidence?.emptyStateRendered ?? false,
      },
      {
        id: 'product.history-data',
        kind: 'data',
        // History sync is deferred after paint; do not block product readiness on it.
        required: false,
        status: !historyEnabled || !historySurfaceReady || productHistoryInstalled
          ? 'ready'
          : productHistoryError
            ? 'error'
            : 'pending',
        error: historyEnabled && historySurfaceReady ? productHistoryError : null,
        expectedCount: historyEnabled ? 1 : 0,
        actualCount: historyEnabled && productHistoryInstalled ? 1 : 0,
      },
    ],
  });

  const publicProductAllowed = !!publicProduct && isPublicProductEligible(
    publicCatalogue, publicProduct, scenarioFor(publicProduct.section), core ? rowsForProductKey(core.sections[publicProduct.section].rates, productKey) : [],
  );
  if (!isMandatoryEligibilityReady() || (!mandatoryProductAllowed(productKey) && !publicProductAllowed)) {
    return <><Stack.Screen options={{ title: 'Product unavailable' }} /><EmptyState icon="alert-circle-outline" title={!isMandatoryEligibilityReady() ? 'Loading' : 'Unavailable'} /></>;
  }
  if (!found) {
    if (publicProduct) return <DetailsOnlyProduct productKey={productKey} programmeId={requestedProgramme}
      rateScenario={fromRatesComparison && publicProduct ? scenarioFor(publicProduct.section) : undefined} />;
    if (exactRateRequested) return <><Stack.Screen options={{ title: 'Product rate unavailable' }} /><EmptyState icon="alert-circle-outline" title="Exact rate no longer available" /></>;
    return <DetailsOnlyProduct productKey={productKey} />;
  }

  const { section } = found;
  if (!row) {
    if (publicProduct) return <DetailsOnlyProduct productKey={productKey} programmeId={requestedProgramme}
      rateScenario={fromRatesComparison && publicProduct ? scenarioFor(publicProduct.section) : undefined} />;
    return (
      <>
        <Stack.Screen options={{ title: 'Product rate unavailable' }} />
        <EmptyState
          icon="alert-circle-outline"
          title="Exact rate no longer available"
          fill
        />
      </>
    );
  }
  const exactSaveEligible = row.exact_alert_eligible !== false && (!!row.public_offer_id || Number.isInteger(row.rate_index));
  const qualifier = rateQualifier(row, section);
  const presentation = ratePresentation(row, section, mortgageRateMetric);
  const publishedBalanceRow = boundRow && hasBalanceScope(boundRow) ? boundRow : null;
  const displayedAdvertisedRate = publishedBalanceRow ? publishedBalanceRow.rate : publicResolution ? row.rate : presentation.primaryLabel === 'Comparison rate' ? null : presentation.primary;
  const displayedRateMetric = !publicResolution && presentation.primaryLabel === 'Comparison rate'
    ? 'comparison_rate'
    : 'rate';
  const displayedRateForChange = displayedRateMetric === 'comparison_rate' ? presentation.primary
    : displayedAdvertisedRate;
  const { heroId: selectedOfferRateId, structuredParentId: selectedOfferStructuredId } = selectedOfferIdentityIds({
    exactRateRequested,
    requestedRateIndex: rateIndex,
    row,
    section,
    manifest,
    core,
    sourceRow: sourceRowForPublicRow(boundRow ?? row),
    displayedForMatch: publicResolution
      ? row.rate
      : presentation.primaryLabel === 'Comparison rate' ? row.rate : presentation.primary,
  });
  const formattedHero = publicResolution ? publicRateText(publicResolution) : formatRate(presentation.primary);
  const exactSavingsRate = exactRateRequested && section === 'Savings' && row.rate !== '' && (!publicResolution || publicResolution.status === 'exact');
  const depositRateRow = publishedBalanceRow ?? (exactSavingsRate ? row : null);
  const heroRate = depositRateRow ? uiPublishedDepositRate(depositRateRow, formattedHero) : formattedHero;

  const observedProductPoints = countFiniteSeriesPoints(seededProductValues);
  const selectedHistoryContext = !plotSelectedOnly && currentBest !== null && toFraction(row.rate) !== currentBest
    ? uiJoin('Selected rate', ' ', formatRate(row.rate), ' · ', 'Leading advertised', ' ', formatRate(currentBest), ' · ', 'All tiers')
    : null;

  const onShare = () =>
    Share.share({
      message: rateReceiptShareText(buildRateReceipt({ row, section, evidenceDate: core?.run_date ?? '', detail,
        rateConditionContext: { core, details: detailsPayload, manifest: rateConditionManifest, coreIntegrity } })),
    }).catch((err) => logSwallowedError('product.share', err));

  return (
    <>
      <Stack.Screen
        options={{
          title: uiProviderName(row),
          // The JS header (used with breadcrumbs) reserves ~52 dp for headerRight;
          // these actions are wider, so cap the title to the space left beside them.
          headerTitleAlign: 'left',
          headerTitle: ({ style, allowFontScaling, onLayout }: {
            tintColor?: string;
            style?: StyleProp<TextStyle>;
            allowFontScaling?: boolean;
            onLayout?: (event: LayoutChangeEvent) => void;
          }) => (
            <HeaderTitle
              allowFontScaling={allowFontScaling}
              onLayout={onLayout}
              style={[
                style ?? { color: theme.colors.text, ...HEADER_TYPOGRAPHY },
                headerActionsWidth
                  // No floor: on the narrowest phones the title ellipsises rather than overlap.
                  ? { maxWidth: Math.max(0, windowWidth - HEADER_BACK_RESERVE - headerActionsWidth) }
                  : null,
              ]}
            >
              {uiProductName(row)}
            </HeaderTitle>
          ),
          headerRight: () => (
            <Row
              gap={2}
              onLayout={(e) => {
                const next = Math.ceil(e.nativeEvent.layout.width);
                setHeaderActionsWidth((current) => (current === next ? current : next));
              }}
            >
              <IconButton icon="share-outline" onPress={onShare} accessibilityLabel="Share" />
              <NavigationMenuButton compact={windowWidth < COMPACT_HEADER_WIDTH} />
            </Row>
          ),
        }}
      />
      <ProductPageLinks overview={detail?.links?.overview} productDetails={descriptiveDetail} fallbackUrl={publicProduct?.sourceEvidence?.url}><ScreenScrollView
        ref={historyViewport.scrollRef}
        onScroll={historyViewport.onScroll}
        scrollEventThrottle={80}
        onLayout={event => { setLayoutReady(true); historyViewport.onLayout(event); }}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
      >
        <Row gap={14} style={{ marginBottom: 16 }}>
          <BankAvatar
            provider={row.provider}
            size={40}
            renderStateId={productLogoIds[0]}
            onRenderStateChange={logoReadiness.onLogoRenderStateChange}
          />
          <View style={{ flex: 1 }}>
            <AppText variant="h3" weight="700">{uiProductName(row)}</AppText>
            <ProductProviderLink provider={row.provider} />
            <AppText variant="small" color="textMuted">{uiSectionName(section)}</AppText>
          </View>
        </Row>
        <View style={{ marginBottom: 16, gap: 4, padding: 12, backgroundColor: theme.colors.surface, borderRadius: 16 }}>
          <AppText variant="small" color="textMuted">
            {publishedBalanceRow ? uiLabel('Advertised rate') : publicResolution ? publicRateOriginLabel(publicResolution) : presentation.primaryLabel}
          </AppText>
          <View testID={selectedOfferStructuredId} collapsable={false}>
            <AppText testID={selectedOfferRateId} variant="rateHero" weight="700" style={{ color: theme.colors.text }}>
              {heroRate}
            </AppText>
          </View>
          {presentation.secondary !== null && presentation.secondaryLabel ? (
            <AppText variant="small" color="textFaint">
              {uiJoin(formatRate(presentation.secondary), ' ', presentation.secondaryLabel)}
            </AppText>
          ) : null}
          {core && !publicResolution && displayedRateMetric === 'rate' ?
            <ProductSpread rows={core.sections[section].rates} selected={sourceRowForPublicRow(boundRow ?? row)}
              savings={section === 'Savings' ? { core, manifest, details: detailsPayload, coreIntegrity } : undefined}
              displayed={displayedAdvertisedRate} /> : null}
          <ProductRateChangeLine
            row={boundRow ?? row}
            section={section}
            displayed={displayedRateForChange}
            metric={displayedRateMetric}
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 4, columnGap: 10, marginTop: 4 }}>
            {row.last_updated ? <AppText variant="tiny" color="textFaint">
              {uiJoin('Bank updated', ' ', uiDate(row.last_updated))}
            </AppText> : null}
            <AppText variant="tiny" color="textFaint">{uiJoin('Checked', ' ', uiDate(core?.run_date))}</AppText>
          </View>
          {isNonStandard(row) ? (
            <View
              style={{
                marginTop: 8,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: theme.radius.sm,
                backgroundColor: theme.colors.chip,
              }}
            >
              <AppText variant="tiny" weight="700" style={{ color: theme.colors.warning }}>
                {uiLabel("Non-standard")}</AppText>
            </View>
          ) : null}
          {qualifier.conditional ? (
            <>
              <View
                style={{
                  marginTop: 8,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: theme.radius.sm,
                  borderWidth: 1,
                  borderColor: theme.colors.warning,
                }}
              >
                <AppText variant="tiny" weight="700" style={{ color: theme.colors.warning }}>
                  {qualifier.label}
                </AppText>
              </View>
            </>
          ) : null}
        </View>

        <Row gap={12} style={{ marginBottom: 16 }}>
          <SaveOfferButton row={row} exactSaveEligible={exactSaveEligible} />
          <Button
            title="Calculate"
            variant="secondary"
            style={{ flex: 1 }}
            onPress={openCalculate}
          />
        </Row>
        <ProductWebLink />
        <MemoProductSpecs row={row} section={section} productDetails={descriptiveDetail} />
        {boundRow ? <DisclosureMap key={`${productKey}:disclosures`} context={{ core, manifest, details: detailsPayload, coreIntegrity }}
          row={boundRow} section={section} attributes={attributeFacts} /> : null}
        {publicCatalogue.status !== 'unavailable' && publicProduct ? (
          <PublicRateEvidence productKey={productKey} row={row} programmeId={requestedProgramme}
            scenario={fromRatesComparison ? scenarioFor(section, row) : undefined} />
        ) : null}
        <PublicCostComparison section={section} target={row} scenario={calculationScenario}
          rateScenario={fromRatesComparison ? scenarioFor(section, row) : undefined} />

        <AccessNotice name={row.product_name} provider={row.provider} productDetails={descriptiveDetail} loading={detailsLoading} />
        <AppText variant="small" color="textMuted">{selectedConstraint ? uiTargetConstraint(selectedConstraint) : uiLabel('Eligibility unverified')}</AppText>
        <MemoSelectedRateConditions row={row} section={section} />

        <DetailGroup defaultOpen={false}
          key={`${productKey}:fees`}
          title="Fees"
          icon="cash-outline"
          items={attributeFacts.fees.items}
          normalizedFacts={attributeFacts.fees.normalizedFacts}
          standardizedFacts={attributeFacts.fees.standardizedFacts}
          loading={detailsLoading}
        />
        <DetailGroup defaultOpen={false}
          key={`${productKey}:features`}
          title="Features"
          icon="checkmark-circle-outline"
          items={attributeFacts.features.items}
          normalizedFacts={attributeFacts.features.normalizedFacts}
          standardizedFacts={attributeFacts.features.standardizedFacts}
          loading={detailsLoading && !attributeFacts.features.standardizedFacts && !attributeFacts.features.items && !attributeFacts.features.normalizedFacts?.length}
        />
        <DetailGroup defaultOpen={false}
          key={`${productKey}:eligibility`}
          title="Eligibility"
          icon="person-outline"
          items={attributeFacts.eligibility.items}
          normalizedFacts={attributeFacts.eligibility.normalizedFacts}
          standardizedFacts={attributeFacts.eligibility.standardizedFacts}
          loading={detailsLoading && !attributeFacts.eligibility.standardizedFacts && !attributeFacts.eligibility.items && !attributeFacts.eligibility.normalizedFacts?.length}
        />
        <DetailGroup defaultOpen={false}
          key={`${productKey}:constraints`}
          title="Constraints"
          icon="lock-closed-outline"
          items={attributeFacts.constraints.items}
          normalizedFacts={attributeFacts.constraints.normalizedFacts}
          standardizedFacts={attributeFacts.constraints.standardizedFacts}
          loading={detailsLoading && !attributeFacts.constraints.standardizedFacts && !attributeFacts.constraints.items && !attributeFacts.constraints.normalizedFacts?.length}
        />
        <MemoProductFacts defaultOpen={false} key={`${productKey}:facts`} productDetails={descriptiveDetail} />
        <ProductDocuments key={`${productKey}:documents`} productDetails={descriptiveDetail} />

        <SavedRateActions key={`${productKey}:${row.rate_index ?? 'product'}`} row={row} section={section} />
        <Button
          title="Negotiation summary"
          icon="receipt-outline"
          variant="secondary"
          style={{ marginBottom: 16 }}
          onPress={() => openRateReceipt(productKey, row.rate_index, hasBalanceScope(row) ? undefined : row.public_programme_id, fromRatesComparison ? 'rates-comparison' : undefined)}
        />

        {staySwitchProjection?.ready ? (
          <View style={{ marginBottom: 16, gap: 4 }}>
            <OptionStrip
              label={uiLabel('Timeframe')}
              auditId="stay-switch-timeframe"
              options={PROJECTION_HORIZONS.map(option => ({ label: uiLabel(option.label), value: option.value }))}
              value={projectionHorizonValue(switchHorizon ?? calculationScenario.projections.mortgage.horizonYears, DEFAULT_MORTGAGE_HORIZON_YEARS)}
              onChange={setSwitchHorizon}
            />
            <StaySwitchChart
              projection={staySwitchProjection}
              currentBank={currentBankLabel}
              compact
              onOpenFull={() => router.push(buildCalculationRoute(row, section, 'project'))}
            />
          </View>
        ) : null}

        {section === 'TD' ? <MemoFixedDepositCalculation row={row} /> : null}
        <MemoEligibilityAssessment productKey={productKey} row={row} section={section} /><MemoSavingsPeriodCalculation productKey={row.product_key} row={row} section={section} /><MemoActivityPeriodCalculation productKey={row.product_key} row={row} section={section} /><MemoMortgagePeriodCalculation productKey={row.product_key} row={row} section={section} />

        {historySurfaceReady ? <ProductBankBehaviour rateType={row.rate_type} product={row.product_name} provider={row.provider} section={section} /> : null}
        <View key={productKey} collapsable={false} onLayout={historyViewport.onMarkerLayout}>
          <SectionTitle text="Published product history" icon="trending-up-outline" />
        </View>
        <Card style={{ marginBottom: 16 }}>
          <AppText variant="tiny" color="textFaint" style={{ marginBottom: 8 }}>
            {uiJoin('Leading advertised', ' · ', 'All tiers', ' · ', 'Conditional rate', ' / ', 'Restricted')}
          </AppText>
          {selectedHistoryContext ? (
            <AppText variant="tiny" color="textMuted" style={{ marginBottom: 8 }}>
              {selectedHistoryContext}
            </AppText>
          ) : null}
          {historyEnabled ? (
            !historySurfaceReady || historyPreparing || (!rateHistory.failed && (historyWaitingForInsights || rateHistory.updating) && (!historyModel || historyModel.dates.length < 2)) ? (
              <AppText variant="small" color="textMuted">
                {uiLabel("Loading")}</AppText>
            ) : historyModel && historyModel.dates.length >= 2 ? (
              <>
                <AppText variant="tiny" color="textFaint" style={{ marginBottom: 8 }}>
                  {uiJoin(uiProductName(row), ' · ', uiSectionName(section))}
                </AppText>
                {!plotSelectedOnly && core && productHistoryInstalled && !productHistoryError ?
                  <ProductPersistence key={productKey} values={seededProductValues} through={core.run_date} current={currentBest} /> : null}
                <ChartErrorBoundary name="ProductHistoryChart">
                  <BankHistoryChart
                    // Each product opens on its own defaults (1 year, benchmarks shown).
                    key={productKey}
                    auditActionsRef={historyAuditActionsRef}
                    contentRevision={historyContentRevision}
                    dates={historyModel.dates}
                    points={historyModel.points}
                    allDates={historyModel.allDates}
                    rba={core?.rba}
                    rbaHolds={core?.rba_holds}
                    section={section}
                    height={210}
                    productHistory
                    comparisonScope={section === 'Mortgage' ? mortgageHistoryLvrLabel(mortgageLvr ?? null) : undefined}
                    highlightSeries={productSeries}
                    onGraphicReady={onHistoryGraphicReady}
                  />
                </ChartErrorBoundary>
                {/* Missing dates are already counted by the chart's own
                    "Missing observations" fact; only surface load state here. */}
                {rateHistory.updating || rateHistory.failed ? (
                  <AppText variant="tiny" color="textMuted" style={{ marginTop: 6 }}>
                    {uiLabel(rateHistory.failed ? 'Unavailable' : 'Loading')}
                  </AppText>
                ) : null}
                {productHistoryError && observedProductPoints < 2 ? (
                  <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
                    <AppText variant="tiny" color="danger" style={{ flex: 1 }}>
                      {uiLabel("History unavailable")}</AppText>
                    <Button
                      title="Retry"
                      variant="ghost"
                      onPress={() => void ensureProductHistory({ force: true })}
                    />
                  </Row>
                ) : observedProductPoints < 2 && !plotSelectedOnly ? (
                  <AppText variant="tiny" color="textFaint" style={{ marginTop: 6 }}>
                    {uiJoin('Leading advertised', ' ', formatRate(currentBest), ' · ', 'All tiers')}
                  </AppText>
                ) : null}
              </>
            ) : (
              <AppText variant="small" color="textMuted">
                {uiLabel(rateHistory.failed ? 'History unavailable' : 'No observations')}
              </AppText>
            )
          ) : (
            <>
              <Button
                title="Show market history"
                icon="analytics-outline"
                variant="secondary"
                onPress={() => setPref('showHistoryRibbon', true)}
              />
            </>
          )}
        </Card>

        <ProductTermsDisclosure productKey={productKey} />
        <ProductEvidenceDisclosure productKey={productKey} />

        {exactSaveEligible ? <SaveAllRatesButton row={row} /> : null}

      </ScreenScrollView></ProductPageLinks>
    </>
  );
}
