import React, { useMemo, useState } from 'react';
import { View } from 'react-native';

import { productPersistence, productSpread } from '../../data/productSignals';
import { savingsBands } from '../../data/savingsBands';
import type { RateConditionContext } from '../../data/rateConditions';
import { SavingsBands } from './SavingsBands';
import { uiCount, uiDate, uiDuration, uiJoin, uiLabel, uiRateRangeEndpoint } from '../../lib/uiCopy';
import { chartPanel as ink } from '../../theme/chartPanel';
import { useTheme } from '../../theme/ThemeProvider';
import type { RateRow } from '../../types';
import { TimeCursor } from '../viz/TimeCursor';
import { AppText } from '../ui';
import { ChartInk } from '../viz/ChartInk';
import { Fact } from '../viz/DecisionGraphics';

export function ProductSpread({ rows, selected, displayed, savings }: {
  rows: RateRow[]; selected: RateRow; displayed: unknown; savings?: RateConditionContext;
}) {
  const { core, manifest, details, coreIntegrity } = savings ?? {};
  const bands = useMemo(() => core && manifest && details && coreIntegrity
    ? savingsBands({ core, manifest, details, coreIntegrity }, selected, displayed) : null,
  [core, manifest, details, coreIntegrity, selected, displayed]);
  const data = useMemo(() => productSpread(rows, selected, displayed), [rows, selected, displayed]);
  const { colors } = useTheme();
  if (bands) return <SavingsBands model={bands} />;
  if (!data) return null;
  const { low, high, count, value, marks, position } = data;
  const summary = uiJoin('CDR', ' · ', 'Same rate type', ' · ', uiCount(count), ' ', 'rates');
  const span = uiJoin(uiRateRangeEndpoint(low), ' – ', uiRateRangeEndpoint(high));
  return <View accessible testID="product-spread" style={{ gap: 4 }}
    accessibilityLabel={uiJoin(summary, ' · ', span, ' · ', 'Selected rate', ' ', uiRateRangeEndpoint(value))}>
    <Fact label={summary} result={span} />
    <View style={{ marginHorizontal: 8 }}>
      <ChartInk height={20} revision={low + '/' + value + '/' + high}>
        <View style={{ height: 4, borderRadius: 2, backgroundColor: colors.border }} />
        {marks.map(x => <View key={x} style={{ position: 'absolute', left: `${100 * x / 80}%`,
          marginLeft: -1, width: 2, height: 12, backgroundColor: colors.textMuted }} />)}
        <View style={{ position: 'absolute', left: `${position * 100}%`, marginLeft: -8, width: 16, height: 16,
          borderRadius: 8, borderWidth: 4, backgroundColor: colors.surface, borderColor: colors.primary }} />
      </ChartInk>
    </View>
  </View>;
}

export function ProductPersistence({ values, through, current }: {
  values: Record<string, number | null>; through: string; current: number | null;
}) {
  const data = useMemo(() => productPersistence(values, through, current), [values, through, current]);
  const [pick, select] = useState<string>();
  if (!data) return null;
  const { days, low, high } = data;
  const selected = days.find(d => d.date === pick) ?? days.at(-1)!;
  const dateRate = uiJoin(uiDate(selected.date), ' · ', selected.rate == null ? 'Unavailable' : uiRateRangeEndpoint(selected.rate));
  const position = days.indexOf(selected);
  return <View style={{ backgroundColor: ink.fill, borderRadius: 16, gap: 6, padding: 12, marginBottom: 12 }}>
    <View style={{ flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'space-between', gap: 6 }}>
      <AppText variant="tiny" style={{ color: ink.helper }}>{uiJoin('Leading advertised', ' · ', 'All tiers')}</AppText>
      <AppText variant="tiny" style={{ color: ink.helper }}>{uiJoin('Observed', ' ', uiCount(data.count), ' / ', uiDuration(28, 'days'))}</AppText>
    </View>
    <AppText weight="700" style={{ color: ink.primary }}>{dateRate}</AppText>
    <TimeCursor testID="product-calendar" index={position} select={i => select(days[i]!.date)}
      positions={days.map((_, i) => (i + .5) / days.length)} value={dateRate}
      label={uiJoin('Leading advertised', ' · ', 'All tiers', ' · ', uiDate(days[0]!.date), ' – ', uiDate(through))}>
      <ChartInk height={52} revision={through + '/' + data.count}>
        <View style={{ height: 52, flexDirection: 'row' }}>
          {days.map(d => <View key={d.date} style={{ flex: 1, alignItems: 'center', borderRadius: 4,
            backgroundColor: d === selected ? ink.rail : 'transparent' }}>
            {d.rate == null ? <View style={{ width: '55%', marginTop: 25, height: 2, backgroundColor: ink.axis }} /> :
              <View style={{ position: 'absolute', top: low === high ? 23 : 4 + (high - d.rate) * 38 / (high - low),
                width: '90%', height: 6, borderRadius: 2, backgroundColor: d === selected ? ink.primary : ink.marker }} />}
          </View>)}
        </View>
      </ChartInk>
    </TimeCursor>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
      <AppText variant="tiny" style={{ color: ink.helper }}>{uiDate(days[0]!.date)}</AppText>
      <AppText variant="tiny" style={{ color: ink.helper }}>{uiDate(through)}</AppText>
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
      {([[uiLabel('Current run'), uiDuration(data.run, 'days')], [uiLabel('Observed changes'), uiCount(data.changes)],
        [uiLabel('Days at current rate'), uiCount(data.same)]] as const).map(([label, value]) =>
        <View key={label} style={{ flexGrow: 1, gap: 2 }}>
          <AppText variant="tiny" style={{ color: ink.helper }}>{label}</AppText>
          <AppText weight="700" style={{ color: ink.primary }}>{value}</AppText>
        </View>)}
    </View>
  </View>;
}
