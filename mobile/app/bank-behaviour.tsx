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
import { uiLabel } from '../src/lib/uiCopy';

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
  const edition = useStore(s => s.manifest?.files.bank_history?.sha256 ?? null);
  const revision = [edition, section, auditDirection, model.status, model.hike.length, model.cut.length].join(':');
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
      { id: 'bank-behaviour.data', kind: 'data', status: model.status === 'ready' || model.status === 'empty' ? 'ready' : model.status === 'loading' ? 'pending' : 'error',
        emptyStateRendered: laidOut && (model.status === 'ready' || model.status === 'empty') && model.hike.length === 0 && model.cut.length === 0, renderRevision: revision },
      { id: 'bank-behaviour.layout', kind: 'layout', status: laidOut ? 'ready' : 'pending', layoutMeasured: laidOut, renderRevision: revision },
    ],
  });
  return <Screen><ScreenScrollView ref={scroll} onLayout={e => setLaidOut(e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0)}>
    <SegmentedControl value={section} onChange={next => { setSection(next); setAuditDirection(null); offsets.current = {}; scroll.current?.scrollTo({ y: 0, animated: false }); }} options={sectionSegmentOptions()} />
    <AppText variant="small" color="textMuted">{bankBehaviourScopeLabel(section)}</AppText>
    <AppText variant="small" color="textMuted">{uiLabel('Customer benefit')}</AppText>
    {directions.map(direction => <View key={section + ':' + direction} onLayout={event => { offsets.current[direction] = event.nativeEvent.layout.y; }}>
      <BankBehaviourComparison rows={model[direction]} providerCount={model.providerCount} section={section} direction={direction} status={model.status} />
    </View>)}
    <BankCutAnnouncements key={section} section={section} collapsedByDefault />
  </ScreenScrollView></Screen>;
}
