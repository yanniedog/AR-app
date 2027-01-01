import { router } from 'expo-router';
import { providerMatchesSearch } from '../../data/bankBrand';
import { sectionSegmentOptions } from '../../data/interests';
import Ionicons from '../icons/AppIcon';
import { FlashList } from '@shopify/flash-list';
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, Share, useWindowDimensions, View } from 'react-native';

import { FLASH_LIST_DRAW_DISTANCE, FLASH_LIST_VIEWABILITY_CONFIG } from '../../lib/flashListDefaults';
import type { BankInsightsPayload } from '../../data/bankInsights';
import { buildBankResponseDrillDown } from '../../data/bankResponseDrillDown';
import { rankBankResponseIndex, type BankResponseIndexRow } from '../../data/bankResponseIndex';
import { buildCompactBankResponseWindows } from '../../data/bankResponseModel';
import { bankResponseWindowShareText } from '../../data/bankResponseShareReceipt';
import type { RbaCalendar } from '../../data/rbaCalendar';
import { useStore } from '../../data/store';
import { logSwallowedError } from '../../lib/degradationLog';
import {
  usePerformanceAuditProbe,
  usePerformanceAuditSurface,
} from '../../hooks/usePerformanceAuditReadiness';
import { useSavedProviders } from '../../hooks/useSavedProviders';
import { openBank } from '../../lib/nav';
import { auditActionString } from '../../lib/performanceAuditActionParams';
import type { SectionKey } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { BankAvatar } from '../BankAvatar';
import { SearchBar, SegmentedControl } from '../controls';
import { responsiveScreenContentStyle } from '../Screen';
import { androidRipple, AppText, Badge, Button, Row } from '../ui';
import { uiCount, uiLabel, uiDate, uiJoin, uiNumber, uiProviderName, useProviderSearchInput } from '../../lib/uiCopy';
import {
  uiChartBps,
  uiChartPp,
  uiChartPercent,
  uiBankResponseMove,
  uiBankResponseStatus,
  uiBankResponseTiming,
} from '../../lib/chartUiCopy';
import { ledgerContentMaxWidth, ledgerHorizontalGutter } from '../../theme/layout';
import { BankResponseProductMoves } from './BankResponseProductMoves';

const EXPAND_PAD_LEFT = 52;

/** Chart width inside the reading measure after gutters and expand inset. */
export function bankResponseDrillWidth(windowWidth: number, expandPadLeft = EXPAND_PAD_LEFT): number {
  const gutter = ledgerHorizontalGutter(windowWidth);
  const frame = Math.min(windowWidth, ledgerContentMaxWidth('reading') + gutter * 2);
  return Math.max(220, frame - gutter * 2 - expandPadLeft);
}

function DecisionArrow({ newer, disabled, onPress }: { newer: boolean; disabled: boolean; onPress: () => void }) {
  const theme = useTheme();
  return <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={newer ? 'Next date' : 'Previous date'}
    accessibilityState={{ disabled }}
    disabled={disabled}
    android_ripple={androidRipple(theme.colors.primaryMuted)}
    style={({ pressed }) => ({ width: 48, height: 48, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : pressed ? 0.75 : 1 })}
  >
    <Ionicons name={newer ? 'chevron-forward' : 'chevron-back'} size={20} color={theme.colors.text} />
  </Pressable>;
}

function indexTone(index: number | null): 'success' | 'warning' | 'danger' | 'muted' {
  if (index == null) return 'muted';
  if (index >= 75) return 'success';
  if (index >= 40) return 'warning';
  return 'danger';
}

function rankLabel(rank: number | null) {
  return rank == null ? uiLabel('—') : uiCount(rank);
}

