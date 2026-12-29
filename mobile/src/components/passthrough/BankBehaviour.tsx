import { observedBehaviourWindow } from '../../data/observedBankBehaviour';
import React, { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import type { SectionKey } from '../../types';
import { filterBankInsightsForSuitability } from '../../data/bankInsights';
import { isSuitabilityFilterReady } from '../../data/suitabilityGate';
import { hasMandatoryRequirements, isMandatoryEligibilityReady } from '../../data/eligibilityGate';
import { verifiedCatalogueDetails } from '../../data/detailsCatalogue';
import { useSuitabilityRevision } from '../../hooks/useSuitabilityRevision';
import { useStore } from '../../data/store';
import { bankBehaviourForSection, type BankBehaviour } from '../../data/bankBehaviourRanking';
import { currentBehaviourMatchCount, customerBehaviourAmount, helpfulBehaviourDirection, type BehaviourDirection } from '../../data/customerBankBehaviour';
import { uiCount, uiDate, uiJoin, uiLabel, uiNumber, uiSectionName, type UiText } from '../../lib/uiCopy';
import { BankCutAnnouncements } from './BankCutAnnouncements';
import { AppText, Badge, Card } from '../ui';

export function useBankBehaviour(section: SectionKey) {
  const raw = useStore(s => s.bankInsights);
  const source = useStore(s => s.source);
  const core = useStore(s => s.core);
  const integrity = useStore(s => s.coreIntegrity);
  const preference = useStore(s => s.prefs.includeNonStandard);
  const detailsPayload = useStore(s => s.details);
  const manifest = useStore(s => s.manifest);
  const ensureDetails = useStore(s => s.ensureDetails);
  const revision = useSuitabilityRevision();
  const requirements = hasMandatoryRequirements();
  // Bank behaviour is broad advertised-rate evidence, not a matched historical
  // offer catalogue. With a mandatory profile, only current matches can be
  // counted; the historical provider aggregate cannot establish eligibility.
  const includeNonStandard = !requirements || preference;
  const details = verifiedCatalogueDetails(core, integrity, manifest, detailsPayload)?.products;
  const payload = useMemo(() => requirements ? null : filterBankInsightsForSuitability(raw, core, true, details, revision, integrity),
    [raw, core, requirements, details, revision, integrity]);
  const ready = isSuitabilityFilterReady(includeNonStandard);
  const detailsVerified = details != null;
  useEffect(() => {
    if (core && (!ready || (requirements && !detailsVerified))) void ensureDetails({ force: true });
  }, [core, ready, requirements, detailsVerified, ensureDetails]);
  const calendar = useStore(s => s.rbaCalendar);
  const date = core?.run_date;
  const calendarCurrent = useStore(s => Boolean(s.rbaCalendarSha && s.rbaCalendarSha === s.manifest?.files.rba_calendar?.sha256));
  const ensureHistory = useStore(s => s.ensureBankInsights);
  const ensureCalendar = useStore(s => s.ensureRbaCalendar);
  const error = useStore(s => s.bankInsightsError || s.rbaCalendarError);
  useEffect(() => {
    if (date && !requirements) { void ensureHistory(); void ensureCalendar(); }
  }, [date, requirements, ensureCalendar, ensureHistory]);
  return useMemo(() => {
    const unavailable = Boolean(error || (raw && date && raw.run_date !== date));
    const usable = !unavailable && ready && raw && date && calendar && calendarCurrent;
    if (requirements) {
      const current = source === 'remote' && core && manifest && integrity?.core === core &&
        integrity.coreSha256 === manifest.files.core.sha256 && integrity.runDate === core.run_date && core.run_date === manifest.run_date;
      const evidenceReady = current && ready && isMandatoryEligibilityReady() && detailsVerified;
      const currentMatches = core ? currentBehaviourMatchCount(core.sections[section].rates, includeNonStandard, details, Boolean(evidenceReady)) : null;
      return { status: 'requirements' as const, requirements, currentMatches, hike: [], cut: [], providerCount: 0, observed: {hike: null, cut: null} };
    }
    const current = source === 'remote' && core && manifest && integrity?.core === core &&
      integrity.coreSha256 === manifest.files.core.sha256 && integrity.runDate === core.run_date && core.run_date === manifest.run_date;
    return {
      status: unavailable || (usable && !payload) ? 'unavailable' as const : usable ? 'ready' as const : 'loading' as const,
      requirements, currentMatches: null,
      ...(usable && payload ? bankBehaviourForSection(payload, calendar, section) : { hike: [], cut: [] }),
      observed: usable && payload && current && payload.eventLedgerNormalizationVersion === 1 ? {hike: observedBehaviourWindow(payload, calendar, section, 'hike'), cut: observedBehaviourWindow(payload, calendar, section, 'cut')} : {hike: null, cut: null},
      providerCount: usable && payload ? Object.values(payload.banks).filter(sections => sections[section] != null).length : 0,
    };
  }, [raw, source, core, manifest, integrity, ready, payload, calendar, calendarCurrent, date, section, error, revision, requirements, includeNonStandard, details, detailsVerified]);
}



export function bankBehaviourScopeLabel(section: SectionKey, requirements: boolean): UiText {
  return uiJoin('Advertised rates', ' · ', requirements ? 'Saved match unverified' : uiJoin('All published rates', ' · ', 'Eligibility unverified'), section === 'TD' ? uiJoin(' · ', 'New accounts', ' / ', 'Rollovers') : null);
}

export function behaviourDelay(row: Pick<BankBehaviour, 'days' | 'responses'>): UiText {
  if (row.days === null) return uiLabel(row.responses === 0 ? 'No sustained move' : 'Mixed');
  if (row.days === 0) return uiLabel('Same day');
  return uiJoin(uiNumber(row.days, Number.isInteger(row.days) ? 0 : 1), ' ', row.days === 1 ? 'day' : 'days');
}

/** Latest measured RBA decision across a ranking; rows that end earlier show their own date. */
export function latestBehaviourDecision(rows: readonly BankBehaviour[]) {
  return rows.reduce((latest, row) => row.latestDecision > latest ? row.latestDecision : latest, '');
}

function Fact({ label, children }: { label: UiText; children: React.ReactElement }) {
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 12, rowGap: 2, minHeight: 28 }}>
    <AppText variant="small" color="textMuted" style={{ flexShrink: 1 }}>{label}</AppText>
    {children}
  </View>;
}

