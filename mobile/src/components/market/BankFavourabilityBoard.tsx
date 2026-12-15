import React, { useMemo, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';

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
  type UiCopy,
} from '../../lib/uiCopy';
import type { SectionKey } from '../../types';
import { AppText, Button, Divider } from '../ui';
import { MarketBankRow } from './MarketBankRow';

const PREVIEW_ROWS = 3;

function FavourabilityRow({ row, section, complete }: {
  row: BankFavourabilityRow;
  section: SectionKey;
  complete: boolean;
}) {
  const { fontScale } = useWindowDimensions();
  const score = uiJoin(uiNumber(row.score, 1), ' ', 'bp·days');
  const facts: [UiCopy, UiCopy][] = [
    ['vs peers', uiJoin(uiNumber(row.levelBpsDays, 1), ' ', 'bp·days')],
    ['Median advertised', uiRate(row.current)],
    ['Magnitude', uiChartBps(row.netCustomerBps)],
    ['Timing', row.medianFavourableDelayDays == null ? 'Unknown' : uiDuration(row.medianFavourableDelayDays, 'days')],
    ['Favourable', complete ? uiCount(row.favourableEvents) : 'Unverified'],
    ['Adverse', complete ? uiCount(row.adverseEvents) : 'Unverified'],
  ];
  return (
    <MarketBankRow
      provider={row.provider}
      rank={row.rank}
      value={score}
      tone={row.score === 0 ? 'muted' : row.score > 0 ? 'success' : 'danger'}
      onPress={() => openBank(row.provider, { section })}
      accessibilityLabel={uiJoin(
        'Rank', ' ', uiCount(row.rank), ' · ', uiProviderName(row), ' · ', 'Score', ' ', score,
        ...facts.map(([name, value]) => uiJoin(' · ', name, ' ', value)),
      )}
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 12, rowGap: 8, marginTop: 4 }}>
        {facts.map(([name, value]) => (
          <View key={name} style={{ flexBasis: 116 * Math.max(1, fontScale), flexGrow: 1, flexShrink: 1 }}>
            <AppText variant="small" color="textMuted">{name}</AppText>
            <AppText variant="small" weight="600" style={{ fontVariant: ['tabular-nums'] }}>{value}</AppText>
          </View>
        ))}
      </View>
    </MarketBankRow>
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
  // Expansion belongs to this particular result. A new section or edition
  // starts at the preview without briefly mounting the entire next ranking.
  const [expandedRows, setExpandedRows] = useState<typeof rows | null>(null);
  const expanded = expandedRows === rows;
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
  const visibleRows = expanded ? rows : rows.slice(0, PREVIEW_ROWS);
  return (
    <View style={{ gap: 4 }} testID="bank-favourability-board">
      <AppText variant="small" color="textMuted">
        {uiJoin(
          uiChartSection(section),
          ' · ',
          uiDuration(windowDays, 'days'),
          ' · ',
          loan ? uiLabel('Lower rates') : uiLabel('Higher rates'),
        )}
      </AppText>
      {visibleRows.map((row, index) => (
        <View key={row.provider}>
          {index > 0 ? <Divider /> : null}
          <FavourabilityRow row={row} section={section} complete={payload.eventLedgerComplete === true} />
        </View>
      ))}
      {rows.length > PREVIEW_ROWS ? (
        <Button
          title={expanded ? 'Show fewer' : uiJoin('Show more', ' · ', uiCount(rows.length - PREVIEW_ROWS))}
          accessibilityLabel={uiJoin(expanded ? 'Show fewer' : 'Show more', ' · ', 'Customer benefit')}
          accessibilityState={{ expanded }}
          variant="ghost"
          onPress={() => setExpandedRows(current => current === rows ? null : rows)}
        />
      ) : null}
    </View>
  );
});
