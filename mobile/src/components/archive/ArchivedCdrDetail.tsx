import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Rect } from 'react-native-svg';
import { archiveRateSpans, archivedCdrDay, runBackedArchiveSegments, type ArchivedBrowseProduct, type ArchivedCdrPoint } from '../../data/archive/archivedCdrProductHistory';
import { uiCount, uiDate, uiJoin, uiLabel, uiMoney, uiPublishedText, uiRate, type UiLabel } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText, Card, Row } from '../ui';

const period = (r: { start: string; end: string }) => r.start===r.end ? uiDate(r.start) : uiJoin(uiDate(r.start),' – ',uiDate(r.end));
const componentLabel = (kind: string): UiLabel => kind==='base' ? 'Base rate' : 'Conditional bonus component';
const statusLabel = (evidence: string): UiLabel => evidence==='run_corroborated' ? 'Run-corroborated' : 'HTTP receipt only';

// The overview is a coverage timeline, not a rate trace. Day cells are discrete,
// so both audited endpoints are included and missing dates remain empty.
const ARCHIVE_VIEW_WIDTH = 300, ARCHIVE_VIEW_HEIGHT = 140;
const ARCHIVE_PLOT_LEFT = 20, ARCHIVE_PLOT_WIDTH = 260;
const ARCHIVE_MARKER_RADIUS = 3, ARCHIVE_MARKER_STROKE = 1.5;

export function archiveCoverageGeometry(entry: ArchivedBrowseProduct) {
  const c=entry.coverage,start=archivedCdrDay(c.start)!,end=archivedCdrDay(c.end)!;
  const dayWidth=ARCHIVE_PLOT_WIDTH/(end-start+1);
  const lane=(range:{start:string;end:string})=>({
    x:ARCHIVE_PLOT_LEFT+(archivedCdrDay(range.start)!-start)*dayWidth,
    width:(archivedCdrDay(range.end)!-archivedCdrDay(range.start)!+1)*dayWidth,
  });
  return {dayWidth,run:c.runRanges.map(lane),http:lane(c.httpRange)};
}

// Separate evidence panels share the y scale; each x domain is its explicitly
// labelled observed interval. Raw HTTP-only markers are never line endpoints.
export function archiveEvidencePanelGeometry(entry: ArchivedBrowseProduct, evidence: ArchivedCdrPoint['evidence'], range: {start:string;end:string}) {
  const p=entry.product;
  const start=archivedCdrDay(range.start)!,end=archivedCdrDay(range.end)!;
  const x=(date:string)=>start===end?ARCHIVE_PLOT_LEFT+ARCHIVE_PLOT_WIDTH/2:ARCHIVE_PLOT_LEFT+ARCHIVE_PLOT_WIDTH*(archivedCdrDay(date)!-start)/(end-start);
  const inRange=(point:ArchivedCdrPoint)=>point.date>=range.start&&point.date<=range.end;
  const maxRate=Math.max(1,Math.ceil(Math.max(...p.series.flatMap(s=>s.points.map(pt=>Number(pt.ratePercent))))));
  const y=(rate:string)=>128-Number(rate)/maxRate*116;
  const series=p.series.map(s=>({
    kind:s.kind,
    markers:s.points.filter(pt=>pt.evidence===evidence&&inRange(pt)).map(pt=>({date:pt.date,ratePercent:pt.ratePercent,evidence:pt.evidence,x:x(pt.date),y:y(pt.ratePercent)})),
    edges:evidence==='run_corroborated'?runBackedArchiveSegments(s.points.filter(inRange)).flatMap(segment=>segment.slice(1).map((pt,j)=>({
      from:segment[j].date,to:pt.date,x1:x(segment[j].date),x2:x(pt.date),y1:y(segment[j].ratePercent),y2:y(pt.ratePercent),
    }))):[],
  }));
  return {range,maxRate,series,markerRadius:ARCHIVE_MARKER_RADIUS,markerStroke:ARCHIVE_MARKER_STROKE};
}

