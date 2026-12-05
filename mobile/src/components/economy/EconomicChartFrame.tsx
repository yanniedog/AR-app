import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';
import { ChartText as SvgText } from '../charts/ChartText';

import type { EconomicPoint } from '../../data/economicOutlook';
import { economicPointAtOrBefore } from '../../data/economicModels';
import { parseYmd } from '../../data/bankHistoryTransform';
import { uiDate, uiJoin, uiLabel, type UiCopy } from '../../lib/uiCopy';
import { uiChartPercent } from '../../lib/chartUiCopy';
import { buildLinePath } from '../../lib/chartSvgPaths';
import { hasFiniteChartDate, hasPositiveChartLayout, type ChartRenderEvidence } from '../../lib/chartRenderEvidence';
import { withAlpha } from '../../theme/colors';
import { useTheme } from '../../theme/ThemeProvider';
import { ChartSliceControls, useChartScrub } from '../charts/ChartSliceControls';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { AppText, Row } from '../ui';

export interface EconomicChartSeries {
  id: string;
  label: UiCopy;
  points: EconomicPoint[];
  color: string;
  dashed?: boolean;
  stepped?: boolean;
}

export interface EconomicChartFrameProps {
  series: EconomicChartSeries[];
  targetBand?: [number, number];
  targetBandLabel?: UiCopy;
  height?: number;
  holdDates?: string[];
  holdSeriesId?: string;
  selectionStep?: number;
  auditRevision?: string;
  onGraphicReady?: (evidence: ChartRenderEvidence) => void;
}

function validTime(date: string): number {
  const value = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(value) ? value : 0;
}

function nearestIndex(values: number[], target: number): number {
  if (!values.length) return 0;
  let best = 0;
  let distance = Math.abs(values[0] - target);
  for (let index = 1; index < values.length; index += 1) {
    const nextDistance = Math.abs(values[index] - target);
    if (nextDistance < distance) {
      best = index;
      distance = nextDistance;
    }
  }
  return best;
}

export function holdDatesWithinSeriesWindow(
  points: EconomicPoint[],
  holdDates: string[] | undefined,
  domainEndDate?: string,
): string[] {
  const times = points.map((point) => parseYmd(point.date)).filter((value) => value != null);
  if (!times.length) return [];
  const first = Math.min(...times);
  const last = parseYmd(domainEndDate ?? '') ?? Math.max(...times);
  return (holdDates ?? [])
    .map((raw) => String(raw || '').slice(0, 10))
    .filter((date) => {
      const time = parseYmd(date);
      return time != null && time >= first && time <= last;
    })
    .sort();
}

function observedPointLabel(point: EconomicPoint) {
  const source = point.cpiSource === 'abs-monthly' ? uiJoin('ABS source', ' · ', 'Monthly')
    : point.cpiSource === 'rba-quarterly' ? uiJoin('RBA source', ' · ', 'Quarterly') : null;
  return uiJoin(uiDate(point.date), source ? uiJoin(' · ', source) : null);
}

export function extendSteppedSeriesThroughDate(
  points: EconomicPoint[],
  endDate: string | undefined,
): EconomicPoint[] {
  const latest = points.at(-1);
  if (!latest || !endDate || validTime(endDate) <= validTime(latest.date)) return points;
  return [...points, { date: endDate, value: latest.value }];
}

function buildStepPath(
  points: EconomicPoint[],
  xForDate: (date: string) => number,
  yForValue: (value: number) => number,
): string | null {
  if (!points.length) return null;
  let path = `M ${xForDate(points[0].date)} ${yForValue(points[0].value)}`;
  for (let index = 1; index < points.length; index += 1) {
    const point = points[index];
    const previous = points[index - 1];
    const x = xForDate(point.date);
    path += ` L ${x} ${yForValue(previous.value)} L ${x} ${yForValue(point.value)}`;
  }
  return path;
}

