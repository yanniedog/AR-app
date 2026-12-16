import React from 'react';
import { View } from 'react-native';

import { uiJoin, uiLabel, uiNumber, uiPercentage, uiRateRangeEndpoint, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { LvrRange } from '../../data/lvrRange';
import { AppText } from '../ui';

type Extent = { low: number; high: number };

/** A shared axis is meaningful only within one metric and a complete group.
 * Always include the origin on length encodings, including negative rates. */
export function rateScale(values: readonly (number | null)[], labels?: readonly string[]): Extent | null {
  if (values.length < 2 || (labels && (labels.length !== values.length || new Set(labels).size !== 1))) return null;
  let low = 0, high = 0;
  for (const value of values) {
    if (value == null || !Number.isFinite(value)) return null;
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  return high > low ? { low, high } : null;
}

const percent = (value: number): `${number}%` => `${Math.min(100, Math.max(0, value))}%`;

/** Decorative only. The adjacent text always carries the exact figure. */
export function ValueBar({ value, scale, color }: { value: number; scale: Extent; color: string }) {
  const { colors } = useTheme();
  const span = scale.high - scale.low;
  if (!Number.isFinite(value) || !Number.isFinite(span) || span <= 0 || value < scale.low || value > scale.high) return null;
  const zero = -scale.low * 100 / span;
  const position = (value - scale.low) * 100 / span;
  return <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ height: 10, justifyContent: 'center' }}>
    <View style={{ height: 6, backgroundColor: colors.border, borderRadius: 3 }}>
      <View testID="value-bar" style={{ position: 'absolute', height: 6, borderRadius: 3,
        left: percent(Math.min(zero, position)), width: percent(Math.abs(position - zero)), backgroundColor: color }} />
    </View>
    {scale.low < 0 ? <View style={{ position: 'absolute', width: 1, height: 10, left: percent(zero), backgroundColor: colors.textMuted }} /> : null}
  </View>;
}

export function RatePair({ current, other, otherLabel, currentLabel = 'Current entered rate', color }: {
  current: number; other: number; otherLabel: UiCopy; currentLabel?: UiCopy; color?: string;
}) {
  const { colors } = useTheme();
  const scale = rateScale([current, other]);
  return <View style={{ gap: 8 }}>
    {([current, other] as const).map((rate, index) => {
      const label = index ? otherLabel : currentLabel;
      const ink = index ? color ?? colors.primary : colors.textMuted;
      const figure = uiRateRangeEndpoint(rate);
      return <View key={index} accessible accessibilityLabel={uiJoin(label, ' · ', figure)} style={{ gap: 2 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 8 }}>
          <AppText variant="small" color="textMuted">{label}</AppText>
          <AppText weight="700" style={{ color: ink, fontVariant: ['tabular-nums'] }}>{figure}</AppText>
        </View>
        {scale ? <ValueBar value={rate} scale={scale} color={ink} /> : null}
      </View>;
    })}
  </View>;
}

/** Range on the full loan-to-value scale. Open circles exclude an endpoint.
 * Never cap an unbounded or over-100% range for the sake of the graphic. */
export function LvrBand({ range, label }: { range: LvrRange; label: UiCopy }) {
  const { colors } = useTheme();
  const { lo, hi } = range;
  if (!(lo >= 0 && hi <= 100 && hi > lo)) return null;
  return <View testID="listed-lvr-band" style={{ gap: 4, marginBottom: 12 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 8 }}>
      <AppText variant="small" color="textMuted">{uiLabel('Listed LVR')}</AppText>
      <AppText variant="small" weight="700">{label}</AppText>
    </View>
    <View accessible={false} importantForAccessibility="no-hide-descendants" style={{ height: 14, marginHorizontal: 5, justifyContent: 'center' }}>
      <View style={{ borderRadius: 3, height: 6, backgroundColor: colors.border }}>
        <View style={{ borderRadius: 3, height: 6, left: percent(lo), width: percent(hi - lo), backgroundColor: colors.primary }} />
      </View>
      {[lo, hi].map((point, i) => {
        const included = i ? range.hiInclusive !== false : range.inclusive;
        return !i && !point ? null : <View key={i} style={{ position: 'absolute', left: percent(point), marginLeft: -5, width: 10,
          height: 10, borderWidth: 2, borderRadius: 5, borderColor: colors.primary, backgroundColor: included ? colors.primary : colors.bg }} />;
      })}
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {[0, 50, 100].map(n => <AppText key={n} variant="tiny" color="textMuted"
        style={{ flex: 1, textAlign: n === 0 ? 'left' : n === 50 ? 'center' : 'right' }}>
        {uiPercentage(n)}
      </AppText>)}
    </View>
  </View>;
}

/** Position, not length, encodes a quote within a labelled common range. */
export function comparisonExtent(values: readonly (number | null)[], labels: readonly string[]): Extent | null {
  if (!rateScale(values, labels)) return null;
  const low = Math.min(...values as number[]), high = Math.max(...values as number[]);
  return high > low && Number.isFinite(high - low) ? { low, high } : null;
}

export function RateAxis({ range }: { range: Extent }) {
  const delta = (range.high - range.low) * 10000;
  const rounded = Number(delta.toFixed(4));
  const digits = Math.min(4, rounded.toFixed(4).replace(/0+$/, '').split('.')[1]?.length ?? 0);
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 8 }}>
    <AppText variant="tiny" color="textMuted">{uiRateRangeEndpoint(range.low)}</AppText>
    {rounded > 0 ? <AppText variant="tiny" weight="700">{uiJoin('Gap', ' · ', uiNumber(rounded, digits), ' ', 'bps')}</AppText> : null}
    <AppText variant="tiny" color="textMuted">{uiRateRangeEndpoint(range.high)}</AppText>
  </View>;
}

export function RatePoint({ range, value, ink }: { range: Extent; value: number; ink: string }) {
  const { colors } = useTheme();
  const at = (value - range.low) / (range.high - range.low);
  if (!Number.isFinite(at) || at < 0 || at > 1) return null;
  return <View accessible={false} importantForAccessibility="no-hide-descendants"
    testID="comparison-track" style={{ alignSelf: 'stretch', height: 16, justifyContent: 'center', marginHorizontal: 7 }}>
    <View style={{ backgroundColor: colors.border, height: 2 }} />
    {[0, 25, 50, 75, 100].map(n => <View key={n} style={{ position: 'absolute', left: percent(n), width: 1, height: 8,
      backgroundColor: colors.textFaint }} />)}
    <View testID="comparison-point" style={{ borderWidth: 3, borderColor: ink, backgroundColor: colors.bg,
      position: 'absolute', width: 14, height: 14, left: percent(at * 100), marginLeft: -7, borderRadius: 7 }} />
  </View>;
}