const LeaderboardRow = memo(function LeaderboardRow({
  item,
  open,
  saved,
  expanded,
  onToggle,
  decisionDate,
  section,
  drillWidth,
  drillLoading,
  drillModel,
}: {
  item: BankResponseIndexRow;
  open: boolean;
  saved: boolean;
  expanded: boolean;
  onToggle: (provider: string) => void;
  decisionDate: string;
  section: SectionKey;
  drillWidth: number;
  drillLoading: boolean;
  drillModel: ReturnType<typeof buildBankResponseDrillDown> | null;
}) {
  const theme = useTheme();
  const [measuredDrillWidth, setMeasuredDrillWidth] = useState<number | null>(null);
  const statusLabel = item.status ? uiBankResponseStatus(item.status, open) : null;
  const indexLabel = item.index == null ? uiLabel('Unscored') : uiNumber(item.index);
  const move = uiBankResponseMove(item.row);
  const after = uiBankResponseTiming(item.row);
  const onPress = useCallback(() => onToggle(item.provider), [item.provider, onToggle]);
  const openProfile = useCallback(() => openBank(item.provider, item.daysAfter != null
    ? { date: new Date(Date.parse(`${decisionDate}T00:00:00Z`) + item.daysAfter! * 86_400_000).toISOString().slice(0, 10), section }
    : { section }), [decisionDate, item.daysAfter, item.provider, section]);
  useEffect(() => {
    if (!expanded) setMeasuredDrillWidth(null);
  }, [expanded]);

  return (
    <View style={{ borderBottomWidth: 1, borderColor: theme.colors.border }}>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={uiJoin(
          item.rank != null ? uiJoin(uiLabel('Rank'), ' ', uiCount(item.rank), ' · ') : null,
          uiProviderName(item),
          saved ? uiJoin(' · ', 'Saved') : null,
          ' · ',
          uiLabel('Response index'),
          ' ',
          indexLabel,
          statusLabel ? uiJoin(' · ', statusLabel) : null,
          ' · ',
          'First move',
          ' · ',
          move,
          ' · ',
          'After',
          ' · ',
          after,
          item.unverified ? uiJoin(' · ', 'Unverified') : null,
          expanded ? uiJoin(' · ', uiLabel('Collapse')) : uiJoin(' · ', uiLabel('Expand')),
        )}
        android_ripple={androidRipple(theme.colors.primaryMuted)}
        style={({ pressed }) => ({ minHeight: 72, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12,
          backgroundColor: expanded || pressed ? theme.colors.surfaceAlt : 'transparent' })}
      >
        <AppText
          variant={item.rank != null && item.rank <= 3 ? 'h2' : 'h3'}
          weight="800"
          color={item.rank != null && item.rank <= 3 ? 'primary' : 'textMuted'}
          style={{ width: 40, textAlign: 'right', fontVariant: ['tabular-nums'] }}
        >
          {rankLabel(item.rank)}
        </AppText>
        <BankAvatar provider={item.provider} size={36} />
        <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
          <Row gap={4} style={{ minWidth: 0 }}>
            {saved ? <Ionicons name="star" size={12} color={theme.colors.primary} /> : null}
            <AppText variant="body" weight="700" numberOfLines={1} style={{ minWidth: 0, flexShrink: 1 }}>
              {uiProviderName(item)}
            </AppText>
          </Row>
          <Row gap={6} style={{ flexWrap: 'wrap' }}>
            {statusLabel ? (
              <Badge
                label={statusLabel}
                tone={item.status === 'full' ? 'primary' : item.status === 'opposite' ? 'warning' : 'muted'}
              />
            ) : (
              <Badge label={uiLabel('Unscored')} tone="muted" />
            )}
            {item.unverified ? <Badge label="Unverified" tone="warning" /> : null}
          </Row>
          <AppText variant="tiny" color="textMuted" numberOfLines={1}>{move}</AppText>
          <AppText variant="tiny" color="textFaint" numberOfLines={1}>{uiJoin(uiLabel('After'), ' · ', after)}</AppText>
        </View>
        <View style={{ alignItems: 'flex-end', gap: 2, minWidth: 64 }}>
          <AppText
            variant="h2"
            weight="800"
            style={{
              color:
                indexTone(item.index) === 'success'
                  ? theme.colors.success
                  : indexTone(item.index) === 'warning'
                    ? theme.colors.warning
                    : indexTone(item.index) === 'danger'
                      ? theme.colors.danger
                      : theme.colors.textMuted,
              fontVariant: ['tabular-nums'],
            }}
          >
            {indexLabel}
          </AppText>
          <AppText variant="tiny" color="textFaint">{uiLabel('Response index')}</AppText>
        </View>
      </Pressable>
      {expanded ? (
        <View
          style={{ gap: 12, paddingBottom: 16, paddingLeft: EXPAND_PAD_LEFT }}
          onLayout={(event) => {
            const next = Math.max(220, Math.floor(event.nativeEvent.layout.width));
            if (next !== measuredDrillWidth) setMeasuredDrillWidth(next);
          }}
        >
          {item.parts ? (
            <AppText variant="tiny" color="textMuted" numberOfLines={2}>
              {uiJoin(
                uiLabel('Pass-through'),
                ' ',
                uiNumber(item.parts.alignment, 1),
                ' · ',
                uiLabel('Timing'),
                ' ',
                uiNumber(item.parts.speed, 1),
                ' · ',
                uiLabel('Products'),
                ' ',
                uiNumber(item.parts.breadth, 1),
                item.moveBps != null ? uiJoin(' · ', uiChartBps(item.moveBps)) : null,
              )}
            </AppText>
          ) : null}
          {drillModel ? (
            <BankResponseProductMoves
              model={drillModel}
              width={measuredDrillWidth ?? drillWidth}
              loading={drillLoading}
            />
          ) : (
            <AppText variant="small" color="textMuted">{uiLabel(drillLoading ? 'Loading' : 'No observed move')}</AppText>
          )}
          <Row gap={8} style={{ flexWrap: 'wrap' }}>
            <Button title="Lender profile" variant="secondary" onPress={openProfile} />
          </Row>
        </View>
      ) : null}
    </View>
  );
});

