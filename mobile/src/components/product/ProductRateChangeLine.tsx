import React, { useMemo } from 'react';
import { View } from 'react-native';

import { formatRate, formatRateChangeDate } from '../../data/format';
import type { ProductBestRateSummary } from '../../data/productHistoryModel';
import { exactRateMove, rateEvidenceId } from '../../data/exactRateMove';
import { selectedRateChange, verifiedTdPaymentCadenceConflict, type SelectedRateMetric } from '../../data/selectedRateChange';
import { sourceRowForPublicRow } from '../../data/publicRateIntegration';
import { useStore } from '../../data/store';
import { moveTone } from '../../lib/moveSemantics';
import type { RateRow, SectionKey } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText } from '../ui';
import { uiJoin, uiLabel, uiNumber, type UiText } from '../../lib/uiCopy';

function bpsMagnitude(bps: number): UiText {
  const rounded = Math.round(Math.abs(bps) * 10) / 10;
  return uiJoin(uiNumber(rounded, rounded % 1 ? 1 : 0), ' ', 'bps');
}

const rateMetricLabel = (metric: SelectedRateMetric): UiText =>
  metric === 'comparison_rate' ? uiLabel('Comparison rate')
    : metric === 'ongoing_rate' ? uiLabel('Ongoing rate')
      : uiLabel('Advertised rate');

export function productRateChangeText(
  summary: ProductBestRateSummary | null,
  compact = false,
  metric: SelectedRateMetric = 'rate',
): UiText | null {
  if (!summary) return null;
  if (summary.kind === 'tracking' || summary.kind === 'unchanged') return null;

  const arrow = summary.bps > 0 ? '↑' : '↓';
  const when = formatRateChangeDate(summary.observedOn);
  const label = rateMetricLabel(metric);
  return compact
    ? uiJoin(label, ' ', arrow, ' ', bpsMagnitude(summary.bps), ' · ', when)
    : uiJoin(label, ' ', arrow, ' ', bpsMagnitude(summary.bps), ' · ', when, ' · ', formatRate(summary.fromRate), ' → ', formatRate(summary.toRate));
}

export function useProductRateChangeSummary(
  row: RateRow,
  section: SectionKey,
  displayed: number | string | null | undefined,
  metric: SelectedRateMetric = 'rate',
): ProductBestRateSummary | null {
  const core = useStore(state => state.core);
  const details = useStore(state => state.details);
  const manifest = useStore(state => state.manifest);
  const integrity = useStore(state => state.coreIntegrity);
  const previous = useStore(state => state.previousRateEdition);
  return useMemo(() => {
    const source = sourceRowForPublicRow(row);
    const context = { core, details, manifest, coreIntegrity: integrity };
    const retained = selectedRateChange(previous, context, source, section, metric, displayed);
    if (retained) return retained;
    if (previous || metric !== 'rate') return null;
    const published = exactRateMove(core, section, source, displayed, integrity);
    if (published && section === 'TD' && verifiedTdPaymentCadenceConflict(context, source)) return null;
    return published;
  }, [previous, core, details, manifest, integrity, row, section, metric, displayed]);
}

export function ProductRateChangeSummaryLine({
  section,
  compact = false,
  model,
  evidenceId,
  metric = 'rate',
}: {
  section: SectionKey;
  compact?: boolean;
  model: ProductBestRateSummary | null;
  evidenceId?: string;
  metric?: SelectedRateMetric;
}) {
  const theme = useTheme();
  const text = productRateChangeText(model, compact, metric);
  if (!text) return null;

  const tone = model?.kind === 'changed' ? moveTone(section, model.bps) : 'muted';
  const color =
    tone === 'success'
      ? theme.colors.success
      : tone === 'danger'
        ? theme.colors.danger
        : theme.colors.textFaint;

  if (!compact && model?.kind === 'changed') {
    return <View testID={evidenceId} accessible accessibilityLabel={text}
      style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center',
        paddingVertical: 6, marginTop: 4, borderTopWidth: 1, borderTopColor: theme.colors.border, gap: 6 }}>
      <View style={{ gap: 2 }}>
        <AppText variant="tiny" color="textMuted">{rateMetricLabel(metric)}</AppText>
        <AppText weight="700" style={{ color }}>{uiJoin(model.bps > 0 ? '↑' : '↓', ' ', bpsMagnitude(model.bps))}</AppText>
      </View>
      <View style={{ gap: 2 }}>
        <AppText variant="tiny" color="textMuted">{formatRateChangeDate(model.observedOn)}</AppText>
        <AppText weight="700">{uiJoin(formatRate(model.fromRate), ' → ', formatRate(model.toRate))}</AppText>
      </View>
    </View>;
  }
  return (
    <AppText
      variant="tiny"
      weight={model?.kind === 'changed' ? '700' : '400'}
      style={{ color, marginTop: compact ? 3 : 8, textAlign: compact ? 'left' : 'center' }}
      testID={evidenceId}
      accessibilityLabel={text}
    >
      {text}
    </AppText>
  );
}

export function ProductRateChangeLine({
  row,
  section,
  displayed,
  compact = false,
  metric = 'rate',
}: {
  row: RateRow;
  section: SectionKey;
  displayed: number | string | null | undefined;
  compact?: boolean;
  metric?: SelectedRateMetric;
}) {
  const manifest = useStore(state => state.manifest);
  const summary = useProductRateChangeSummary(row, section, displayed, metric);
  return (
    <ProductRateChangeSummaryLine evidenceId={summary ? rateEvidenceId('rate-move', manifest, section, row) : undefined} model={summary} section={section} compact={compact} metric={metric} />
  );
}
