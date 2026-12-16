import React, { useMemo, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { DAY_MS, type BankInsightsPayload, type BankMoveDir } from '../../data/bankInsightsTypes';
import { parseYmd } from '../../data/bankHistoryTransform';
import { moveTone } from '../../lib/moveSemantics';
import { uiCount, uiDate, uiJoin, uiLabel } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { SectionKey } from '../../types';
import { ChartInk } from '../viz/ChartInk';
import { Fact } from '../viz/DecisionGraphics';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';

/** Calendar slots are real dates. No event on a partial ledger is unknown.
 * A bank changing in both directions is counted once as mixed that day. */
export function movementDays(payload: BankInsightsPayload, section: SectionKey, days: 7 | 28 = 7) {
  const anchor = payload.run_dates.at(-1) ?? '';
  const end = parseYmd(anchor);
  if (end == null || new Date(end).toISOString().slice(0, 10) !== anchor) return [];
  const observed = new Set(payload.run_dates);
  const slots = new Map(Array.from({ length: days }, (_, i) => [
    new Date(end - DAY_MS * (days - 1 - i)).toISOString().slice(0, 10), new Map<string, BankMoveDir>(),
  ] as const));
  for (const e of payload.events) {
    const day = slots.get(e.date);
    if (!day || e.section !== section || !e.provider) continue;
    const first = day.get(e.provider);
    day.set(e.provider, first && first !== e.dir ? 'mixed' : e.dir);
  }
  return [...slots].map(([date, banks]) => {
    let up = 0, down = 0;
    for (const dir of banks.values()) {
      if (dir === 'hike') up++;
      if (dir === 'cut') down++;
    }
    const previous = new Date(Date.parse(date) - DAY_MS).toISOString().slice(0, 10);
    const complete = payload.eventLedgerComplete === true && observed.has(date) && observed.has(previous);
    return { date, up, down, mixed: banks.size - up - down, providers: [...banks.keys()], complete, known: complete || banks.size > 0 };
  });
}

function caption(day: ReturnType<typeof movementDays>[number]) {
  return uiJoin(uiDate(day.date), ' · ', day.known
    ? uiJoin('↑', ' ', uiCount(day.up), ' · ', '↓', ' ', uiCount(day.down), ' · ', 'Mixed', ' ', uiCount(day.mixed),
      day.complete ? null : uiJoin(' · ', 'Partial'))
    : uiLabel('Unavailable'));
}

export function movementWeeks(payload: BankInsightsPayload, section: SectionKey) {
  const timeline = movementDays(payload, section, 28);
  if (!timeline.length) return [];
  return [0, 7, 14, 21].map(index => {
    const days = timeline.slice(index, index + 7);
    const counts = new Map<string, number>();
    for (const day of days) for (const id of day.providers) counts.set(id, (counts.get(id) ?? 0) + 1);
    const complete = days.filter(day => day.complete).length;
    const repeat = [...counts.values()].filter(n => n > 1).length;
    return { days, start: days[0]!.date, end: days[6]!.date, banks: counts.size, repeat,
      complete, observed: days.some(day => day.known) };
  });
}

export const MovementCalendar = React.memo(function MovementCalendar({ payload, section }: {
  payload: BankInsightsPayload; section: SectionKey;
}) {
  const { colors } = useTheme();
  const [pick, select] = useState<string | null>(null);
  const strip = useRef<ScrollView>(null);
  const weeks = useMemo(() => movementWeeks(payload, section), [payload, section]);
  const pickedWeek = weeks.find(w => w.days.some(d => d.date === pick));
  const week = pickedWeek ?? weeks.at(-1);
  React.useEffect(() => {
    if (pick && !pickedWeek) {
      select(null);
      strip.current?.scrollToEnd?.({ animated: false });
    }
  }, [pick, pickedWeek]);
  if (!week) return null;
  const days = week.days;
  const active = days.find(d => d.date === pick) ?? days.slice().reverse().find(d => d.known) ?? days[6]!;
  const max = Math.max(1, ...weeks.flatMap(w => w.days.map(d => Math.max(d.up, d.down, d.mixed))));
  const peak = Math.max(1, ...weeks.map(w => w.banks));
  const up = moveTone(section, 1) === 'success' ? colors.success : colors.danger;
  const down = moveTone(section, -1) === 'success' ? colors.success : colors.danger;
  const range = uiJoin(uiDate(week.start), ' – ', uiDate(week.end));
  return <View testID="market-calendar" style={{ gap: 8, backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 18 }}>
    <Fact label="Daily movements" result={range} />
    {weeks.some(w => w.observed) ? <>
      <Fact label="Distinct banks" result={week.observed ? uiCount(week.banks) : 'Unavailable'} prominent />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 5 }}>
        {weeks.map((w, index) => {
          const selected = week === w;
          const count = w.observed ? uiJoin(uiCount(w.banks), w.complete < 7 ? uiJoin(' · ', 'Partial') : null) : uiLabel('Unavailable');
          return <TouchTarget key={w.end} accessibilityRole="button" accessibilityState={{ selected }}
            accessibilityLabel={uiJoin(uiDate(w.start), ' – ', uiDate(w.end), ' · ', 'Distinct banks', ' · ', count)}
            onPress={() => select(w.days.slice().reverse().find(d => d.known)?.date ?? w.end)}
            testID={'movement-week-' + index}
            style={{ flexGrow: 1, flexBasis: 58, borderRadius: 12, backgroundColor: selected ? colors.primaryMuted : colors.surface }}
            contentStyle={{ alignItems: 'stretch', paddingHorizontal: 6, paddingVertical: 7, gap: 4 }}>
            <AppText variant="tiny" color="textMuted" style={{ textAlign: 'center' }}>{uiDate(w.start, 'day-month')}</AppText>
            <View style={{ height: 8, borderRadius: 4, overflow: 'hidden', backgroundColor: colors.border }}>
              {w.observed ? <View style={{ height: 8, borderRadius: 4, width: `${100 * w.banks / peak}%`,
                backgroundColor: selected ? colors.primary : colors.textMuted }} /> : null}
            </View>
            <AppText weight="700" variant="small" style={{ textAlign: 'center' }}>{w.observed ? uiJoin(uiCount(w.banks), w.complete < 7 ? '+' : null) : uiLabel('–')}</AppText>
          </TouchTarget>;
        })}
      </View>
      <Fact label="Banks with 2+ move days" result={week.observed ? uiJoin(uiCount(week.repeat),
        week.complete < 7 ? uiJoin(' · ', 'Partial') : null) : 'Unavailable'} />
      <Fact label="Full days" result={uiJoin(uiCount(week.complete), ' / ', uiCount(7))} />
    </> : null}
    <ScrollView ref={strip} horizontal contentContainerStyle={{ flexGrow: 1 }} showsHorizontalScrollIndicator
      onContentSizeChange={() => { if (!pickedWeek) strip.current?.scrollToEnd?.({ animated: false }); }}>
      {days.map(day => <TouchTarget key={day.date} accessibilityRole="button" accessibilityLabel={caption(day)}
        onPress={() => select(day.date)} accessibilityState={{ selected: active === day }}
        style={{ minWidth: 48, flex: 1, borderRadius: 12, backgroundColor: active === day ? colors.primaryMuted : undefined }}
        contentStyle={{ paddingVertical: 8, gap: 6, alignItems: 'center' }}>
        <View style={{ width: 36, height: 88, justifyContent: 'center', alignItems: 'center' }}>
          {day.known ? <ChartInk revision={day.date} height={88}>
            <View style={{ height: 35, justifyContent: 'flex-end', alignItems: 'center' }}>
              <View style={{ width: 17, borderTopLeftRadius: 6, borderTopRightRadius: 6, height: day.up / max * 35, backgroundColor: up }} />
            </View>
            <View style={{ alignSelf: 'center', width: 32, height: 16, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ height: 1, width: 32, backgroundColor: colors.textMuted }} />
              {day.mixed ? <View style={{ position: 'absolute', width: 30 * day.mixed / max, height: 6, borderRadius: 3,
                backgroundColor: colors.text }} /> : null}
            </View>
            <View style={{ height: 35, alignItems: 'center' }}>
              <View style={{ width: 17, borderBottomLeftRadius: 6, borderBottomRightRadius: 6, height: day.down / max * 35, backgroundColor: down }} />
            </View>
          </ChartInk> : <AppText color="textMuted">{uiLabel('–')}</AppText>}
        </View>
        <AppText weight="700" variant="small">{uiCount(Number(day.date.slice(-2)))}</AppText>
      </TouchTarget>)}
    </ScrollView>
    <AppText variant="small" accessibilityLiveRegion="polite">{caption(active)}</AppText>
  </View>;
});
