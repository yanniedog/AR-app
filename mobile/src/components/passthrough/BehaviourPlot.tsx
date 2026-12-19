import React from 'react';
import { View } from 'react-native';
import type { BankBehaviour } from '../../data/bankBehaviourRanking';
import { uiCount, uiJoin, uiLabel } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText } from '../ui';
import { ChartInk } from '../viz/ChartInk';

type Observation = Pick<BankBehaviour, 'days' | 'percent'>;

export function behaviourPlot(rows: readonly Observation[]) {
  let same = 0, later = 0, unranked = 0, low = 0, high = 100;
  for (const row of rows) {
    if (row.days === null) unranked++;
    else if (row.days === 0) same++;
    else later++;
    if (Number.isFinite(row.percent)) {
      low = Math.min(low, row.percent);
      high = Math.max(high, row.percent);
    }
  }
  const at = (value: number) => 100 * ((value - low) / (high - low));
  return { same, later, unranked, total: rows.length, zero: at(0), full: at(100), at };
}

type Plot = ReturnType<typeof behaviourPlot>;
const pct = (n: number): `${number}%` => `${n}%`;

// An unknown typical delay stays outside both measured groups. Use the
// entire population displayed in the list as the denominator for each bar.
export function TimingSummary({ plot }: { plot: Plot }) {
  const { colors } = useTheme();
  if (!plot.total) return null;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
    {([['Same day', plot.same], ['Later', plot.later], ['Unranked', plot.unranked]] as const).map(([label, count]) =>
      <View key={label} accessible accessibilityLabel={uiJoin(label, ' · ', uiCount(count), ' ', 'of', ' ', uiCount(plot.total), ' ', 'banks')}
        style={{ flexGrow: 1, flexBasis: 80, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 4, justifyContent: 'space-between' }}>
          <AppText variant="tiny" color="textMuted">{uiLabel(label)}</AppText>
          <AppText variant="small" weight="700">{uiCount(count)}</AppText>
        </View>
        <ChartInk revision={label + count + '/' + plot.total} height={10}>
          <View style={{ backgroundColor: colors.border, height: 6, borderRadius: 3 }}>
            <View style={{ width: pct(100 * count / plot.total), height: 6, borderRadius: 3,
              backgroundColor: label === 'Unranked' ? colors.textMuted : colors.primary }} />
          </View>
        </ChartInk>
      </View>)}
  </View>;
}

// Each bank uses the same scale. The two reference marks bracket a full
// pass-through. A reversal grows left from zero and an overshoot extends
// beyond the full mark. The numeric amount and status stay on the card.
export function PassThroughTrack({ plot, percent }: { plot: Plot; percent: number }) {
  const { colors } = useTheme();
  if (!Number.isFinite(percent)) return null;
  const end = plot.at(percent);
  const ink = percent < 0 ? colors.danger : colors.primary;
  return <View style={{ marginHorizontal: 5, height: 18, justifyContent: 'center' }}
    importantForAccessibility="no-hide-descendants" accessibilityElementsHidden pointerEvents="none">
    <View style={{ height: 1, backgroundColor: colors.border }} />
    <View style={{ position: 'absolute', left: pct(plot.zero), width: pct(plot.full - plot.zero),
      height: 8, backgroundColor: colors.primaryMuted }} />
    <View testID="pass-through-bar" style={{ position: 'absolute', left: pct(Math.min(end, plot.zero)),
      width: pct(Math.abs(end - plot.zero)), height: 6, backgroundColor: ink }} />
    <View style={{ position: 'absolute', left: pct(plot.zero), height: 12, width: 1, backgroundColor: colors.textMuted }} />
    <View testID="full-pass-through" style={{ position: 'absolute', left: pct(plot.full), height: 16, width: 2,
      marginLeft: -1, backgroundColor: colors.text }} />
    <View style={{ position: 'absolute', left: pct(end), marginLeft: -5, height: 10, width: 10,
      backgroundColor: colors.surface, borderWidth: 3, borderColor: ink, borderRadius: 5 }} />
  </View>;
}