function ArchiveCoverageTimeline({entry}:{entry:ArchivedBrowseProduct}) {
  const theme=useTheme(),c=entry.coverage,g=archiveCoverageGeometry(entry);
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{gap:4}} testID="archived-coverage-timeline">
    <Row style={{justifyContent:'space-between',flexWrap:'wrap'}}>
      <AppText color="textMuted" variant="small">{uiDate(c.start)}</AppText>
      <AppText color="textMuted" variant="small">{uiDate(c.end)}</AppText>
    </Row>
    <AppText color="textMuted" variant="small">{uiLabel('Run-corroborated')}</AppText>
    <Svg width="100%" height={20} viewBox="0 0 300 20" accessible={false}>
      <Line x1={20} x2={280} y1={10} y2={10} stroke={theme.colors.border} strokeWidth={1}/>
      {g.run.map(lane=><Rect key={lane.x} x={lane.x} y={5} width={lane.width} height={10} fill={theme.colors.primary}/>)}
    </Svg>
    <AppText color="textMuted" variant="small">{uiLabel('HTTP receipt only')}</AppText>
    <Svg width="100%" height={20} viewBox="0 0 300 20" accessible={false}>
      <Line x1={20} x2={280} y1={10} y2={10} stroke={theme.colors.border} strokeWidth={1}/>
      <Rect x={g.http.x} y={5} width={g.http.width} height={10} fill="none" stroke={theme.colors.primary} strokeWidth={1.5}/>
    </Svg>
  </View>;
}

function ArchiveEvidencePanel({entry,evidence,range}:{entry:ArchivedBrowseProduct;evidence:ArchivedCdrPoint['evidence'];range:{start:string;end:string}}) {
  const theme=useTheme(),g=archiveEvidencePanelGeometry(entry,evidence,range);
  const colour=(kind:string)=>kind==='base'?theme.colors.primary:theme.colors.warning;
  return <View style={{gap:4}} testID={evidence==='run_corroborated'?(range.start===range.end?'archive-run-panel-'+range.start:'archive-run-panel'):'archive-http-panel'}>
    <AppText weight="700">{uiLabel(statusLabel(evidence))}</AppText>
    <AppText color="textMuted" variant="small">{period(g.range)}</AppText>
    <AppText color="textMuted" variant="small">{uiLabel(evidence==='run_corroborated'?'Filled markers: run-corroborated':'Hollow markers: HTTP receipt only')}</AppText>
    <AppText color="textMuted" variant="small">{uiJoin('Chart scale',': ',uiRate(0),' – ',uiRate(g.maxRate/100))}</AppText>
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height={ARCHIVE_VIEW_HEIGHT} viewBox={`0 0 ${ARCHIVE_VIEW_WIDTH} ${ARCHIVE_VIEW_HEIGHT}`} accessible={false}>
        <Line x1={20} x2={280} y1={128} y2={128} stroke={theme.colors.border} strokeWidth={1}/>
        {g.series.map(s=><React.Fragment key={s.kind}>
          {s.edges.map(edge=>
            <Line key={edge.from+':'+edge.to} x1={edge.x1} x2={edge.x2} y1={edge.y1} y2={edge.y2}
              stroke={colour(s.kind)} strokeWidth={1.5} strokeDasharray={s.kind==='conditional_bonus'?[4,3]:undefined}/>)}
          {s.markers.map(pt=><Circle key={pt.date} cx={pt.x} cy={pt.y} r={g.markerRadius}
            fill={pt.evidence==='direct_http_only'?'none':colour(s.kind)} stroke={colour(s.kind)} strokeWidth={g.markerStroke}/>)}
        </React.Fragment>)}
      </Svg>
    </View>
  </View>;
}