export function BankResponseDashboard({
  payload, sourcePayload, calendar, initialDecisionDate, initialSection = 'Mortgage',
}: {
  payload: BankInsightsPayload;
  sourcePayload?: BankInsightsPayload | null;
  calendar: RbaCalendar | null;
  initialDecisionDate?: string | null;
  initialSection?: SectionKey;
}) {
  const { width } = useWindowDimensions();
  const theme = useTheme();
  const saved = useSavedProviders();
  const { value: query, raw: queryText, onChangeText: setQuery } = useProviderSearchInput();
  const interests = useStore(state => state.prefs.interests);
  const core = useStore(state => state.core);
  const productHistory = useStore(state => state.productHistory);
  const ensureProductHistory = useStore(state => state.ensureProductHistory);
  const sectionOptions = useMemo(() => sectionSegmentOptions(interests), [interests]);
  const [section, setSection] = useState<SectionKey>(initialSection);
  useEffect(() => { if (!sectionOptions.some(option => option.value === section)) setSection(sectionOptions[0].value); }, [section, sectionOptions]);
  const [selectedDecisionIndex, setSelectedDecisionIndex] = useState<number | null>(null);
  const [expandedProvider, setExpandedProvider] = useState<string | null>(null);
  const [drillLoading, setDrillLoading] = useState(false);
  const windows = useMemo(
    () => buildCompactBankResponseWindows(
      payload,
      calendar,
      section,
      sourcePayload,
      selectedDecisionIndex === null
        ? { activeIndex: 0, activeDecisionDate: initialDecisionDate }
        : { activeIndex: selectedDecisionIndex },
    ),
    [calendar, initialDecisionDate, payload, section, selectedDecisionIndex, sourcePayload],
  );
  const initialIndex = Math.max(0, windows.findIndex((window) => window.decision.date === initialDecisionDate));
  const decisionIndex = selectedDecisionIndex ?? initialIndex;
  const active = windows[Math.min(decisionIndex, Math.max(0, windows.length - 1))];
  const ranked = useMemo(
    () => (active ? rankBankResponseIndex(active, section, payload) : []),
    [active, payload, section],
  );
  // Keep Response Index order intact — saved is a badge, not a rank override.
  const rows = useMemo(() => (
    queryText.trim()
      ? ranked.filter((row) => providerMatchesSearch(row.provider, queryText))
      : ranked
  ), [queryText, ranked]);
  const [listMounted, setListMounted] = useState(false);
  const [listReadyRevision, setListReadyRevision] = useState<string | null>(null);
  const [layoutReadyRevision, setLayoutReadyRevision] = useState<string | null>(null);
  useEffect(() => setSection(initialSection), [initialSection]);
  const appliedInitialDateRef = useRef<string | null>(null);
  const lastSectionRef = useRef<SectionKey>(section);
  useEffect(() => {
    if (lastSectionRef.current === section) return;
    lastSectionRef.current = section;
    appliedInitialDateRef.current = null;
    setSelectedDecisionIndex(0);
    setExpandedProvider(null);
  }, [section]);
  useEffect(() => {
    if (!initialDecisionDate) return;
    const key = `${section}:${initialDecisionDate}`;
    if (appliedInitialDateRef.current === key) return;
    const index = windows.findIndex((window) => window.decision.date === initialDecisionDate);
    if (index >= 0) {
      appliedInitialDateRef.current = key;
      setSelectedDecisionIndex(index);
    }
  }, [initialDecisionDate, section, windows]);
  useEffect(() => { setExpandedProvider(null); }, [decisionIndex, active?.decision.date]);

  useEffect(() => {
    if (!expandedProvider || !active) return;
    let cancelled = false;
    setDrillLoading(true);
    void ensureProductHistory({ purpose: 'bank_move' })
      .catch((err) => logSwallowedError('bank-response.product-history', err))
      .finally(() => { if (!cancelled) setDrillLoading(false); });
    return () => { cancelled = true; };
  }, [active, ensureProductHistory, expandedProvider]);

  const drillModel = useMemo(() => {
    if (!active || !expandedProvider) return null;
    return buildBankResponseDrillDown({
      payload,
      window: active,
      provider: expandedProvider,
      section,
      core,
      productHistory,
    });
  }, [active, core, expandedProvider, payload, productHistory, section]);

  const listRevision = `${payload.run_date}:${section}:${active?.decision.date ?? 'none'}:${queryText.trim().toLowerCase()}:${expandedProvider ?? ''}`;
  const renderRevision = listRevision;
  useEffect(() => {
    if (!listMounted || !active) return;
    const frame = requestAnimationFrame(() => {
      setListReadyRevision(current => current === listRevision ? current : listRevision);
      setLayoutReadyRevision(current => current === listRevision ? current : listRevision);
    });
    return () => cancelAnimationFrame(frame);
  }, [active, listMounted, listRevision]);

  const openBankRates = useCallback(() => router.push({ pathname: '/bank-rates', params: { section } }), [section]);
  const prepareShareResponse = useCallback(() => {
    return active ? bankResponseWindowShareText(active, section, active.observedThrough, payload) : null;
  }, [active, payload, section]);
  const shareResponse = useCallback(() => {
    const message = prepareShareResponse();
    if (!message) return;
    Share.share({ message }).catch((err) => logSwallowedError('bank-response.share', err));
  }, [prepareShareResponse]);
  const onToggle = useCallback((provider: string) => {
    setExpandedProvider((current) => current === provider ? null : provider);
  }, []);
  const actions = useMemo(() => ({
    'moves.open': () => undefined,
    'moves.decision.previous': () => {
      if (decisionIndex >= windows.length - 1) {
        return { unavailableReason: 'No older RBA decision is available' };
      }
      setSelectedDecisionIndex((index) => Math.min(windows.length - 1, (index ?? decisionIndex) + 1));
      return undefined;
    },
    'moves.section.next': (...args: unknown[]) => {
      const requested = auditActionString(args, 'section');
      const requestedSection = sectionOptions.find((option) => option.value === requested)?.value;
      if (requestedSection && requestedSection !== section) {
        setSection(requestedSection);
        return;
      }
      const index = Math.max(0, sectionOptions.findIndex((option) => option.value === section));
      setSection(sectionOptions[(index + 1) % sectionOptions.length].value);
    },
    'moves.bank-rates.open': openBankRates,
    'moves.response.share.prepare': () => {
      if (!prepareShareResponse()) return { unavailableReason: 'Bank response share receipt unavailable' };
      return undefined;
    },
  }), [decisionIndex, openBankRates, prepareShareResponse, section, sectionOptions, windows]);
  const auditSurface = usePerformanceAuditSurface({
    id: 'moves.response-chart',
    routeKey: '/rba-response',
    datasetRevision: payload.run_date,
    renderRevision,
    actions: actions,
  });
  usePerformanceAuditProbe(auditSurface, {
    id: 'bank-response-data',
    kind: 'data',
    status: active ? 'ready' : 'error',
    error: active ? null : 'No recorded RBA decision overlaps the available bank history',
    datasetRevision: payload.run_date,
    renderRevision,
    expectedCount: 1,
    actualCount: active ? 1 : 0,
  });
  usePerformanceAuditProbe(auditSurface, {
    id: 'bank-response-list',
    kind: 'list',
    status: active && listReadyRevision === listRevision ? 'ready' : 'pending',
    datasetRevision: payload.run_date,
    renderRevision,
    expectedCount: rows.length,
    actualCount: active && listReadyRevision === listRevision ? rows.length : 0,
    emptyStateRendered: rows.length === 0 && listReadyRevision === listRevision,
  });
  usePerformanceAuditProbe(auditSurface, {
    id: 'bank-response-layout',
    kind: 'layout',
    status: active && layoutReadyRevision === listRevision ? 'ready' : 'pending',
    datasetRevision: payload.run_date,
    renderRevision,
    layoutMeasured: layoutReadyRevision === listRevision,
  });

  if (!active) return <ScrollView contentContainerStyle={{ ...responsiveScreenContentStyle(width), paddingVertical: 24, gap: 28 }}>
    <Row style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
      <AppText variant="h2" accessibilityRole="header">{uiLabel('Leaderboard')}</AppText>
      <Button title="Bank rates" variant="secondary" onPress={openBankRates} />
    </Row>
    <AppText>{uiLabel('No observations')}</AppText>
  </ScrollView>;

  const leader = rows.find((row) => row.rank === 1);
  const header = <View style={{ gap: 28, paddingBottom: 16 }}>
    <View style={{ gap: 16 }}>
      <View style={{ gap: 8 }}>
        <Row style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <AppText variant="h2" accessibilityRole="header" style={{ flexGrow: 1, flexShrink: 1, minWidth: 0 }}>{uiLabel('Leaderboard')}</AppText>
          <Row gap={8} style={{ flexGrow: 1, flexShrink: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <Button title="Share" variant="secondary" icon="share-outline" onPress={shareResponse} />
            <Button title="Bank rates" variant="secondary" onPress={openBankRates} />
          </Row>
        </Row>
      </View>
      <Row style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <DecisionArrow newer={false} disabled={decisionIndex >= windows.length - 1} onPress={() => setSelectedDecisionIndex((index) => Math.min(windows.length - 1, (index ?? decisionIndex) + 1))} />
        <View style={{ flex: 1, alignItems: 'center' }}>
          <AppText variant="tiny" color="textMuted">{uiDate(active.decision.date)}</AppText>
          <AppText variant="h3" style={{ textAlign: 'center' }}>{uiJoin(active.decision.delta_bps ? uiChartPp(active.decision.delta_bps / 100) : uiLabel('Held'), ' · ', uiChartPercent(active.decision.rate))}</AppText>
          <AppText variant="tiny" color="textMuted">
            {active.partialHistory
              ? uiJoin('Tracked from', ' ', uiDate(active.observationStart))
              : uiJoin('Tracked to', ' ', uiDate(active.open ? active.observedThrough : active.windowEnd))}
          </AppText>
        </View>
        <DecisionArrow newer disabled={decisionIndex <= 0} onPress={() => setSelectedDecisionIndex((index) => Math.max(0, (index ?? decisionIndex) - 1))} />
      </Row>
      {leader && leader.index != null ? (
        <View
          testID="bank-response-leader-hero"
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 12,
            padding: 16,
            gap: 8,
            backgroundColor: theme.colors.surfaceAlt,
          }}
        >
          <AppText variant="tiny" color="textMuted" weight="700">{uiJoin(uiLabel('Rank'), ' ', uiCount(1))}</AppText>
          <Row gap={10} style={{ alignItems: 'center' }}>
            <BankAvatar provider={leader.provider} size={44} />
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <AppText variant="h3" weight="800" numberOfLines={1}>{uiProviderName(leader)}</AppText>
              <AppText variant="tiny" color="textMuted" numberOfLines={1}>
                {uiJoin(uiBankResponseMove(leader.row), ' · ', uiBankResponseTiming(leader.row))}
              </AppText>
            </View>
            <AppText variant="rateHero" weight="800" style={{ fontVariant: ['tabular-nums'] }}>
              {uiNumber(leader.index)}
            </AppText>
          </Row>
          <AppText variant="tiny" color="textFaint">{uiLabel('Response index')}</AppText>
        </View>
      ) : null}
      <SegmentedControl options={sectionOptions} value={section} onChange={setSection} />
      <SearchBar value={query} onChangeText={setQuery} placeholder="Search banks" />
    </View>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 5 }}>
      <AppText variant="tiny" color="textFaint" weight="600" style={{ width: 40, textAlign: 'right' }}>{uiLabel('Rank')}</AppText>
      <AppText variant="tiny" color="textFaint" weight="600" style={{ flex: 1, minWidth: 0 }}>{uiLabel('Bank')}</AppText>
      <AppText variant="tiny" color="textFaint" weight="600" style={{ minWidth: 64, textAlign: 'right' }}>{uiLabel('Response index')}</AppText>
    </View>
  </View>;

  const drillWidth = bankResponseDrillWidth(width);

  return <View style={{ ...responsiveScreenContentStyle(width), flex: 1 }}><FlashList
    data={rows}
    drawDistance={FLASH_LIST_DRAW_DISTANCE}
    viewabilityConfig={FLASH_LIST_VIEWABILITY_CONFIG}
    extraData={renderRevision}
    keyExtractor={(row) => row.provider}
    keyboardShouldPersistTaps="handled"
    renderItem={({ item }) => (
      <LeaderboardRow
        item={item}
        open={active.open}
        saved={saved.has(item.provider)}
        expanded={expandedProvider === item.provider}
        onToggle={onToggle}
        decisionDate={active.decision.date}
        section={section}
        drillWidth={drillWidth}
        drillLoading={drillLoading && expandedProvider === item.provider}
        drillModel={expandedProvider === item.provider ? drillModel : null}
      />
    )}
    ListHeaderComponent={header}
    ListEmptyComponent={
      <AppText variant="small" color="textMuted">{uiLabel('No observed move')}</AppText>
    }
    contentContainerStyle={{ paddingTop: 24, paddingBottom: 36 }}
    onLayout={(event) => {
      if (event.nativeEvent.layout.width > 0 && event.nativeEvent.layout.height > 0) {
        setListMounted(true);
        setLayoutReadyRevision(current => current === listRevision ? current : listRevision);
        setListReadyRevision(current => current === listRevision ? current : listRevision);
      }
    }}
    onLoad={() => {
      setListMounted(true);
      setListReadyRevision(current => current === listRevision ? current : listRevision);
    }}
    onContentSizeChange={() => setListReadyRevision(current => current === listRevision ? current : listRevision)}
  /></View>;
}
