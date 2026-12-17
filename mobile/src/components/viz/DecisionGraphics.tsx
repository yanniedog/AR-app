import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';

import type { bestCycle, switchEstimate } from '../../data/savingsDecisions';
import type { BonusBank } from '../../data/bonusEvidence';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { uiCount, uiDate, uiDuration, uiJoin, uiLabel, uiMoney, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { chartPanel as ink } from '../../theme/chartPanel';
import { DECORATIVE_SVG_ACCESSIBILITY_PROPS } from '../decorativeSvgAccessibility';
import { TouchTarget } from '../TouchTarget';
import { TimeCursor } from './TimeCursor';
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
    case 'me': return uiLabel('SpendME');
    case 'judo': return uiLabel('Judo Personal Savings');
  }
}

export function Fact({ label, result, prominent = false }: { label: UiCopy; result: UiCopy; prominent?: boolean }) {
  return <View accessible accessibilityLabel={uiJoin(label, ' · ', result)}
    style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
    <AppText variant="small" color="textMuted">{label}</AppText>
    <AppText weight="700" variant={prominent ? 'h3' : 'small'} style={{ fontVariant: ['tabular-nums'] }}>{result}</AppText>
  </View>;
}

// Only for direct deposits into a capped saver. A shared trip can bring in
// more than this minimum. The route still checks the full transfer separately.
export function TierRoom({ balance, cap, target }: { balance: number | null; cap: number; target: number }) {
  const { colors } = useTheme();
  const room = balance === null ? null : cap - balance;
  const remaining = room === null ? null : room - target;
  const excess = remaining !== null && remaining < 0;
  return <View style={{ gap: 6 }}>
    <Fact label="Tier space / target" result={uiJoin(room === null ? 'Unknown' : money(Math.max(0, room)), ' / ', money(target))} />
    <View style={{ height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.border }}>
      {room === null ? null : <View style={{ height: 8, width: `${100 * Math.min(1, Math.max(0, room) / target)}%`,
        backgroundColor: excess ? colors.danger : colors.success }} />}
    </View>
    <Fact label={excess ? 'Over cap after deposit target' : 'Space after deposit target'}
      result={remaining === null ? 'Unknown' : money(Math.abs(remaining))} />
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
export function CostBridge({ steps, inset = false }: { steps: [UiCopy, number][]; inset?: boolean }) {
  const { colors } = useTheme();
  const totals = [0];
  for (const [, delta] of steps) totals.push(totals[totals.length - 1]! + delta);
  const low = Math.min(...totals), span = Math.max(1, Math.max(...totals) - low);
  const at = (cents: number): `${number}%` => `${(cents - low) * 100 / span}%`;
  return <View testID="decision-waterfall" style={{ gap: 8 }}>
    {steps.map(([title, delta], i) => <View key={i} style={{ gap: 3 }}>
      <Fact label={title} result={money(delta)} />
      <View style={{ height: 12, backgroundColor: inset ? colors.surface : colors.surfaceAlt, borderRadius: 4, overflow: 'hidden' }}>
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
  const { series, recovery } = result;
  const min = Math.min(0, ...series), max = Math.max(0, ...series);
  const y = (amount: number) => max === min ? 64 : 114 - 100 * (amount - min) / (max - min);
  const x = (m: number) => 10 + m * 25;
  const ink = series[month]! > 0 ? colors.success : series[month]! < 0 ? colors.danger : colors.primary;
  const zero = y(0) / 128;
  const samples = [0, 1, 3, 6, 9, 12];
  // Always include the recovery month. Keep the opening and closing values.
  if (recovery !== null && !samples.includes(recovery)) {
    const nearest = [1, 2, 3, 4].reduce((a, b) =>
      Math.abs(samples[a]! - recovery) < Math.abs(samples[b]! - recovery) ? a : b);
    samples[nearest] = recovery;
  }
  const points = series.map((v, m) => x(m) + ',' + y(v)).join(' L');
  const reveal = useProgress(String(month));
  return <View testID="switch-trace" style={{ gap: 6, backgroundColor: colors.surfaceAlt, borderRadius: 16, padding: 14 }}>
    <Outcome label={uiJoin('Net after costs', ' · ', uiDuration(month, 'months'))} value={series[month]!} />
    <TimeCursor testID="switch-month" index={month} select={setMonth} label="Net after costs"
      value={uiJoin(uiDuration(month, 'months'), ' · ', money(series[month]!))} positions={series.map((_, m) => x(m) / 320)}>
      <Svg width="100%" height={128} viewBox="0 0 320 128" preserveAspectRatio="none" {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
        <Defs><LinearGradient id="gain" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={0} y2={128}>
          <Stop offset={0} stopColor={colors.success} />
          <Stop offset={zero} stopColor={colors.success} />
          <Stop offset={zero} stopColor={colors.danger} />
          <Stop offset={1} stopColor={colors.danger} />
        </LinearGradient></Defs>
        <Path d={'M' + points + ' L310,' + y(0) + ' L10,' + y(0) + ' Z'} fill="url(#gain)" fillOpacity={0.13} />
        <Line x1={0} x2={320} y1={y(0)} y2={y(0)} stroke={colors.textMuted} strokeDasharray="4 4" />
        <Path d={'M' + points} stroke={min === max ? colors.primary : 'url(#gain)'} strokeWidth={3} fill="none" strokeLinejoin="round" />
        <Line x1={x(month)} x2={x(month)} y1={7} y2={121} stroke={colors.textMuted} />
        <Circle cx={x(month)} cy={y(series[month]!)} r={5} fill={colors.surface} stroke={ink} strokeWidth={3} />
      </Svg>
    </TimeCursor>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      {samples.map(m => <TouchTarget key={m} testID={'switch-at-' + m} onPress={() => setMonth(m)}
        accessibilityLabel={uiJoin(uiDuration(m, 'months'), ' · ', money(series[m]!))}
        accessibilityState={{ selected: month === m }} accessibilityRole="button"
        style={{ flexGrow: 1, flexBasis: '30%', minWidth: 48, borderRadius: 10, backgroundColor: m === month ? colors.primaryMuted : colors.surface }}
        contentStyle={{ alignItems: 'center', justifyContent: 'center', minHeight: 48 }}>
        <AppText weight="700" color={month === m ? 'primary' : 'text'}>{uiCount(m)}</AppText>
        {m === month ? <Animated.View style={{ height: 3, width: 18, backgroundColor: colors.primary, transform: [{ scaleX: reveal }] }} /> : null}
      </TouchTarget>)}
    </View>
    <Fact label="Break-even month" result={result.recovery == null ? 'No break-even' : uiCount(result.recovery)} />
  </View>;
}

type Route = NonNullable<NonNullable<ReturnType<typeof bestCycle>>['best']>;
type TransferEvent = { title: UiCopy; date: string; figure: UiCopy; earning?: string; deadline?: string; returned?: boolean; gain?: number };

// Keep every trip and cost fixed. Only remove the selected reward. At a
// reserve or transit event show the downside if no reward qualifies.
function RewardExposure({ plan, gain }: { plan: Route; gain?: number }) {
  const missed = plan.net - (gain ?? plan.gross);
  const left = plan.net - plan.gross;
  const span = Math.max(1, plan.gross);
  const zero = -left / span;
  const bars = [
    { label: 'Full net', value: plan.net, color: ink.marker },
    { label: gain == null ? 'Net without bonuses' : 'Net without this bonus', value: missed, color: ink.primary },
  ] as const;
  return <View style={{ gap: 4, marginTop: 6 }}>
    {bars.map(bar => <View key={bar.label} style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
        <AppText variant="tiny" style={{ color: ink.helper }}>{uiLabel(bar.label)}</AppText>
        <AppText variant="small" weight="700" style={{ color: bar.color }}>{money(bar.value)}</AppText>
      </View>
      <View style={{ height: 6, backgroundColor: ink.rail, borderRadius: 3 }}>
        <View style={{ height: 6, position: 'absolute', borderRadius: 3, backgroundColor: bar.color,
          left: `${100 * (Math.min(0, bar.value) - left) / span}%`, width: `${100 * Math.abs(bar.value) / span}%` }} />
        <View style={{ height: 10, width: 2, position: 'absolute', left: `${100 * zero}%`, top: -2, marginLeft: -1, backgroundColor: ink.helper }} />
      </View>
    </View>)}
    <AppText variant="tiny" style={{ color: ink.helper }}>{uiLabel('Costs unchanged')}</AppText>
  </View>;
}

/** A full month, including the unused days. Land only on actual settlements.
 * Adjacent trips share a return and departure day. No phantom day in between. */
function SettlementMonth({ plan, route }: { plan: Route; route: TransferEvent[] }) {
  const [focus, select] = useState<number | null>(null);
  const index = Math.min(focus ?? route.length - 1, route.length - 1);
  const selected = route[index]!;
  const days = Number(plan.back.slice(-2)) + plan.spareDays;
  const end = plan.out.slice(0, 8) + days;
  const x = (day: number) => 9 + 302 * (day - 1) / (days - 1);
  const points = route.map(event => x(Number(event.date.slice(-2))));
  const cursor = points[index]!;
  const value = uiJoin(uiDate(selected.date), ' · ', selected.title, ' · ', selected.figure, ' · ',
    selected.gain == null ? 'Net without bonuses' : 'Net without this bonus', ' · ', money(plan.net - (selected.gain ?? plan.gross)));
  return <View style={{ backgroundColor: ink.fill, borderRadius: 14, padding: 12, gap: 4 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4 }}>
      <AppText variant="small" style={{ color: ink.helper }}>{uiLabel('Transfer plan')}</AppText>
      <AppText weight="700" variant="small" style={{ color: ink.marker }}>{uiDate(selected.date)}</AppText>
    </View>
    <TimeCursor testID="settlement-month" label="Transfer plan" value={value} index={index}
      select={select} positions={points.map(p => p / 320)}>
      <Svg width="100%" height={52} viewBox="0 0 320 52" preserveAspectRatio="none" {...DECORATIVE_SVG_ACCESSIBILITY_PROPS}>
        <Line x1={9} x2={311} y1={23} y2={23} stroke={ink.axis} strokeWidth={2} />
        <Line x1={9} x2={points[points.length - 1]!} y1={23} y2={23} stroke={ink.area} strokeWidth={4} />
        {Array.from({ length: days }, (_, i) => <Line key={i} x1={x(i + 1)} x2={x(i + 1)}
          y1={i % 7 ? 43 : 38} y2={48} stroke={i % 7 ? ink.axis : ink.helper} />)}
        {points.map((cx, i) => <Circle key={i} cx={cx} cy={23} r={4} stroke={ink.fill}
          fill={route[i]!.returned ? ink.marker : ink.primary} />)}
        <Line x1={cursor} x2={cursor} y1={2} y2={14} stroke={ink.marker} strokeWidth={2} />
        <Circle cx={cursor} cy={23} r={7} stroke={ink.marker} strokeWidth={3} fill={ink.fill} />
      </Svg>
    </TimeCursor>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
      {[plan.out, end].map(date => <AppText key={date} variant="tiny" style={{ color: ink.helper }}>{uiDate(date, 'day-month')}</AppText>)}
    </View>
    <AppText weight="700" style={{ color: ink.primary }}>{selected.title}</AppText>
    <AppText variant="small" style={{ color: ink.primary }}>{selected.figure}</AppText>
    <RewardExposure plan={plan} gain={selected.gain} />
  </View>;
}

export function TransferTrace({ plan }: { plan: Route }) {
  const { colors } = useTheme();
  const progress = useProgress(plan.schedule.map(s => s.key + s.arrival).join('|'));
  const route: TransferEvent[] = [
    { title: uiLabel('External reserve'), date: plan.out, figure: money(plan.schedule[0]!.amount) },
    ...plan.schedule.flatMap(s => [{ title: linkedAccount(s.bank),
      date: s.arrival, figure: uiJoin(money(s.amount), ' · ', 'Gross bonus', ' ', money(s.gain)), earning: s.earning, deadline: s.deadline, gain: s.gain },
      ...(s.via ? [{ title: uiLabel('MyState Glide'), date: s.via, figure: uiJoin('Internal transfer', ' · ', money(s.amount)) }] : []),
      ...(s.returnOn ? [{ title: uiLabel(s.bank === 'judo' ? 'Nominated reserve' : 'Return transfer'),
        date: s.returnOn, figure: money(s.amount), returned: true }] : [])]),
  ];
  return <View style={{ gap: 12, backgroundColor: colors.surfaceAlt, borderRadius: 16, padding: 14 }} testID="bonus-route">
    <Outcome label={uiJoin('Net bonus', ' · ', 'One cycle')} value={plan.net} />
    <SettlementMonth key={route.map(event => event.date).join('|')} plan={plan} route={route} />
    <Fact label="Reserve required" result={money(plan.cash)} prominent />
    <Fact label="Settled return trips" result={uiCount(plan.trips)} />
    <Fact label="After settlement" result={uiJoin(uiCount(plan.legs), ' · ', plan.schedule.some(s => s.via) ? 'Transfers' : 'External electronic transfers')} />
    <Fact label="Days remaining" result={uiCount(plan.spareDays)} />
    <View>{route.map((node, i) => <View key={i} style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ width: 18, alignItems: 'center' }}>
        {i < route.length - 1 ? <View style={{ position: 'absolute', top: 11, bottom: -11, width: 3, backgroundColor: colors.primaryMuted }}>
          <Animated.View style={{ flex: 1, backgroundColor: colors.primary,
            opacity: progress.interpolate({ inputRange: [i / plan.legs, (i + 1) / plan.legs], outputRange: [0, 1], extrapolate: 'clamp' }) }} />
        </View> : null}
        <View style={{ marginTop: 4, width: 16, height: 16, borderRadius: 8, backgroundColor: colors.surface,
          borderWidth: 4, borderColor: node.returned ? colors.success : colors.primary }} />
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
    <CostBridge inset steps={[[ 'Gross bonus', plan.gross ], ['Transfer fees', -plan.fees],
      ['Extra account costs', -plan.costs], ['Interest forgone', -plan.lost]]} />
  </View>;
}
