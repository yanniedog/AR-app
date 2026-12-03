import React, { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import type { SectionKey } from '../../types';
import { filterBankInsightsForSuitability } from '../../data/bankInsights';
import { isSuitabilityFilterReady } from '../../data/suitabilityGate';
import { useSuitabilityRevision } from '../../hooks/useSuitabilityRevision';
import { useStore } from '../../data/store';
import { bankBehaviourForSection, type BankBehaviour } from '../../data/bankBehaviourRanking';
import { uiCount, uiDate, uiJoin, uiLabel, uiNumber, uiPercentage, uiSectionName } from '../../lib/uiCopy';
import { BankCutAnnouncements } from './BankCutAnnouncements';
import { AppText, Badge, Card } from '../ui';

export function useBankBehaviour(section: SectionKey, scope: 'bank' | 'matching' = 'bank') {
  const raw = useStore(s => s.bankInsights);
  const core = useStore(s => s.core);
  const integrity = useStore(s => s.coreIntegrity);
  const includeNonStandard = useStore(s => scope === 'bank' || s.prefs.includeNonStandard);
  const details = useStore(s => s.details?.products);
  const ensureDetails = useStore(s => s.ensureDetails);
  const revision = useSuitabilityRevision();
  const payload = useMemo(() => filterBankInsightsForSuitability(raw, core, includeNonStandard, details, revision, integrity),
    [raw, core, includeNonStandard, details, revision, integrity]);
  const ready = isSuitabilityFilterReady(includeNonStandard);
  useEffect(() => {
    if (core && !ready) void ensureDetails({ force: true });
  }, [core, ready, ensureDetails]);
  const calendar = useStore(s => s.rbaCalendar);
  const date = core?.run_date;
  const calendarCurrent = useStore(s => Boolean(s.rbaCalendarSha && s.rbaCalendarSha === s.manifest?.files.rba_calendar?.sha256));
  const ensureHistory = useStore(s => s.ensureBankInsights);
  const ensureCalendar = useStore(s => s.ensureRbaCalendar);
  const error = useStore(s => s.bankInsightsError || s.rbaCalendarError);
  useEffect(() => {
    if (date) { void ensureHistory(); void ensureCalendar(); }
  }, [date, ensureCalendar, ensureHistory]);
  return useMemo(() => {
    const unavailable = Boolean(error || (raw && date && raw.run_date !== date));
    const usable = !unavailable && ready && raw && date && calendar && calendarCurrent;
    return {
      status: unavailable ? 'unavailable' as const : usable ? 'ready' as const : 'loading' as const,
      ...(usable && payload ? bankBehaviourForSection(payload, calendar, section) : { hike: [], cut: [] }),
    };
  }, [raw, ready, payload, calendar, calendarCurrent, date, section, error]);
}

export function BehaviourFacts({ row }: { row: BankBehaviour }) {
  const tone = row.amount === 'Full' || row.amount === 'Near full' ? 'primary' : row.amount === 'Above full' ? 'warning' : row.amount === 'Opposite direction' ? 'danger' : 'muted';
  return <View style={{ gap: 5 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
      <Badge tone={tone} label={uiJoin(row.observedThrough ? 'Pass-through so far' : 'Pass-through', ' · ', row.amount, ' · ', uiPercentage(row.percent))} />
      <AppText weight="600" variant="small" color={row.days === 0 ? 'primary' : row.days === null ? 'textMuted' : 'text'}>{row.days === null ? uiLabel(row.responses === 0 ? 'No sustained move' : 'No typical delay') : row.days === 0 ? uiLabel('Announcement day') : uiJoin(uiNumber(row.days, Number.isInteger(row.days) ? 0 : 1), ' ', row.days === 1 ? 'day' : 'days')}</AppText>
    </View>
    <AppText variant="tiny" color="textMuted">{uiJoin('Sustained responses', ' · ', uiCount(row.responses), ' / ', uiCount(row.decisions), ' · ', 'Latest decision', ' ', uiDate(row.latestDecision), row.observedThrough ? uiJoin(' · ', 'Through', ' ', uiDate(row.observedThrough)) : null)}</AppText>
  </View>;
}

export function ProductBankBehaviour({ section, provider, product, rateType }: { section: SectionKey; provider: string; product?: string; rateType?: string | null }) {
  const model = useBankBehaviour(section);
  return <Card variant="outlined" style={{ gap: 10, marginBottom: 16 }}>
    <AppText variant="h3" accessibilityRole="header">{uiLabel('Bank behaviour')}</AppText>
    <AppText variant="small" color="textMuted">{uiJoin(uiSectionName(section), ' · ', 'Bank-wide advertised rates')}</AppText>
    {(['hike', 'cut'] as const).map(direction => {
      const row = model[direction].find(r => r.provider === provider);
      return <View key={direction} style={{ gap: 4 }}>
        <AppText variant="small" weight="700">{uiLabel(direction === 'hike' ? 'RBA rises' : 'RBA cuts')}</AppText>
        {row?.rank != null ? <AppText variant="tiny" color="textMuted">{uiJoin('Timing rank', ' · ', uiCount(row.rank))}</AppText> : null}
        {row ? <BehaviourFacts row={row} /> : <AppText variant="small" color="textMuted">{uiLabel(model.status === 'loading' ? 'Loading' : model.status === 'unavailable' ? 'Observations unavailable' : 'Insufficient history')}</AppText>}
      </View>;
    })}
    <BankCutAnnouncements section={section} provider={provider} product={product} rateType={rateType} />
  </Card>;
}
