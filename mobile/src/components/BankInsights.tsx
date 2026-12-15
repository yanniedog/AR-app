import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';

import {
  bankEventMedianContext,
  marketPulse,
  recentBankEvents,
  topMovers,
  type BankEventRateContext,
  type BankInsightsPayload,
  type BankRateEvent,
} from '../data/bankInsights';
import type { LastVisitState } from '../data/lastVisit';
import {
  bankEventsSinceVisit,
  countBankEventsSinceVisit,
} from '../data/movedSinceVisit';
import { uiCount, uiDate, uiDuration, uiJoin, uiLabel, uiProviderName, uiRate, type UiText } from '../lib/uiCopy';
import { uiChartBps, uiChartMove, uiChartSection } from '../lib/chartUiCopy';
import { buildFeedRowRevision } from '../lib/feedRenderEvidence';
import {
  DEPOSIT_SECTIONS,
  LOAN_SECTIONS,
  isLoanSection,
  moveTone,
} from '../lib/moveSemantics';
import { openBank } from '../lib/nav';
import type { SectionKey } from '../types';
import { MarketBankRow } from './market/MarketBankRow';
import { AppText, Badge, Chip, Divider, Row } from './ui';

function eventA11yLabel(event: BankRateEvent, rateCtx: BankEventRateContext | null): UiText {
  return uiJoin(uiProviderName(event), ' · ', uiChartMove(event.section, event.dir), ' · ', uiChartSection(event.section),
    ' · ', 'Average', ' ', uiChartBps(event.avg_bps), ' · ', uiCount(event.moved), '/', uiCount(event.total), ' ', 'products', ' · ', uiDate(event.date),
    rateCtx ? uiJoin(' · ', 'Median', ' ', uiRate(rateCtx.before), ' → ', uiRate(rateCtx.after)) : null);
}

export const BankMoveRow = React.memo(function BankMoveRow({
  event,
  showDate = true,
  rateContext = null,
  focused = false,
  showProductHint = false,
  onSelect,
}: {
  event: BankRateEvent;
  showDate?: boolean;
  /** Optional median before→after context for the move date. */
  rateContext?: BankEventRateContext | null;
  /** Highlight when this row is the drill-down focus. */
  focused?: boolean;
  /** Makes the product drill-down affordance visible, not merely discoverable by tapping. */
  showProductHint?: boolean;
  /** Stable select handler (keeps React.memo effective across parent renders). */
  onSelect?: (event: BankRateEvent) => void;
}) {
  const verb = uiChartMove(event.section, event.dir);
  const products = uiJoin(uiCount(event.moved), '/', uiCount(event.total), ' ', 'products');
  return (
    <MarketBankRow
      provider={event.provider}
      focused={focused}
      value={uiJoin('Average', ' ', uiChartBps(event.avg_bps))}
      tone={moveTone(event.section, event.avg_bps)}
      accessibilityLabel={eventA11yLabel(event, rateContext)}
      onPress={() => onSelect ? onSelect(event) : openBank(event.provider, { date: event.date, section: event.section })}
    >
      <AppText variant="small" color="textMuted">
        {uiJoin(verb, ' · ', uiChartSection(event.section), showDate ? uiJoin(' · ', uiDate(event.date)) : null)}
      </AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 4, justifyContent: 'space-between' }}>
        <AppText variant="small" color="textMuted">{products}</AppText>
        {rateContext ? (
          <AppText variant="small" weight="600" style={{ fontVariant: ['tabular-nums'] }}>
            {uiJoin('Median', ' ', uiRate(rateContext.before), ' → ', uiRate(rateContext.after))}
          </AppText>
        ) : null}
      </View>
      {showProductHint ? (
        <AppText variant="small" weight="700" color="primary">
          {uiJoin('Changes', ' · ', uiCount(event.moved))}
        </AppText>
      ) : null}
    </MarketBankRow>
  );
});