export function EconomicChartFrame({
  series,
  targetBand,
  targetBandLabel = 'Reference band',
  height = 208,
  holdDates,
  holdSeriesId,
  selectionStep,
  auditRevision,
  onGraphicReady,
}: EconomicChartFrameProps) {
  const theme = useTheme();
  const [width, setWidth] = useState(0);
  const [measuredLayoutRevision, setMeasuredLayoutRevision] = useState<string | null>(null);
  const allPoints = useMemo(
    () => series.flatMap((item) => item.points.map((point) => ({ ...point, seriesId: item.id }))),
    [series],
  );
  const holdSeries = useMemo(
    () => (holdSeriesId ? series.find((item) => item.id === holdSeriesId) ?? null : null),
    [holdSeriesId, series],
  );
  const policyDomainEnd = useMemo(
    () => [...allPoints].sort((a, b) => validTime(a.date) - validTime(b.date)).at(-1)?.date ?? '',
    [allPoints],
  );
  const policyHoldDates = useMemo(
    () => holdSeries
      ? holdDatesWithinSeriesWindow(holdSeries.points, holdDates, policyDomainEnd)
      : [],
    [holdDates, holdSeries, policyDomainEnd],
  );
  const dates = useMemo(() => {
    const values = new Set(allPoints.map((point) => point.date));
    for (const date of policyHoldDates) values.add(date);
    return [...values].sort();
  }, [allPoints, policyHoldDates]);
  const dateSet = useMemo(() => new Set(dates), [dates]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const activeDate = selectedDate && dates.includes(selectedDate)
    ? selectedDate
    : dates.at(-1) ?? '';
  const activeIndex = Math.max(0, dates.indexOf(activeDate));
  const lastSelectionStep = useRef(selectionStep);
  useEffect(() => {
    if (selectionStep == null || selectionStep === lastSelectionStep.current) return;
    lastSelectionStep.current = selectionStep;
    setSelectedDate(dates[Math.max(0, activeIndex - 1)] ?? null);
  }, [activeIndex, dates, selectionStep]);

  const padL = 38;
  const padR = 10;
  const padT = 14;
  const padB = 26;
  const innerW = Math.max(1, width - padL - padR);
  const innerH = height - padT - padB;
  const times = useMemo(() => dates.map(validTime), [dates]);
  const firstTime = times[0] ?? 0;
  const timeSpan = Math.max(1, (times.at(-1) ?? firstTime) - firstTime);
  const scrub = useChartScrub({
    sliceCount: dates.length,
    plotWidth: innerW,
    onSelectIndex: (index) => {
      if (dates[index]) setSelectedDate(dates[index]);
    },
    indexFromPlotX: (plotX, plotWidth) => {
      const clamped = Math.max(0, Math.min(plotWidth, plotX));
      return nearestIndex(times, firstTime + (clamped / Math.max(1, plotWidth)) * timeSpan);
    },
  });
  const revision = `${series.map((item) => `${item.id}:${item.points.at(-1)?.date ?? ''}:${item.points.length}`).join('|')}:${holdDates?.at(-1) ?? ''}`;
  useEffect(() => setSelectedDate(null), [revision]);

  const values = allPoints.map((point) => point.value);
  if (targetBand) values.push(...targetBand);
  const rawMin = values.length ? Math.min(...values) : 0;
  const rawMax = values.length ? Math.max(...values) : 1;
  const padding = Math.max(0.12, (rawMax - rawMin) * 0.12);
  const min = rawMin - padding;
  const max = rawMax + padding;
  const span = Math.max(0.01, max - min);
  const xForDate = (date: string) => padL + ((validTime(date) - firstTime) / timeSpan) * innerW;
  const yForValue = (value: number) => padT + innerH - ((value - min) / span) * innerH;
  const activeX = xForDate(activeDate);

  const selectedValues = series.map((item) => ({
    ...item,
    point: economicPointAtOrBefore(item.points, activeDate),
  }));
  const selectedText = uiJoin(...selectedValues.filter(item => item.point).map(item =>
    uiJoin(item.label, ' · ', uiChartPercent(item.point!.value), ' · ', observedPointLabel(item.point!), ' · ')));
  const effectiveRevision = auditRevision ?? revision;
  const finitePointCount = useMemo(
    () =>
      Number.isFinite(min) && Number.isFinite(max)
        ? allPoints.filter((point) => hasFiniteChartDate(point.date) && Number.isFinite(point.value)).length
        : 0,
    [allPoints, max, min],
  );
  const accessibleSummary = selectedText.trim().length > 0;

  useEffect(() => {
    if (!allPoints.length || width <= 0 || measuredLayoutRevision !== effectiveRevision) return;
    onGraphicReady?.({
      revision: effectiveRevision,
      expectedCount: allPoints.length,
      pointCount: finitePointCount,
      accessibleSummary,
      layoutMeasured: true,
      emptyStateRendered: false,
    });
  }, [accessibleSummary, allPoints.length, effectiveRevision, finitePointCount, measuredLayoutRevision, onGraphicReady, width]);

  if (!allPoints.length) {
    return <AppText key={effectiveRevision} variant="small" color="textMuted" onLayout={(event) => {
      onGraphicReady?.({ revision: effectiveRevision, expectedCount: 0, pointCount: 0,
        accessibleSummary: false, layoutMeasured: hasPositiveChartLayout(event), emptyStateRendered: true });
    }}>{uiLabel("No observations")}</AppText>;
  }

  const onAccessibilityAction = (event: { nativeEvent: { actionName: string } }) => {
    if (event.nativeEvent.actionName === 'increment') {
      setSelectedDate(dates[Math.min(dates.length - 1, activeIndex + 1)]);
    } else if (event.nativeEvent.actionName === 'decrement') {
      setSelectedDate(dates[Math.max(0, activeIndex - 1)]);
    }
  };

  return (
    <View>
      <Row gap={12} style={{ flexWrap: 'wrap', marginBottom: 4 }}>
        {series.map((item) => (
          <Row key={item.id} gap={5}>
            <View
              style={{
                width: 18,
                borderTopWidth: 2,
                borderColor: item.color,
                borderStyle: item.dashed ? 'dashed' : 'solid',
              }}
            />
            <AppText variant="tiny" color="textMuted">{item.label}</AppText>
          </Row>
        ))}
        {targetBand ? (
          <Row gap={5}>
            <View style={{ width: 14, height: 8, backgroundColor: withAlpha(theme.colors.rba, 0.16) }} />
            <AppText variant="tiny" color="textMuted">{targetBandLabel}</AppText>
          </Row>
        ) : null}
      </Row>
      <View
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        style={{ width: '100%', height }}
      >
        {width > 0 ? (
          <Svg key={effectiveRevision} width={width} height={height} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}
            onLayout={(event) => {
              if (hasPositiveChartLayout(event)) setMeasuredLayoutRevision(effectiveRevision);
            }}>
            {targetBand ? (
              <Rect
                x={padL}
                y={yForValue(targetBand[1])}
                width={innerW}
                height={Math.max(1, yForValue(targetBand[0]) - yForValue(targetBand[1]))}
                fill={withAlpha(theme.colors.rba, 0.12)}
                rx={3}
              />
            ) : null}
            {[0, 0.5, 1].map((fraction) => {
              const value = min + span * fraction;
              const y = yForValue(value);
              return (
                <React.Fragment key={fraction}>
                  <Line x1={padL} y1={y} x2={width - padR} y2={y} stroke={theme.colors.border} strokeWidth={1} />
                  <SvgText x={padL - 4} y={y + 3} fontSize={9} textAnchor="end" fill={theme.colors.textFaint}>
                    {uiChartPercent(value, 1)}
                  </SvgText>
                </React.Fragment>
              );
            })}
            {series.map((item) => {
              const plottedPoints = item.id === holdSeriesId && item.stepped
                ? extendSteppedSeriesThroughDate(item.points, policyHoldDates.at(-1))
                : item.points;
              const path = item.stepped
                ? buildStepPath(plottedPoints, xForDate, yForValue)
                : buildLinePath(
                    item.points.map((point) => point.value),
                    (index) => xForDate(item.points[index].date),
                    yForValue,
                    true,
                  );
              const latest = item.points.at(-1);
              return (
                <React.Fragment key={item.id}>
                  {path ? (
                    <Path
                      d={path}
                      fill="none"
                      stroke={item.color}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={item.dashed ? '6 5' : undefined}
                    />
                  ) : null}
                  {latest ? (
                    <Circle cx={xForDate(latest.date)} cy={yForValue(latest.value)} r={3.5} fill={item.color} />
                  ) : null}
                </React.Fragment>
              );
            })}
            {policyHoldDates.map((raw) => {
              const date = String(raw || '').slice(0, 10);
              const point = holdSeries ? economicPointAtOrBefore(holdSeries.points, date) : null;
              if (!point || !dateSet.has(date)) return null;
              const cx = xForDate(date);
              const cy = yForValue(point.value);
              return (
                <Polygon
                  key={`hold-${date}`}
                  points={`${cx},${cy - 6} ${cx + 5},${cy} ${cx},${cy + 6} ${cx - 5},${cy}`}
                  fill={theme.colors.surface}
                  stroke={theme.colors.rba}
                  strokeWidth={1.4}
                />
              );
            })}
            <Line
              x1={activeX}
              y1={padT}
              x2={activeX}
              y2={padT + innerH}
              stroke={withAlpha(theme.colors.primary, 0.65)}
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
            <SvgText x={padL} y={height - 6} fontSize={9} fill={theme.colors.textFaint}>
              {uiDate(dates[0])}
            </SvgText>
            <SvgText x={width - padR} y={height - 6} textAnchor="end" fontSize={9} fill={theme.colors.textFaint}>
              {uiDate(dates.at(-1)!)}
            </SvgText>
          </Svg>
        ) : null}
        <View
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel={uiJoin('Selected', ' · ', uiDate(activeDate), ' · ', selectedText)}
          accessibilityActions={[
            { name: 'increment', label: 'Next observation' },
            { name: 'decrement', label: 'Previous observation' },
          ]}
          onAccessibilityAction={onAccessibilityAction}
          onTouchStart={scrub.onTouchStart}
          onTouchMove={scrub.onTouchMove}
          onTouchEnd={scrub.onTouchEnd}
          onTouchCancel={scrub.onTouchCancel}
          style={{ position: 'absolute', left: padL, right: padR, top: padT, bottom: padB }}
        />
      </View>
      <ChartSliceControls
        dates={dates}
        activeIndex={activeIndex}
        onChangeIndex={(index) => setSelectedDate(dates[index] ?? null)}
        valueLabel={selectedValues.length ? uiJoin(...selectedValues.filter(item => item.point).map(item => uiJoin(item.label, ' ', uiChartPercent(item.point!.value), ' · '))) : uiLabel('Unknown')}
        facts={selectedValues.filter(item => item.point).map(item => ({ label: item.label, value: uiJoin('Observed', ' · ', observedPointLabel(item.point!)) }))}
      />
    </View>
  );
}
