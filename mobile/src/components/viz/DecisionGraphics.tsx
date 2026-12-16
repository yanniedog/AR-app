import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';

import type { bestCycle, switchEstimate } from '../../data/savingsDecisions';
import type { BonusBank } from '../../data/bonusEvidence';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { uiCount, uiDate, uiDuration, uiJoin, uiLabel, uiMoney, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';

export function money(cents: number) { return uiMoney(cents === 0 ? 0 : cents / 100, 2); }

export function linkedAccount(bank: BonusBank) {
  switch (bank) {
    case 'gsb': return uiLabel('Everyday Edge');
    case 'boq': return uiLabel('BOQ Everyday');
    case 'bcu': return uiLabel('BCU Access');
    case 'pn': return uiLabel('P&N & Transaction');
    case 'mystate': return uiLabel('MyState Bonus Saver');
    case 'geelong': return uiLabel('Geelong iSaver');
  }
}

export function Fact({ label, result, prominent = false }: { label: UiCopy; result: UiCopy; prominent?: boolean }) {
  return <View accessible accessibilityLabel={uiJoin(label, ' · ', result)}
    style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
    <AppText variant="small" color="textMuted">{label}</AppText>
    <AppText weight="700" variant={prominent ? 'h3' : 'small'} style={{ fontVariant: ['tabular-nums'] }}>{result}</AppText>
  </View>;
}

export function Outcome({ value, label }: { value: number; label: UiCopy }) {
  return <View accessibilityLiveRegion="polite">
    <AppText variant="small" color="textMuted">{label}</AppText>
    <AppText variant="rateHero" weight="700" color={value > 0 ? 'success' : value < 0 ? 'danger' : 'text'}
      style={{ fontVariant: ['tabular-nums'] }}>{money(value)}</AppText>
  </View>;
}

/** Each bar starts at the previous subtotal. A single axis keeps a negative
 * outcome or a reduction in monthly fees visible on the right side of zero. */
export function CostBridge({ steps }: { steps: [UiCopy, number][] }) {
  const { colors } = useTheme();
  const totals = [0];
  for (const [, delta] of steps) totals.push(totals[totals.length - 1]! + delta);
  const low = Math.min(...totals), span = Math.max(1, Math.max(...totals) - low);
  const at = (cents: number): `${number}%` => `${(cents - low) * 100 / span}%`;
  return <View testID="decision-waterfall" style={{ gap: 8 }}>
    {steps.map(([title, delta], i) => <View key={i} style={{ gap: 3 }}>
      <Fact label={title} result={money(delta)} />
      <View style={{ height: 12, backgroundColor: colors.surfaceAlt, borderRadius: 4, overflow: 'hidden' }}>
        <View style={{ position: 'absolute', width: 1, height: 12, left: at(0), backgroundColor: colors.textMuted }} />
        <View style={{ position: 'absolute', borderRadius: 4, height: 12,
          left: at(Math.min(totals[i]!, totals[i + 1]!)), width: `${Math.abs(delta) * 100 / span}%`,
          backgroundColor: delta < 0 ? colors.danger : i === 0 ? colors.primary : colors.success }} />
      </View>
    </View>)}
  </View>;
}

// Animate only decorative marks. Text and touch geometry never move or fade.
function useProgress(revision: string) {
  const reduced = useReducedMotion();
  const value = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (reduced !== false) { value.setValue(1); return; }
    value.setValue(0);
    const transition = Animated.timing(value, {
      toValue: 1, duration: 240, easing: Easing.out(Easing.cubic), useNativeDriver: true,
    });
    transition.start();
    return () => transition.stop();
  }, [reduced, revision, value]);
  return value;
}

