import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { ChartText as SvgText } from '../charts/ChartText';

import type { EconomicPoint } from '../../data/economicOutlook';
import { hasFiniteChartPath, hasPositiveChartLayout, type ChartRenderEvidence } from '../../lib/chartRenderEvidence';
import { chartPanel } from '../../theme/chartPanel';
import { fontStyle } from '../../theme/fonts';
import { useTheme } from '../../theme/ThemeProvider';
import { LedgerText } from '../ledger';
import { uiLabel,  uiJoin, type UiCopy, type UiText } from '../../lib/uiCopy';
import { uiChartBps, uiChartDate, uiChartPercent } from '../../lib/chartUiCopy';

export function outlookMonth(date: string): UiText { return uiChartDate(date, true); }

/** A visible rate axis shared by both outlooks; never exaggerate a tiny spread. */
export function outlookRateDomain(points: readonly EconomicPoint[], cashRate: number | null): [number, number] {
  const values = points.map((point) => point.value).filter(Number.isFinite);
  if (cashRate != null && Number.isFinite(cashRate)) values.push(cashRate);
  if (!values.length) return [0, 1];
  const low = Math.min(...values);
  const high = Math.max(...values);
  const margin = Math.max(0.125, (high - low) * 0.15);
  return [Math.floor((low - margin) * 4) / 4, Math.ceil((high + margin) * 4) / 4];
}

