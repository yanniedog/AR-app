import React, { useMemo, useRef, useState } from 'react';
import { View, type ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScrollView } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { SegmentedControl } from '../src/components/controls';
import { BankCutAnnouncements } from '../src/components/passthrough/BankCutAnnouncements';
import { BankBehaviourComparison } from '../src/components/passthrough/BankBehaviourComparison';
import { bankBehaviourScopeLabel, useBankBehaviour } from '../src/components/passthrough/BankBehaviour';
import { comparableBehaviourCoverage, helpfulBehaviourDirection, type BehaviourDirection } from '../src/data/customerBankBehaviour';
import { sectionSegmentOptions } from '../src/data/interests';
import { useStore } from '../src/data/store';
import { scalarRouteParam } from '../src/lib/nav';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { isSectionKey } from '../src/lib/sectionKey';
import { uiCount, uiJoin, uiLabel } from '../src/lib/uiCopy';

export default function BankBehaviourScreen() {
  const requested = scalarRouteParam(useLocalSearchParams<{ section?: string }>().section);
  const active = useStore(s => s.activeSection);
  const [section, setSection] = useState(isSectionKey(requested) ? requested : active);
  const model = useBankBehaviour(section);
  const [chartDetails, setChartDetails] = useState(false);
  const helpful = helpfulBehaviourDirection(section);
  const directions = [helpful, helpful === 'hike' ? 'cut' : 'hike'] as const;
  // Presentation only: show an observed comparable plot before an empty direction.
  const displayDirections = model.status === 'ready' && !model[directions[0]].some(comparableBehaviourCoverage) && !model.observed[directions[0]]?.events.length &&
    (model[directions[1]].some(comparableBehaviourCoverage) || model.observed[directions[1]]?.events.length) ? [directions[1], directions[0]] as const : directions;
  const observedRevision = [model.observed.hike?.events.length ?? 'unknown',model.observed.cut?.events.length ?? 'unknown'].join(':');
  const layoutKey = [section, displayDirections[0], model.status, model.requirements,observedRevision].join(':');
  // Each actual layout owns its offsets. Late onLayout callbacks can only write
  // into their old object, never the current order or restored requirement view.
  const layout = useMemo(() => ({ offsets: {} as Partial<Record<BehaviourDirection, number>> }), [layoutKey, chartDetails]);
  const [laidOut, setLaidOut] = useState(false);
  const [auditSelection, setAuditSelection] = useState<{ layout: typeof layout; direction: BehaviourDirection } | null>(null);
  const auditDirection = auditSelection?.layout === layout ? auditSelection.direction : null;
  const scroll = useRef<ScrollView>(null);
  const historyEdition = useStore(s => s.manifest?.files.bank_history?.sha256 ?? null);
  const verifiedCurrentEdition = useStore(s => {
    const { core, coreIntegrity, manifest } = s;
    return core && manifest && coreIntegrity?.core === core &&
      coreIntegrity.coreSha256 === manifest.files.core.sha256 &&
      coreIntegrity.runDate === core.run_date && core.run_date === manifest.run_date
      ? coreIntegrity.coreSha256 : null;
  });
  // This branch skips bank history; only the verified current core can bind a counted match.
  const currentCountReady = model.requirements && model.currentMatches !== null && verifiedCurrentEdition !== null;
  const edition = model.requirements ? (currentCountReady ? verifiedCurrentEdition : null) : historyEdition;
  const revision = model.requirements
    ? ['current-core-only', 'history-unverified', edition, section, currentCountReady ? model.currentMatches : 'unknown'].join(':')
    : [edition, section, auditDirection, model.status, model.hike.length, model.cut.length, observedRevision, model.currentMatches].join(':');
  // A new identity for each count/provenance transition prevents stale layout evidence being reused.
  const matchMeasurement = useMemo(() => ({ revision }), [model.requirements, revision]);
  const [measuredMatch, setMeasuredMatch] = useState<typeof matchMeasurement | null>(null);
  const auditActions = useMemo(() => ({
    'bank-behaviour.open': () => undefined,
    'bank-behaviour.direction': () => {
      // An untouched or reset view starts at its first displayed direction, not
      // necessarily its helpful direction. Toggle only between measured panels.
      const current = auditDirection ?? displayDirections[0];
      const target = current === displayDirections[0] ? displayDirections[1] : displayDirections[0];
      const currentY = layout.offsets[current];
      const targetY = layout.offsets[target];
      if (currentY !== undefined && targetY !== undefined && Number.isFinite(currentY) &&
          Number.isFinite(targetY) && targetY !== currentY && scroll.current) {
        scroll.current.scrollTo({ y: targetY, animated: false });
        setAuditSelection({ layout, direction: target });
      }
    },
  }), [auditDirection, displayDirections[0], displayDirections[1], layout]);
  usePerformanceAuditSurface({
    id: 'bank-behaviour.rankings', routeKey: '/bank-behaviour', datasetRevision: edition,
    renderRevision: revision, actions: auditActions,
    probes: [
      { id: 'bank-behaviour.data', kind: 'data', status: model.requirements ? (currentCountReady ? 'ready' : 'pending') : model.status === 'ready' ? 'ready' : model.status === 'loading' ? 'pending' : 'error',
        emptyStateRendered: model.requirements
          ? currentCountReady && model.currentMatches === 0 && laidOut && measuredMatch === matchMeasurement
          : laidOut && model.status === 'ready' && model.hike.length === 0 && model.cut.length === 0 && !model.observed.hike?.events.length && !model.observed.cut?.events.length, renderRevision: revision },
      { id: 'bank-behaviour.layout', kind: 'layout', status: laidOut ? 'ready' : 'pending', layoutMeasured: laidOut, renderRevision: revision },
    ],
  });
  return <Screen><ScreenScrollView showDataHealthBanner={false} ref={scroll} contentContainerStyle={{ gap: 8, paddingTop: 8 }} onLayout={e => setLaidOut(e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0)}>
    <SegmentedControl value={section} onChange={next => { setSection(next); setChartDetails(false); setAuditSelection(null); scroll.current?.scrollTo({ y: 0, animated: false }); }} options={sectionSegmentOptions()} />
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <View style={{ flex: 1 }}>{section === 'TD' ? <AppText variant="tiny" color="textMuted">{uiLabel('New accounts / Rollovers')}</AppText> : null}</View>
      <Button testID="bank-behaviour-chart-details" variant="ghost" icon="information-circle-outline"
        title={uiLabel(chartDetails ? 'Hide chart details' : 'Chart details')} accessibilityState={{ expanded: chartDetails }}
        onPress={() => setChartDetails(value => !value)} />
    </View>
    {chartDetails ? <View testID="bank-behaviour-chart-method" collapsable={false} style={{ gap: 4 }}>
      <AppText variant="small" color="textMuted">{bankBehaviourScopeLabel(section, model.requirements)}</AppText>
      <AppText variant="small" color="textMuted">{uiJoin('Observed moves', ' · ', 'Not pass-through')}</AppText>
      <AppText variant="small" color="textMuted">{uiJoin('Customer impact (bps)', ' · ', 'Positive', ' ', 'Favourable', ' / ', 'Negative', ' ', 'Adverse')}</AppText>
    </View> : null}
    {model.requirements ? <AppText key={matchMeasurement.revision} onLayout={e => {
      if (e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0) setMeasuredMatch(matchMeasurement);
      else setMeasuredMatch(previous => previous === matchMeasurement ? null : previous);
    }} testID={model.currentMatches === null ? "bank-behaviour-current-matches-unverified" : "bank-behaviour-current-matches"} variant="small" color="textMuted">{uiJoin('Matching products', ' · ', model.currentMatches === null ? uiLabel('Unverified') : uiCount(model.currentMatches))}</AppText> : null}
    {displayDirections.map(direction => <View key={layoutKey + ':' + direction} onLayout={event => {
      layout.offsets[direction] = event.nativeEvent.layout.y;
    }}>
      <BankBehaviourComparison rows={model[direction]} observed={model.observed[direction]} providerCount={model.providerCount} section={section} direction={direction} status={model.status} showDetails={chartDetails} />
    </View>)}
    {!model.requirements ? <BankCutAnnouncements key={section} section={section} collapsedByDefault /> : null}
  </ScreenScrollView></Screen>;
}