/** sharedDecision: the list header already states the latest decision and observation window. */
export function BehaviourFacts({ row, sharedDecision, section, direction }: { row: BankBehaviour; sharedDecision?: string; section: SectionKey; direction: BehaviourDirection }) {
  const benefit = customerBehaviourAmount(section, direction, row.percent);
  const delay = row.percent > 0 || row.responses === 0 ? behaviourDelay(row) : uiLabel('Timing unknown');
  return <View>
    <Fact label={uiLabel('Time to move')}>
      <AppText weight="700" color={row.days === null || row.percent <= 0 ? 'textMuted' : 'text'}>{delay}</AppText>
    </Fact>
    <Fact label={uiLabel(row.observedThrough ? 'Passed on so far' : 'Passed on')}>
      <Badge tone={benefit > 0 ? 'success' : benefit < 0 ? 'danger' : 'muted'} label={uiJoin(uiNumber(row.percent), '%', ' · ', row.amount)} />
    </Fact>
    <Fact label={uiLabel('Decisions followed')}>
      <AppText variant="small" weight="600">{uiJoin(uiCount(row.responses), ' ', 'of', ' ', uiCount(row.decisions))}</AppText>
    </Fact>
    <Fact label={uiLabel('Coverage')}>
      <AppText variant="small" weight="600">{uiJoin(uiCount(row.decisions), ' ', 'of', ' ', uiCount(row.eligibleDecisionDates.length))}</AppText>
    </Fact>
    {row.latestDecision && row.latestDecision !== sharedDecision ? <Fact label={uiLabel('Latest RBA decision')}>
      <AppText variant="small" weight="600">{uiDate(row.latestDecision)}</AppText>
    </Fact> : null}
    {row.observedThrough && sharedDecision === undefined ? <Fact label={uiLabel('Through')}>
      <AppText variant="small" weight="600">{uiDate(row.observedThrough)}</AppText>
    </Fact> : null}
  </View>;
}

export function ProductBankBehaviour({ section, provider, product, rateType }: { section: SectionKey; provider: string; product?: string; rateType?: string | null }) {
  const model = useBankBehaviour(section);
  const helpful = helpfulBehaviourDirection(section);
  return <Card variant="outlined" style={{ gap: 12, marginBottom: 16 }}>
    <AppText variant="h3" accessibilityRole="header">{uiLabel('Bank behaviour')}</AppText>
    <AppText variant="small" color="textMuted">{uiJoin(uiSectionName(section), ' · ', bankBehaviourScopeLabel(section, model.requirements))}</AppText>
    {([helpful, helpful === 'hike' ? 'cut' : 'hike'] as const).map(direction => {
      const rows = model[direction];
      const row = rows.find(r => r.provider === provider);
      const direct = !row && model.status === 'ready' ? model.observed[direction]?.events.filter(event => event.provider === provider).sort((a,b)=>b.date.localeCompare(a.date)) : undefined;
      return <View key={direction} style={{ gap: 2 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <AppText variant="small" weight="700">{uiLabel(direction === 'hike' ? 'RBA rises' : 'RBA cuts')}</AppText>
        </View>
        {row ? <BehaviourFacts row={row} section={section} direction={direction} /> : <><AppText variant="small" color="textMuted">{uiLabel(model.status === 'loading' ? 'Loading' : model.status === 'unavailable' ? 'Observations unavailable' : model.status === 'requirements' ? 'Saved match unverified' : 'Insufficient history')}</AppText>
          {direct?.length ? <View style={{gap:2}}>
            <AppText variant="small" weight="600">{uiJoin('Recorded daily moves',' · ',uiCount(direct.length),' · ','Provider-level observations')}</AppText>
            <AppText variant="tiny" color="textMuted">{uiLabel('Incomplete history – not RBA pass-through')}</AppText>
            <AppText variant="small">{uiJoin(uiDate(direct[0].date),' · ',uiNumber(direct[0].avg_bps,1),' ','bps',' · ',uiCount(direct[0].moved),' / ',uiCount(direct[0].total),' ','Products')}</AppText>
          </View>:null}</>}
      </View>;
    })}
    {!model.requirements ? <BankCutAnnouncements section={section} provider={provider} product={product} rateType={rateType} /> : null}
  </Card>;
}
