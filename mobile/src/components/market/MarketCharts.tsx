import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import type { MarketPulse, MoverRow } from '../../data/bankInsights';
import type { RbaCalendar } from '../../data/rbaCalendar';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { uiChartBps } from '../../lib/chartUiCopy';
import { moveTone } from '../../lib/moveSemantics';
import { openBank } from '../../lib/nav';
import { uiDate, uiDuration, uiJoin, uiNumber, uiPercentage, uiProviderName, uiRate } from '../../lib/uiCopy';
import { ledgerMotionDuration } from '../../theme/motion';
import { useTheme } from '../../theme/ThemeProvider';
import type { SectionKey } from '../../types';
import { BankAvatar } from '../BankAvatar';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { MarketBankRow } from './MarketBankRow';

type Target = { date: string; rate: number };

/** The target changes on its effective date. A hold adds an observation at the same level. */
export function cashRateSteps(history: readonly Target[], calendar: RbaCalendar | null, through?: string) {
  if (!through) return null;
  const observations = new Map<string, number>();
  const add = (date: string, rate: number) => {
    if (date <= through && Number.isFinite(rate) && Number.isFinite(Date.parse(date))) observations.set(date, rate);
  };
  for (const point of history) add(point.date, point.rate);
  for (const entry of calendar?.decisions ?? []) add(entry.effective ?? entry.date, entry.rate);
  const dates = [...observations.keys()].sort().slice(-12);
  if (dates.length < 2 || dates[dates.length - 1] !== through) return null;
  const values = dates.map(date => observations.get(date)!);
  const low = Math.min(...values), high = Math.max(...values);
  const start = Date.parse(dates[0]!), span = Date.parse(through) - start;
  if (span <= 0) return null;
  const points = dates.map((date, i) => ({
    date, rate: values[i]!,
    x: 320 * (Date.parse(date) - start) / span,
    y: low === high ? 24 : 44 - 40 * (values[i]! - low) / (high - low),
  }));
  const path = points.map(({ x, y }, i) => i ? `H${x}V${y}` : `M0,${y}`).join('');
  return { points, path, low, high };
}

export const CashRateTrace = React.memo(function CashRateTrace({ history, calendar, through }: {
  history: readonly Target[]; calendar: RbaCalendar | null; through?: string;
}) {
  const { colors } = useTheme();
  const series = useMemo(() => cashRateSteps(history, calendar, through), [history, calendar, through]);
  if (!series) return null;
  const { points, path, low, high } = series;
  return (
    <View testID="cash-rate-trace" style={{ width: '100%', gap: 4 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ justifyContent: low === high ? 'center' : 'space-between', minHeight: 52 }}>
          <AppText variant="tiny" color="textMuted">{uiPercentage(high)}</AppText>
          {low !== high ? <AppText variant="tiny" color="textMuted">{uiPercentage(low)}</AppText> : null}
        </View>
        <View style={{ flex: 1 }} accessible accessibilityRole="image"
          accessibilityLabel={uiJoin('Cash rate', ' · ', uiDate(points[0]!.date), ' – ', uiDate(through), ' · ',
            'Min', ' ', uiPercentage(low), ' · ', 'Max', ' ', uiPercentage(high))}>
          <Svg width="100%" height={52} viewBox="0 0 320 52" preserveAspectRatio="none">
            <Defs>
              <LinearGradient id="cashFill" x1="0" x2="0" y1="0" y2="1">
                <Stop offset="0" stopColor={colors.primary} stopOpacity={0.28} />
                <Stop offset="1" stopColor={colors.primary} stopOpacity={0.02} />
              </LinearGradient>
            </Defs>
            <Path d={`${path}V52H0Z`} fill="url(#cashFill)" />
            <Path d={path} stroke={colors.primary} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
          </Svg>
        </View>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 12 }}>
        <AppText variant="tiny" color="textMuted">{uiDate(points[0]!.date)}</AppText>
        <AppText variant="tiny" color="textMuted">{uiDate(through)}</AppText>
      </View>
    </View>
  );
});

export function MovementMix({ pulse, section }: { pulse: MarketPulse; section: SectionKey }) {
  const { colors } = useTheme();
  const parts = [
    [pulse.banksUp, moveTone(section, 1) === 'success' ? colors.success : colors.danger],
    [pulse.banksDown, moveTone(section, -1) === 'success' ? colors.success : colors.danger],
    [pulse.banksMixed, colors.textMuted],
  ] as const;
  if (!pulse.banksMoved) return null;
  return (
    <View accessible={false} style={{ flexDirection: 'row', height: 8, borderRadius: 4, overflow: 'hidden', gap: 2 }}>
      {parts.map(([count, color], i) => count > 0
        ? <View key={i} style={{ flex: count, backgroundColor: color }} /> : null)}
    </View>
  );
}

