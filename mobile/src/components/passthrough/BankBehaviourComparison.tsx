import { type ObservedBehaviourWindow } from '../../data/observedBankBehaviour';
import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';
import type { SectionKey } from '../../types';
import type { BankBehaviour } from '../../data/bankBehaviourRanking';
import { buildCustomerBehaviourPanel, customerBehaviourPlot, selectBehaviourPlotPoint, type BehaviourDirection } from '../../data/customerBankBehaviour';
import { useTheme } from '../../theme/ThemeProvider';
import { uiCount, uiDate, uiJoin, uiLabel, uiNumber, uiProviderName } from '../../lib/uiCopy';
import { uiChartPercent } from '../../lib/chartUiCopy';
import { ChartText } from '../charts/ChartText';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { AppText, Button, Card } from '../ui';
import { BehaviourFacts } from './BankBehaviour';

export function BankBehaviourComparison({ rows, observed, providerCount, section, direction, status }: {
  rows: readonly BankBehaviour[]; observed: ObservedBehaviourWindow; providerCount: number; section: SectionKey;
  direction: BehaviourDirection; status: 'loading' | 'ready' | 'unavailable' | 'requirements';
}) {
  const theme = useTheme();
  const panel = useMemo(() => buildCustomerBehaviourPanel(rows, providerCount, section, direction), [rows, providerCount, section, direction]);
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const plot = useMemo(() => width >= 160 ? customerBehaviourPlot(panel, width) : null, [panel, width]);
  const selectedRow = rows.find(row => row.provider === selected);
  const selectedCluster = plot?.points.find(point => point.rows.some(row => row.provider === selected));
  const lenderRows = useMemo(() => [...rows].sort((a, b) => a.provider.localeCompare(b.provider)), [rows]);
  const heading = uiLabel(direction === 'hike' ? 'RBA rises' : 'RBA cuts');
  const colour = panel.helpful ? 'success' : 'danger';
  const axes = uiJoin(panel.helpful ? 'Faster response ↑' : 'Slower response ↑', ' · ',
    panel.helpful ? 'More passed on →' : 'Less passed on →');
  const signedLegend = uiJoin('Green = favourable move', ' · ', 'Red = adverse move', ' · ', 'Grey = no net move');

  return <Card variant="outlined" style={{ gap: 4, paddingVertical: 6 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
      <AppText weight="700" variant="h3" accessibilityRole="header">{heading}</AppText>
      <AppText weight="600" variant="small" color={colour}>{uiLabel(panel.helpful ? 'Favourable direction' : 'Adverse direction')}</AppText>
    </View>
    {status !== 'ready' ? <AppText variant="small" color="textMuted">{uiLabel(status === 'loading' ? 'Loading' : status === 'requirements' ? 'Saved match unverified' : 'Observations unavailable')}</AppText> :
      rows.length === 0 ? <><View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 8 }}>
        <AppText variant="small" color="textMuted">{uiLabel('Insufficient history')}</AppText>
        <AppText variant="small" color="textMuted">{uiJoin('Comparable coverage', ' ', uiCount(0), ' ', 'of', ' ', uiCount(providerCount))}</AppText>
      </View>{observed ? <ObservedMoves key={direction+':'+observed.decision+':'+observed.through} observed={observed} providerCount={providerCount} direction={direction} /> : null}</> : <>
        <AppText variant="small" color="textMuted">{uiJoin(panel.through ? 'Decision in progress' : '28-day window', ' · ', uiCount(panel.eligibleDates.length), ' ', 'Decisions', ' · ', uiDate(panel.eligibleDates[0]), panel.eligibleDates.length > 1 ? uiJoin(' · ', uiDate(panel.eligibleDates[panel.eligibleDates.length - 1])) : null, panel.through ? uiJoin(' · ', 'Through', ' ', uiDate(panel.through)) : null)}</AppText>
        {panel.comparable.length === 0 ? <><AppText color="textMuted" variant="small">{uiLabel('Insufficient history')}</AppText>{observed ? <ObservedMoves key={direction+':'+observed.decision+':'+observed.through} observed={observed} providerCount={providerCount} direction={direction} /> : null}</> : <>
          <AppText variant="tiny" color="textMuted" weight="600">{uiJoin('More favourable position', ' · ', axes)}</AppText>
          <View testID={'bank-behaviour-plot:' + direction} collapsable={false} onLayout={event => setWidth(event.nativeEvent.layout.width)}
            accessible accessibilityRole="image" accessibilityLabel={uiJoin(heading, ' · ', axes, ' · ', 'Full pass-through', ' ', uiChartPercent(100), ' · ', signedLegend, ' · ', 'Lenders', ' ', uiCount(panel.comparable.length), ' · ', 'Timing unknown', ' ', uiCount(panel.untimed))}
            style={{ height: 185, width: '100%' }}>
            {plot ? <Svg width={width} height={185} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}
              onPress={event => setSelected(current => selectBehaviourPlotPoint(plot, event.nativeEvent.locationX, event.nativeEvent.locationY, current))}>
              <Line x1={plot.left} x2={plot.right} y1={plot.top} y2={plot.top} stroke={theme.colors.border} />
              <Line x1={plot.left} x2={plot.right} y1={plot.bottom} y2={plot.bottom} stroke={theme.colors.border} />
              <Line x1={plot.left} x2={plot.right} y1={plot.rail} y2={plot.rail} stroke={theme.colors.border} strokeDasharray="3 3" />
              <Line x1={plot.zero} x2={plot.zero} y1={plot.top} y2={plot.rail} stroke={theme.colors.textFaint} />
              <Line x1={plot.full} x2={plot.full} y1={plot.top} y2={plot.rail} stroke={theme.colors.border} strokeDasharray="3 3" />
              <ChartText x={plot.full} y={169} fontSize={9} textAnchor={plot.full > width - 35 ? "end" : "middle"} fill={theme.colors.textMuted}>{uiChartPercent(100)}</ChartText>
              <ChartText x={2} y={plot.top + 4} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiCount(panel.helpful ? 0 : panel.windowDays), ' ', 'days')}</ChartText>
              <ChartText x={2} y={plot.bottom + 4} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiCount(panel.helpful ? panel.windowDays : 0), ' ', 'days')}</ChartText>
              <ChartText x={2} y={plot.rail + 4} fontSize={10} fill={theme.colors.textMuted}>{uiLabel('Unknown')}</ChartText>
              <ChartText x={plot.left} y={181} fontSize={10} fill={theme.colors.textMuted}>{uiChartPercent(panel.helpful ? panel.min : -panel.min)}</ChartText>
              <ChartText x={plot.right} y={181} fontSize={10} textAnchor="end" fill={theme.colors.textMuted}>{uiChartPercent(panel.helpful ? panel.max : -panel.max)}</ChartText>
              {plot.zero > plot.left + 28 && plot.zero < plot.right - 28 ?
                <ChartText x={plot.zero} y={181} fontSize={10} textAnchor="middle" fill={theme.colors.textMuted}>{uiChartPercent(0)}</ChartText> : null}
              {plot.points.map(point => {
                const active = point.rows.some(row => row.provider === selected);
                const fill = point.amount > 0 ? theme.colors.success : point.amount < 0 ? theme.colors.danger : theme.colors.textFaint;
                return <React.Fragment key={point.amount + ':' + point.delay}>
                  <Circle cx={point.x} cy={point.y} r={active ? 7 : point.rows.length > 1 ? 6 : 4} fill={fill}
                    opacity={active ? 1 : 0.72} stroke={active ? theme.colors.text : theme.colors.card} strokeWidth={active ? 2 : 1} pointerEvents="none" />
                  {point.rows.length > 1 && <ChartText x={point.x} y={point.y - 7} textAnchor="middle" fontSize={9} fill={theme.colors.text} pointerEvents="none">{uiCount(point.rows.length)}</ChartText>}
                </React.Fragment>;
              })}
            </Svg> : null}
          </View>
          <AppText variant="tiny" color="textMuted">{uiJoin('Timing unknown', ' ', uiCount(panel.untimed), ' · ', signedLegend)}</AppText>
        </>}
        <AppText variant="small" color="textMuted">{uiJoin('Coverage', ' ', uiCount(panel.comparable.length), ' ', 'of', ' ', uiCount(providerCount), ' · ', 'Limited', ' ', uiCount(panel.limited.length), ' · ', 'Missing observations', ' ', uiCount(panel.missing))}</AppText>
        <Button testID={'bank-behaviour-lenders:' + direction} variant="secondary" title={uiJoin(expanded ? 'Hide' : 'Show', ' ', 'Lenders')} accessibilityState={{ expanded }} onPress={() => setExpanded(value => !value)} />
        {expanded ? <View style={{ gap: 2 }}>
          {lenderRows.map(row => <Pressable key={row.provider} testID={'bank-behaviour-lender:' + direction + ':' + encodeURIComponent(row.provider)} accessibilityRole="button" accessibilityState={{ selected: row.provider === selected }}
            onPress={() => { setSelected(row.provider); setExpanded(false); }}
            style={{ minHeight: 48, minWidth: 48, justifyContent: 'center', paddingHorizontal: 8, borderBottomWidth: 1, borderColor: theme.colors.border }}>
            <AppText>{uiProviderName(row)}</AppText>
          </Pressable>)}
        </View> : null}
        {selectedRow ? <View testID={'bank-behaviour-facts:' + direction} collapsable={false} style={{ borderTopWidth: 1, borderColor: theme.colors.border, paddingTop: 8 }} accessibilityLiveRegion="polite">
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
            <AppText testID={'bank-behaviour-selected:' + direction} variant="h3" weight="700" style={{ flexShrink: 1 }}>{uiProviderName(selectedRow)}</AppText>
            <Button testID={'bank-behaviour-clear:' + direction} variant="secondary" title={uiLabel('Clear selection')} onPress={() => setSelected(null)} />
          </View>
          {selectedCluster && selectedCluster.rows.length > 1 ? <Button variant="secondary" title={uiJoin('Next bank', ' · ', uiCount(selectedCluster.rows.length), ' ', 'Lenders')} onPress={() => setSelected(current => selectedCluster.rows[(selectedCluster.rows.findIndex(row => row.provider === current) + 1) % selectedCluster.rows.length].provider)} /> : null}
          <BehaviourFacts row={selectedRow} section={section} direction={direction} />
          {!panel.comparable.includes(selectedRow) && <AppText variant="small" color="textMuted">{uiLabel('Limited')}</AppText>}
        </View> : null}
      </>}
  </Card>;
}