export function ArchiveCoverageFacts({ entry }: { entry: ArchivedBrowseProduct }) {
  const c=entry.coverage;
  return <View style={{gap:8}}>
    <AppText color="textMuted">{uiJoin('Audited period',': ',period(c))}</AppText>
    <AppText>{uiJoin('Observed days',': ',uiCount(c.observedDays),' / ',uiCount(c.totalDays))}</AppText>
    <AppText>{uiJoin('Run-corroborated',': ',uiCount(c.runPoints),' ','Observations',' · ',uiCount(c.runDays),' ','Days')}</AppText>
    {c.runRanges.map(r=><AppText key={r.start} color="textMuted">{period(r)}</AppText>)}
    <AppText>{uiJoin('HTTP receipt only',': ',uiCount(c.httpPoints),' ','Observations',' · ',uiCount(c.httpDays),' ','Days')}</AppText>
    <AppText color="textMuted">{period(c.httpRange)}</AppText>
    <AppText>{uiJoin('No source evidence',': ',uiCount(c.missingDays),' ','Days')}</AppText>
    {c.missingRanges.map(r=><AppText key={r.start} color="textMuted">{period(r)}</AppText>)}
  </View>;
}

export function ArchivedCdrDetail({ entry }: { entry: ArchivedBrowseProduct }) {
  const theme=useTheme(),p=entry.product;
  const colour=(kind:string)=>kind==='base'?theme.colors.primary:theme.colors.warning;
  return <View style={{gap:20}} testID="archived-cdr-detail">
    <AppText variant="h1" weight="700">{uiPublishedText(entry.name)??uiLabel('Unknown')}</AppText>
    <AppText color="textMuted">{uiJoin('Historical source only',' · ','AUD',' · ','Not a current offer')}</AppText>
    <Card variant="outlined" style={{gap:8}}>
      <AppText weight="700">{uiLabel('Archived coverage')}</AppText>
      <ArchiveCoverageFacts entry={entry}/>
      <ArchiveCoverageTimeline entry={entry}/>
    </Card>
    <Card variant="outlined" style={{gap:12}}>
      <AppText weight="700">{uiLabel('Archived CDR observations')}</AppText>
      {entry.coverage.runRanges.map(range=><ArchiveEvidencePanel key={range.start} entry={entry} evidence="run_corroborated" range={range}/>)}
      <ArchiveEvidencePanel entry={entry} evidence="direct_http_only" range={entry.coverage.httpRange}/>
      {p.series.map(s=><View key={s.kind} style={{gap:6}}>
        <AppText weight="700" style={{color:colour(s.kind)}}>{uiLabel(componentLabel(s.kind))}</AppText>
        {archiveRateSpans(s.points).map(span=><View key={span.start} style={{gap:2}}>
          <AppText>{uiJoin(uiRate(Number(span.ratePercent)/100),' · ',period(span))}</AppText>
          <AppText variant="small" color="textMuted">{uiLabel(statusLabel(span.evidence))}</AppText>
        </View>)}
        <AppText color="textMuted">{uiLabel('No source rate tier')}</AppText>
        <AppText color="textMuted">{uiJoin('Daily calculation',' · ','Monthly application')}</AppText>
        {s.kind==='conditional_bonus'?<View style={{gap:2}}>
          <AppText>{uiJoin('Monthly balance growth required',': ',uiMoney(Number(s.condition.requiredIncreaseAud)))}</AppText>
          <AppText color="textMuted">{uiLabel('Compare month-end with month-start balance')}</AppText>
          <AppText color="textMuted">{uiLabel('Exclude interest credited that month')}</AppText>
        </View>:null}
      </View>)}
      <AppText color="textMuted">{uiLabel('Rates shown separately')}</AppText>
    </Card>
    <Card variant="outlined" style={{gap:8}}>
      <AppText weight="700">{uiLabel('Material terms')}</AppText>
      <AppText>{uiJoin('Maximum balance',': ',uiMoney(Number(p.maximumBalanceAud)))}</AppText>
      <AppText color="textMuted">{uiLabel('Historical source only')}</AppText>
      <AppText>{uiLabel('Fee evidence conflict')}</AppText>
      <AppText>{uiLabel('Source eligibility not verified')}</AppText>
      <AppText color="textMuted">{uiLabel('Source: HSBC public CDR product data')}</AppText>
    </Card>
  </View>;
}