/** Headline pulse strip: "4 banks moved this week · 6 loan cuts · 2 savings/TD increases". */
export const MarketPulseStrip = React.memo(function MarketPulseStrip({ payload }: { payload: BankInsightsPayload | null }) {
  const pulse = useMemo(() => marketPulse(payload, 7), [payload]);
  const loanPulse = useMemo(() => marketPulse(payload, 7, LOAN_SECTIONS), [payload]);
  const depositPulse = useMemo(() => marketPulse(payload, 7, DEPOSIT_SECTIONS), [payload]);
  if (!pulse) return null;
  const quiet = pulse.banksMoved === 0;
  return (
    <Row gap={6} style={{ flexWrap: 'wrap' }}>
      <Badge
        label={
          uiJoin('Banks', ' · ', uiCount(pulse.banksMoved), ' · ', uiDuration(7, 'days'))
        }
        tone={quiet ? 'muted' : 'primary'}
      />
      {loanPulse?.cuts ? (
        <Badge label={uiJoin('Home loans', ' · ', 'Decrease', ' ', uiCount(loanPulse.cuts))} tone="success" />
      ) : null}
      {loanPulse?.hikes ? (
        <Badge label={uiJoin('Home loans', ' · ', 'Increase', ' ', uiCount(loanPulse.hikes))} tone="danger" />
      ) : null}
      {depositPulse?.hikes ? (
        <Badge
          label={uiJoin('Savings', '/', 'TD', ' · ', 'Increase', ' ', uiCount(depositPulse.hikes))}
          tone="success"
        />
      ) : null}
      {depositPulse?.cuts ? (
        <Badge
          label={uiJoin('Savings', '/', 'TD', ' · ', 'Decrease', ' ', uiCount(depositPulse.cuts))}
          tone="danger"
        />
      ) : null}
    </Row>
  );
});

export const BankMovesFeed = React.memo(function BankMovesFeed({
  payload,
  error,
  sections,
  limit = 8,
  contentRevision,
  onRenderEvidence,
  lastVisitBaseline = null,
}: {
  payload: BankInsightsPayload | null;
  error?: string | null;
  sections?: SectionKey[];
  limit?: number;
  contentRevision?: string;
  onRenderEvidence?: (evidence: {
    expectedCount: number;
    actualCount: number;
    emptyStateRendered: boolean;
  }) => void;
  /** Frozen device last-visit baseline from the parent Market surface. */
  lastVisitBaseline?: LastVisitState | null;
}) {
  const baseline = lastVisitBaseline;
  const [movedOnly, setMovedOnly] = useState(false);
  // Absence of a complete event ledger must not be presented as a total move count.
  const ledgerComplete = payload?.eventLedgerComplete === true;
  const sinceCount = useMemo(
    () => ledgerComplete ? countBankEventsSinceVisit(payload?.events, baseline, sections) : 0,
    [ledgerComplete, payload?.events, baseline, sections],
  );
  const events = useMemo(() => {
    if (movedOnly && baseline && ledgerComplete) {
      return bankEventsSinceVisit(payload?.events, baseline, sections).slice(0, limit);
    }
    return recentBankEvents(payload, { sections, limit });
  }, [payload, sections, limit, movedOnly, baseline, ledgerComplete]);
  const rows = useMemo(
    () =>
      events.map((event) => ({
        event,
        rateContext: payload ? bankEventMedianContext(payload, event) : null,
      })),
    [events, payload],
  );
  const rowRevision = useMemo(() => buildFeedRowRevision(
    contentRevision ?? payload?.run_date ?? 'no-content-revision',
    events.map((event) => `${event.date}:${event.provider}:${event.section}:${movedOnly ? 'since' : 'all'}`),
  ), [contentRevision, events, payload?.run_date, movedOnly]);
  const measuredRows = useRef(new Set<string>());
  useEffect(() => {
    measuredRows.current = new Set();
    if (!payload) return;
    // A keyed row replacement can keep identical native geometry, in which
    // case Android may omit every child onLayout callback. This post-commit
    // signal proves the current React row set rendered; the screen's separate
    // layout probe still verifies that the containing surface reached layout.
    onRenderEvidence?.({
      expectedCount: rows.length,
      actualCount: rows.length,
      emptyStateRendered: rows.length === 0,
    });
  }, [onRenderEvidence, payload, rowRevision, rows.length]);
  const reportRowLayout = useCallback((key: string) => {
    if (measuredRows.current.has(key)) return;
    measuredRows.current.add(key);
    onRenderEvidence?.({
      expectedCount: rows.length,
      actualCount: measuredRows.current.size,
      emptyStateRendered: false,
    });
  }, [onRenderEvidence, rows.length]);
  const reportEmptyLayout = useCallback(() => {
    onRenderEvidence?.({ expectedCount: 0, actualCount: 0, emptyStateRendered: true });
  }, [onRenderEvidence]);
  useEffect(() => {
    if (!sinceCount && movedOnly) setMovedOnly(false);
  }, [sinceCount, movedOnly]);
  if (!payload) {
    if (error) return null;
    return (
      <AppText variant="small" color="textMuted">
        {uiLabel("Loading")}</AppText>
    );
  }
  const sinceControl = sinceCount > 0 ? (
    <Row gap={8} style={{ flexWrap: 'wrap', alignItems: 'center' }}>
      <Chip
        label={uiJoin('Moved', ' · ', uiCount(sinceCount))}
        selected={movedOnly}
        onPress={() => setMovedOnly((value) => !value)}
      />
      <AppText variant="tiny" color="textMuted">{uiLabel('Since last visit')}</AppText>
    </Row>
  ) : null;
  if (!rows.length) {
    return (
      <View style={{ gap: 8 }}>
        {sinceControl}
        <AppText key={rowRevision} variant="small" color="textMuted" onLayout={reportEmptyLayout}>
          {uiLabel("No observations")}</AppText>
      </View>
    );
  }
  return (
    <View style={{ gap: 8 }}>
      {sinceControl}
      {rows.map(({ event, rateContext }, i) => {
        const key = `${rowRevision}:${event.date}-${event.provider}-${event.section}-${i}`;
        return (
        <View key={key} style={{ gap: 8 }} onLayout={() => reportRowLayout(key)}>
          {i > 0 ? <Divider /> : null}
          <BankMoveRow event={event} rateContext={rateContext} />
        </View>
        );
      })}
    </View>
  );
});