/** Show only explicit event records when complete comparable response history is absent. */
function ObservedMoves({ observed, providerCount, direction }: {
  observed: NonNullable<ObservedBehaviourWindow>; providerCount: number; direction: BehaviourDirection;
}) {
  const theme = useTheme();
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showEvidence, setShowEvidence] = useState(false);
  const max = Math.max(1,...observed.events.map(e=>Math.abs(e.benefit)));
  const points = useMemo(() => observed.events.map(e=>({e, x: 36+e.days/Math.max(1,observed.days)*Math.max(1,width-48), y: 76-e.benefit/max*61})), [observed,width,max]);
  const active=observed.events.find(e=>e.key===selected);
  return <View style={{gap:4, marginTop:8}}>
    <AppText weight="700" variant="small">{uiLabel('Recorded daily moves')}</AppText>
    <AppText color="textMuted" variant="small">{uiJoin('RBA decision',' · ',uiDate(observed.decision),' · ','Through',' ',uiDate(observed.through))}</AppText>
    <AppText color="textMuted" variant="tiny">{uiLabel('Incomplete history – not RBA pass-through')}</AppText>
    <AppText color="textMuted" variant="small">{uiJoin('Observed lenders',' ',uiCount(observed.providers),' / ',uiCount(providerCount),' · ','Recorded events',' ',uiCount(observed.events.length))}</AppText>
    {!observed.events.length ? <AppText color="textMuted" variant="small">{uiLabel('No verified movement records')}</AppText> : <>
      <AppText variant="tiny" color="textMuted">{uiJoin('Green = favourable move',' · ','Red = adverse move',' · ','Grey = zero average')}</AppText>
      <View testID={'bank-behaviour-observed-plot:'+direction} onLayout={e=>setWidth(e.nativeEvent.layout.width)} accessible accessibilityRole="image" accessibilityLabel={uiJoin('Recorded daily moves',' · ','Observed lenders',' ',uiCount(observed.providers),' · ','Recorded events',' ',uiCount(observed.events.length))} style={{height:172,width:'100%'}}>
        {width>=160 ? <Svg width={width} height={172} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS} onPress={event=>{
          const x=event.nativeEvent.locationX, y=event.nativeEvent.locationY;
          const hits=points.map(p=>({p,d:Math.hypot(p.x-x,p.y-y)})).filter(h=>h.d<=24).sort((a,b)=>a.d-b.d);
          if(hits.length)setSelected(current=>hits[(hits.findIndex(h=>h.p.e.key===current)+1)%hits.length].p.e.key);
        }}>
          <Line x1={36} x2={width-12} y1={76} y2={76} stroke={theme.colors.textFaint}/>
          <ChartText x={2} y={16} fontSize={10} fill={theme.colors.textMuted}>{uiJoin('+',uiNumber(max,1),' ','bps')}</ChartText>
          <ChartText x={2} y={80} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiNumber(0),' ','bps')}</ChartText>
          <ChartText x={2} y={141} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiNumber(-max,1),' ','bps')}</ChartText>
          <ChartText x={36} y={165} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiCount(0),' ','days')}</ChartText>
          <ChartText x={width-12} y={165} textAnchor="end" fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiCount(observed.days),' ','days')}</ChartText>
          {points.map(p=><Circle key={p.e.key} cx={p.x} cy={p.y} r={selected===p.e.key?7:4} fill={p.e.benefit>0?theme.colors.success:p.e.benefit<0?theme.colors.danger:theme.colors.textFaint} opacity={0.75} pointerEvents="none"/>)}
        </Svg>:null}
      </View>
      <AppText variant="tiny" color="textMuted">{uiLabel('Days after decision · average move of changed products')}</AppText>
      <Button testID={'bank-behaviour-observed-evidence:'+direction} title={uiLabel(showEvidence?'Hide evidence':'Show evidence')} variant="secondary" accessibilityState={{expanded:showEvidence}} onPress={()=>setShowEvidence(v=>!v)}/>
      {showEvidence ? <View style={{gap:2}}>{[...observed.events].sort((a,b)=>a.provider.localeCompare(b.provider)||a.date.localeCompare(b.date)).map(e=><Pressable key={e.key} testID={'bank-behaviour-event:'+direction+':'+encodeURIComponent(e.provider)+':'+e.date} accessibilityRole="button" accessibilityState={{selected:selected===e.key}} onPress={()=>{setSelected(e.key);setShowEvidence(false);}} style={{minHeight:48,justifyContent:'center',borderBottomWidth:1,borderColor:theme.colors.border}}>
        <AppText>{uiJoin(uiProviderName(e),' · ',uiDate(e.date))}</AppText>
      </Pressable>)}</View>:null}
      {active ? <View testID={'bank-behaviour-observed-facts:'+direction} accessibilityLiveRegion="polite" style={{gap:2}}>
        <AppText testID={'bank-behaviour-observed-selected:'+direction} weight="700">{uiProviderName(active)}</AppText>
        <AppText variant="small">{uiJoin(uiDate(active.date),' · ',uiNumber(active.avg_bps,1),' ','bps',' · ',uiCount(active.moved),' / ',uiCount(active.total),' ','Products')}</AppText>
        <Button title={uiLabel('Clear selection')} variant="secondary" onPress={()=>setSelected(null)}/>
      </View>:null}
    </>}
  </View>;
}