export function SwitchTrace({ result }: { result: NonNullable<ReturnType<typeof switchEstimate>> }) {
  const { colors } = useTheme();
  const [month, setMonth] = useState(12);
  const { series, net } = result;
  const min = Math.min(0, ...series), max = Math.max(0, ...series);
  const y = (amount: number) => max === min ? 64 : 114 - 100 * (amount - min) / (max - min);
  const x = (m: number) => 10 + m * 25;
  const ink = net > 0 ? colors.success : net < 0 ? colors.danger : colors.primary;
  const points = series.map((v, m) => x(m) + ',' + y(v)).join(' L');
  const reveal = useProgress(String(month));
  return <View testID="switch-trace" style={{ gap: 6, backgroundColor: colors.surfaceAlt, borderRadius: 16, padding: 14 }}>
    <Outcome label={uiJoin('Net after costs', ' · ', uiDuration(month, 'months'))} value={series[month]!} />
    <View style={{ height: 128 }}>
      <Svg width="100%" height="100%" viewBox="0 0 320 128" preserveAspectRatio="none" {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
        <Defs><LinearGradient id="gain" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={ink} stopOpacity={0.26} />
          <Stop offset="1" stopColor={ink} stopOpacity={0.02} />
        </LinearGradient></Defs>
        <Path d={'M' + points + ' L310,' + y(0) + ' L10,' + y(0) + ' Z'} fill="url(#gain)" />
        <Line x1={0} x2={320} y1={y(0)} y2={y(0)} stroke={colors.textMuted} strokeDasharray="4 4" />
        <Path d={'M' + points} stroke={ink} strokeWidth={3} fill="none" strokeLinejoin="round" />
        <Line x1={x(month)} x2={x(month)} y1={7} y2={121} stroke={colors.textMuted} />
        <Circle cx={x(month)} cy={y(series[month]!)} r={5} fill={colors.surface} stroke={ink} strokeWidth={3} />
      </Svg>
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      {[0, 1, 3, 6, 9, 12].map(m => <TouchTarget key={m} onPress={() => setMonth(m)}
        accessibilityLabel={uiJoin(uiDuration(m, 'months'), ' · ', money(series[m]!))}
        accessibilityState={{ selected: month === m }} accessibilityRole="button"
        style={{ flex: 1, minWidth: 48, borderRadius: 10, backgroundColor: m === month ? colors.primaryMuted : colors.surface }}
        contentStyle={{ alignItems: 'center', justifyContent: 'center', minHeight: 48 }}>
        <AppText weight="700" color={month === m ? 'primary' : 'text'}>{uiCount(m)}</AppText>
        {m === month ? <Animated.View style={{ height: 3, width: 18, backgroundColor: colors.primary, transform: [{ scaleX: reveal }] }} /> : null}
      </TouchTarget>)}
    </View>
    <Fact label="Break-even month" result={result.recovery == null ? 'No break-even' : uiCount(result.recovery)} />
  </View>;
}

type Route = NonNullable<NonNullable<ReturnType<typeof bestCycle>>['best']>;
export function TransferTrace({ plan }: { plan: Route }) {
  const { colors } = useTheme();
  const progress = useProgress(plan.schedule.map(s => s.key + s.arrival).join('|'));
  const route: { title: UiCopy; date: string; figure: UiCopy; earning?: string; deadline?: string }[] = [
    { title: uiLabel('External reserve'), date: plan.out, figure: money(plan.cash) },
    ...plan.schedule.flatMap(s => [{ title: linkedAccount(s.bank),
      date: s.arrival, figure: uiJoin('Gross bonus', ' · ', money(s.gain)), earning: s.earning, deadline: s.deadline },
      ...(s.via ? [{ title: uiLabel('MyState Glide'), date: s.via, figure: uiJoin('Internal transfer', ' · ', money(plan.cash)) }] : [])]),
    { title: uiLabel('Return transfer'), date: plan.back, figure: money(plan.cash) },
  ];
  return <View style={{ gap: 12, backgroundColor: colors.surfaceAlt, borderRadius: 16, padding: 14 }} testID="bonus-route">
    <Outcome label={uiJoin('Net bonus', ' · ', 'One cycle')} value={plan.net} />
    <Fact label="Reserve required" result={money(plan.cash)} prominent />
    <Fact label="After settlement" result={uiJoin(uiCount(plan.legs), ' · ', plan.schedule.some(s => s.via) ? 'Transfers' : 'External electronic transfers')} />
    <Fact label="Days remaining" result={uiCount(plan.spareDays)} />
    <View>{route.map((node, i) => <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ width: 18, alignItems: 'center' }}>
        {i < route.length - 1 ? <View style={{ position: 'absolute', top: 11, bottom: -11, width: 3, backgroundColor: colors.primaryMuted }}>
          <Animated.View style={{ flex: 1, backgroundColor: colors.primary,
            opacity: progress.interpolate({ inputRange: [i / plan.legs, (i + 1) / plan.legs], outputRange: [0, 1], extrapolate: 'clamp' }) }} />
        </View> : null}
        <View style={{ marginTop: 4, width: 16, height: 16, borderRadius: 8, backgroundColor: colors.surface,
          borderWidth: 4, borderColor: i === route.length - 1 ? colors.success : colors.primary }} />
      </View>
      <View style={{ flex: 1, paddingBottom: i < route.length - 1 ? 16 : 0, gap: 2 }}>
        <AppText weight="700">{node.title}</AppText>
        <Fact label={uiDate(node.date)} result={node.figure} />
        {node.earning && node.deadline ? <>
          <Fact label="Transfer deadline" result={uiDate(node.deadline)} />
          <Fact label="Earned from" result={uiDate(node.earning)} />
        </> : null}
      </View>
    </View>)}</View>
    <CostBridge steps={[[ 'Gross bonus', plan.gross ], ['Transfer fees', -plan.fees],
      ['Extra account costs', -plan.costs], ['Interest forgone', -plan.lost]]} />
  </View>;
}
