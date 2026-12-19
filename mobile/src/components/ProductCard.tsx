import { hasBalanceScope } from '../data/balanceScopeEvidence';
import { uiBalanceTier } from '../lib/financialUiCopy';
import type { RateScenario } from '../data/publicRateModel';
import { usePublicRateCatalogue } from '../data/publicRateCatalogue';
import { bindCurrentPublicRow, publicRateScenario, resolveRowPublicRate } from '../data/publicRateIntegration';
import { publicRateOriginLabel, publicRateText } from '../data/publicRatePresentation';
import Ionicons from './icons/AppIcon';
import React from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type GestureResponderEvent, type LayoutChangeEvent, type ScrollViewProps } from 'react-native';

import {
  formatBalanceRange,
  formatRate,
  formatTerm,
  humanizeEnum,
  isNonStandard,
  toFraction,
} from '../data/format';
import { useStore } from '../data/store';
import { accessNotice } from '../data/accessNotice';
import { ratePresentation } from '../data/ratePresentation';
import { rateQualifier } from '../lib/rateQualifier';
import { openBank } from '../lib/nav';
import type { LogoRenderState } from '../lib/logoReadiness';
import type { RateRow, SectionKey } from '../types';
import { useTheme } from '../theme/ThemeProvider';
import { BankAvatar } from './BankAvatar';
import { RateFreshnessSymbol } from './RateFreshnessSymbol';
import { rateFreshness, rowVerificationReceipt } from '../data/rateFreshness';
import { LIST_REPAYMENT_TERM_YEARS, mortgageMonthlyRepayment, mortgageRepaymentBasis } from '../data/mortgageRepayment';
import { productHasAllFeatures } from '../data/featuresCore';
import {
  productRateChangeText,
  ProductRateChangeSummaryLine,
  useProductRateChangeSummary,
} from './product/ProductRateChangeLine';
import { androidRipple, AppText } from './ui';
import { PressFeedback } from './PressFeedback';
import { IconAction } from './IconAction';
import { useWordBubble, type IconWord } from './WordBubble';
import { COMPACT_ROW, compactFactWidth, compactProductFacet, compactProductRowLayout, compactTierIndex } from './product/compactProductRow';
import { SAVE_TOUCH_ICON_DP, saveTouchStyle } from './product/saveTouchTarget';
import { rateEvidenceId } from '../data/exactRateMove';
import { sourceRowForPublicRow } from '../data/publicRateIntegration';
import { scopedRateConditions } from '../data/rateConditions';
import { scopedFinancialConditionFacts, type ScopedFinancialConditionPresentation } from '../data/scopedFinancialConditionFacts';
import { uiAccessBadge, uiConditionTag, uiListedLvr, uiLoanPurpose, uiMortgageStructure } from '../lib/financialUiCopy';
import { uiCount, uiDate, uiJoin, uiLabel, uiMoney, uiProductName, uiProviderName, uiProviderShort, type UiChild, type UiCopy, type UiText } from '../lib/uiCopy';
import { productSaveIdentity } from '../lib/productSaveIdentity';
import {
  observationChipRailWidth,
  RateRowObservationChips,
  useObservationNow,
} from './rates/RateObservationChips';
import { rateObservationChips } from '../data/rateObservationChips';
import type { EvidenceAssetStatus } from '../data/displayEvidenceFacts';

