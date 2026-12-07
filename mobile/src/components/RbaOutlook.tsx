import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, View } from 'react-native';

import {
  ABS_CPI_RELEASE_URL,
  ECONOMIC_RECHECK_MS,
  EconomicOutlookUnavailableError,
  loadEconomicOutlook,
  RBA_ECONOMIC_TABLE_URL,
  type EconomicOutlookPayload,
} from '../data/economicOutlook';
import type { EconomicWindow } from '../data/economicModels';
import { uiCount, uiDate, uiJoin, uiLabel } from '../lib/uiCopy';
import { debugLog } from '../lib/debugLog';
import { hasPositiveChartLayout, type ChartRenderEvidence } from '../lib/chartRenderEvidence';
import { yieldToPaintFrames } from '../lib/yieldToUi';
import type { RbaEntry } from '../types';
import { useTheme } from '../theme/ThemeProvider';
import { EconomicExplorer, EconomicReleasesList } from './economy';
import { useTrustedExternalUrl } from './ExternalLinkConfirmation';
import { useAuditExternalLinks } from '../hooks/useAuditExternalLinks';
import type { EconomicExplorerLens } from './economy/EconomicExplorer';
import { AppText, Button, Row } from './ui';

const OutlookContent = React.memo(function OutlookContent({
  data,
  rba,
  rbaHolds,
  lens,
  onLensChange,
  window,
  onWindowChange,
  selectionStep,
  onGraphicReady,
}: {
  data: EconomicOutlookPayload;
  rba: RbaEntry[];
  rbaHolds?: string[];
  lens: EconomicExplorerLens;
  onLensChange: (lens: EconomicExplorerLens) => void;
  window: EconomicWindow;
  onWindowChange: (window: EconomicWindow) => void;
  selectionStep: number;
  onGraphicReady: (result: ChartRenderEvidence) => void;
}) {
  const theme = useTheme();
  const { requestExternalUrl } = useTrustedExternalUrl();
  const isFocused = useIsFocused();
  const revision = data.checkedAt || data.fetchedAt;
  const [explorerRevision, setExplorerRevision] = useState<string | null>(null);
  useEffect(() => {
    if (!isFocused || explorerRevision === revision) return;
    let active = true;
    void (async () => {
      await yieldToPaintFrames(3);
      if (active) setExplorerRevision(revision);
    })();
    return () => {
      active = false;
    };
  }, [explorerRevision, isFocused, revision]);
  const counts = data.indicators.reduce(
    (acc, indicator) => ({ ...acc, [indicator.signal.direction]: acc[indicator.signal.direction] + 1 }),
    { higher: 0, lower: 0, balanced: 0 },
  );
  const pressureLine = uiJoin('Signals', ' · ', 'Higher', ' ', uiCount(counts.higher), ' · ',
    'Lower', ' ', uiCount(counts.lower), ' · ', 'Balanced', ' ', uiCount(counts.balanced));
  const usesAbsCpi = data.indicators.some((indicator) => indicator.sourceAgency === 'abs' || indicator.points.some(point => point.cpiSource === 'abs-monthly'));
  useAuditExternalLinks([
    { url: RBA_ECONOMIC_TABLE_URL, purpose: 'official_economic_source', label: uiLabel('RBA source') },
    ...(usesAbsCpi ? [{ url: ABS_CPI_RELEASE_URL, purpose: 'official_economic_source' as const, label: uiLabel('ABS CPI') }] : []),
  ]);

  return (
    <View style={{ marginTop: 12 }}>
      {pressureLine ? (
        <AppText variant="tiny" color="textMuted" style={{ marginBottom: 10 }}>
          {uiJoin(pressureLine, ' · ', 'Forecast', ' · ', 'Excluded')}
        </AppText>
      ) : null}
      <EconomicReleasesList data={data} />
      {explorerRevision === revision ? (
        <EconomicExplorer
          data={data}
          rba={rba}
          rbaHolds={rbaHolds}
          lens={lens}
          onLensChange={onLensChange}
          window={window}
          onWindowChange={onWindowChange}
          selectionStep={selectionStep}
          onGraphicReady={onGraphicReady}
        />
      ) : (
        <View
          style={{
            minHeight: 180,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surfaceAlt,
          }}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Loading"
        >
          <AppText variant="tiny" color="textFaint">{uiLabel("Loading")}</AppText>
        </View>
      )}
      <Row gap={4} style={{ marginTop: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <AppText variant="tiny" color="textFaint">
          {uiJoin('Checked', ' · ', uiDate(data.checkedAt), data.refreshStatus && data.refreshStatus !== 'current'
            ? uiJoin(' · ', data.refreshStatus === 'offline' ? 'Offline' : 'Partial', ' · ', 'Cached') : null)}
        </AppText>
        {usesAbsCpi ? (
          <>
            <Pressable
              onPress={() => requestExternalUrl({
                url: ABS_CPI_RELEASE_URL,
                purpose: 'official_economic_source',
                label: uiLabel('ABS CPI'),
              })}
              accessibilityRole="link"
              accessibilityLabel="ABS CPI"
              hitSlop={6}
            >
              <AppText variant="tiny" color="primary" weight="600">
                {uiLabel("ABS CPI")}</AppText>
            </Pressable>
            <AppText variant="tiny" color="textFaint">
              {uiLabel(" · ")}
            </AppText>
          </>
        ) : null}
        <Pressable
          onPress={() => requestExternalUrl({
            url: RBA_ECONOMIC_TABLE_URL,
            purpose: 'official_economic_source',
            label: uiLabel('RBA source'),
          })}
          accessibilityRole="link"
          accessibilityLabel="RBA source"
          hitSlop={6}
        >
          <AppText variant="tiny" color="primary" weight="600">
            {uiLabel("RBA source")}</AppText>
        </Pressable>
      </Row>
    </View>
  );
});

export interface RbaOutlookAuditHandle {
  nextLens(): void;
  nextWindow(): void;
  previousDate(): void;
}

export interface RbaOutlookAuditState {
  status: 'pending' | 'ready' | 'error';
  revision: string | null;
  renderRevision: string | null;
  indicatorCount: number;
  pointCount: number;
  expectedCount: number;
  layoutMeasured: boolean;
  emptyStateRendered: boolean;
  layoutReady: boolean;
  graphicReady: boolean;
  accessibleSummary: boolean;
  error: string | null;
}

export const RbaOutlook = React.memo(forwardRef<RbaOutlookAuditHandle, {
  rba: RbaEntry[];
  rbaHolds?: string[];
  onAuditStateChange?: (state: RbaOutlookAuditState) => void;
}>(function RbaOutlook({ rba, rbaHolds, onAuditStateChange }, ref) {
  const theme = useTheme();
  const [data, setData] = useState<EconomicOutlookPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);
  const dataRef = useRef<EconomicOutlookPayload | null>(null);
  const [lens, setLens] = useState<EconomicExplorerLens>('policy');
  const [window, setWindow] = useState<EconomicWindow>('5Y');
  const [selectionStep, setSelectionStep] = useState(0);
  const [layoutRevision, setLayoutRevision] = useState<string | null>(null);
  const [graphic, setGraphic] = useState<ChartRenderEvidence | null>(null);
  const [unavailableLayoutMeasured, setUnavailableLayoutMeasured] = useState(false);

  const availableLenses = useMemo<EconomicExplorerLens[]>(() => {
    const indicatorLenses = data?.indicators.map((indicator) => indicator.id) ?? [];
    return [...indicatorLenses, 'compare', 'momentum', 'policy'];
  }, [data]);
  useImperativeHandle(ref, () => ({
    nextLens: () => {
      const index = Math.max(0, availableLenses.indexOf(lens));
      setLens(availableLenses[(index + 1) % Math.max(1, availableLenses.length)] ?? 'policy');
    },
    nextWindow: () => {
      const windows: EconomicWindow[] = ['1Y', '3Y', '5Y', 'All'];
      const index = Math.max(0, windows.indexOf(window));
      setWindow(windows[(index + 1) % windows.length]);
    },
    previousDate: () => setSelectionStep((current) => current + 1),
  }), [availableLenses, lens, window]);

  const load = useCallback(async (force = false) => {
    if (!dataRef.current || force) setLoading(true);
    setUnavailableLayoutMeasured(false);
    setError(null);
    try {
      const value = await loadEconomicOutlook(force);
      if (mounted.current && dataRef.current !== value) {
        dataRef.current = value;
        setData(value);
      }
    } catch (err) {
      const detail = String((err as Error)?.message ?? err);
      const localUnavailable = err instanceof EconomicOutlookUnavailableError;
      if (!localUnavailable) debugLog.warn('economic-outlook', `official refresh failed: ${detail}`);
      if (mounted.current) {
        setError(localUnavailable ? detail : 'Official economic sources could not be refreshed.');
      }
    } finally {
      if (mounted.current) setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    mounted.current = true;
    void load(false);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void load(false);
    });
    const timer = setInterval(() => void load(false), ECONOMIC_RECHECK_MS);
    return () => {
      mounted.current = false;
      subscription.remove();
      clearInterval(timer);
    };
  }, [load]));

  const revision = data ? data.checkedAt || data.fetchedAt : null;
  const expectedGraphicRevision = revision ? `${revision}:${lens}:${window}:${selectionStep}` : null;
  const layoutReady = revision != null && layoutRevision === revision;
  const graphicReady = expectedGraphicRevision != null && graphic?.revision === expectedGraphicRevision && graphic.layoutMeasured;
  const unavailableReady = !data && !loading && !!error && unavailableLayoutMeasured;
  const lastAuditStateRef = useRef<RbaOutlookAuditState | null>(null);
  useEffect(() => {
    const nextState: RbaOutlookAuditState = {
      status: data && !loading && layoutReady && graphicReady ? 'ready' : unavailableReady ? 'error' : 'pending',
      revision,
      renderRevision: expectedGraphicRevision,
      indicatorCount: data?.indicators.length ?? 0,
      pointCount: data ? graphic?.pointCount ?? 0 : 0,
      expectedCount: data ? graphic?.expectedCount ?? 0 : 0,
      layoutMeasured: graphicReady || unavailableReady,
      emptyStateRendered: unavailableReady || (graphicReady && graphic.emptyStateRendered),
      layoutReady: layoutReady || unavailableReady,
      graphicReady: graphicReady || unavailableReady,
      accessibleSummary: unavailableReady || graphic?.accessibleSummary === true,
      error,
    };
    const prev = lastAuditStateRef.current;
    if (
      prev &&
      prev.status === nextState.status &&
      prev.revision === nextState.revision &&
      prev.renderRevision === nextState.renderRevision &&
      prev.indicatorCount === nextState.indicatorCount &&
      prev.pointCount === nextState.pointCount &&
      prev.expectedCount === nextState.expectedCount &&
      prev.layoutMeasured === nextState.layoutMeasured &&
      prev.emptyStateRendered === nextState.emptyStateRendered &&
      prev.layoutReady === nextState.layoutReady &&
      prev.graphicReady === nextState.graphicReady &&
      prev.accessibleSummary === nextState.accessibleSummary &&
      prev.error === nextState.error
    ) {
      return;
    }
    lastAuditStateRef.current = nextState;
    onAuditStateChange?.(nextState);
  }, [data, error, expectedGraphicRevision, graphic, graphicReady, layoutReady, loading, onAuditStateChange, revision, unavailableReady]);

  return (
    <View
      style={{ marginBottom: 8 }}
      onLayout={(event) => {
        if (revision && event.nativeEvent.layout.width > 0 && event.nativeEvent.layout.height > 0) {
          setLayoutRevision(revision);
        }
      }}
    >
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={{ flex: 1, paddingRight: 8 }}>
          <AppText variant="h2">{uiLabel("Economy")}</AppText>
        </View>
        <Pressable
          onPress={() => void load(true)}
          disabled={loading && !!data}
          accessibilityRole="button"
          accessibilityLabel="Refresh"
          hitSlop={8}
          style={{ paddingVertical: 4, paddingHorizontal: 2 }}
        >
          <AppText variant="tiny" weight="700" color={loading && data ? 'textFaint' : 'primary'}>
            {uiLabel(loading && data ? 'Loading' : 'Refresh')}
          </AppText>
        </Pressable>
      </Row>
      {loading && !data ? (
        <View style={{ minHeight: 120, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator color={theme.colors.rba} />
          <AppText variant="tiny" color="textMuted" style={{ marginTop: 8 }}>{uiLabel("Loading")}</AppText>
        </View>
      ) : data ? (
        <>
          <OutlookContent
            data={data}
            rba={rba}
            rbaHolds={rbaHolds}
            lens={lens}
            onLensChange={setLens}
            window={window}
            onWindowChange={setWindow}
            selectionStep={selectionStep}
            onGraphicReady={setGraphic}
          />
          {error ? (
            <AppText variant="tiny" color="warning" style={{ marginTop: 8 }}>
              {uiJoin('Cached', ' · ', 'Unverified')}
            </AppText>
          ) : null}
        </>
      ) : (
        <View style={{ marginTop: 14 }}>
          <AppText variant="small" color="textMuted" onLayout={(event) => {
            if (hasPositiveChartLayout(event)) setUnavailableLayoutMeasured(true);
          }}>
            {uiJoin('Economy', ' · ', 'Unavailable')}
          </AppText>
          <View style={{ alignSelf: 'flex-start', marginTop: 10 }}>
            <Button title="Retry" variant="secondary" onPress={() => void load(true)} loading={loading} />
          </View>
        </View>
      )}
    </View>
  );
}));
