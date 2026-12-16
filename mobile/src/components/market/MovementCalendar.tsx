import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { DAY_MS, type BankInsightsPayload, type BankMoveDir } from '../../data/bankInsightsTypes';
import { parseYmd } from '../../data/bankHistoryTransform';
import { moveTone } from '../../lib/moveSemantics';
import { uiCount, uiDate, uiJoin, uiLabel } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';

/** Calendar slots are real dates. No event on a partial ledger is unknown.
 * A bank changing in both directions is counted once as mixed that day. */
export function movementDays(payload: BankInsightsPayload, section: SectionKey) {
  const anchor = payload.run_dates.at(-1) ?? '';
  const end = parseYmd(anchor);
  if (end == null || new Date(end).toISOString().slice(0, 10) !== anchor) return [];
  const observed = new Set(payload.run_dates);
  const slots = new Map(Array.from({ length: 7 }, (_, i) => [
    new Date(end - DAY_MS * (6 - i)).toISOString().slice(0, 10), new Map<string, BankMoveDir>(),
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
    return { date, up, down, mixed: banks.size - up - down, complete, known: complete || banks.size > 0 };
  });
}

function caption(day: ReturnType<typeof movementDays>[number]) {
  return uiJoin(uiDate(day.date), ' · ', day.known
    ? uiJoin('↑', ' ', uiCount(day.up), ' · ', '↓', ' ', uiCount(day.down), ' · ', 'Mixed', ' ', uiCount(day.mixed),
      day.complete ? null : uiJoin(' · ', 'Partial'))
    : uiLabel('Unavailable'));
}

export const MovementCalendar = React.memo(function MovementCalendar({ payload, section }: {
  payload: BankInsightsPayload; section: SectionKey;
}) {
  const { colors } = useTheme();
  const [pick, select] = useState<string | null>(null);
  const days = useMemo(() => movementDays(payload, section), [payload, section]);
  const active = days.find(d => d.date === pick) ?? days.slice().reverse().find(d => d.known) ?? days.at(-1);
  if (!active) return null;
  const max = Math.max(1, ...days.map(d => d.up + d.down + d.mixed));
  const up = moveTone(section, 1) === 'success' ? colors.success : colors.danger;
  const down = moveTone(section, -1) === 'success' ? colors.success : colors.danger;
  return <View testID="market-calendar" style={{ gap: 8 }}>
    <AppText weight="700">{uiLabel('Daily movements')}</AppText>
    <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }}>
      {days.map(day => <TouchTarget key={day.date} accessibilityRole="button" accessibilityLabel={caption(day)}
        onPress={() => select(day.date)} accessibilityState={{ selected: active === day }}
        style={{ minWidth: 48, flex: 1, borderRadius: 12, backgroundColor: active === day ? colors.primaryMuted : undefined }}
        contentStyle={{ paddingVertical: 8, gap: 6, alignItems: 'center' }}>
        <View style={{ height: 64, justifyContent: 'flex-end', alignItems: 'center' }}>
          {day.known ? <View style={{ width: 22, overflow: 'hidden', borderTopLeftRadius: 5, borderTopRightRadius: 5 }}>
            <View style={{ height: day.up / max * 62, backgroundColor: up }} />
            <View style={{ height: day.mixed / max * 62, backgroundColor: colors.textMuted }} />
            <View style={{ height: day.down / max * 62, backgroundColor: down }} />
            <View style={{ height: 1, backgroundColor: colors.textMuted }} />
          </View> : <AppText color="textMuted">{uiLabel('–')}</AppText>}
        </View>
        <AppText weight="700" variant="small">{uiCount(Number(day.date.slice(-2)))}</AppText>
      </TouchTarget>)}
    </ScrollView>
    <AppText variant="small" accessibilityLiveRegion="polite">{caption(active)}</AppText>
  </View>;
});
