import React, { useState } from 'react';
import { View } from 'react-native';
import type { switchEstimate } from '../../data/savingsDecisions';
import { uiJoin, uiLabel, uiNumber, uiRateRangeEndpoint } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { Fact, money } from './DecisionGraphics';
import { ChartInk } from './ChartInk';

type Result = NonNullable<ReturnType<typeof switchEstimate>>;
const labels = ['Opening costs', 'Moving costs', 'Switching costs', 'Closing costs', 'Accrued bonus lost at closure'] as const;

export function SwitchThreshold({ result }: { result: Result }) {
  const [pick, choose] = useState<number | null>(null);
  const { colors } = useTheme();
  const { target, rateFloor, current, components, once } = result;
  const selected = pick ?? components.indexOf(Math.max(...components));
  const tones = [colors.primary, colors.repaymentPI, colors.repaymentIO, colors.mortgageFixed, colors.danger];
  const high = Math.max(current, target, rateFloor ?? 0, 1);
  const at = (n: number): `${number}%` => `${n * 100 / high}%`;
  const ink = result.net < 0 ? colors.danger : colors.success;
  return <View testID="switch-threshold" style={{ gap: 8, borderRadius: 16, padding: 12, backgroundColor: colors.surfaceAlt }}>
    <Fact label={uiJoin('Break-even rate', ' · ', 'After one year')}
      result={rateFloor == null ? 'Above input range' : uiRateRangeEndpoint(rateFloor / 100000)} prominent />
    <View style={{ marginHorizontal: 8 }}>
      <ChartInk height={36} revision={target + '/' + rateFloor}>
        <View style={{ height: 10, borderRadius: 5, backgroundColor: colors.border }} />
        <View style={{ position: 'absolute', width: at(target), backgroundColor: ink, height: 10, borderRadius: 5 }} />
        {rateFloor != null ? <View style={{ position: 'absolute', height: 30, borderRadius: 2, width: 3,
          marginLeft: -1.5, left: at(rateFloor), backgroundColor: colors.text }} /> : null}
        <View style={{ position: 'absolute', height: 16, width: 16, left: at(target), marginLeft: -8,
          backgroundColor: colors.surface, borderWidth: 4, borderRadius: 8, borderColor: ink }} />
      </ChartInk>
    </View>
    <Fact label="New effective rate" result={uiRateRangeEndpoint(target / 100000)} />
    {once > 0 ? <>
      <Fact label="One-off cost mix" result={money(once)} />
      <View style={{ flexDirection: 'row', height: 16, overflow: 'hidden', borderRadius: 8 }}>
        {components.map((amount, i) => amount > 0 ?
          <View key={i} style={{ flex: amount / once, backgroundColor: tones[i] }} /> : null)}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 5 }}>
        {labels.map((label, i) => <TouchTarget accessibilityRole="button" key={label}
          accessibilityState={{ selected: i === selected }} onPress={() => choose(i)}
          accessibilityLabel={uiJoin(label, ' · ', money(components[i]!))}
          style={{ flexBasis: 120, flexGrow: 1, borderRadius: 10, backgroundColor: selected === i ? colors.primaryMuted : colors.surface }}
          contentStyle={{ minHeight: 48, padding: 6, flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: tones[i] }} />
          <AppText style={{ flexShrink: 1 }} variant="small">{uiLabel(label)}</AppText>
        </TouchTarget>)}
      </View>
      <Fact label={labels[selected]!} result={uiJoin(money(components[selected]!), ' · ',
        uiNumber(100 * components[selected]! / once, 1), '%')} />
    </> : null}
  </View>;
}
