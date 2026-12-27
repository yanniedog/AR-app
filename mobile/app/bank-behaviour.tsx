import React, { useMemo, useRef, useState } from 'react';
import { View, type ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScrollView } from '../src/components/Screen';
import { AppText } from '../src/components/ui';
import { SegmentedControl } from '../src/components/controls';
import { BankCutAnnouncements } from '../src/components/passthrough/BankCutAnnouncements';
import { BankBehaviourComparison } from '../src/components/passthrough/BankBehaviourComparison';
import { bankBehaviourScopeLabel, useBankBehaviour } from '../src/components/passthrough/BankBehaviour';
import { helpfulBehaviourDirection, type BehaviourDirection } from '../src/data/customerBankBehaviour';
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
  const helpful = helpfulBehaviourDirection(section);
  const directions = [helpful, helpful === 'hike' ? 'cut' : 'hike'] as const;
  const [laidOut, setLaidOut] = useState(false);
  const [auditDirection, setAuditDirection] = useState<BehaviourDirection | null>(null);
  const scroll = useRef<ScrollView>(null);
  const offsets = useRef<Partial<Record<BehaviourDirection, number>>>({});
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
    : [edition, section, auditDirection, model.status, model.hike.length, model.cut.length, model.currentMatches].join(':');
  // A new identity for each count/provenance transition prevents stale layout evidence being reused.
  const matchMeasurement = useMemo(() => ({ revision }), [model.requirements, revision]);
  const [measuredMatch, setMeasuredMatch] = useState<typeof matchMeasurement | null>(null);
  const auditActions = useMemo(() => ({
    'bank-behaviour.open': () => undefined,
    'bank-behaviour.direction': () => {
      const target = auditDirection === directions[1] ? directions[0] : directions[1];
      const y = offsets.current[target];
      if (y !== undefined) {
        scroll.current?.scrollTo({ y, animated: false });
        setAuditDirection(target);
      }
    },
  }), [auditDirection, directions[0], directions[1]]);
  usePerformanceAuditSurface({
    id: 'bank-behaviour.rankings', routeKey: '/bank-behaviour', datasetRevision: edition,
    renderRevision: revision, actions: auditActions,
    probes: [
      { id: 'bank-behaviour.data', kind: 'data', status: model.requirements ? (currentCountReady ? 'ready' : 'pending') : model.status === 'ready' ? 'ready' : model.status === 'loading' ? 'pending' : 'error',
        emptyStateRendered: model.requirements
          ? currentCountReady && model.currentMatches === 0 && laidOut && measuredMatch === matchMeasurement
          : laidOut && model.status === 'ready' && model.hike.length === 0 && model.cut.length === 0, renderRevision: revision },
      { id: 'bank-behaviour.layout', kind: 'layout', status: laidOut ? 'ready' : 'pending', layoutMeasured: laidOut, renderRevision: revision },
    ],
  });
  return <Screen><ScreenScrollView showDataHealthBanner={false} ref={scroll} onLayout={e => setLaidOut(e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0)}>
    <SegmentedControl value={section} onChange={next => { setSection(next); setAuditDirection(null); offsets.current = {}; scroll.current?.scrollTo({ y: 0, animated: false }); }} options={sectionSegmentOptions()} />
    <AppText variant="small" color="textMuted">{bankBehaviourScopeLabel(section, model.requirements)}</AppText>
    <AppText variant="small" color="textMuted">{uiLabel('Customer benefit')}</AppText>
    {model.requirements ? <AppText key={matchMeasurement.revision} onLayout={e => {
      if (e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0) setMeasuredMatch(matchMeasurement);
      else setMeasuredMatch(previous => previous === matchMeasurement ? null : previous);
    }} testID={model.currentMatches === null ? "bank-behaviour-current-matches-unverified" : "bank-behaviour-current-matches"} variant="small" color="textMuted">{uiJoin('Matching products', ' · ', model.currentMatches === null ? uiLabel('Unverified') : uiCount(model.currentMatches))}</AppText> : null}
    {directions.map(direction => <View key={section + ':' + direction} onLayout={event => { offsets.current[direction] = event.nativeEvent.layout.y; }}>
      <BankBehaviourComparison rows={model[direction]} providerCount={model.providerCount} section={section} direction={direction} status={model.status} />
    </View>)}
    {!model.requirements ? <BankCutAnnouncements key={section} section={section} collapsedByDefault /> : null}
  </ScreenScrollView></Screen>;
}
