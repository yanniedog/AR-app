import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Line, Rect } from 'react-native-svg';

import type { missedBonusRange } from '../../data/savingsDecisions';
import { uiCount, uiDuration, uiJoin, uiLabel } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { Fact, money } from './DecisionGraphics';

type Model = NonNullable<ReturnType<typeof missedBonusRange>>;

/** Thirteen discrete cases, including no missed bonuses. Bars extend
 * from zero to the lower estimate. Each cap marks the upper estimate. */
export function MissedBonusChart({ model }: { model: Model }) {
  const { colors } = useTheme();
  const [pick, select] = useState<number | null>(null);
  const { range, possible, certain } = model;
  const missed = pick ?? (possible < 0 ? 12 : possible);
  const { low, high } = range[missed]!;
  const lo = Math.min(0, range[12]!.low), hi = Math.max(0, range[0]!.high);
  const y = (cents: number) => lo === hi ? 65 : 119 - 108 * (cents - lo) / (hi - lo);
  const threshold = (value: number) => value < 0 ? uiLabel('No loss') : uiDuration(value, 'months');
  const step = (up: boolean) => {
    const next = missed + (up ? 1 : -1);
    return <TouchTarget testID={up ? 'more-missed' : 'fewer-missed'} accessibilityRole="button"
      accessibilityLabel={uiJoin(up ? 'Increase' : 'Decrease', ' · ', 'Missed bonus months')}
      disabled={next < 0 || next > 12} onPress={() => select(next)}
      style={{ backgroundColor: colors.surface, borderRadius: 12 }}
      contentStyle={{ minWidth: 48, minHeight: 48, justifyContent: 'center', alignItems: 'center' }}>
      <AppText variant="h3" weight="700">{uiLabel(up ? '+' : '−')}</AppText>
    </TouchTarget>;
  };
  return <View testID="missed-bonus-chart" style={{ gap: 10, backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 16 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {step(false)}
      <View style={{ flex: 1, alignItems: 'center' }} accessibilityLiveRegion="polite">
        <AppText variant="small">{uiLabel('Missed bonus months')}</AppText>
        <AppText variant="h3" weight="700">{uiJoin(uiCount(missed), ' / ', uiCount(12))}</AppText>
      </View>
      {step(true)}
    </View>
    <View accessibilityLiveRegion="polite">
      <Fact label={uiJoin('First year', ' · ', 'Net after costs')} prominent
        result={low === high ? money(low) : uiJoin(money(low), ' – ', money(high))} />
    </View>
    <View style={{ height: 130 }}>
      <Svg width="100%" height="100%" viewBox="0 0 312 130" preserveAspectRatio="none" {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
        <Rect x={24 * missed + 1} y={1} width={22} height={128} rx={5} fill={colors.primaryMuted} />
        <Line x1={0} x2={312} y1={y(0)} y2={y(0)} stroke={colors.textMuted} strokeDasharray="3 3" />
        {range.map((p, i) => {
          const ink = p.low >= 0 ? colors.success : p.high < 0 ? colors.danger : colors.warning;
          return <React.Fragment key={i}>
            <Rect x={i * 24 + 5} y={Math.min(y(p.low), y(0))} width={14} height={Math.abs(y(p.low) - y(0))}
              rx={2} fill={ink} opacity={i === missed ? 1 : 0.54} />
            <Line x1={i * 24 + 5} x2={i * 24 + 19} y1={y(p.high)} y2={y(p.high)}
              stroke={i === missed ? colors.text : ink} strokeWidth={i === missed ? 3 : 1.5} />
          </React.Fragment>;
        })}
      </Svg>
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {[0, 3, 6, 9, 12].map(n => <AppText key={n} variant="tiny">{uiCount(n)}</AppText>)}
    </View>
    <Fact label="First possible loss" result={threshold(possible)} />
    <Fact label="Loss in every case" result={threshold(certain)} />
    <AppText variant="tiny" color="textMuted">{uiLabel('Evenly spaced month ends')}</AppText>
  </View>;
}
