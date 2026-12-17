import React, { useState } from 'react';
import { View } from 'react-native';
import type { RateRow, SectionKey } from '../../types';
import type { DecisionDetail } from '../../data/bonusEvidence';
import { disclosureCoverage } from '../../data/disclosureGuide';
import { hasValidPublicationContext, type RateConditionContext } from '../../data/rateConditions';
import { sourceRowForPublicRow } from '../../data/publicRateIntegration';
import { isPublishedRateRow } from '../../data/rateRowIndex';
import { uiCount, uiJoin, uiLabel, uiProductName, uiProviderName } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import { Fact } from '../viz/DecisionGraphics';
import AppIcon from '../icons/AppIcon';

const columns = ['Fees', 'Pricing link', 'Terms link', 'Eligibility', 'Constraints'] as const;
const icons = ['cash-outline', 'receipt-outline', 'document-text-outline', 'person-outline', 'options'] as const;

/** Index numbers refer to the exact same entries as the price comparison.
 * Each column can be read without colour and never assigns a zero cost. */
export function ComparisonMap({ rows, section, context }: {
  rows: readonly RateRow[]; section: SectionKey; context: RateConditionContext;
}) {
  const { colors } = useTheme();
  const [pick, inspect] = useState<number | null>(null);
  if (rows.length < 2 || !context.core || !context.details || !hasValidPublicationContext(section, context)) return null;
  const cells = rows.map(item => {
    const row = sourceRowForPublicRow(item);
    const p: DecisionDetail | undefined = context.details!.products[row.product_key];
    if (!p || !isPublishedRateRow(context.core!.sections[section].rates, row)) return null;
    const fields = disclosureCoverage(p);
    return [fields.fees, fields.pricing, fields.terms, fields.eligibility, fields.constraints];
  });
  if (cells.some(c => !c)) return null;
  const missing = columns.findIndex((_, i) => cells.some(c => !c![i]));
  const selected = pick ?? Math.max(0, missing);
  return <View style={{ gap: 8, padding: 12, borderRadius: 18, backgroundColor: colors.surfaceAlt }} testID="comparison-evidence">
    <Fact label="Evidence coverage" result={columns[selected]!} />
    {rows.map((row, index) => <View key={index} style={{ gap: 4 }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
        <AppText variant="small" weight="700">{uiJoin(uiCount(index + 1), ' · ', uiProviderName(row))}</AppText>
        <AppText variant="small" color="textMuted">{uiProductName(row)}</AppText>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 5 }}>
        {columns.map((label, i) => {
          const found = cells[index]![i];
          return <TouchTarget key={label} accessibilityRole="button" accessibilityState={{ selected: i === selected }}
            onPress={() => inspect(i)} accessibilityLabel={uiJoin(uiCount(index + 1), ' · ', label, ' · ', found ? 'Observed' : 'Missing evidence')}
            style={{ flex: 1, minWidth: 48, borderRadius: 10, backgroundColor: i === selected ? colors.primaryMuted : colors.surface }}
            contentStyle={{ minHeight: 48, gap: 6, justifyContent: 'center', alignItems: 'center' }}>
            <AppIcon name={icons[i]!} size={20} color={found ? colors.primary : colors.textMuted} />
            <View style={{ height: 9, width: 26, borderRadius: 5, borderColor: found ? colors.primary : colors.textMuted,
              borderStyle: found ? 'solid' : 'dashed', borderWidth: 2, backgroundColor: found ? colors.primary : colors.surface }} />
          </TouchTarget>;
        })}
      </View>
      <AppText variant="tiny" accessibilityLiveRegion="polite">{uiJoin(columns[selected]!, ' · ',
        cells[index]![selected] ? uiLabel('Observed') : uiLabel('Missing evidence'))}</AppText>
    </View>)}
  </View>;
}
