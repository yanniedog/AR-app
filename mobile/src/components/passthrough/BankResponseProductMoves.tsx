import React, { memo, useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';

import type {
  BankResponseDrillDownModel,
  BankResponseEventBar,
  BankResponseProductBar,
} from '../../data/bankResponseDrillDown';
import {
  uiChartBps,
  uiChartDate,
  uiChartSection,
} from '../../lib/chartUiCopy';
import {
  uiCount,
  uiDuration,
  uiJoin,
  uiLabel,
  uiNumber,
  uiProductName,
} from '../../lib/uiCopy';
import { isLoanSection, moveTone } from '../../lib/moveSemantics';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText, Divider, Row } from '../ui';

const CHART_HEIGHT = 148;
const PAD_L = 8;
const PAD_R = 8;
const PAD_T = 12;
const PAD_B = 28;

function toneColor(
  section: BankResponseDrillDownModel['section'],
  bps: number,
  theme: ReturnType<typeof useTheme>,
): string {
  const tone = moveTone(section, bps);
  return tone === 'danger'
    ? theme.colors.danger
    : tone === 'success'
      ? theme.colors.success
      : theme.colors.textMuted;
}

function maxAbsBps(products: readonly BankResponseProductBar[], events: readonly BankResponseEventBar[]): number {
  let max = 0;
  for (const product of products) max = Math.max(max, Math.abs(product.bps));
  for (const event of events) max = Math.max(max, Math.abs(event.avgBps));
  return max > 0 ? max : 1;
}

function maxDays(products: readonly BankResponseProductBar[], events: readonly BankResponseEventBar[]): number {
  let max = 0;
  for (const product of products) max = Math.max(max, product.daysAfter);
  for (const event of events) max = Math.max(max, event.daysAfter);
  return Math.max(1, max);
}

