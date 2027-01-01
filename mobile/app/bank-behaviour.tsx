import React, { useMemo, useRef, useState } from 'react';
import { View, type ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScrollView } from '../src/components/Screen';
import { AppText, Button } from '../src/components/ui';
import { SegmentedControl } from '../src/components/controls';
import { BankCutAnnouncements } from '../src/components/passthrough/BankCutAnnouncements';
import { FocusedBankBehaviourLane } from '../src/components/passthrough/FocusedBankBehaviourLane';
import { BankPickerSheet } from '../src/components/passthrough/BankPickerSheet';
import { useBankBehaviour } from '../src/components/passthrough/BankBehaviour';
import { comparableBehaviourCoverage, type BehaviourDirection } from '../src/data/customerBankBehaviour';
import { sectionSegmentOptions } from '../src/data/interests';
import { useStore } from '../src/data/store';
import { scalarRouteParam } from '../src/lib/nav';
import { usePerformanceAuditSurface } from '../src/hooks/usePerformanceAuditReadiness';
import { isSectionKey } from '../src/lib/sectionKey';
import { isBigFourProvider } from '../src/data/bankGroups';
import { uiCount, uiJoin, uiLabel, uiProviderName } from '../src/lib/uiCopy';

export default function BankBehaviourScreen() {
  const requested = scalarRouteParam(useLocalSearchParams<{ section?: string }>().section);
  const active = useStore(s => s.activeSection);
  const [section, setSection] = useState(isSectionKey(requested) ? requested : active);
  const model = useBankBehaviour(section);
  const [chosenBank, setChosenBank] = useState<string|null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [moreBanks, setMoreBanks] = useState(false);
  const verifiedCore = useStore(s => {
    const {source,core,coreIntegrity,manifest}=s;
    return source==='remote' && core && manifest && coreIntegrity?.core===core &&
      coreIntegrity.coreSha256===manifest.files.core.sha256 && coreIntegrity.runDate===core.run_date &&
      core.run_date===manifest.run_date ? core : null;
  });
  const savedRates=useStore(s=>s.savedRates);
  const calendar=useStore(s=>s.rbaCalendar);
  const calendarCurrent=useStore(s=>Boolean(s.rbaCalendarSha && s.rbaCalendarSha===s.manifest?.files.rba_calendar?.sha256));
  const candidates=useMemo(()=>{
    if(model.status!=='ready'||model.requirements)return [];
    return Array.from(new Set([
      ...(verifiedCore?.sections[section]?.rates??[]).map(r=>r.provider),
      ...model.hike.map(r=>r.provider),...model.cut.map(r=>r.provider),
      ...(model.observed.hike?.events??[]).map(e=>e.provider),
      ...(model.observed.cut?.events??[]).map(e=>e.provider),
    ])).sort((a,b)=>a.localeCompare(b));
  },[model,verifiedCore,section]);
  const saved=useMemo(()=>{
    const refs=new Set(savedRates.map(r=>r.productKey));
    return new Set((verifiedCore?.sections[section]?.rates??[]).filter(r=>refs.has(r.product_key)).map(r=>r.provider));
  },[savedRates,verifiedCore,section]);
  // Named comparison is the default, including saved banks first.
  const selectedProvider=chosenBank && candidates.includes(chosenBank)?chosenBank:null;
  const comparisonRoster=useMemo(()=>{
    const evidence=new Set([...(model.observed.hike?.events??[]),...(model.observed.cut?.events??[]),
      ...model.hike.filter(comparableBehaviourCoverage),...model.cut.filter(comparableBehaviourCoverage)].map(e=>e.provider));
    // Group by evidence availability, never by rate/magnitude/speed.
    const order=(a:string,b:string)=>Number(evidence.has(b))-Number(evidence.has(a)) ||
      Number(isBigFourProvider(b))-Number(isBigFourProvider(a)) || a.localeCompare(b);
    const own=candidates.filter(p=>saved.has(p)).sort(order), others=candidates.filter(p=>!saved.has(p)).sort(order);
    // Initial three stay a prefix on expansion; reserve one peer if possible.
    const ownCount=others.length?Math.min(own.length,2):Math.min(own.length,3);
    const primary=[...own.slice(0,ownCount),...others.slice(0,3-ownCount)];
    return [...primary,...own.filter(p=>!primary.includes(p)),...others.filter(p=>!primary.includes(p))];
  },[candidates,saved,model.observed.hike,model.observed.cut,model.hike,model.cut]);
  const comparisonProviders=useMemo(()=>comparisonRoster.slice(0,moreBanks?6:3),[comparisonRoster,moreBanks]);
  const displayDirections=['hike','cut'] as const;
  const globalBpsMax=Math.max(1,...(model.observed.hike?.events??[]).map(e=>Math.abs(e.avg_bps)),...(model.observed.cut?.events??[]).map(e=>Math.abs(e.avg_bps)));
  const observedRevision = [model.observed.hike?.events.length ?? 'unknown',model.observed.cut?.events.length ?? 'unknown'].join(':');
  const layoutKey = [section, displayDirections[0], model.status, model.requirements,observedRevision,selectedProvider,JSON.stringify(comparisonProviders)].join(':');
  // Each actual layout owns its offsets. Late onLayout callbacks can only write
  // into their old object, never the current order or restored requirement view.
  const layout = useMemo(() => ({ offsets: {} as Partial<Record<BehaviourDirection, number>> }), [layoutKey]);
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
    : [edition, section, auditDirection, model.status, model.hike.length, model.cut.length, observedRevision, model.currentMatches, selectedProvider, JSON.stringify(comparisonProviders)].join(':');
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
    <SegmentedControl value={section} onChange={next => { setSection(next); setChosenBank(null); setMoreBanks(false); setPickerOpen(false); setAuditSelection(null); scroll.current?.scrollTo({ y: 0, animated: false }); }} options={sectionSegmentOptions()} />
    {!model.requirements && candidates.length ? <View style={{gap:4}}>
      <View style={{flexDirection:'row',alignItems:'center',gap:4}}>
        <View style={{flex:1}}><Button testID="bank-behaviour-bank-picker" variant="secondary" icon="chevron-down" title={selectedProvider?uiProviderName({provider:selectedProvider}):uiLabel('Choose bank')} onPress={()=>setPickerOpen(true)} /></View>
        {selectedProvider?<Button testID="bank-behaviour-compare-banks" variant="ghost" title={uiLabel('Compare banks')} onPress={()=>{setChosenBank(null);setAuditSelection(null);scroll.current?.scrollTo({y:0,animated:false});}}/>
          :comparisonRoster.length>3?<Button testID="bank-behaviour-more-banks" variant="ghost" title={uiLabel(moreBanks?'Show less':'Show more')} onPress={()=>{setMoreBanks(v=>!v);setAuditSelection(null);scroll.current?.scrollTo({y:0,animated:false});}}/>:null}
      </View>
      <AppText variant="tiny" color="textMuted">{uiJoin('Advertised rates',' · ','Eligibility unverified',section==='TD'?uiJoin(' · ','New accounts',' / ','Rollovers'):null)}</AppText>
      {!selectedProvider?<AppText variant="tiny" color="textMuted">{uiJoin('Showing',' ',uiCount(comparisonProviders.length),' / ',uiCount(comparisonRoster.length),' ','banks',' · ',saved.size?'Saved first':null,saved.size?' · ':null,'Evidence first',' · ','Major banks first',' · ','Alphabetical')}</AppText>:null}
      <BankPickerSheet visible={pickerOpen} providers={candidates} selected={selectedProvider??''} saved={saved}
        onSelect={provider=>{ setChosenBank(provider); setAuditSelection(null); scroll.current?.scrollTo({y:0,animated:false}); }}
        onClose={()=>setPickerOpen(false)}/>
    </View>:section==='TD'?<AppText variant="tiny" color="textMuted">{uiLabel('New accounts / Rollovers')}</AppText>:null}
    {model.requirements ? <AppText key={matchMeasurement.revision} onLayout={e => {
      if (e.nativeEvent.layout.height > 0 && e.nativeEvent.layout.width > 0) setMeasuredMatch(matchMeasurement);
      else setMeasuredMatch(previous => previous === matchMeasurement ? null : previous);
    }} testID={model.currentMatches === null ? "bank-behaviour-current-matches-unverified" : "bank-behaviour-current-matches"} variant="small" color="textMuted">{uiJoin('Matching products', ' · ', model.currentMatches === null ? uiLabel('Unverified') : uiCount(model.currentMatches))}</AppText> : null}
    {displayDirections.map(direction => <View key={layoutKey + ':' + direction} onLayout={event => {
      layout.offsets[direction] = event.nativeEvent.layout.y;
    }}>
      <FocusedBankBehaviourLane provider={selectedProvider} comparisonProviders={comparisonProviders} saved={saved} rows={model[direction]} observed={model.observed[direction]} providerCount={model.providerCount} section={section} direction={direction}
        status={model.status} sharedBpsMax={globalBpsMax} verifiedDecisionBps={calendarCurrent && model.observed[direction]
          ? calendar?.decisions.find(d=>d.date===model.observed[direction]?.decision && d.outcome===direction)?.delta_bps??null : null} />
    </View>)}
    {!model.requirements ? <BankCutAnnouncements key={section} section={section} collapsedByDefault /> : null}
  </ScreenScrollView></Screen>;
}
