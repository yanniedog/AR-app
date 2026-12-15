import React, { useMemo, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import {
  rankFraction, rankedRateLabelForRow, rankedRateLabelForSection,
  type MortgageRateMetric, type RankMetric,
} from '../../data/selectors';
import { uiCount, uiJoin, uiLabel, uiRateRangeEndpoint } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { RateRow, SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';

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
export function rateBands({ rows, section, deposit, mortgage, unverified }: Props) {
  const label = rankedRateLabelForSection(section, deposit, mortgage);
  const values: number[] = [];
  let low = Infinity, high = -Infinity, unverifiedCount = 0;
  for (const row of rows) {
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
  const size = !values.length ? 0 : low === high ? 1 : 5;
  const bands: Band[] = Array.from({ length: size }, () => ({ count: 0, low: Infinity, high: -Infinity }));
  for (const value of values) {
    const i = size === 1 ? 0 : Math.min(size - 1, Math.floor((value - low) / (high - low) * size));
    const band = bands[i]!;
    band.count++;
    band.low = Math.min(value, band.low);
    band.high = Math.max(value, band.high);
  }
  return { label, bands, count: values.length, unverifiedCount, missing: rows.length - values.length - unverifiedCount, low, high };
}

function observedRange({ low, high }: Pick<Band, 'low' | 'high'>) {
  return low === high ? uiRateRangeEndpoint(low) : uiJoin(uiRateRangeEndpoint(low), ' – ', uiRateRangeEndpoint(high));
}

/** Reuse the Sort target. Unrelated renders and scrolls do not scan the results. */
export const RatePreview = React.memo(function RatePreview(props: Props) {
  const { colors } = useTheme();
  const { bands } = rateBands(props);
  if (bands.length < 2) return null;
  const peak = Math.max(...bands.map(b => b.count));
  return <View testID="rate-preview" accessible={false}
    style={{ height: 18, flexDirection: 'row', alignItems: 'flex-end', gap: 2 }}>
    {bands.map((band, i) => <View key={i} style={{ width: 4, height: 18 * band.count / peak,
      borderTopLeftRadius: 2, borderTopRightRadius: 2, backgroundColor: colors.primary }} />)}
  </View>;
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
      {model.missing ? <AppText variant="tiny" color="textMuted">{uiJoin('Unavailable', ' · ', uiCount(model.missing))}</AppText> : null}
      {model.unverifiedCount ? <AppText variant="tiny" color="textMuted">{uiJoin('Unverified', ' · ', uiCount(model.unverifiedCount))}</AppText> : null}
    </View>
  );
}