export function RateOutlookChart({
  label,
  points,
  cashRate,
  tone = 'eucalyptus',
  selectedIndex,
  onSelect,
  onReady,
  onGraphicReady,
}: {
  label: UiCopy;
  points: readonly EconomicPoint[];
  cashRate: number | null;
  tone?: 'eucalyptus' | 'info';
  selectedIndex: number;
  onSelect: (index: number) => void;
  onReady?: (revision: string) => void;
  onGraphicReady?: (evidence: ChartRenderEvidence) => void;
}) {
  const theme = useTheme();
  const [width, setWidth] = useState(0);
  const valid = useMemo(() => points.filter((point) => Number.isFinite(point.value) && Number.isFinite(Date.parse(point.date))), [points]);
  const revision = valid.map((point) => `${point.date}:${point.value}`).join('|');
  const [min, max] = outlookRateDomain(valid, cashRate);
  const index = Math.min(Math.max(0, selectedIndex), valid.length - 1);
  const selected = valid[index];
  const height = 220;
  const left = 48;
  const right = 28;
  const top = 18;
  const bottom = 35;
  const innerW = Math.max(1, width - left - right);
  const innerH = height - top - bottom;
  const first = Date.parse(valid[0]?.date ?? '');
  const span = Math.max(1, Date.parse(valid.at(-1)?.date ?? '') - first);
  const x = (date: string) => left + (valid.length === 1 ? 0.5 : (Date.parse(date) - first) / span) * innerW;
  const y = (value: number) => top + (max - value) / (max - min) * innerH;
  const color = tone === 'eucalyptus' ? chartPanel.marker : chartPanel.area;
  const labels: EconomicPoint[] = [];
  for (const [i, point] of valid.entries()) {
    if (valid.length > 5 && i !== 0 && i !== Math.floor((valid.length - 1) / 2) && i !== valid.length - 1) continue;
    const previous = labels.at(-1);
    if (previous && x(point.date) - x(previous.date) < 52) continue;
    if (previous && i < valid.length - 1 && x(valid[valid.length - 1].date) - x(point.date) < 52) continue;
    labels.push(point);
  }
  const path = valid.map((point, i) => `${i ? 'L' : 'M'} ${x(point.date)} ${y(point.value)}`).join(' ');
  const summary = uiJoin(label, ' · ', ...valid.map(point => uiJoin(outlookMonth(point.date), ' · ', uiChartPercent(point.value), ' · ')));

  const graphicReadyRef = React.useRef(onGraphicReady);
  graphicReadyRef.current = onGraphicReady;
  const pointCountForReady = hasFiniteChartPath(path) ? valid.length : 0;
  const expectedCount = points.length;
  const summaryReady = summary.trim().length > 0 && pointCountForReady > 0;
  // The SVG is no longer remounted on selection, so layout events do not repeat: report readiness for each revision/selection from the measured container.
  useEffect(() => {
    if (!selected || width <= left + right) return;
    graphicReadyRef.current?.({ revision, expectedCount, pointCount: pointCountForReady,
      accessibleSummary: summaryReady, layoutMeasured: true, emptyStateRendered: false });
  }, [selected, width, revision, index, expectedCount, pointCountForReady, summaryReady]);

  if (!selected) return <LedgerText key={revision} tone="mutedInk" onLayout={(event) => {
    onGraphicReady?.({ revision, expectedCount: points.length, pointCount: 0,
      accessibleSummary: false, layoutMeasured: hasPositiveChartLayout(event), emptyStateRendered: true });
  }}>{uiLabel("No observations")}</LedgerText>;
  const delta = cashRate == null || !Number.isFinite(cashRate) ? null : Math.round((selected.value - cashRate) * 100);

  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
        <LedgerText variant="rateLarge" tone={tone}>{uiChartPercent(selected.value)}</LedgerText>
        <View style={{ paddingBottom: 4, flexShrink: 1 }}>
          <LedgerText variant="label">{outlookMonth(selected.date)}</LedgerText>
          {delta != null ? (
            <LedgerText variant="caption" tone="mutedInk">
              {uiJoin('Cash rate', ' · ', uiChartBps(delta))}
            </LedgerText>
          ) : null}
        </View>
      </View>
      <View
        collapsable={false}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        style={{ height, width: '100%', backgroundColor: chartPanel.fill, borderRadius: 16 }}
        accessible
        accessibilityRole="image"
        accessibilityLabel={summary}
      >
        {width > left + right ? (
          <Svg width={width} height={height} accessible={false}
            onLayout={(event) => {
              const layoutMeasured = hasPositiveChartLayout(event);
              const pointCount = hasFiniteChartPath(path) ? valid.length : 0;
              if (layoutMeasured && pointCount > 0) onReady?.(revision);
              onGraphicReady?.({ revision, expectedCount: points.length, pointCount,
                accessibleSummary: summary.trim().length > 0 && pointCount > 0,
                layoutMeasured, emptyStateRendered: false });
            }}>
            {[min, (min + max) / 2, max].map((tick) => (
              <React.Fragment key={tick}>
                <Line x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} stroke={chartPanel.rail} />
                <SvgText x={left - 8} y={y(tick) + 4} textAnchor="end" fill={chartPanel.helper} fontSize={12} {...fontStyle('500')}>
                  {uiChartPercent(tick)}
                </SvgText>
              </React.Fragment>
            ))}
            {cashRate != null && Number.isFinite(cashRate) ? (
              <Line x1={left} x2={width - right} y1={y(cashRate)} y2={y(cashRate)} stroke={chartPanel.helper} strokeDasharray="4 5" />
            ) : null}
            <Line x1={x(selected.date)} x2={x(selected.date)} y1={top} y2={height - bottom}
              stroke={chartPanel.axis} strokeDasharray="2 4" />
            {cashRate != null && Number.isFinite(cashRate) ? (
              <Line testID="outlook-spread" x1={x(selected.date)} x2={x(selected.date)}
                y1={y(cashRate)} y2={y(selected.value)} stroke={chartPanel.primary} strokeWidth={3} />
            ) : null}
            <Path d={path} stroke={color} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            {valid.map((point, i) => (
              <Circle key={point.date} cx={x(point.date)} cy={y(point.value)} r={i === index ? 6 : 3} fill={i === index ? chartPanel.primary : color} stroke={color} strokeWidth={2} />
            ))}
            {labels.map((point) => (
              <SvgText key={point.date} x={x(point.date)} y={height - 10} textAnchor="middle" fill={chartPanel.helper} fontSize={12} {...fontStyle('500')}>
                {outlookMonth(point.date)}
              </SvgText>
            ))}
          </Svg>
        ) : null}
        {width > left + right ? <Pressable
          testID="outlook-cursor"
          accessible={false}
          style={{ position: 'absolute', inset: 0 }}
          onPress={({ nativeEvent }) => {
            const tap = nativeEvent.locationX;
            if (!Number.isFinite(tap)) return;
            const nearest = valid.reduce((best, point, i) => (
              Math.abs(x(point.date) - tap) < Math.abs(x(valid[best].date) - tap) ? i : best
            ), 0);
            if (nearest !== index) onSelect(nearest);
          }}
        /> : null}
      </View>
      {cashRate != null && Number.isFinite(cashRate) ? <LedgerText variant="caption" tone="mutedInk">{uiJoin('Cash rate', ' · ', uiChartPercent(cashRate))}</LedgerText> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {valid.map((point, i) => (
          <Pressable
            key={point.date}
            onPress={() => onSelect(i)}
            accessibilityRole="button"
            accessibilityLabel={uiJoin(label, ' · ', outlookMonth(point.date), ' · ', uiChartPercent(point.value))}
            accessibilityState={{ selected: i === index }}
            style={{ minHeight: 48, minWidth: 64, padding: 8, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 3, borderBottomColor: i === index ? theme.ledger.wattle : theme.ledger.controlRule }}
          >
            <LedgerText variant="caption" weight={i === index ? '700' : '500'}>{outlookMonth(point.date)}</LedgerText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
