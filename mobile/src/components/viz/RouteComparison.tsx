import React, { useState } from 'react';
import { View } from 'react-native';

import type { bestCycle } from '../../data/savingsDecisions';
import { uiCount, uiJoin, uiLabel, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { Fact, linkedAccount, money } from './DecisionGraphics';

type Result = NonNullable<ReturnType<typeof bestCycle>>;

/** Keep the recommended schedule stable. A tap only inspects the best
 * feasible alternative at a given transfer count, including doing nothing. */
export function RouteComparison({ result }: { result: Result }) {
  const { colors } = useTheme();
  const [inspect, choose] = useState<number | null>(null);
  if (result.alternatives.length < 2) return null;
  const rows = [{ legs: 0, net: 0, cash: 0, schedule: [] }, ...result.alternatives];
  const preferred = (result.keep ? null : result.best) ?? rows[0]!;
  const selected = rows.find(r => r.legs === inspect) ?? preferred;
  const min = Math.min(...rows.map(r => r.net));
  const span = Math.max(1, preferred.net - min);
  const percent = (amount: number): `${number}%` => `${100 * amount / span}%`;
  const accounts = selected.schedule.reduce<UiCopy>((list, stop, i) =>
    uiJoin(list, i ? ' · ' : '', linkedAccount(stop.bank)), '');
  return <View testID="route-comparison" style={{ gap: 4 }}>
    <AppText weight="700">{uiLabel('Highest net by transfer count')}</AppText>
    {rows.map(row => {
      const active = selected.legs === row.legs;
      const label = row.legs ? uiJoin(uiCount(row.legs), ' · ', 'Transfers') : uiLabel('No transfer');
      return <TouchTarget key={row.legs} testID={'route-count-' + row.legs}
        onPress={() => choose(row.legs)} accessibilityRole="button"
        accessibilityState={{ selected: active }} accessibilityLabel={uiJoin(label, ' · ', money(row.net))}
        style={{ borderRadius: 10, backgroundColor: active ? colors.primaryMuted : colors.surface }}
        contentStyle={{ alignItems: 'stretch', gap: 4, minHeight: 48, paddingHorizontal: 10, paddingVertical: 6 }}>
        <Fact label={label} result={money(row.net)} />
        <View style={{ height: 10 }}>
          <View style={{ height: 8, position: 'absolute', top: 1, borderRadius: 3,
            left: percent(Math.min(0, row.net) - min), width: percent(Math.abs(row.net)),
            backgroundColor: row.net < 0 ? colors.danger : row.legs === preferred.legs ? colors.success : colors.primary }} />
          <View style={{ height: 10, position: 'absolute', width: 2,
            left: percent(-min), marginLeft: -1, backgroundColor: colors.textMuted }} />
        </View>
      </TouchTarget>;
    })}
    <View accessibilityLiveRegion="polite" style={{ gap: 4, marginBottom: 8 }}>
      <AppText variant="small">{selected.legs ? accounts : uiLabel('No transfer')}</AppText>
      <Fact label="Reserve required" result={money(selected.cash)} />
      <Fact label="Difference from highest net" result={money(selected.net - preferred.net)} />
    </View>
  </View>;
}
