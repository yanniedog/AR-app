import React, { useMemo, useState } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { chartPanel as ink } from '../../theme/chartPanel';
import { ChartInk } from '../viz/ChartInk';
import { TimeCursor } from '../viz/TimeCursor';

import type { MarketPulse, MoverRow } from '../../data/bankInsights';
import type { RbaCalendar } from '../../data/rbaCalendar';
import { uiChartBps } from '../../lib/chartUiCopy';
import { moveTone } from '../../lib/moveSemantics';
import { openBank } from '../../lib/nav';
import { uiDate, uiDuration, uiJoin, uiNumber, uiPercentage, uiProviderName, uiRate } from '../../lib/uiCopy';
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
  const series = useMemo(() => cashRateSteps(history, calendar, through), [history, calendar, through]);
  const [pick, select] = useState<string | null>(null);
  if (!series) return null;
  const { points, path, low, high } = series;
  const last = points.at(-1)!;
  const selected = points.find(p => p.date === pick) ?? points[0]!;
  const index = points.indexOf(selected);
  const change = uiChartBps((last.rate - selected.rate) * 100);
  const delta = uiJoin(uiDate(selected.date), ' · ', uiPercentage(selected.rate), ' → ', uiDate(last.date), ' · ', change);
  return (
    <View testID="cash-rate-trace" style={{ width: '100%', gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ justifyContent: low === high ? 'center' : 'space-between', minHeight: 66 }}>
          <AppText variant="tiny" style={{ color: ink.helper }}>{uiPercentage(high)}</AppText>
          {low !== high ? <AppText variant="tiny" style={{ color: ink.helper }}>{uiPercentage(low)}</AppText> : null}
        </View>
        <View style={{ flex: 1 }}>
          <TimeCursor testID="cash-rate-inspect" positions={points.map(p => (p.x + 5) / 330)} index={index}
            label={uiJoin('Cash rate', ' · ', 'Min', ' ', uiPercentage(low), ' · ', 'Max', ' ', uiPercentage(high))}
            value={delta} select={i => select(points[i]!.date)}>
          <ChartInk height={66} revision={path}>
            <Svg width="100%" height={66} viewBox="-5 -2 330 56" preserveAspectRatio="none">
              <Defs>
                <LinearGradient id="cashFill" x1="0" x2="0" y1="0" y2="1">
                  <Stop offset="0" stopColor={ink.marker} stopOpacity={0.32} />
                  <Stop offset="1" stopColor={ink.marker} stopOpacity={0.02} />
                </LinearGradient>
              </Defs>
              <Path d="M0 44H320M0 4H320" stroke={ink.rail} strokeDasharray="3 4" strokeWidth={1} />
              <Path d={`${path}V52H0Z`} fill="url(#cashFill)" />
              <Path d={path} stroke={ink.marker} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
              <Path d={`M${selected.x} 0V52`} stroke={ink.primary} strokeWidth={1} />
            </Svg>
            {points.map(p => {
              const radius = p === selected ? 5 : 3;
              return <View key={p.date} style={{ position: 'absolute', borderRadius: radius, width: 2 * radius,
                height: 2 * radius, left: `${100 * (p.x + 5) / 330}%`, top: 66 * (p.y + 2) / 56,
                marginTop: -radius, marginLeft: -radius, borderWidth: 1, borderColor: ink.fill,
                backgroundColor: p === selected ? ink.primary : ink.marker }} />;
            })}
          </ChartInk>
          </TimeCursor>
        </View>
      </View>
      <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: 6 }}>
        <AppText variant="tiny" style={{ color: ink.primary }}>{uiJoin(uiDate(selected.date), ' · ', uiPercentage(selected.rate))}</AppText>
        <AppText variant="tiny" weight="700" style={{ color: ink.marker }}>{uiJoin('→', ' ', uiDate(last.date), ' · ', change)}</AppText>
      </View>
    </View>
  );
});

type MovementCounts = Pick<MarketPulse, 'banksUp' | 'banksDown' | 'banksMixed' | 'banksMoved'>;
export function MovementMix({ pulse, section }: { pulse: MovementCounts; section: SectionKey }) {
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
      {/* Keep motion on the column press. The selected figures must remain fully legible. */}
      <MarketBankRow provider={selected.provider} value={uiChartBps(selected.netBps)} tone={moveTone(section, selected.netBps)}
        accessibilityLabel={focusLabel(selected, days)}
        onPress={() => openBank(selected.provider, selected.movedOn ? { date: selected.movedOn, section } : { section })}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 4, justifyContent: 'space-between' }}>
          <AppText variant="small" color="textMuted">{selected.movedOn ? uiDate(selected.movedOn) : uiDuration(days, 'days')}</AppText>
          <AppText variant="small" color="textMuted">{uiJoin('Median', ' ', uiRate(selected.current))}</AppText>
        </View>
      </MarketBankRow>
    </View>
  );
}
