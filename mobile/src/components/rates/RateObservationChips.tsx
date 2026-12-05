import React from 'react';
import { View } from 'react-native';

import {
  rateObservationChips,
  type RateObservationChipModel,
  type RateObservationStatus,
} from '../../data/rateObservationChips';
import { useStore } from '../../data/store';
import type { PayloadSource, RateRow } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText } from '../ui';
import { uiJoin, uiLabel, type UiText } from '../../lib/uiCopy';
import Ionicons from '../icons/AppIcon';
import { COMPACT_ROW } from '../product/compactProductRow';

const STATUS_TONE: Record<RateObservationStatus, 'textMuted' | 'warning' | 'danger' | 'primary'> = {
  stale: 'danger',
  cached: 'textMuted',
  sample: 'warning',
  offline: 'warning',
  partial: 'warning',
  unavailable: 'danger',
  loading: 'textMuted',
};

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
}: {
  model: RateObservationChipModel;
  testID?: string;
}) {
  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="text"
      accessibilityLabel={model.accessibilityLabel}
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 }}
    >
      <ObservationPill
        testID={`${testID}-date`}
        icon="calendar-outline"
        label={uiJoin(uiLabel('Observed'), ' · ', model.dateLabel)}
        tone="textMuted"
      />
      {model.statusLabel && model.status ? (
        <ObservationPill
          testID={`${testID}-status`}
          label={model.statusLabel}
          tone={STATUS_TONE[model.status]}
        />
      ) : null}
    </View>
  );
}

/** Payload-level observation chips for Rates headers. */
export function RatesObservationHeaderChips({ now }: { now?: Date } = {}) {
  const runDate = useStore(state => state.core?.run_date ?? null);
  const source = useStore(state => state.source);
  const offline = useStore(state => state.offline);
  const nextDueUtc = useStore(state => state.manifest?.schedule?.next_due_utc ?? null);
  const model = rateObservationChips({ runDate, source, offline, nextDueUtc, now });
  return <RateObservationChipStrip model={model} testID="rates-observation-header" />;
}

/** Per-row observation chips; prefers the row last_updated day. */
export function RateRowObservationChips({
  row,
  now,
}: {
  row: Pick<RateRow, 'last_updated'>;
  now?: Date;
}) {
  const runDate = useStore(state => state.core?.run_date ?? null);
  const source = useStore(state => state.source) as PayloadSource;
  const offline = useStore(state => state.offline);
  const nextDueUtc = useStore(state => state.manifest?.schedule?.next_due_utc ?? null);
  const model = rateObservationChips({
    lastUpdated: row.last_updated,
    runDate,
    source,
    offline,
    nextDueUtc,
    now,
  });
  return <RateObservationChipStrip model={model} testID="rate-row-observation" />;
}