function chips(row: RateRow, section: SectionKey, conditional: boolean, conditions: ScopedFinancialConditionPresentation): UiText[] {
  const out: UiText[] = [];
  const sourceLvr = conditions.facts.filter(f => f.kind === 'published-lvr-range');
  const sourceBalance = conditions.facts.filter(f => f.kind === 'published-balance-range' && (section === 'Mortgage' || f.subject === 'balance' || f.subject === 'deposit-balance'));
  const sourceTerm = conditions.facts.filter(f => f.kind === 'published-term-range');
  if (section === 'Mortgage') {
    if (row.ribbon_rate_structure || row.rate_type) out.push(uiMortgageStructure(row));
    const term = formatTerm(row);
    if (term) out.push(term);
    if (row.repayment_type ?? row.ribbon_repayment_type)
      out.push(humanizeEnum(row.repayment_type ?? row.ribbon_repayment_type));
    if (row.loan_purpose) out.push(uiLoanPurpose(row));
    out.push(...(sourceLvr.length ? sourceLvr.map(uiConditionTag) : [uiListedLvr(row)]));
  } else if (section === 'TD') {
    const term = formatTerm(row);
    if (term) out.push(term);
    const bal = formatBalanceRange(row.balance_min, row.balance_max);
    if (bal && !sourceBalance.length) out.push(bal);
    if (row.interest_payment) out.push(humanizeEnum(row.interest_payment));
  } else {
    // Conditional rates have their own caution label below. Reuse the central
    // classifier so the caption and caution label can never disagree.
    if (row.ribbon_deposit_kind && !conditional) {
      out.push(humanizeEnum(row.ribbon_deposit_kind));
    }
    const bal = hasBalanceScope(row) ? uiBalanceTier(row) : formatBalanceRange(row.balance_min, row.balance_max);
    if (bal && (hasBalanceScope(row) || !sourceBalance.length)) out.push(bal);
    const term = formatTerm(row);
    if (term) out.push(term);
  }
  out.push(...(!hasBalanceScope(row) ? sourceBalance.map(uiConditionTag) : []), ...sourceTerm.map(uiConditionTag));
  if (conditions.unresolved.length) out.push(uiJoin('Conditions', ': ', 'Unverified'));
  return [...new Set(out)];
}

function ProductFactViewport({ scroll, onScroll, children }: {
  scroll: boolean;
  onScroll: ScrollViewProps['onScroll'];
  children: UiChild;
}) {
  if (!scroll) return <>{children}</>;
  return <ScrollView horizontal nestedScrollEnabled testID="compact-product-scroll"
    showsHorizontalScrollIndicator={false} automaticallyAdjustContentInsets={false} scrollEventThrottle={32}
    style={{ height: 2 * COMPACT_ROW.lineHeight, flexGrow: 0 }}
    onScroll={onScroll} contentContainerStyle={{ flexDirection: 'column' }}>{children}</ScrollView>;
}

