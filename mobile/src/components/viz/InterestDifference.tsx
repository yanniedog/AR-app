import React from 'react';
import { View } from 'react-native';
import { grossDifference, type SwitchInputs } from '../../data/savingsDecisions';
import { uiJoin, uiLabel } from '../../lib/uiCopy';
import { chartPanel as ink } from '../../theme/chartPanel';
import { AppText } from '../ui';
import { money } from './DecisionGraphics';
import { ChartInk } from './ChartInk';

export function InterestDifference({ values }: { values: SwitchInputs }) {
  const result = grossDifference(values);
  if (!result) return null;
  const peak = Math.max(1, result.keep, result.move);
  return <View testID="gross-interest" style={{ backgroundColor: ink.fill, padding: 12, borderRadius: 16, gap: 8 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between' }}>
      <AppText variant="small" style={{ color: ink.helper }}>{uiLabel('Annual interest gap')}</AppText>
      <AppText variant="h3" weight="700" style={{ color: ink.primary }}>{money(result.move - result.keep)}</AppText>
    </View>
    {([['Current interest', result.keep, ink.area], ['New interest', result.move, ink.marker]] as const).map(([label, amount, color]) =>
      <View key={label} accessible accessibilityLabel={uiJoin(label, ' · ', money(amount))}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 4, flexWrap: 'wrap' }}>
          <AppText variant="tiny" style={{ color: ink.helper }}>{uiLabel(label)}</AppText>
          <AppText variant="tiny" weight="700" style={{ color: ink.primary }}>{money(amount)}</AppText>
        </View>
        <ChartInk revision={amount + '/' + peak} height={14}>
          <View style={{ height: 7, borderRadius: 4, backgroundColor: ink.rail }}>
            <View style={{ width: `${100 * amount / peak}%`, height: 7, borderRadius: 4, backgroundColor: color }} />
          </View>
        </ChartInk>
      </View>)}
    <AppText variant="tiny" style={{ color: ink.helper }}>{uiJoin('Simple interest', ' · ', 'Before costs and delays', ' · ', 'Before tax')}</AppText>
  </View>;
}