function focusLabel(row: MoverRow, days: number) {
  return uiJoin(uiProviderName({ provider: row.provider }), ' · ', uiChartBps(row.netBps), ' · ',
    row.movedOn ? uiDate(row.movedOn) : uiDuration(days, 'days'), ' · ', 'Median', ' ', uiRate(row.current));
}

export function MoverChart({ rows, section, days }: { rows: MoverRow[]; section: SectionKey; days: number }) {
  const { colors } = useTheme();
  const { fontScale } = useWindowDimensions();
  const [choice, setChoice] = useState<string | null>(null);
  const selected = rows.find(row => row.provider === choice) ?? rows[0];
  const peak = Math.max(...rows.map(row => Math.abs(row.netBps)));
  const duration = ledgerMotionDuration(useReducedMotion(), 'state');
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!duration) { opacity.setValue(1); return; }
    opacity.setValue(0.55);
    const transition = Animated.timing(opacity, { toValue: 1, duration, useNativeDriver: true });
    transition.start();
    return () => transition.stop();
  }, [duration, opacity, selected?.provider]);
  if (!selected || !peak) return null;
  const scale = Math.max(1, fontScale);
  const width = Math.ceil(Math.max(52, (String(Math.trunc(peak)).length + 3) * 9) * scale);
  const both = rows.some(row => row.netBps > 0) && rows.some(row => row.netBps < 0);
  const extent = both ? 54 : 78;
  return (
    <View style={{ gap: 8 }}>
      <AppText variant="tiny" color="textMuted">{uiJoin('Median', ' · ', 'bps')}</AppText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
        {rows.map(row => {
          const active = row.provider === selected.provider;
          const tone = moveTone(section, row.netBps) === 'success' ? 'success' : 'danger';
          const rise = row.netBps > 0;
          const length = extent * Math.abs(row.netBps) / peak;
          const bar = <View style={{ height: length, width: 23, backgroundColor: colors[tone],
            borderTopLeftRadius: rise ? 5 : 0, borderTopRightRadius: rise ? 5 : 0,
            borderBottomLeftRadius: rise ? 0 : 5, borderBottomRightRadius: rise ? 0 : 5 }} />;
          return (
            <TouchTarget key={row.provider} accessibilityRole="button" accessibilityState={{ selected: active }}
              accessibilityLabel={focusLabel(row, days)} onPress={() => setChoice(row.provider)}
              style={{ minWidth: width, flex: 1, borderRadius: 12, backgroundColor: active ? colors.primaryMuted : undefined }}
              contentStyle={{ alignSelf: 'stretch', alignItems: 'center', paddingVertical: 8 }}>
              <AppText variant="tiny" weight="700" color={tone} style={{ marginBottom: 8 }}>
                {uiJoin(rise ? '+' : '−', uiNumber(Math.abs(row.netBps), 1))}
              </AppText>
              {both || rise ? <View style={{ height: extent, justifyContent: 'flex-end' }}>{rise ? bar : null}</View> : null}
              <View style={{ height: 1, alignSelf: 'stretch', backgroundColor: colors.textFaint }} />
              {both || !rise ? <View style={{ height: extent }}>{rise ? null : bar}</View> : null}
              <View style={{ marginTop: 10 }}><BankAvatar provider={row.provider} width={46} height={34} inset={2} /></View>
            </TouchTarget>
          );
        })}
      </ScrollView>
      <Animated.View style={{ opacity }}>
        <MarketBankRow provider={selected.provider} value={uiChartBps(selected.netBps)} tone={moveTone(section, selected.netBps)}
          accessibilityLabel={focusLabel(selected, days)}
          onPress={() => openBank(selected.provider, selected.movedOn ? { date: selected.movedOn, section } : { section })}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 4, justifyContent: 'space-between' }}>
            <AppText variant="small" color="textMuted">{selected.movedOn ? uiDate(selected.movedOn) : uiDuration(days, 'days')}</AppText>
            <AppText variant="small" color="textMuted">{uiJoin('Median', ' ', uiRate(selected.current))}</AppText>
          </View>
        </MarketBankRow>
      </Animated.View>
    </View>
  );
}
