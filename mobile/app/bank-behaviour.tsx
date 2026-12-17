import React, { useMemo, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenContent } from '../src/components/Screen';
import { AppText, Card } from '../src/components/ui';
import { SegmentedControl } from '../src/components/controls';
import { BankCutAnnouncements } from '../src/components/passthrough/BankCutAnnouncements';
import { BehaviourFacts, latestBehaviourDecision, useBankBehaviour } from '../src/components/passthrough/BankBehaviour';
import { behaviourPlot, PassThroughTrack, TimingSummary } from '../src/components/passthrough/BehaviourPlot';
import { sectionSegmentOptions } from '../src/data/interests';
import { useStore } from '../src/data/store';
import { scalarRouteParam } from '../src/lib/nav';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { isSectionKey } from '../src/lib/sectionKey';
import { uiCount, uiDate, uiLabel, uiJoin, uiProviderName } from '../src/lib/uiCopy';

export default function BankBehaviourScreen() {
  const requested = scalarRouteParam(useLocalSearchParams<{ section?: string }>().section);
  const active = useStore(s => s.activeSection);
  const [section, setSection] = useState(isSectionKey(requested) ? requested : active);
  const [direction, setDirection] = useState<'hike' | 'cut'>('hike');
  const [scope, setScope] = useState<'bank' | 'matching'>('bank');
  const model = useBankBehaviour(section, scope);
  const [order, setOrder] = useState<'first' | 'last'>('first');
  const rows = useMemo(() => {
    const ranked = model[direction];
    if (order === 'first') return ranked;
    // A bank without a sustained move has no measured delay.
    return [...ranked].sort((a, b) => (b.days ?? -1) - (a.days ?? -1));
  }, [model, direction, order]);
  const latest = latestBehaviourDecision(model[direction]);
  const through = model[direction][0]?.observedThrough ?? null;
  const plot = useMemo(() => behaviourPlot(rows), [rows]);
  const ranked = model[direction].filter(row => row.rank != null).length;
  const [laidOut, setLaidOut] = useState(false);
  const edition = useStore(s => s.manifest?.files.bank_history?.sha256 ?? null);
  const revision = [edition, section, direction, scope, order, model.status, model[direction].length].join(':');
  const auditActions = useMemo(() => ({
    'bank-behaviour.open': () => undefined,
    'bank-behaviour.direction': () => setDirection(current => current === 'hike' ? 'cut' : 'hike'),
  }), []);
  usePerformanceAuditSurface({
    id: 'bank-behaviour.rankings', routeKey: '/bank-behaviour', datasetRevision: edition,
    renderRevision: revision, actions: auditActions,
    probes: [
      { id: 'bank-behaviour.data', kind: 'data', status: model.status === 'ready' ? 'ready' : model.status === 'loading' ? 'pending' : 'error',
        emptyStateRendered: laidOut && model.status === 'ready' && model[direction].length === 0, renderRevision: revision },
      { id: 'bank-behaviour.layout', kind: 'layout', status: laidOut ? 'ready' : 'pending', layoutMeasured: laidOut, renderRevision: revision },
    ],
  });
  return <Screen><FlatList
    onLayout={e => setLaidOut(e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0)}
    data={rows}
    keyExtractor={row => row.provider}
    ListHeaderComponent={<ScreenContent style={{ paddingBottom: 8 }}><View style={{ gap: 8 }}>
      <SegmentedControl value={section} onChange={setSection} options={sectionSegmentOptions()} />
      <SegmentedControl value={direction} onChange={setDirection} options={[{ value: 'hike', label: 'RBA rises' }, { value: 'cut', label: 'RBA cuts' }]} />
      <SegmentedControl value={scope} onChange={setScope} options={[{ value: 'bank', label: 'All products' }, { value: 'matching', label: 'Matching products' }]} />
      {rows.length > 0 ? <><SegmentedControl value={order} onChange={setOrder} options={[
        { value: 'first', label: 'Fastest first' }, { value: 'last', label: 'Slowest first' },
      ]} />
      <AppText variant="small" color="textMuted">{through
        ? uiJoin('Decision in progress', ' · ', uiDate(latest), ' · ', 'Through', ' ', uiDate(through))
        : uiJoin('Latest RBA decision', ' · ', uiDate(latest), ' · ', '28-day window')}</AppText>
      <TimingSummary plot={plot} /></> : null}
    </View></ScreenContent>}
    renderItem={({ item }) => <View style={{ paddingHorizontal: 16, paddingBottom: 8 }}><Card variant="outlined" style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <AppText weight="700" style={{ flexShrink: 1 }}>{uiProviderName(item)}</AppText>
        {item.rank == null ? null : <AppText variant="small" color="textMuted">{uiJoin('#', uiCount(item.rank), ' ', 'of', ' ', uiCount(ranked))}</AppText>}
      </View>
      <BehaviourFacts row={item} sharedDecision={latest} />
      <PassThroughTrack plot={plot} percent={item.percent} />
    </Card></View>}
    ListFooterComponent={model[direction].length > 0 && direction === 'cut' && scope === 'bank' ? <ScreenContent><BankCutAnnouncements section={section} /></ScreenContent> : null}
    ListEmptyComponent={<ScreenContent>{direction === 'cut' && scope === 'bank' ? <BankCutAnnouncements section={section} /> : null}<AppText variant="small" color="textMuted">{uiLabel('Advertised rates')}{uiLabel(' · ')}{uiLabel(model.status === 'loading' ? 'Loading' : model.status === 'unavailable' ? 'Observations unavailable' : 'Insufficient history')}</AppText></ScreenContent>}
  /></Screen>;
}
