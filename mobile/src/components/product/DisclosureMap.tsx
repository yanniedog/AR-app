import React, { useState } from 'react';
import { View } from 'react-native';
import { bonusEvidence, currentTemplate } from '../../data/bonusEvidence';
import { hasValidPublicationContext, type RateConditionContext } from '../../data/rateConditions';
import { isPublishedRateRow } from '../../data/rateRowIndex';
import { hobartCalendarDate } from '../../lib/nextIngest';
import { uiCount, uiJoin, uiLabel, uiMoney, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { RateRow, SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import AppIcon from '../icons/AppIcon';
import { AppText } from '../ui';
import { Fact } from '../viz/DecisionGraphics';

const axes: [string, UiCopy][] = [
  ['eligibility', 'Eligibility'], ['constraints', 'Constraints'], ['fees', 'Fees'],
  ['terms', 'Terms link'], ['pricing', 'Pricing link'], ['features', 'Features'],
];
const icons = ['person-outline', 'options', 'cash-outline', 'document-text-outline', 'receipt-outline', 'wallet'] as const;
const costs: [string, UiCopy][] = [['open', 'Opening costs'], ['move', 'Moving costs'],
  ['switch', 'Switching costs'], ['close', 'Closing costs'], ['keep', 'Account costs']];
const signals: [string, UiCopy][] = [
  ['growth', 'Growth condition'], ['withdrawals', 'Withdrawal condition'], ['external', 'External funds'],
  ['linked', 'Linked account'], ['purchases', 'Qualifying transactions'],
];

/** Compact, selectable evidence coverage across all product families.
 * Source presence is distinct from eligibility, completeness or a zero fee. */
export function DisclosureMap({ context, row, section }: {
  context: RateConditionContext; row: RateRow; section: SectionKey;
}) {
  const { colors } = useTheme();
  const [selected, setSelected] = useState<number | null>(null);
  if (!context.core || !context.details || !hasValidPublicationContext(section, context) ||
      !isPublishedRateRow(context.core.sections[section].rates, row)) return null;
  const detail = context.details.products[row.product_key];
  if (!detail) return null;
  const coverage = detail.decisionFacts?.version === 1 ? detail.decisionFacts.coverage : undefined;
  const present = [
    !!detail.eligibility?.length, !!detail.constraints?.length, !!detail.fees?.length,
    !!detail.links?.terms, !!detail.links?.fees, !!detail.features?.length,
  ];
  const cells = axes.map(([key, label], i) => {
    const state = coverage?.[key];
    return { label, seen: coverage ? state === 'observed' || state === 'linked' || state === 'document' : present[i] };
  });
  const active = selected ?? Math.max(0, cells.findIndex(c => !c.seen));
  const feeRefs = coverage && detail.decisionFacts?.feeRefs;
  const bonus = section === 'Savings' && row.rate_type === 'BONUS';
  const evidence = bonus ? bonusEvidence(detail, row) : null;
  const rule = bonus ? currentTemplate(context, row, hobartCalendarDate()) : null;
  return <View testID="disclosure-map" style={{ gap: 8, marginVertical: 12 }}>
    {bonus ? <View style={{ backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 12, gap: 6 }}>
      <AppText weight="700">{uiLabel('Bonus requirements')}</AppText>
      {rule ? <>
        <Fact label={rule.bank === 'gsb' ? 'Everyday Edge' : 'BOQ Everyday'} result={uiMoney(rule.minimum / 100)} prominent />
        <Fact label={rule.bank === 'gsb' ? 'Visa Debit purchases' : 'Qualifying transactions'} result={uiCount(5)} />
        {rule.from === 14 ? <Fact label="Ages 14–17" result="Monthly criteria waived" /> : null}
        <Fact label={rule.bank === 'gsb' ? 'Before final day' : 'Month end'} result={rule.bank === 'gsb' ? 'Same month' : 'Following month'} />
      </> : evidence?.state === 'review' ? <>
        {evidence.depositCents.length === 1 ? <Fact label="Deposit evidence" result={uiMoney(evidence.depositCents[0]! / 100, 2)} /> : null}
        {signals.filter(([key]) => evidence.signals.includes(key)).map(([key, label]) =>
          <Fact key={key} label={label} result="Review required" />)}
      </> : null}
      <AppText variant="tiny" color="warning">{uiLabel('Transfer rules unverified')}</AppText>
    </View> : null}
    <Fact label="Evidence coverage" result={uiJoin(uiCount(cells.filter(c => c.seen).length), ' / ', uiCount(cells.length))} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      {cells.map(({ label, seen }, index) => <TouchTarget key={index} onPress={() => setSelected(index)}
        accessibilityRole="button" accessibilityState={{ selected: index === active }}
        accessibilityLabel={uiJoin(label, ' · ', seen ? 'Observed' : 'Missing evidence')}
        style={{ flex: 1, minWidth: 48, borderRadius: 8, backgroundColor: active === index ? colors.primaryMuted : colors.surfaceAlt }}
        contentStyle={{ minHeight: 48, justifyContent: 'center', paddingHorizontal: 6, gap: 4 }}>
        <View style={{ alignSelf: 'center' }}><AppIcon name={icons[index]!} size={20} color={seen ? colors.primary : colors.textMuted} /></View>
        <View style={{ height: 10, borderRadius: 5, backgroundColor: seen ? colors.primary : colors.surface,
          borderColor: seen ? colors.primary : colors.textMuted, borderWidth: 1, borderStyle: seen ? 'solid' : 'dashed' }} />
      </TouchTarget>)}
    </View>
    <AppText variant="small" accessibilityLiveRegion="polite">
      {uiJoin(cells[active]!.label, ' · ', cells[active]!.seen ? 'Observed' : 'Missing evidence')}
    </AppText>
    {active === 2 && feeRefs ? <View style={{ gap: 4 }}>
      {costs.map(([group, title]) => {
        const refs = feeRefs[group];
        const count = Array.isArray(refs) && refs.every(n => Number.isSafeInteger(n) && detail.fees?.[n])
          ? new Set(refs).size : 0;
        return <Fact key={group} label={title} result={count ? uiJoin('Review required', ' · ', uiCount(count)) : 'Unknown'} />;
      })}
    </View> : null}
  </View>;
}
