import React, { useMemo, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import {
  rankFraction, rankedRateLabelForRow, rankedRateLabelForSection,
  type MortgageRateMetric, type RankMetric,
} from '../../data/selectors';
import { uiCount, uiJoin, uiLabel, uiRateRangeEndpoint } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { TYPOGRAPHY } from '../../theme/typography';
import { chartPanel } from '../../theme/chartPanel';
import type { RateRow, SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { excludedCurrency, quantiles } from '../../data/rateCohorts';

type Props = {
  rows: readonly RateRow[];
  section: SectionKey;
  deposit: RankMetric;
  mortgage: MortgageRateMetric;
  unverified: Pick<ReadonlySet<RateRow>, 'has'>;
};

type Band = { count: number; low: number; high: number };

/** Count rate tiers across the filtered results, before pagination. Never mix
 * advertised fallback quotes into a comparison-rate distribution. */
export function rateBands({ rows, section, deposit, mortgage, unverified }: Props, divisions: 5 | 12 = 5) {
  const label = rankedRateLabelForSection(section, deposit, mortgage);
  const values: number[] = [];
  let low = Infinity, high = -Infinity, unverifiedCount = 0, foreign = 0;
  for (const row of rows) {
    if (excludedCurrency(row, section)) { foreign++; continue; }
    if (rankedRateLabelForRow(row, section, deposit, mortgage) !== label) continue;
    const value = rankFraction(row, section, deposit, mortgage);
    if (value == null || !Number.isFinite(value)) continue;
    if (label === 'Comparison rate' && unverified.has(row)) {
      unverifiedCount++;
      continue;
    }
    values.push(value);
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  const size = !values.length ? 0 : low === high ? 1 : divisions;
  const bands: Band[] = Array.from({ length: size }, () => ({ count: 0, low: Infinity, high: -Infinity }));
  for (const value of values) {
    const i = size === 1 ? 0 : Math.min(size - 1, Math.floor((value - low) / (high - low) * size));
    const band = bands[i]!;
    band.count++;
    band.low = Math.min(value, band.low);
    band.high = Math.max(value, band.high);
  }
  // Only the expanded sheet needs order statistics. Keep the inline preview
  // linear even on an unfiltered mortgage catalogue.
  const quartiles = divisions === 5 && values.length >= 4 && high > low ? quantiles(values) : null;
  return { label, bands, count: values.length, foreign, unverifiedCount, missing: rows.length - foreign - values.length - unverifiedCount, low, high, quartiles };
}

function observedRange({ low, high }: Pick<Band, 'low' | 'high'>) {
  return low === high ? uiRateRangeEndpoint(low) : uiJoin(uiRateRangeEndpoint(low), ' – ', uiRateRangeEndpoint(high));
}

const previewPadding = 6;
const barHeight = 30;
const previewGap = 10;

// The first page can be tapped while the full population is being priced.
// Deposits need a label and range. Leave room for wrapped text on small
// screens and the extra unverified line on comparison-rate quotes.
export function RatePreviewSlot({ distribution, section, width, fontScale, updating, onPress }: {
  distribution: Props | null; section: SectionKey; width: number; fontScale: number; updating: boolean; onPress: () => void;
}) {
  const scale = Math.max(1, fontScale);
  const stacked = width < 320 * scale;
  const lines = width < 160 * scale ? 6 : section === 'Mortgage' || width < 220 * scale ? 4
    : width < 360 * scale ? 3 : 2;
  const minHeight = Math.ceil((TYPOGRAPHY.tiny.lineHeight * (lines - 1) + TYPOGRAPHY.small.lineHeight) * scale)
    + 2 * previewPadding + (lines === 2 ? 1 : 2) + (stacked ? barHeight + previewGap : 0);
  if (distribution) return <RatePreview {...distribution} onPress={onPress} minHeight={minHeight} stacked={stacked} />;
  return <View testID="rate-preview-placeholder" style={{ minHeight, paddingHorizontal: 12, justifyContent: 'center',
    backgroundColor: chartPanel.fill, borderRadius: 16 }}>
    <AppText variant="tiny" style={{ color: chartPanel.helper }}>{uiJoin('Rate range', ' · ', updating ? 'Updating' : 'Unavailable')}</AppText>
  </View>;
}

/** A single touch target travels with the results. The same verified
 * population powers the five touch-sized groups on the expanded sheet. */
export const RatePreview = React.memo(function RatePreview({ onPress, minHeight = 48, stacked = false, ...props }: Props & {
  onPress: () => void; minHeight?: number; stacked?: boolean;
}) {
  const { rows, section, mortgage, deposit, unverified } = props;
  const model = useMemo(() => rateBands({ rows, section, mortgage, deposit, unverified }, 12),
    [rows, section, mortgage, deposit, unverified]);
  const peak = Math.max(1, ...model.bands.map(b => b.count));
  const summary = model.count ? uiJoin(uiCount(model.count), ' ', model.count === 1 ? 'Rate' : 'rates') : uiLabel('Unavailable');
  const visible = model.count ? observedRange(model) : uiLabel('Unavailable');

  return <TouchTarget accessibilityRole="button" onPress={onPress}
    accessibilityLabel={uiJoin('Rate range', ' · ', model.label, ' · ', visible, ' · ', summary,
      model.missing ? uiJoin(' · ', 'Unavailable', ' ', uiCount(model.missing)) : null,
      model.foreign ? uiJoin(' · ', 'Excluded', ' · ', 'Currency', ' ', uiCount(model.foreign)) : null,
      model.unverifiedCount ? uiJoin(' · ', 'Unverified', ' ', uiCount(model.unverifiedCount)) : null)}
    testID="rate-preview" fill style={{ minHeight, backgroundColor: chartPanel.fill, borderRadius: 16, justifyContent: 'center' }}
    contentStyle={{ flexDirection: stacked ? 'column' : 'row', alignItems: stacked ? 'stretch' : 'center',
      flexWrap: stacked ? 'nowrap' : 'wrap', paddingHorizontal: 12, paddingVertical: previewPadding, gap: previewGap }}>
    <View style={stacked ? { gap: 1 } : { flex: 1, flexBasis: 158, gap: 1 }}>
      <AppText variant="tiny" style={{ color: chartPanel.helper }}>{uiJoin(model.label, ' · ', model.count && model.count < rows.length
        ? uiJoin(uiCount(model.count), ' / ', uiCount(rows.length)) : summary)}</AppText>
      {model.count ? <AppText variant="small" weight="700" style={{ color: chartPanel.primary, fontVariant: ['tabular-nums'] }}>{visible}</AppText> : null}
      {model.unverifiedCount > 0 ? <AppText variant="tiny" style={{ color: chartPanel.helper }}>{uiJoin('Unverified', ' · ', uiCount(model.unverifiedCount))}</AppText> : null}
    </View>
    {/* A pending query unmounts this preview. Draw the new bars at their final
        geometry so a remount never replays a transition over the keyboard. */}
    {model.bands.length > 1 ? <View pointerEvents="none" accessible={false} accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants" style={{ flex: stacked ? undefined : 1, flexBasis: stacked ? undefined : 98 }}>
      <View testID="rate-preview-bars" style={{ height: barHeight, flexDirection: 'row', alignItems: 'flex-end', gap: 2 }}>
        {model.bands.map((band, i) => <View key={i} style={{ flex: 1, height: barHeight * band.count / peak,
          borderTopLeftRadius: 3, borderTopRightRadius: 3,
          backgroundColor: band.count === peak ? chartPanel.marker : chartPanel.area }} />)}
      </View>
      <View style={{ height: 1, backgroundColor: chartPanel.axis }} />
    </View> : null}
  </TouchTarget>;
});

export function RateDistribution(props: Props) {
  const { rows, section, deposit, mortgage, unverified } = props;
  const model = useMemo(() => rateBands({ rows, section, deposit, mortgage, unverified }),
    [rows, section, deposit, mortgage, unverified]);
  const [selection, setSelection] = useState<Band | null>(null);
  const { fontScale } = useWindowDimensions();
  const { colors, radius } = useTheme();
  if (!rows.length) return null;
  const active = selection && model.bands.includes(selection) ? selection : null;
  const peak = Math.max(...model.bands.map(b => b.count));
  const summary = active ?? model;
  const box = model.quartiles;
  const offset = (n: number): `${number}%` => `${(n - model.low) * 100 / (model.high - model.low)}%`;
  return (
    <View testID="rates-distribution" style={{ borderRadius: radius.md, backgroundColor: colors.surfaceAlt, padding: 12, gap: 8 }}>
      <AppText weight="700">{uiJoin('Rate range', ' · ', model.label)}</AppText>
      {model.count ? <AppText variant="small" accessibilityLiveRegion="polite">
        {uiJoin(observedRange(summary), ' · ', uiCount(summary.count), ' ', summary.count === 1 ? 'Rate' : 'rates')}
      </AppText> : null}
      {model.bands.length > 1 ? <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }} showsHorizontalScrollIndicator={false}>
        {model.bands.map((band, index) => (
          <TouchTarget key={index} disabled={!band.count} accessibilityRole="button"
            accessibilityState={{ selected: band === active, disabled: !band.count }}
            accessibilityLabel={band.count ? uiJoin(observedRange(band), ' · ', uiCount(band.count), ' ', band.count === 1 ? 'Rate' : 'rates') : uiLabel('No observations')}
            onPress={() => setSelection(band === active ? null : band)}
            style={{ flex: 1, minWidth: 48 * Math.max(1, fontScale), justifyContent: 'flex-end' }}
            contentStyle={{ alignSelf: 'stretch', justifyContent: 'flex-end', alignItems: 'center', paddingHorizontal: 3, gap: 5 }}>
            <AppText variant="tiny" weight="600">{uiCount(band.count)}</AppText>
            <View style={{ height: 58 * band.count / peak, width: '100%', borderTopLeftRadius: 5, borderTopRightRadius: 5,
              backgroundColor: colors.primary, opacity: !active || active === band ? 1 : 0.4 }} />
          </TouchTarget>
        ))}
      </ScrollView> : null}
      {model.bands.length > 1 ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
        <AppText variant="tiny" color="textMuted">{uiRateRangeEndpoint(model.low)}</AppText>
        <AppText variant="tiny" color="textMuted">{uiRateRangeEndpoint(model.high)}</AppText>
      </View> : null}
      {box ? <View style={{ gap: 6 }} testID="rate-quartiles">
        <View style={{ height: 24, marginHorizontal: 4, justifyContent: 'center' }} accessible={false}>
          <View style={{ height: 2, backgroundColor: colors.textMuted }} />
          <View style={{ position: 'absolute', height: 14, borderRadius: 5, backgroundColor: colors.primaryMuted,
            left: offset(box.q1), right: `${100 * (model.high - box.q3) / (model.high - model.low)}%`, borderWidth: 1, borderColor: colors.primary }} />
          <View style={{ position: 'absolute', width: 4, height: 22, borderRadius: 2,
            backgroundColor: colors.primary, left: offset(box.median), marginLeft: -2 }} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
          <AppText variant="small" weight="700">{uiJoin('Median', ' · ', uiRateRangeEndpoint(box.median))}</AppText>
          <AppText variant="small" color="textMuted">{uiJoin('Middle 50%', ' · ', observedRange({ low: box.q1, high: box.q3 }))}</AppText>
        </View>
      </View> : null}
      {model.foreign ? <AppText variant="tiny" color="textMuted">{uiJoin('Excluded', ' · ', 'Currency', ' · ', uiCount(model.foreign))}</AppText> : null}
      {model.missing ? <AppText variant="tiny" color="textMuted">{uiJoin('Unavailable', ' · ', uiCount(model.missing))}</AppText> : null}
      {model.unverifiedCount ? <AppText variant="tiny" color="textMuted">{uiJoin('Unverified', ' · ', uiCount(model.unverifiedCount))}</AppText> : null}
    </View>
  );
}
