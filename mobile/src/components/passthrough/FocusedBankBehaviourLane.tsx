import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Rect } from 'react-native-svg';
import type { SectionKey } from '../../types';
import type { BankBehaviour } from '../../data/bankBehaviourRanking';
import type { ObservedBehaviourWindow } from '../../data/observedBankBehaviour';
import { comparableBehaviourCoverage, customerBehaviourAmount, helpfulBehaviourDirection, type BehaviourDirection } from '../../data/customerBankBehaviour';
import { uiCount, uiDate, uiJoin, uiLabel, uiNumber, uiProviderName } from '../../lib/uiCopy';
import { uiChartPercent } from '../../lib/chartUiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { ChartText } from '../charts/ChartText';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { AppText, Button, Card } from '../ui';

type Props = {
  provider: string | null;
  comparisonProviders: readonly string[];
  saved: ReadonlySet<string>;
  section: SectionKey;
  direction: BehaviourDirection;
  rows: readonly BankBehaviour[];
  observed: ObservedBehaviourWindow;
  providerCount: number;
  sharedBpsMax: number; // max abs avg_bps over all verified observed events in both lanes, invariant across bank selection
  verifiedDecisionBps: number | null; // obtained from current hash-verified calendar, exact observed.decision equality only
  status: 'loading' | 'ready' | 'unavailable' | 'requirements';
};

