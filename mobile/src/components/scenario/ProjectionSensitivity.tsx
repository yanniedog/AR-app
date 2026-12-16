import React, { useState } from 'react';
import { View } from 'react-native';
import type { LifecycleProjection } from '../../data/projections';
import { uiJoin, uiLabel, uiMoney, uiRate } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { ChartInk } from '../viz/ChartInk';
import { Fact } from '../viz/DecisionGraphics';

/** Signed difference from the central scenario on one dollar axis. Use
 * future interest only. Principal, historical interest and fees are excluded. */
export function interestSensitivity(result: LifecycleProjection) {
  const base = result.rateSeries[1];
  if (!result.ready || !base || result.rateSeries.length !== 3 ||
      !result.rateSeries.every(s => Number.isFinite(s?.projectedInterest) && Number.isFinite(s?.annualRate))) return null;
  const scenarios = result.rateSeries.map(s => ({
    label: s.label, rate: s.annualRate, interest: s.projectedInterest,
    delta: Math.round(100 * (s.projectedInterest - base.projectedInterest)) / 100,
  }));
  const scale = Math.max(...scenarios.map(s => Math.abs(s.delta)));
  return scale > 0 && Number.isFinite(scale) ? { scenarios, scale } : null;
}

export function ProjectionSensitivity({ result }: { result: LifecycleProjection }) {
  const { colors } = useTheme();
  const [index, pick] = useState(1);
  const model = interestSensitivity(result);
  if (!model) return null;
  const chosen = model.scenarios[index]!;
  return <View testID="projection-interest" style={{ backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 18, gap: 6 }}>
    <Fact label="Interest difference" result="Before costs" />
    {model.scenarios.map((item, i) => {
      const current = index === i;
      const ink = item.delta === 0 ? colors.primary :
        (item.delta < 0) === (result.section === 'Mortgage') ? colors.success : colors.danger;
      const span = Math.abs(item.delta) * 50 / model.scale;
      const difference = uiJoin(item.delta > 0 ? '+' : '', uiMoney(item.delta, 2));
      return <TouchTarget key={i} accessibilityRole="button" accessibilityState={{ selected: current }}
        accessibilityLabel={uiJoin(item.label, ' · ', uiRate(item.rate), ' · ', 'Interest difference', ' ', difference)}
        onPress={() => pick(i)} style={{ borderRadius: 12, backgroundColor: current ? colors.primaryMuted : colors.surface }}
        contentStyle={{ alignItems: 'stretch', minHeight: 52, paddingHorizontal: 10, paddingVertical: 6, gap: 2 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between' }}>
          <AppText weight="600" variant="small">{uiRate(item.rate)}</AppText>
          <AppText weight="700" variant="small">{difference}</AppText>
        </View>
        <ChartInk height={18} revision={String(item.delta)}>
          <View style={{ height: 2, backgroundColor: colors.border }} />
          <View style={{ position: 'absolute', left: `${item.delta < 0 ? 50 - span : 50}%`, width: `${span}%`,
            backgroundColor: ink, height: 10, borderRadius: 4 }} />
          <View style={{ position: 'absolute', left: '50%', marginLeft: -1, height: 16, width: 2, backgroundColor: colors.textMuted }} />
        </ChartInk>
      </TouchTarget>;
    })}
    <AppText variant="small" accessibilityLiveRegion="polite">
      {uiJoin(chosen.label, ' · ', 'Projected interest', ' · ', uiMoney(chosen.interest, 2))}
    </AppText>
  </View>;
}
