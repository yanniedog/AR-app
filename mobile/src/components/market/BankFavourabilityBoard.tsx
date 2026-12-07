import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';

import {
  bankFavourabilityRanking,
  DEFAULT_FAVOURABILITY_WINDOW_DAYS,
  type BankFavourabilityRow,
} from '../../data/bankFavourability';
import type { BankInsightsPayload } from '../../data/bankInsights';
import { uiChartBps, uiChartSection } from '../../lib/chartUiCopy';
import { openBank } from '../../lib/nav';
import { isLoanSection } from '../../lib/moveSemantics';
import {
  uiCount,
  uiDuration,
  uiJoin,
  uiLabel,
  uiNumber,
  uiProviderName,
  uiRate,
} from '../../lib/uiCopy';
import type { SectionKey } from '../../types';
import { useTheme } from '../../theme/ThemeProvider';
import { BankAvatar } from '../BankAvatar';
import { AppText, Divider, Row } from '../ui';

function scoreTone(section: SectionKey, score: number): 'success' | 'danger' | 'muted' {
  if (score === 0) return 'muted';
  // Score is already customer-signed: positive always helps the section's customer.
  return score > 0 ? 'success' : 'danger';
}

function toneColor(
  tone: 'success' | 'danger' | 'muted',
  theme: ReturnType<typeof useTheme>,
): string {
  return tone === 'danger'
    ? theme.colors.danger
    : tone === 'success'
      ? theme.colors.success
      : theme.colors.textMuted;
}

function FavourabilityRow({
  row,
  section,
}: {
  row: BankFavourabilityRow;
  section: SectionKey;
}) {
  const theme = useTheme();
  const timingLabel =
    row.medianFavourableDelayDays == null
      ? uiLabel('Timing unknown')
      : uiJoin(uiLabel('Timing'), ' · ', uiDuration(row.medianFavourableDelayDays, 'days'));
  const magnitudeLabel = uiJoin(
    uiLabel('Magnitude'),
    ' · ',
    uiChartBps(row.netCustomerBps),
    ' · ',
    uiLabel('Favourable'),
    ' ',
    uiCount(row.favourableEvents),
    row.adverseEvents
      ? uiJoin(' · ', uiLabel('Adverse'), ' ', uiCount(row.adverseEvents))
      : null,
  );
  const medianRateLabel = uiJoin(uiLabel('Median advertised'), ' · ', uiRate(row.current));
  return (
    <Pressable
      onPress={() => openBank(row.provider, { section })}
      accessibilityRole="button"
      accessibilityLabel={uiJoin(
        uiLabel('Rank'),
        ' ',
        uiCount(row.rank),
        ' · ',
        uiProviderName({ provider: row.provider }),
        ' · ',
        uiNumber(row.score, 1),
        ' ',
        uiLabel('bp·days'),
        ' · ',
        magnitudeLabel,
        ' · ',
        timingLabel,
        ' · ',
        medianRateLabel,
      )}
      style={{ minHeight: 48, justifyContent: 'center' }}
    >
      <Row gap={10} style={{ paddingVertical: 8 }}>
        <AppText
          variant="small"
          weight="700"
          color="textMuted"
          style={{ minWidth: 28, textAlign: 'right' }}
        >
          {uiCount(row.rank)}
        </AppText>
        <BankAvatar provider={row.provider} size={28} />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="small" weight="600" numberOfLines={1}>
            {uiProviderName({ provider: row.provider })}
          </AppText>
          <AppText variant="tiny" color="textFaint" numberOfLines={1}>
            {uiJoin(
              uiLabel('vs peers'),
              ' · ',
              uiNumber(row.levelBpsDays, 1),
              ' ',
              uiLabel('bp·days'),
              ' · ',
              magnitudeLabel,
            )}
          </AppText>
          <AppText variant="tiny" color="textFaint" numberOfLines={1}>
            {uiJoin(timingLabel, ' · ', medianRateLabel)}
          </AppText>
        </View>
        <AppText
          variant="small"
          weight="800"
          style={{
            color: toneColor(scoreTone(section, row.score), theme),
            minWidth: 72,
            textAlign: 'right',
          }}
        >
          {uiJoin(uiNumber(row.score, 1), ' ', uiLabel('bp·days'))}
        </AppText>
      </Row>
    </Pressable>
  );
}

/** Dense ranked board: banks ordered by customer favourability trend. */
export const BankFavourabilityBoard = React.memo(function BankFavourabilityBoard({
  payload,
  section,
  windowDays = DEFAULT_FAVOURABILITY_WINDOW_DAYS,
  limit = 12,
}: {
  payload: BankInsightsPayload | null;
  section: SectionKey;
  windowDays?: number;
  limit?: number;
}) {
  const rows = useMemo(
    () => bankFavourabilityRanking(payload, section, windowDays).slice(0, limit),
    [payload, section, windowDays, limit],
  );
  if (!payload) {
    return (
      <AppText variant="small" color="textMuted">
        {uiLabel('Loading')}
      </AppText>
    );
  }
  if (!rows.length) {
    return (
      <AppText variant="small" color="textMuted">
        {uiJoin(
          uiChartSection(section),
          ' · ',
          uiLabel('No observations'),
          ' · ',
          uiDuration(windowDays, 'days'),
        )}
      </AppText>
    );
  }
  const loan = isLoanSection(section);
  return (
    <View style={{ gap: 4 }} testID="bank-favourability-board">
      <AppText variant="tiny" color="textMuted" numberOfLines={1}>
        {uiJoin(
          uiChartSection(section),
          ' · ',
          uiDuration(windowDays, 'days'),
          ' · ',
          loan ? uiLabel('Lower rates') : uiLabel('Higher rates'),
          ' · ',
          uiLabel('Timing'),
          ' · ',
          uiLabel('Magnitude'),
        )}
      </AppText>
      {rows.map((row, index) => (
        <View key={row.provider}>
          {index > 0 ? <Divider /> : null}
          <FavourabilityRow row={row} section={section} />
        </View>
      ))}
    </View>
  );
});