const ProductBars = memo(function ProductBars({
  model,
  width,
}: {
  model: BankResponseDrillDownModel;
  width: number;
}) {
  const theme = useTheme();
  const plotW = Math.max(1, width - PAD_L - PAD_R);
  const plotH = CHART_HEIGHT - PAD_T - PAD_B;
  const days = maxDays(model.products, model.events);
  const peak = maxAbsBps(model.products, model.events);
  const bars = model.products.length ? model.products : null;

  if (bars) {
    const lane = Math.max(6, Math.min(18, plotH / Math.max(1, bars.length)));
    return (
      <Svg width={width} height={CHART_HEIGHT} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
        <Line
          x1={PAD_L}
          y1={PAD_T + plotH}
          x2={PAD_L + plotW}
          y2={PAD_T + plotH}
          stroke={theme.colors.border}
          strokeWidth={1}
        />
        {bars.slice(0, 12).map((bar, index) => {
          const barW = Math.max(4, plotW * 0.04);
          const center = PAD_L + (bar.daysAfter / days) * plotW;
          const x = Math.min(PAD_L + plotW - barW, Math.max(PAD_L, center - barW / 2));
          const h = Math.max(3, (Math.abs(bar.bps) / peak) * (lane - 2));
          const y = PAD_T + index * lane + (lane - h) / 2;
          return (
            <Rect
              key={`${bar.productKey}:${bar.date}:${bar.rateIndex ?? 'x'}`}
              x={x}
              y={y}
              width={barW}
              height={h}
              rx={2}
              fill={toneColor(model.section, bar.bps, theme)}
            />
          );
        })}
      </Svg>
    );
  }

  return (
    <Svg width={width} height={CHART_HEIGHT} {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
      <Line
        x1={PAD_L}
        y1={PAD_T + plotH}
        x2={PAD_L + plotW}
        y2={PAD_T + plotH}
        stroke={theme.colors.border}
        strokeWidth={1}
      />
      {model.events.map((event) => {
        const w = Math.max(10, (event.moved / Math.max(1, event.total)) * 28);
        const center = PAD_L + (event.daysAfter / days) * plotW;
        const x = Math.min(PAD_L + plotW - w, Math.max(PAD_L, center - w / 2));
        const h = Math.max(8, (Math.abs(event.avgBps) / peak) * plotH);
        const y = PAD_T + plotH - h;
        return (
          <Rect
            key={`${event.date}:${event.avgBps}`}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={3}
            fill={toneColor(model.section, event.avgBps, theme)}
            opacity={0.85}
          />
        );
      })}
    </Svg>
  );
});

function ProductFactRow({
  bar,
  section,
}: {
  bar: BankResponseProductBar;
  section: BankResponseDrillDownModel['section'];
}) {
  const theme = useTheme();
  return (
    <Row gap={8} style={{ minHeight: 36, alignItems: 'center' }}>
      <AppText variant="tiny" color="textMuted" style={{ width: 44, fontVariant: ['tabular-nums'] }}>
        {uiJoin(uiLabel('After'), ' ', uiDuration(bar.daysAfter, 'days'))}
      </AppText>
      <View
        style={{
          width: 4,
          alignSelf: 'stretch',
          borderRadius: 2,
          backgroundColor: toneColor(section, bar.bps, theme),
        }}
      />
      <AppText variant="tiny" weight="600" numberOfLines={1} style={{ flex: 1, minWidth: 0 }}>
        {uiProductName({ product_name: bar.productName })}
      </AppText>
      <AppText
        variant="tiny"
        weight="700"
        style={{ color: toneColor(section, bar.bps, theme), fontVariant: ['tabular-nums'] }}
      >
        {uiChartBps(bar.bps)}
      </AppText>
    </Row>
  );
}

function EventFactRow({
  bar,
  section,
}: {
  bar: BankResponseEventBar;
  section: BankResponseDrillDownModel['section'];
}) {
  const theme = useTheme();
  return (
    <Row gap={8} style={{ minHeight: 36, alignItems: 'center' }}>
      <AppText variant="tiny" color="textMuted" style={{ width: 44, fontVariant: ['tabular-nums'] }}>
        {uiJoin(uiLabel('After'), ' ', uiDuration(bar.daysAfter, 'days'))}
      </AppText>
      <View
        style={{
          width: 4,
          alignSelf: 'stretch',
          borderRadius: 2,
          backgroundColor: toneColor(section, bar.avgBps, theme),
        }}
      />
      <AppText variant="tiny" weight="600" numberOfLines={1} style={{ flex: 1, minWidth: 0 }}>
        {uiJoin(uiCount(bar.moved), '/', uiCount(bar.total), ' ', uiLabel('products'))}
      </AppText>
      <AppText
        variant="tiny"
        weight="700"
        style={{ color: toneColor(section, bar.avgBps, theme), fontVariant: ['tabular-nums'] }}
      >
        {uiChartBps(bar.avgBps)}
      </AppText>
    </Row>
  );
}

/** Graphical product / event moves for one bank inside an RBA response window. */
export const BankResponseProductMoves = memo(function BankResponseProductMoves({
  model,
  width,
  loading = false,
}: {
  model: BankResponseDrillDownModel;
  width: number;
  loading?: boolean;
}) {
  const axis = useMemo(() => {
    const days = maxDays(model.products, model.events);
    return [
      { label: uiDuration(0, 'days'), at: 0 },
      { label: uiDuration(Math.round(days / 2), 'days'), at: 0.5 },
      { label: uiDuration(days, 'days'), at: 1 },
    ];
  }, [model.events, model.products]);

  if (!model.events.length && !model.products.length) {
    return (
      <AppText variant="small" color="textMuted">
        {uiLabel(loading ? 'Loading' : 'No observed move')}
      </AppText>
    );
  }

  const rows = model.products.length
    ? model.products.slice(0, 12)
    : null;

  return (
    <View style={{ gap: 10 }} testID="bank-response-product-moves">
      <AppText variant="tiny" color="textMuted" numberOfLines={1}>
        {uiJoin(
          uiLabel('Products moved'),
          ' · ',
          uiLabel('Timeframe'),
          ' · ',
          uiChartDate(model.decisionDate),
          ' → ',
          uiChartDate(model.windowEnd),
          isLoanSection(model.section) ? uiJoin(' · ', uiLabel('Home loans')) : null,
        )}
      </AppText>
      <View>
        <ProductBars model={model} width={Math.max(220, width)} />
        <Row style={{ justifyContent: 'space-between', paddingHorizontal: PAD_L }}>
          {axis.map((tick) => (
            <AppText key={String(tick.at)} variant="tiny" color="textFaint">
              {tick.label}
            </AppText>
          ))}
        </Row>
      </View>
      <View style={{ gap: 2 }}>
        {rows
          ? rows.map((bar, index) => (
            <View key={`${bar.productKey}:${bar.date}:${bar.rateIndex ?? 'x'}`}>
              {index > 0 ? <Divider /> : null}
              <ProductFactRow bar={bar} section={model.section} />
            </View>
          ))
          : model.events.map((bar, index) => (
            <View key={`${bar.date}:${bar.avgBps}:${bar.moved}`}>
              {index > 0 ? <Divider /> : null}
              <EventFactRow bar={bar} section={model.section} />
            </View>
          ))}
      </View>
      {loading && !model.products.length ? (
        <AppText variant="tiny" color="textFaint">{uiLabel('Loading')}</AppText>
      ) : null}
      {model.productsUnavailable && model.events.length && !model.products.length ? (
        <AppText variant="tiny" color="textFaint">
          {uiJoin(uiLabel('Average'), ' · ', uiNumber(model.events[0]?.moved ?? 0), '/', uiNumber(model.events[0]?.total ?? 0), ' ', uiLabel('products'))}
        </AppText>
      ) : null}
    </View>
  );
});