export const MoversLeaderboard = React.memo(function MoversLeaderboard({
  payload,
  section,
  windowDays = 30,
  perSide = 3,
}: {
  payload: BankInsightsPayload | null;
  section: SectionKey;
  windowDays?: number;
  perSide?: number;
}) {
  const movers = useMemo(() => topMovers(payload, section, windowDays), [payload, section, windowDays]);
  const moved = movers.filter((m) => m.netBps !== 0);
  if (!moved.length) {
    return (
      <AppText variant="small" color="textMuted">
        {uiJoin(uiChartSection(section), ' · ', 'No observations', ' · ', uiDuration(windowDays, 'days'))}
      </AppText>
    );
  }
  const loan = isLoanSection(section);
  const downs = moved.filter((m) => m.netBps < 0).slice(0, perSide);
  const positiveMoves = moved.filter((m) => m.netBps > 0);
  const ups = positiveMoves
    .slice(Math.max(0, positiveMoves.length - perSide))
    .reverse();
  // Good news first: cuts for loans, increases for savings/TD.
  const groups = loan
    ? [
        { heading: uiLabel('Decrease'), rows: downs },
        { heading: uiLabel('Increase'), rows: ups },
      ]
    : [
        { heading: uiLabel('Increase'), rows: ups },
        { heading: uiLabel('Decrease'), rows: downs },
      ];
  const renderRow = (provider: string, netBps: number, current: number, movedOn: string | null) => {
    const movedLabel = movedOn ? uiDate(movedOn) : uiDuration(windowDays, 'days');
    return (
      <MarketBankRow
        key={provider}
        provider={provider}
        value={uiChartBps(netBps)}
        tone={moveTone(section, netBps)}
        onPress={() => openBank(provider, movedOn ? { date: movedOn, section } : { section })}
        accessibilityLabel={uiJoin(uiProviderName({ provider }), ' · ', uiChartBps(netBps), ' · ', movedLabel, ' · ', 'Median', ' ', uiRate(current))}
      >
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 4, justifyContent: 'space-between' }}>
          <AppText variant="small" color="textMuted">{movedLabel}</AppText>
          <AppText variant="small" color="textMuted">{uiJoin('Median', ' ', uiRate(current))}</AppText>
        </View>
      </MarketBankRow>
    );
  };
  return (
    <View>
      {groups.map((group, gi) =>
        group.rows.length ? (
          <React.Fragment key={group.heading}>
            <AppText
              variant="tiny"
              weight="700"
              color="textFaint"
              style={{ marginBottom: 4, marginTop: gi > 0 && groups[0].rows.length ? 8 : 0 }}
            >
              {uiJoin(group.heading, ' · ', uiDuration(windowDays, 'days'))}
            </AppText>
            {group.rows.map((m, index) => (
              <React.Fragment key={m.provider}>
                {index > 0 ? <Divider /> : null}
                {renderRow(m.provider, m.netBps, m.current, m.movedOn)}
              </React.Fragment>
            ))}
          </React.Fragment>
        ) : null,
      )}
    </View>
  );
});