export function FocusedBankBehaviourLane({provider,comparisonProviders,saved,section,direction,rows,observed,providerCount,sharedBpsMax,verifiedDecisionBps,status}: Props) {
  const theme = useTheme();
  const [width,setWidth] = useState(0);
  const [eventKey,setEventKey] = useState<string|null>(null);
  const [showEvidence,setShowEvidence] = useState(false);
  const heading = uiLabel(direction === 'hike' ? 'RBA rises' : 'RBA cuts');
  const helpful = helpfulBehaviourDirection(section) === direction;
  const comparableCount=rows.filter(comparableBehaviourCoverage).length;
  const row = provider ? rows.find(r => r.provider === provider && comparableBehaviourCoverage(r)) : undefined;
  const events = useMemo(() => provider && observed ? observed.events.filter(e => e.provider === provider).sort((a,b) => a.days-b.days || a.key.localeCompare(b.key)) : [], [provider,observed]);
  const selected = events.find(e => e.key === eventKey) ?? events[events.length-1];
  const tone = (amount:number) => amount > 0 ? 'success' : amount < 0 ? 'danger' : 'textFaint';
  const left=52, right=Math.max(left,width-12), top=9, mid=48, bottom=87;
  const x=(day:number)=>left+Math.max(0,Math.min(28,day))/28*(right-left);
  const y=(amount:number)=>mid-amount/Math.max(1,sharedBpsMax)*(mid-top); // amount is actual signed rate movement, not customer-benefit transform
  const valid = status === 'ready' && provider !== null;
  const amount = row ? customerBehaviourAmount(section,direction,row.percent) : null;
  const responseHorizon=row?.observedThrough?Math.max(0,Math.min(28,Math.round((Date.parse(row.observedThrough)-Date.parse(row.latestDecision))/86400000))):28;
  const chosenIndex=selected?events.findIndex(e=>e.key===selected.key):-1;
  const showComparison=status==='ready' && provider===null && comparisonProviders.length>0;
  // Latest verified daily event, not cumulative or complete RBA response.
  const latestByBank=useMemo(()=>{
    const m=new Map<string,NonNullable<ObservedBehaviourWindow>['events'][number]>();
    for(const e of observed?.events??[]){const prev=m.get(e.provider);if(!prev||e.days>prev.days)m.set(e.provider,e);}
    return m;
  },[observed]);
  const ratePp=(bps:number)=>uiJoin(bps>0?'+':'',uiNumber(bps/100,Number.isInteger(bps)?2:3),' ','pp');
  const customerToneLabel=(benefit:number)=>uiLabel(benefit>0
    ? section==='Mortgage'?'Better for borrowers':section==='Savings'?'Better for savers':'Better for depositors'
    : benefit<0
    ? section==='Mortgage'?'Worse for borrowers':section==='Savings'?'Worse for savers':'Worse for depositors'
    : 'Zero net');
  const dailyToneLabel=(benefit:number)=>benefit===0?uiLabel('Net 0 pp'):customerToneLabel(benefit);
  return <Card variant="outlined" style={{gap:4,paddingVertical:6}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:4}}>
      <AppText testID={'bank-behaviour-panel-heading:'+direction} variant="h3" weight="700" accessibilityRole="header">{heading}</AppText>
      {!row && observed?<AppText variant="tiny" color={helpful?'success':'danger'}>{uiJoin(uiDate(observed.decision),verifiedDecisionBps!==null && Number.isFinite(verifiedDecisionBps)?uiJoin(' · ',ratePp(verifiedDecisionBps)):null)}</AppText>:<AppText variant="tiny" weight="600" color={helpful?'success':'danger'}>{uiLabel(helpful?'Usually favourable':'Usually adverse')}</AppText>}
    </View>
    {!valid ? <>
      <AppText testID={'bank-behaviour-panel-evidence:'+direction} variant="small" color="textMuted">{status==='ready' && observed ? uiJoin('Observed moves',' · ',uiCount(observed.providers),' / ',uiCount(providerCount),' ','Lenders',' · ','Incomplete · not pass-through') : status==='ready' && comparableCount>0 ? uiJoin('Coverage',' ',uiCount(comparableCount),' / ',uiCount(providerCount),' ','Lenders') : uiLabel(status==='loading'?'Loading':status==='requirements'?'Saved match unverified':status==='ready'?'Insufficient history':'Observations unavailable')}</AppText>
      {showComparison?<View testID={'bank-behaviour-named-comparison:'+direction} collapsable={false} style={{gap:5}}>
        {observed?.events.length?<AppText variant="tiny" color="textMuted">{uiJoin('Latest daily move',' · ','Days after RBA decision')}</AppText>:null}
        {comparisonProviders.map((bank,index)=>{
          const e=latestByBank.get(bank);
          const value=e?uiJoin(ratePp(e.avg_bps),' · ','day',' ',uiCount(e.days)):uiLabel(observed?'No move captured':'Not observed');
          const accessibleValue=e?uiJoin('Latest daily move',' ',ratePp(e.avg_bps),' · ',uiCount(e.days),' ','days after RBA decision'):value;
          const facts=e?uiJoin(dailyToneLabel(e.benefit),' · ',uiCount(e.moved),' / ',uiCount(e.total),' ','Products'):null;
          const complete=rows.find(r=>r.provider===bank&&comparableBehaviourCoverage(r));
          const completeAmount=complete?customerBehaviourAmount(section,direction,complete.percent):null;
          // Separate percentage-of-RBA evidence, never on the daily pp scale.
          const comparable=complete&&completeAmount!==null?uiJoin(complete.observedThrough?'Passed on so far':'Median pass-through',' · ',
            uiChartPercent(complete.percent),' ','of RBA move',' · ',customerToneLabel(completeAmount),' · ',
            complete.days===null||complete.percent<=0?uiLabel('Timing unknown'):uiJoin(uiNumber(complete.days,1),' ','days'),' · ',
            complete.observedThrough?uiJoin('Through',' ',uiDate(complete.observedThrough)):
              complete.decisionDates.length===1?uiDate(complete.latestDecision):uiJoin(uiCount(complete.decisionDates.length),' ','Decisions')):null;
          const named=uiProviderName({provider:bank});
          const bar=e?Math.min(50,Math.abs(e.avg_bps)/Math.max(1,sharedBpsMax)*50):0;
          return <View key={bank} collapsable={false} accessible accessibilityRole="image"
            testID={'bank-behaviour-compare-row:'+direction+':'+index}
            accessibilityLabel={uiJoin(named,saved.has(bank)?uiJoin(' · ','Saved'):null,' · ',accessibleValue,section==='TD'?uiJoin(' · ','New accounts / Rollovers'):null,facts?uiJoin(' · ',facts):null,comparable?uiJoin(' · ',comparable):null)}
            style={{gap:2,paddingBottom:3,borderBottomWidth:1,borderColor:theme.colors.border}}>
            <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:4}}>
              <AppText variant="small" weight="600" style={{flex:1}} numberOfLines={2}>{uiJoin(named,saved.has(bank)?uiJoin(' · ','Saved'):null)}</AppText>
              <AppText variant="small" weight="700" color={e?tone(e.benefit):'textMuted'}>{value}</AppText>
            </View>
            {e?<><Svg width="100%" height={8} viewBox="0 0 100 8" preserveAspectRatio="none" {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
              <Rect x={0} y={2} width={100} height={4} fill={theme.colors.border}/>
              <Line x1={50} x2={50} y1={0} y2={8} stroke={theme.colors.textFaint} strokeWidth={0.5}/>
              {e.avg_bps===0?<Circle cx={50} cy={4} r={2} fill={theme.colors.textFaint}/>:
                <Rect x={e.avg_bps<0?50-bar:50} y={1} width={bar} height={6} fill={theme.colors[tone(e.benefit)]}/>}
            </Svg><AppText variant="tiny" color="textMuted">{facts}</AppText></>:null}
            {comparable&&completeAmount!==null?<AppText variant="tiny" color={tone(completeAmount)}>{comparable}</AppText>:null}
          </View>;
        })}
      </View>:null}
    </>
      : row && amount !== null ?
        <View collapsable={false} style={{gap:4}}>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
            <AppText variant="h3" color={tone(amount)} weight="700">{uiJoin(uiChartPercent(row.percent),' ','of RBA move')}</AppText>
            <AppText variant="small" weight="600">{row.days===null || row.percent<=0?uiLabel('Unknown'):uiJoin(uiNumber(row.days,1),' ','days')}</AppText>
          </View>
          <View testID={'bank-behaviour-plot:'+direction} collapsable={false} onLayout={e=>setWidth(e.nativeEvent.layout.width)} style={{height:44,width:'100%'}} accessibilityRole="image" accessible accessibilityLabel={uiJoin(heading,' · ',uiCount(row.decisionDates.length),' ','Decisions',' · ',row.observedThrough?uiJoin('Through',' ',uiDate(row.observedThrough),' · '):null,row.days===null || row.percent<=0?uiLabel('Timing unknown'):uiJoin(uiNumber(row.days,1),' ','days'))}>
            {width>=160?<Svg width={width} height={44} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
              <Line x1={left} x2={x(responseHorizon)} y1={19} y2={19} stroke={theme.colors.border} strokeWidth={2}/>
              {responseHorizon<28?<Line x1={x(responseHorizon)} x2={right} y1={19} y2={19} stroke={theme.colors.border} strokeDasharray="3 3"/>:null}
              {row.days!==null&&row.percent>0&&row.days<=responseHorizon?<Circle cx={x(row.days)} cy={19} r={5} fill={theme.colors[tone(amount)]} />:null}
              <ChartText x={left} y={39} fontSize={10} fill={theme.colors.textMuted}>{uiJoin(uiCount(0),' ','days')}</ChartText>
              <ChartText x={right} y={39} fontSize={10} fill={theme.colors.textMuted} textAnchor="end">{uiJoin(uiCount(28),' ','days')}</ChartText>
            </Svg>:null}
          </View>
          <AppText testID={'bank-behaviour-panel-evidence:'+direction} variant="tiny" color="textMuted">{uiJoin(row.observedThrough?'Passed on so far':'Median pass-through',' · ',customerToneLabel(amount),' · ',row.observedThrough?uiJoin('Through',' ',uiDate(row.observedThrough)):row.decisionDates.length===1?uiDate(row.latestDecision):uiJoin(uiCount(row.decisionDates.length),' ','Decisions'),' · ','Coverage',' ',uiCount(row.decisionDates.length),' / ',uiCount(row.eligibleDecisionDates.length))}</AppText>
        </View>
      : events.length && selected && observed ?
        <>
          <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:4}}>
            <AppText testID={'bank-behaviour-observed-amount:'+direction} variant="h3" weight="700" color={tone(selected.benefit)}>{ratePp(selected.avg_bps)}</AppText>
            <AppText variant="small">{uiJoin(uiDate(selected.date),' · ',uiCount(selected.days),' ','days')}</AppText>
          </View>
          <View testID={'bank-behaviour-observed-facts:'+direction} collapsable={false} style={{flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:4}} accessibilityLiveRegion="polite">
            <AppText testID={'bank-behaviour-observed-selected:'+direction} variant="tiny" color="textMuted">{uiProviderName({provider:selected.provider})}</AppText>
            <AppText variant="tiny" color="textMuted">{uiJoin(dailyToneLabel(selected.benefit),' · ',uiCount(selected.moved),' / ',uiCount(selected.total),' ','Products')}</AppText>
          </View>
          <View testID={'bank-behaviour-observed-plot:'+direction} collapsable={false} onLayout={e=>setWidth(e.nativeEvent.layout.width)}
            accessible accessibilityRole="image" accessibilityLabel={uiJoin(heading,' · ',uiProviderName({provider:selected.provider}), ' · ','Recorded events',' ',uiCount(events.length))}
            style={{height:108,width:'100%'}}>
            {width>=160?<Svg width={width} height={108} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS} onPress={e=>{
              const {locationX,locationY}=e.nativeEvent;
              const hits=events.map(event=>({event,d:Math.hypot(x(event.days)-locationX,y(event.avg_bps)-locationY)})).filter(hit=>hit.d<=24).sort((a,b)=>a.d-b.d);
              if(hits.length) setEventKey(hits[0].event.key);
            }}>
              <Rect x={left} y={top} width={right-left} height={mid-top} fill={theme.colors[section==='Mortgage'?'danger':'success']} opacity={0.08} pointerEvents="none"/>
              <Rect x={left} y={mid} width={right-left} height={bottom-mid} fill={theme.colors[section==='Mortgage'?'success':'danger']} opacity={0.08} pointerEvents="none"/>
              <Rect x={x(observed.days)} y={top} width={Math.max(0,right-x(observed.days))} height={bottom-top} fill={theme.colors.card} opacity={0.92} pointerEvents="none"/>
              <Line x1={left} x2={x(observed.days)} y1={mid} y2={mid} stroke={theme.colors.textFaint}/>
              <Line x1={x(observed.days)} x2={right} y1={mid} y2={mid} stroke={theme.colors.border} strokeDasharray="3 3"/>
              {/* Focused plot contains only the named bank's own observed events. */}
              {events.map(event=><React.Fragment key={event.key}>
                <Line x1={x(event.days)} x2={x(event.days)} y1={mid} y2={y(event.avg_bps)} stroke={theme.colors[tone(event.benefit)]} strokeWidth={event.key===selected.key?3:1} pointerEvents="none"/>
                <Circle cx={x(event.days)} cy={y(event.avg_bps)} r={event.key===selected.key?5:3} fill={theme.colors[tone(event.benefit)]} pointerEvents="none"/>
              </React.Fragment>)}
              <ChartText x={left} y={104} fill={theme.colors.textMuted} fontSize={10}>{uiJoin(uiCount(0),' ','days')}</ChartText>
              <ChartText x={right} y={104} fill={theme.colors.textMuted} fontSize={10} textAnchor="end">{uiJoin(uiCount(28),' ','days')}</ChartText>
              <ChartText x={2} y={top+6} fill={theme.colors.textMuted} fontSize={9}>{ratePp(sharedBpsMax)}</ChartText>
              <ChartText x={2} y={mid+3} fill={theme.colors.textMuted} fontSize={9}>{uiNumber(0)}</ChartText>
              <ChartText x={2} y={bottom} fill={theme.colors.textMuted} fontSize={9}>{ratePp(-sharedBpsMax)}</ChartText>
            </Svg>:null}
          </View>
          <AppText variant="tiny" color="textMuted" style={{textAlign:'center'}}>{uiLabel('Days after decision')}</AppText>
          <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:4}}>
            <AppText testID={'bank-behaviour-panel-evidence:'+direction} variant="tiny" color="textMuted" style={{flexShrink:1}}>{uiJoin('Observed moves',' · ',uiCount(observed.providers),' / ',uiCount(providerCount),' ','Lenders')}</AppText>
            <AppText testID={'bank-behaviour-observed-status:'+direction} variant="tiny" color="textMuted">{uiLabel('Incomplete · not pass-through')}</AppText>
          </View>
          {events.length>1?<View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <Button testID={'bank-behaviour-event-previous:'+direction} title={uiLabel('Previous')} variant="ghost" disabled={chosenIndex<=0} onPress={()=>{if(chosenIndex>0)setEventKey(events[chosenIndex-1].key);}}/>
            <Button testID={'bank-behaviour-event-next:'+direction} title={uiLabel('Next')} variant="ghost" disabled={chosenIndex>=events.length-1} onPress={()=>{if(chosenIndex>=0&&chosenIndex+1<events.length)setEventKey(events[chosenIndex+1].key);}}/>
          </View>:null}
          <Button testID={'bank-behaviour-observed-evidence:'+direction} title={uiLabel(showEvidence?'Hide evidence':'Show evidence')} variant="ghost" accessibilityState={{expanded:showEvidence}} onPress={()=>setShowEvidence(v=>!v)}/>
          {showEvidence?<View style={{gap:4}}>{events.map(event=><Button key={event.key} testID={'bank-behaviour-event:'+direction+':'+encodeURIComponent(event.provider)+':'+event.date} variant="ghost" title={uiJoin(uiDate(event.date),' · ',ratePp(event.avg_bps),' · ',uiCount(event.moved),' / ',uiCount(event.total),' ','Products')} onPress={()=>{setEventKey(event.key);setShowEvidence(false);}}/>)}</View>:null}
        </>
      : <View collapsable={false} style={{minHeight:42,justifyContent:'center',borderTopWidth:1,borderColor:theme.colors.border}}>
          <AppText testID={'bank-behaviour-panel-evidence:'+direction} color="textMuted" variant="small">{uiLabel('Insufficient history')}</AppText>
        </View>}
  </Card>;
}
