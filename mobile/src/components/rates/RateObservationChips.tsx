import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import {
  observationFreshnessDeadlineMs,
  rateObservationChips,
  type RateObservationChipModel,
  type RateObservationStatus,
} from '../../data/rateObservationChips';
import { useStore } from '../../data/store';
import type { EvidenceAssetStatus } from '../../data/displayEvidenceFacts';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText } from '../ui';
import { uiJoin, uiLabel, type UiText } from '../../lib/uiCopy';
import Ionicons from '../icons/AppIcon';
import { COMPACT_ROW, compactFactWidth } from '../product/compactProductRow';

const STATUS_TONE: Record<RateObservationStatus, 'textMuted' | 'warning' | 'danger' | 'primary'> = {
  stale: 'danger',
  cached: 'textMuted',
  sample: 'warning',
  offline: 'warning',
  partial: 'warning',
  unavailable: 'danger',
  loading: 'textMuted',
};

const deadlineListeners = new Set<() => void>();
let deadlineTimer: ReturnType<typeof setTimeout> | null = null;
let deadlineScheduledFor: number | null = null;

function armFreshnessDeadline(atMs: number): void {
  if (deadlineScheduledFor === atMs) return;
  if (deadlineTimer) clearTimeout(deadlineTimer);
  deadlineScheduledFor = atMs;
  deadlineTimer = setTimeout(() => {
    deadlineTimer = null;
    deadlineScheduledFor = null;
    for (const listener of [...deadlineListeners]) listener();
  }, Math.max(0, atMs - Date.now()));
}

/** Shared clock that advances once when the producer freshness grace expires. */
export function useObservationNow(nextDueUtc: string | null | undefined, nowOverride?: Date): Date {
  const [now, setNow] = useState(() => nowOverride ?? new Date());
  useEffect(() => {
    if (nowOverride) {
      setNow(nowOverride);
      return;
    }
    const at = observationFreshnessDeadlineMs(nextDueUtc);
    if (at == null || at <= Date.now()) return;
    const listener = () => setNow(new Date());
    deadlineListeners.add(listener);
    armFreshnessDeadline(at);
    return () => {
      deadlineListeners.delete(listener);
      if (deadlineListeners.size === 0 && deadlineTimer) {
        clearTimeout(deadlineTimer);
        deadlineTimer = null;
        deadlineScheduledFor = null;
      }
    };
  }, [nextDueUtc, nowOverride]);
  return nowOverride ?? now;
}

/** Conservative width budget so compact rows enable horizontal scroll before clipping. */
export function observationChipRailWidth(
  model: RateObservationChipModel,
  fontScale: number,
  options: { showStatus?: boolean } = {},
): number {
  const showStatus = options.showStatus !== false;
  const scale = Math.max(1, fontScale);
  const dateWidth = compactFactWidth(model.dateChipLabel, scale) + COMPACT_ROW.icon + 6 + 12;
  const statusWidth = showStatus && model.statusLabel
    ? compactFactWidth(model.statusLabel, scale) + 12 + 4
    : 0;
  return dateWidth + statusWidth;
}

function ObservationPill({
  label,
  tone,
  icon,
  testID,
}: {
  label: UiText;
  tone: 'textMuted' | 'warning' | 'danger' | 'primary';
  icon?: keyof typeof Ionicons.glyphMap;
  testID?: string;
}) {
  const theme = useTheme();
  const color = theme.colors[tone];
  return (
    <View
      testID={testID}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
        minHeight: 20,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
        backgroundColor: theme.colors.surfaceAlt,
      }}
    >
      {icon ? <Ionicons name={icon} size={COMPACT_ROW.icon} color={color} accessible={false} /> : null}
      <AppText variant="tiny" weight="600" style={{ color, fontVariant: ['tabular-nums'] }}>{label}</AppText>
    </View>
  );
}

export function RateObservationChipStrip({
  model,
  testID = 'rate-observation-chips',
  /** Header keeps status; dense product rows omit payload-level Partial/Stale chips. */
  showStatus = true,
}: {
  model: RateObservationChipModel;
  testID?: string;
  showStatus?: boolean;
}) {
  const statusLabel = showStatus ? model.statusLabel : null;
  const status = showStatus ? model.status : null;
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="text"
      accessibilityLabel={showStatus ? model.accessibilityLabel : model.rowAccessibilityLabel}
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}
    >
      <ObservationPill
        testID={`${testID}-date`}
        icon="calendar-outline"
        label={model.dateChipLabel}
        tone="textMuted"
      />
      {statusLabel && status ? (
        <ObservationPill
          testID={`${testID}-status`}
          label={statusLabel}
          tone={STATUS_TONE[status]}
        />
      ) : null}
    </View>
  );
}

function useRateObservationModel(nowOverride?: Date): RateObservationChipModel {
  const runDate = useStore(state => state.core?.run_date ?? null);
  const source = useStore(state => state.source);
  const offline = useStore(state => state.offline);
  const nextDueUtc = useStore(state => state.manifest?.schedule?.next_due_utc ?? null);
  const coverage = useStore(state => state.core?.coverage ?? null);
  const assetStatus = useStore(state => state.coreAssetState?.status ?? undefined) as EvidenceAssetStatus | undefined;
  const assetReason = useStore(state => {
    const asset = state.coreAssetState;
    if (!asset) return null;
    return asset.status === 'partial' ? asset.reason
      : asset.status === 'unavailable' ? asset.reason
        : asset.status === 'error' ? asset.error
          : null;
  });
  const now = useObservationNow(nextDueUtc, nowOverride);
  return rateObservationChips({
    runDate,
    source,
    offline,
    nextDueUtc,
    coverage,
    assetStatus,
    assetReason,
    now,
  });
}

/**
 * Payload-level observation chips for product-list headers (Rates, Saved,
 * lender). Shows Observed date plus Partial/Stale/Cached/… once per list.
 */
export function RatesObservationHeaderChips({
  now,
  testID = 'rates-observation-header',
}: {
  now?: Date;
  testID?: string;
} = {}) {
  const model = useRateObservationModel(now);
  return <RateObservationChipStrip model={model} testID={testID} />;
}

/**
 * Per-row observation chips — Observed date only.
 * Payload status lives on list headers (`RatesObservationHeaderChips`) so
 * dense Saved / Rates / lender rows do not advertise coverage gaps.
 */
export function RateRowObservationChips({ now }: { now?: Date } = {}) {
  const model = useRateObservationModel(now);
  return <RateObservationChipStrip model={model} testID="rate-row-observation" showStatus={false} />;
}