function ProductCardView({
  row,
  section,
  onPress,
  onLongPress,
  selectMode,
  selected,
  embedded = false,
  displayedRate,
  displayedRateLabel,
  showLenderAction = true,
  showTierIndex = false,
  sharedObservationHeader = false,
  savedAlert,
  logoRenderStateId,
  onLogoRenderStateChange,
  comparisonUnverified = false,
  rateScenario,
  repaymentAmount = null,
}: {
  row: RateRow;
  section: SectionKey;
  onPress?: () => void;
  onLongPress?: () => void;
  selectMode?: boolean;
  selected?: boolean;
  /** Removes surrounding chrome when this card is already inside a parent surface. */
  embedded?: boolean;
  /** Emphasises the one displayed rate without repeating it above the product. */
  heroRate?: boolean;
  /** Exact fraction used to rank this row when it differs from the headline. */
  displayedRate?: number | string | null;
  /** Metric-specific label for displayedRate, such as Ongoing or Comparison rate. */
  displayedRateLabel?: UiCopy;
  /** Hide redundant lender navigation when already rendered on that lender's page. */
  showLenderAction?: boolean;
  showTierIndex?: boolean;
  /** Rates already labels the observation date and publication status above the list. */
  sharedObservationHeader?: boolean;
  /** Saved reserves horizontal swipes for removal. Stack the separate alert under Save. */
  savedAlert?: React.ReactElement;
  logoRenderStateId?: string;
  onLogoRenderStateChange?: (id: string, state: LogoRenderState) => void;
  comparisonUnverified?: boolean;
  /** Pricing assumptions supplied by the ephemeral comparison surface. */
  rateScenario?: RateScenario;
  /** Entered Mortgage loan amount; shows the monthly repayment at the payable rate. */
  repaymentAmount?: number | 'pending' | null;
}) {
  const theme = useTheme();
  const { width, fontScale } = useWindowDimensions();
  // Lists use 16dp gutters. Start with that width so the first matching native
  // measurement does not render every visible card a second time.
  const [measuredWidth, setMeasuredWidth] = React.useState(() => width - 32);
  const detailsBubble = useWordBubble('Details');
  const historyBubble = useWordBubble('History');
  const held = React.useRef(false);
  const historyHeld = React.useRef(false);
  const toggleSavedRate = useStore((s) => s.toggleSavedRate);
  const detail = useStore((s) => s.details?.products[row.product_key] ?? null);
  const mortgageRateMetric = useStore((s) => s.prefs.mortgageRateMetric);
  const core = useStore(s => s.core), details = useStore(s => s.details), manifest = useStore(s => s.manifest), coreIntegrity = useStore(s => s.coreIntegrity);
  const profile = useStore(state => state.prefs.profileFilters);
  const catalogue = usePublicRateCatalogue(manifest);
  const boundRow = React.useMemo(() => bindCurrentPublicRow(row, catalogue), [row, catalogue]);
  const resolution = React.useMemo(() => resolveRowPublicRate(boundRow, catalogue, rateScenario ?? publicRateScenario(section, undefined, profile, boundRow, 'published')), [boundRow, catalogue, section, profile, rateScenario]);
  const favorite = useStore(state => state.isRateSaved(row.product_key, row.rate_index ?? null, boundRow.public_offer_id));
  const admittedConditions = React.useMemo(() => scopedRateConditions(sourceRowForPublicRow(row), section, { core, details, manifest, coreIntegrity }),
    [row, section, core, details, manifest, coreIntegrity]);
  const conditions = React.useMemo(() => scopedFinancialConditionFacts(admittedConditions), [admittedConditions]);
  const nonStandard = React.useMemo(() => isNonStandard(row), [row]);
  const qualifier = React.useMemo(() => rateQualifier(row, section), [row, section]);
  const access = React.useMemo(
    () => accessNotice(row.product_name, detail, row.provider),
    [row.product_name, row.provider, detail],
  );
  const tags = React.useMemo(() => chips(row, section, qualifier.conditional, conditions),
    [row, section, qualifier.conditional, conditions]);
  const presentation = React.useMemo(() => ratePresentation(row, section, mortgageRateMetric),
    [row, section, mortgageRateMetric]);
  const hasDisplayedRateOverride = displayedRate !== undefined;
  const rateLabel = hasDisplayedRateOverride
    ? displayedRateLabel ?? presentation.primaryLabel
    : resolution ? publicRateOriginLabel(resolution) : presentation.primaryLabel;
  const rateValue = hasDisplayedRateOverride ? displayedRate : presentation.primary;
  const rateText = !hasDisplayedRateOverride && resolution ? publicRateText(resolution)
    : toFraction(rateValue) === null ? uiLabel('Unknown') : formatRate(rateValue);
  const showingComparisonRate = rateLabel === 'Comparison rate';
  const secondaryRate = section === 'Mortgage'
    ? showingComparisonRate
      ? toFraction(row.rate)
      : toFraction(row.comparison_rate)
    : presentation.secondary;
  const secondaryLabel = section === 'Mortgage'
    ? showingComparisonRate
      ? 'Advertised rate'
      : 'Comparison rate'
    : presentation.secondaryLabel;
  const secondaryText = secondaryLabel ? secondaryRate === null ? uiLabel('Unknown') : formatRate(secondaryRate) : null;
  const payableFraction = hasDisplayedRateOverride ? toFraction(row.rate)
    : resolution ? resolution.status === 'exact' && resolution.payableRate != null ? toFraction(resolution.payableRate) : null
      : toFraction(row.rate);
  const enteredOffset = Number(rateScenario?.offsetBalance ?? 0);
  const applicableOffset = section === 'Mortgage' && typeof repaymentAmount === 'number' && enteredOffset > 0
    && productHasAllFeatures(row.product_key, ['OFFSET'], details?.products, boundRow, section) ? enteredOffset : 0;
  const monthlyRepayment = section === 'Mortgage' && typeof repaymentAmount === 'number'
    ? mortgageMonthlyRepayment(row, repaymentAmount, payableFraction, applicableOffset) : null;
  const repaymentBasis = mortgageRepaymentBasis(row);
  const pendingRepayment = repaymentAmount === 'pending' && section === 'Mortgage' && repaymentBasis !== null;
  const repaymentPrefix = monthlyRepayment === null ? null : uiJoin(uiMoney(monthlyRepayment), '/', 'month', ' · ');
  const repaymentLabel = repaymentBasis === 'INTEREST_ONLY' ? uiLabel('Interest only') : uiLabel('P&I');
  const repaymentSuffix = repaymentBasis === 'PRINCIPAL_AND_INTEREST'
    ? uiJoin(' · ', uiCount(LIST_REPAYMENT_TERM_YEARS), ' ', 'yr') : null;
  const repaymentText = pendingRepayment ? uiLabel('Updating') : repaymentPrefix === null ? null
    : uiJoin(repaymentPrefix, repaymentLabel, repaymentSuffix);
  const metadata = [
    ...(secondaryLabel
      ? [uiJoin(secondaryLabel, ' ', secondaryRate === null ? uiLabel('Unknown') : formatRate(secondaryRate))]
      : []),
    ...tags,
  ];
  const advertisedValue = !hasDisplayedRateOverride && resolution
    ? resolution.status === 'exact' && resolution.verifiedCurrent ? resolution.payableRate : null
    : rateValue;
  const rateChangeMetric = showingComparisonRate ? 'comparison_rate'
    : rateLabel === 'Ongoing rate' ? 'ongoing_rate'
      : 'rate';
  const rateChangeDisplayed = rateChangeMetric === 'rate' ? advertisedValue : rateValue;
  const rateChange = useProductRateChangeSummary(
    row, section, rateChangeDisplayed, rateChangeMetric,
  );
  const rateChangeText = productRateChangeText(rateChange, true, rateChangeMetric);
  const cardId = section === 'Mortgage' ? undefined : `rate-card-${section}`;
  const movementId = rateChangeText ? rateEvidenceId('rate-move', manifest, section, row) : undefined;
  const receipt = rowVerificationReceipt(row);
  const freshnessLabel = ({ current: 'Current', overdue: 'Overdue', stale: 'Stale', unknown: 'Unknown' } as const)
  [rateFreshness(row, receipt, Date.now())];
  const source = useStore(state => state.source);
  const offline = useStore(state => state.offline);
  const runDate = useStore(state => state.core?.run_date ?? null);
  const nextDueUtc = useStore(state => state.manifest?.schedule?.next_due_utc ?? null);
  const coverage = useStore(state => state.core?.coverage ?? null);
  const assetStatus = useStore(state => state.coreAssetState?.status ?? undefined) as EvidenceAssetStatus | undefined;
  const assetReason = useStore(state => {
    const asset = state.coreAssetState;
    if (!asset) return null;
    return asset.status === 'partial' ? asset.reason
      : asset.status === 'unavailable' ? asset.reason
        : asset.status === 'error' ? asset.error
          : null;
  });
  const observationNow = useObservationNow(nextDueUtc);
  const observation = rateObservationChips({
    runDate,
    source,
    offline,
    nextDueUtc,
    coverage,
    assetStatus,
    assetReason,
    now: observationNow,
  });
  const openLender = onLongPress ?? (() => openBank(row.provider, { section }));
  const joinFacts = (facts: readonly UiText[]) => uiJoin(...facts.flatMap((fact, index) => index ? [uiLabel(' · '), fact] : [fact]));
  const exactTier = compactTierIndex(row);
  const tierIndex = showTierIndex ? exactTier : null;
  const cardA11yLabel = uiJoin(uiProductName(row), ', ', uiProviderName(row), ', ', rateLabel, ' ', rateText,
    repaymentText ? uiJoin(', ', 'Monthly repayment', ' ', repaymentText) : null,
    metadata.length ? uiJoin(', ', joinFacts(metadata)) : null,
    exactTier ? uiJoin(', ', 'Tier', ' ', exactTier) : null,
    access.badge ? uiJoin(', ', uiAccessBadge(access)) : null,
    nonStandard ? uiJoin(', ', 'Non-standard') : null,
    qualifier.conditional ? uiJoin(', ', qualifier.label) : null,
    rateChangeText ? uiJoin(', ', rateChangeText) : null,
    comparisonUnverified ? uiJoin(', ', 'Eligibility unverified') : null,
    uiJoin(', ', observation.accessibilityLabel),
    uiJoin(', ', 'Freshness', ' · ', freshnessLabel));
  const saveIdentity = React.useMemo(() => productSaveIdentity(row, section, mortgageRateMetric,
    { core, details, manifest, coreIntegrity },
    hasDisplayedRateOverride ? { label: rateLabel, value: displayedRate ?? null } : undefined),
    [row, section, mortgageRateMetric, core, details, manifest, coreIntegrity, hasDisplayedRateOverride, rateLabel, displayedRate]);
  const saveA11yLabel = uiJoin(Number.isInteger(row.rate_index)
    ? favorite ? 'Remove' : 'Save'
    : favorite ? 'Remove all rates' : 'Save all rates',
    ', ', saveIdentity.name);

  const productTitle = showLenderAction ? uiJoin(uiProviderShort(row), ' · ', uiProductName(row)) : uiProductName(row);
  const structure = section === 'Mortgage' ? uiMortgageStructure(row) : null;
  const structureColor = structure === 'Fixed' ? 'mortgageFixed' : structure === 'Variable' ? 'mortgageVariable' : null;
  const facet = React.useMemo(() => compactProductFacet(row, section, conditions), [row, section, conditions]);
  const unknown = comparisonUnverified || !facet.known || qualifier.facts.some(fact => 'state' in fact && fact.state === 'unknown');
  const statusIcons: (keyof typeof Ionicons.glyphMap)[] = [
    ...(qualifier.conditional ? ['flash-outline' as const] : []),
    ...(unknown ? ['help-circle-outline' as const] : []),
    ...(access.restricted || access.verify || nonStandard ? ['people-outline' as const] : []),
  ];
  const wrapFacts = fontScale > 1 || !!savedAlert;
  const lenderWidth = showLenderAction ? COMPACT_ROW.lenderSlot : selectMode ? COMPACT_ROW.action : 0;
  const availableTextWidth = measuredWidth - lenderWidth - COMPACT_ROW.action - (lenderWidth ? 4 : 3) * COMPACT_ROW.gap;
  const detailWidths = compactProductRowLayout(measuredWidth, fontScale, rateText, secondaryText,
    facet, statusIcons.length, 0, 0, tierIndex);
  const compactDate = sharedObservationHeader ? uiDate(observation.observedDay) : null;
  const observationWidth = compactDate
    ? compactFactWidth(compactDate, Math.max(1, fontScale)) + COMPACT_ROW.icon + 3
    : observationChipRailWidth(observation, fontScale);
  // A single quote leaves room beside the rate. Keep the entire next line for
  // exact balance boundaries, term, tier and qualification symbols.
  const dateWithRate = !!compactDate && !secondaryText && !wrapFacts;
  const scrollFacts = !wrapFacts && Math.max(
    detailWidths.primary + detailWidths.secondary + (secondaryText ? 6 : 0) + (dateWithRate ? observationWidth + 6 : 0),
    detailWidths.facet + (dateWithRate ? 0 : 4 + observationWidth + COMPACT_ROW.gap),
  ) > availableTextWidth;
  const factsOffset = React.useRef(0);
  const onRowLayout = (event: LayoutChangeEvent) => {
    const next = event.nativeEvent.layout.width;
    if (Number.isFinite(next) && next > 0 && next !== measuredWidth) setMeasuredWidth(next);
  };
  const metricIcon = (label: UiCopy): keyof typeof Ionicons.glyphMap => label === 'Comparison rate' ? 'calculator-outline'
    : label === 'Ongoing rate' ? 'time' : 'cash-outline';
  const metricWord = (label: UiCopy | null): IconWord => label === 'Comparison rate' ? 'Comparison'
    : label === 'Advertised rate' ? 'Advertised' : label === 'Ongoing rate' ? 'Ongoing'
      : label === 'Bonus rate' || label === 'Bonus' ? 'Bonus'
        : label === 'Rate' && section === 'Savings' && qualifier.kind === 'base' ? 'Ongoing' : 'Details';
  const metricColor = (label: UiCopy) => label === 'Comparison rate' ? theme.colors.primary : theme.colors.success;
  const facetIcon = facet.kind === 'LVR' ? 'home' : facet.kind === 'Term' ? 'calendar-outline' : 'wallet';
  const statusWord = (icon: keyof typeof Ionicons.glyphMap): IconWord => icon === 'help-circle-outline' ? 'Unknown'
    : icon === 'flash-outline' ? 'Conditional' : 'Eligibility';
  // Compare swaps the trailing action in place. Replacing the rate view
  // during that swap can cancel an Android tap already on the numbers.
  // Only invalidate the measured positions when the lender slot changes.
  const geometryKey = JSON.stringify([row.product_key, row.rate_index, fontScale, facet.kind, facet.value,
    rateLabel, secondaryLabel, statusIcons, tierIndex !== null, observation.observedDay, observation.status,
    sharedObservationHeader, dateWithRate, wrapFacts, scrollFacts, lenderWidth, repaymentText !== null]);
  type RegionRect = { x: number; y: number; width: number; height: number };
  const bubbleRegions = React.useRef<{ key: string; regions: Record<string, RegionRect> }>({ key: geometryKey, regions: {} });
  const mainBounds = React.useRef<{ width: number; height: number } | null>(null);
  if (bubbleRegions.current.key !== geometryKey) {
    bubbleRegions.current = { key: geometryKey, regions: {} };
    factsOffset.current = 0;
  }
  const recordRegion = (id: string) => (event: LayoutChangeEvent) => {
    if (bubbleRegions.current.key !== geometryKey) return;
    const { x, y, width: regionWidth, height: regionHeight } = event.nativeEvent.layout;
    if (Number.isFinite(x) && x >= 0 && Number.isFinite(y) && y >= 0
      && Number.isFinite(regionWidth) && regionWidth > 0 && Number.isFinite(regionHeight) && regionHeight > 0)
      bubbleRegions.current.regions[id] = { x, y, width: regionWidth, height: regionHeight };
    else delete bubbleRegions.current.regions[id];
  };
  const showRowWord = (event?: GestureResponderEvent) => {
    held.current = true;
    const { locationX: x, locationY: y } = event?.nativeEvent ?? {};
    const bounds = mainBounds.current;
    let word: IconWord = 'Details';
    if (typeof x === 'number' && typeof y === 'number' && Number.isFinite(x) && Number.isFinite(y)
      && bounds && x >= 0 && x < bounds.width && y >= 0 && y < bounds.height
      && bubbleRegions.current.key === geometryKey) {
      const regions = bubbleRegions.current.regions;
      const candidates: { id: string; parents?: string[]; word: IconWord }[] = [
        { id: 'name', word: 'Details' },
        { id: 'primary', parents: ['line2', 'metrics'], word: metricWord(rateLabel) },
        ...(secondaryText ? [{ id: 'secondary', parents: ['line2', 'metrics'], word: metricWord(secondaryLabel) }] : []),
        { id: 'facet', parents: ['line2', 'facts'], word: facet.kind },
        ...statusIcons.map((icon, index) => ({ id: `status:${index}`, parents: ['line2', 'facts'], word: statusWord(icon) })),
        ...(tierIndex ? [{ id: 'tier', parents: ['line2', 'facts'], word: 'Tier' as const }] : []),
        { id: 'observed', parents: ['line2', dateWithRate ? 'metrics' : 'facts'], word: 'Details' as const },
      ];
      for (const candidate of candidates) {
        const region = regions[candidate.id];
        if (!region) continue;
        let offsetX = 0;
        let offsetY = 0;
        let valid = true;
        for (const parentId of candidate.parents ?? []) {
          const parent = regions[parentId];
          if (!parent) { valid = false; break; }
          offsetX += parent.x;
          offsetY += parent.y;
        }
        if (!valid) continue;
        const left = offsetX + region.x - (candidate.parents && scrollFacts ? factsOffset.current : 0);
        const top = offsetY + region.y;
        if (x >= left && x < left + region.width && y >= top && y < top + region.height) {
          word = candidate.word;
          break;
        }
      }
    }
    detailsBubble.show(word);
  };
  const observationCell = (
    <View testID="compact-observation-cell" onLayout={recordRegion('observed')}
      style={{ flexShrink: wrapFacts ? 1 : 0, maxWidth: wrapFacts ? '100%' : undefined }}>
      {compactDate ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
        <Ionicons name="calendar-outline" size={COMPACT_ROW.icon} color={theme.colors.textMuted} />
        <AppText testID="compact-observation-date" variant="tiny" color="textMuted">{compactDate}</AppText>
      </View> : <RateRowObservationChips />}
    </View>
  );

  return (
    <View testID="compact-product-row" onLayout={onRowLayout}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: COMPACT_ROW.minHeight,
        height: wrapFacts || repaymentText ? undefined : COMPACT_ROW.minHeight,
        gap: COMPACT_ROW.gap,
        paddingVertical: COMPACT_ROW.rowInset,
        paddingHorizontal: 0,
        backgroundColor: selected ? theme.colors.primaryMuted : embedded ? 'transparent' : theme.colors.surface,
        borderRadius: embedded || sharedObservationHeader ? 0 : theme.radius.md,
        borderBottomWidth: embedded ? 0 : StyleSheet.hairlineWidth,
        borderBottomColor: theme.ledger.rule,
      }}
    >
      {showLenderAction || selectMode ? (
        <View ref={historyBubble.anchorRef} collapsable={false} style={{ flexDirection: 'row', alignItems: 'center', gap: COMPACT_ROW.gap, alignSelf: 'stretch' }}>
          <PressFeedback auditControlId={`rate-history:${row.product_key}:${row.rate_index ?? ''}`} onPressIn={() => { historyHeld.current = false; }}
            onLongPress={selectMode ? undefined : () => { historyHeld.current = true; historyBubble.show(); }} delayLongPress={350}
            onPress={() => {
              if (selectMode) { onPress?.(); return; }
              if (!historyHeld.current) { historyBubble.dismiss(); openLender(); } historyHeld.current = false;
            }}
            disabled={false} accessibilityRole="button"
            accessibilityLabel={uiJoin('View', ' ', uiProviderName(row), ' · ', 'History', ' · ', 'Freshness', ' · ', freshnessLabel)}
            accessibilityElementsHidden={!!selectMode} importantForAccessibility={selectMode ? 'no-hide-descendants' : 'auto'}
            style={{ width: lenderWidth, alignSelf: 'stretch', minHeight: COMPACT_ROW.action,
              justifyContent: 'center', alignItems: 'center', borderRadius: theme.radius.sm }}>
            {showLenderAction ? <View accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
              style={{ flexDirection: 'row', alignItems: 'center' }}>
              <BankAvatar size={COMPACT_ROW.bankLogo} inset={COMPACT_ROW.inset} provider={row.provider}
                renderStateId={logoRenderStateId} onRenderStateChange={onLogoRenderStateChange} />
              {/* No verification receipt: the symbol would read Unknown on every row. */}
              {receipt ? <RateFreshnessSymbol row={row} receipt={receipt} palette={theme.colors} /> : <View style={{ width: COMPACT_ROW.gap }} />}
            </View> : <Ionicons name={selected ? 'checkbox' : 'square-outline'} size={COMPACT_ROW.icon} color={theme.colors.primary} />}
          </PressFeedback>
        </View>
      ) : null}
      <View ref={detailsBubble.anchorRef} collapsable={false} testID={cardId ? movementId : undefined}
        importantForAccessibility={cardId && movementId ? 'yes' : 'auto'} style={{ flex: 1, minWidth: 0 }}>
        <PressFeedback
          testID={cardId ?? movementId}
          auditControlId={`rate-details:${row.product_key}:${row.rate_index ?? ''}`}
          onPressIn={() => { held.current = false; }}
          onPress={() => { if (!held.current) { detailsBubble.dismiss(); onPress?.(); } held.current = false; }}
          onLongPress={showRowWord}
          delayLongPress={350}
          accessibilityRole="button"
          accessibilityLabel={cardA11yLabel}
          accessibilityState={selectMode ? { selected: !!selected } : undefined}
          android_ripple={androidRipple(theme.colors.primaryMuted)}
          contentStyle={{ flexDirection: 'column', alignItems: 'stretch', justifyContent: 'center', gap: 0, paddingVertical: 2, paddingHorizontal: COMPACT_ROW.gap }}
          style={{
            minHeight: 48,
            minWidth: 48,
            width: '100%',
            justifyContent: 'center',
            borderRadius: theme.radius.sm,
            overflow: 'hidden',
          }}
          onLayout={event => {
            const { width: targetWidth, height: targetHeight } = event.nativeEvent.layout;
            mainBounds.current = Number.isFinite(targetWidth) && targetWidth > 0 && Number.isFinite(targetHeight) && targetHeight > 0
              ? { width: targetWidth, height: targetHeight } : null;
          }}
        >
          <AppText testID="compact-product-name" variant="small" weight="600" numberOfLines={wrapFacts ? 2 : 1}
            onLayout={recordRegion('name')} style={{ minHeight: COMPACT_ROW.lineHeight }}>{structureColor ? <><AppText testID="compact-mortgage-structure" variant="small"
              weight="600" color={structureColor}>{structure}</AppText>{uiLabel(' · ')}{productTitle}</> : productTitle}</AppText>
          <View key={geometryKey} testID="compact-product-line2" pointerEvents={scrollFacts ? 'auto' : 'none'} accessible={false}
            accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
            onLayout={recordRegion('line2')} style={{ flexDirection: 'column' }}>
            <ProductFactViewport scroll={scrollFacts} onScroll={event => { factsOffset.current = event.nativeEvent.contentOffset.x; }}>
              <View testID="compact-product-metrics" onLayout={recordRegion('metrics')}
                style={{ flexDirection: 'row', flexWrap: wrapFacts ? 'wrap' : 'nowrap', alignItems: 'center', minHeight: COMPACT_ROW.lineHeight, gap: 6 }}>
                <View testID="compact-primary-cell" onLayout={recordRegion('primary')} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <Ionicons name={metricIcon(rateLabel)} size={COMPACT_ROW.icon} color={metricColor(rateLabel)} />
                  <AppText testID="compact-primary-rate" variant="small" weight="700"
                    style={{ fontVariant: ['tabular-nums'] }}>{rateText}</AppText>
                </View>
                {secondaryText ? <View testID="compact-secondary-cell" onLayout={recordRegion('secondary')} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <Ionicons name={metricIcon(secondaryLabel!)} size={COMPACT_ROW.icon} color={metricColor(secondaryLabel!)} />
                  <AppText testID="compact-secondary-rate" variant="small" color="textMuted"
                    style={{ fontVariant: ['tabular-nums'] }}>{secondaryText}</AppText>
                </View> : null}
                {dateWithRate ? observationCell : null}
              </View>
              <View testID="compact-product-facts" onLayout={recordRegion('facts')}
                style={{ flexDirection: 'row', flexWrap: wrapFacts ? 'wrap' : 'nowrap', alignItems: 'center', minHeight: COMPACT_ROW.lineHeight, gap: 6 }}>
                <View testID="compact-facet-cell" onLayout={recordRegion('facet')}
                  style={{ flexDirection: 'row', flexShrink: wrapFacts ? 1 : 0, maxWidth: wrapFacts ? '100%' : undefined, alignItems: 'center', gap: 3 }}>
                  <Ionicons testID="compact-facet-symbol" name={facetIcon} size={COMPACT_ROW.icon} color={theme.colors.primary} />
                  <AppText testID="compact-facet-value" variant="small" color="textMuted" style={{ flexShrink: wrapFacts ? 1 : 0 }}>{facet.value}</AppText>
                </View>
                {statusIcons.map((icon, index) => <Ionicons key={`${icon}:${index}`} testID={`compact-status-${index}`} onLayout={recordRegion(`status:${index}`)} name={icon} size={COMPACT_ROW.icon} color={theme.colors.warning} />)}
                {tierIndex ? <View testID="compact-tier-cell" onLayout={recordRegion('tier')}
                  style={{ flexDirection: 'row', flexShrink: wrapFacts ? 1 : 0, maxWidth: wrapFacts ? '100%' : undefined, alignItems: 'center', gap: 3 }}>
                  <Ionicons name="layers-outline" size={COMPACT_ROW.icon} color={theme.colors.textMuted} />
                  <AppText testID="compact-tier-index" variant="small" color="textMuted" style={{ flexShrink: wrapFacts ? 1 : 0 }}>{tierIndex}</AppText>
                </View> : null}
                {dateWithRate ? null : observationCell}
              </View>
            </ProductFactViewport>
          </View>
          {savedAlert && rateChangeText ? <ProductRateChangeSummaryLine compact section={section}
            model={rateChange} metric={rateChangeMetric} /> : null}
          {repaymentText ? <AppText testID="compact-repayment" variant="small" weight="600"
            style={{ fontVariant: ['tabular-nums'] }}>{pendingRepayment ? repaymentText : <>
              {repaymentPrefix}<AppText testID="compact-repayment-basis" variant="small" weight="600"
                color={repaymentBasis === 'INTEREST_ONLY' ? 'repaymentIO' : 'repaymentPI'}>{repaymentLabel}</AppText>{repaymentSuffix}
            </>}</AppText> : null}
        </PressFeedback>
      </View>
      <View style={{ width: saveTouchStyle.width, minHeight: saveTouchStyle.minHeight, justifyContent: 'center', alignItems: 'center' }}>
        {selectMode ? showLenderAction ? <PressFeedback testID="compact-select-cell" onPress={onPress} accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{ ...saveTouchStyle, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name={selected ? 'checkbox' : 'square-outline'} size={COMPACT_ROW.icon} color={theme.colors.primary} />
        </PressFeedback> : null : <IconAction icon={favorite ? 'star' : 'star-outline'} word={favorite ? 'Remove' : 'Save'}
          onPress={() => toggleSavedRate(boundRow, boundRow.public_offer_id || Number.isInteger(row.rate_index) ? 'rate' : 'product')}
          size={SAVE_TOUCH_ICON_DP} active={favorite} accessibilityLabel={saveA11yLabel} testID={saveIdentity.testID}
          accessibilityState={{ selected: favorite }} style={saveTouchStyle} />}
        {!selectMode && savedAlert}
      </View>
      {detailsBubble.overlay}
      {historyBubble.overlay}
    </View>
  );
}

// Navigation and readiness updates in the containing list leave this row
// unchanged. Its store, theme and dimension subscriptions remain live.
export const ProductCard = React.memo(ProductCardView);
