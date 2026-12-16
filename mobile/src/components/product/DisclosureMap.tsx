import React, { useState } from 'react';
import { View } from 'react-native';
import { bonusEvidence, currentTemplate, type DecisionDetail } from '../../data/bonusEvidence';
import { hasValidPublicationContext, scopedRateConditions, type RateConditionContext } from '../../data/rateConditions';
import { disclosureCoverage, productGuide, safeClues, type DecisionGuide } from '../../data/disclosureGuide';
import { BankReference, BankRule } from './BankRule';
import { readMeasurements } from '../../data/bonusMeasurements';
import { BonusMeasures } from './BonusMeasures';
import { FeeStages } from './FeeStages';
import { isPublishedRateRow } from '../../data/rateRowIndex';
import { sourceRowForPublicRow } from '../../data/publicRateIntegration';
import type { PublishedAttributeGroups } from '../../data/publishedAttributeGroups';
import { useHobartDay } from '../../hooks/useHobartDay';
import { uiCount, uiJoin, uiLabel, uiMoney, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import type { RateRow, SectionKey } from '../../types';
import { TouchTarget } from '../TouchTarget';
import AppIcon from '../icons/AppIcon';
import { AppText } from '../ui';
import { Fact, linkedAccount, money } from '../viz/DecisionGraphics';

const axes: [keyof ReturnType<typeof disclosureCoverage>, UiCopy][] = [
  ['eligibility', 'Eligibility'], ['constraints', 'Constraints'], ['fees', 'Fees'],
  ['terms', 'Terms link'], ['pricing', 'Pricing link'], ['features', 'Features'],
];
const icons = ['person-outline', 'options', 'cash-outline', 'document-text-outline', 'receipt-outline', 'wallet'] as const;
const signals: [string, UiCopy][] = [
  ['salary', 'Salary'], ['newFunds', 'New funds'], ['restricted', 'Restrictions'],
  ['growth', 'Growth condition'], ['withdrawals', 'Withdrawal condition'], ['external', 'External funds'],
  ['linked', 'Linked account'], ['purchases', 'Qualifying transactions'],
];

/** Compact, selectable evidence coverage across all product families.
 * Source presence is distinct from eligibility, completeness or a zero fee. */
export function DisclosureMap({ context, row: selection, section, attributes }: {
  context: RateConditionContext; row: RateRow; section: SectionKey; attributes?: PublishedAttributeGroups;
}) {
  const { colors } = useTheme();
  const row = sourceRowForPublicRow(selection);
  const [selected, setSelected] = useState<number | null>(null);
  const bonus = section === 'Savings' && (row.rate_type === 'BONUS' || row.ribbon_deposit_kind === 'bonus');
  const today = useHobartDay(true);
  if (!context.core || !context.details || !hasValidPublicationContext(section, context) ||
      !isPublishedRateRow(context.core.sections[section].rates, row)) return null;
  const detail: DecisionDetail | undefined = context.details.products[row.product_key];
  if (!detail) return null;
  const coverage = detail.decisionFacts?.version === 1 ? detail.decisionFacts.coverage : undefined;
  const seen = disclosureCoverage(detail, attributes);
  const cells = axes.map(([key, label]) => ({ label, seen: seen[key] }));
  const active = selected ?? Math.max(0, cells.findIndex(c => !c.seen));
  const feeRefs = coverage && detail.decisionFacts?.feeRefs;
  const evidence = bonus ? bonusEvidence(detail, row) : null;
  const rule = bonus ? currentTemplate(context, row, today) : null;
  const source = productGuide(detail, row, section, context.core.run_date, today);
  const guide = detail.decisionGuide;
  const contextHints = bonus && guide?.version === 1 && guide.context?.source === 'description' &&
    safeClues(guide.context) ? guide.context : null;
  const tiers = bonus && guide?.version === 1 && Array.isArray(guide.tiers)
    ? tierNotes(row, detail, guide.tiers, context).map(t => ({ ...t, items: readMeasurements(t, detail, row) })) : [];
  const parent = evidence?.state === 'unscoped' && tiers.length > 0 &&
    Array.isArray(evidence.rateOnly?.measurements) ? evidence.rateOnly : null;
  const scoped = evidence?.state === 'review' || evidence?.state === 'conflict' ? evidence :
    parent && evidence ? { ...evidence, measurements: parent.measurements,
      unparsedSources: parent.unparsedSources, unparsedReasons: parent.unparsedReasons } : null;
  const measured = scoped ? readMeasurements(scoped, detail, row, !!parent) : [];
  const bank = source?.rule;
  // Suppress an identical value only. Keep both observations visible when
  // wording, scope or amounts differ, even on a reviewed product.
  const extra = !measured || source?.conflict || new Set(measured.map(m => m.kind)).size < measured.length
    ? measured : measured.filter(({ kind, value }) => {
      if (kind === 'activity') return value !== bank?.linkedVisa;
      if (kind === 'spendMeCents') return !bank?.spendMe || value !== bank.deposit;
      if (kind === 'withdrawals') return value !== bank?.withdrawals;
      return true;
    });
  const library = source?.library && cells.slice(2, 5).some(c => !c.seen) ? source.library : null;
  return <View testID="disclosure-map" style={{ gap: 8, marginVertical: 12 }}>
    {bonus ? <View style={{ backgroundColor: colors.surfaceAlt, padding: 12, borderRadius: 12, gap: 6 }}>
      <AppText weight="700">{uiLabel('Bonus requirements')}</AppText>
      {parent ? <Fact label="Rate evidence" result="Unresolved tier" /> : null}
      {source?.rule ? <BankRule rule={source.rule} conflict={source.conflict || scoped?.state === 'conflict'} /> : rule ? <>
        <Fact label={linkedAccount(rule.bank)} result={uiMoney(rule.minimum / 100)} prominent />
        <Fact label={rule.bank === 'boq' ? 'Qualifying transactions' : 'Visa Debit purchases'} result={uiCount(5)} />
        {rule.bank === 'bcu' || rule.bank === 'pn' ? <Fact label="Primary member" result="Linked at month end" /> : null}
        {rule.from === 14 ? <Fact label="Ages 14–17" result="Monthly criteria waived" /> : null}
        <Fact label={rule.bank === 'gsb' ? 'Before final day' : 'Month end'} result={rule.bank === 'boq' ? 'Following month' : 'Same month'} />
      </> : null}
      {scoped && (source?.rule || !rule) ? <>
        {signals.filter(([key]) => scoped.signals.includes(key) && !covered(key, measured)).map(([key, label]) =>
          <Fact key={key} label={label} result="Review required" />)}
      </> : !source?.rule && !rule && contextHints ? <>
        <Fact label="Product only" result="Review required" />
        {signals.filter(([key]) => contextHints.signals.includes(key)).map(([key, label]) =>
          <Fact key={key} label={label} result="Unverified" />)}
      </> : null}
      {measured && scoped ? <ClauseStatus scope={scoped} duplicate={bank?.deposit ?? rule?.minimum} /> : null}
      <BonusMeasures items={extra} />
      {contextHints?.withdrawalLimits?.length && (source?.conflict || !source?.rule) ?
        <Fact label={uiJoin('Product only', ' · ', 'Maximum withdrawals')}
          result={contextHints.withdrawalLimits.length === 1 ?
            uiJoin(uiCount(contextHints.withdrawalLimits[0]!), ' · ', 'Unverified') : 'Rule conflict'} /> : null}
      {tiers.map(t => <View key={t.tierSourcePointer} style={{ gap: 4 }}>
        <Fact label={uiJoin('Tier evidence', ' · ', uiCount(Number(t.tierSourcePointer.split('/').pop()) + 1))} result="Unresolved tier" />
        {t.items ? <ClauseStatus scope={t} /> : null}
        <BonusMeasures items={t.items} />
        {signals.filter(([key]) => t.signals.includes(key) && !covered(key, t.items)).map(([key, label]) =>
          <Fact key={key} label={label} result="Review required" />)}
      </View>)}
      {rule && source?.rule?.cap && rule.cap !== source.rule.cap ?
        <Fact label={uiJoin('CDR', ' · ', 'Tier maximum')} result={money(rule.cap)} /> : null}
      <AppText variant="tiny" color="warning">{uiLabel(rule ? 'Transfer permission required' : 'Transfer rules unverified')}</AppText>
    </View> : null}
    <Fact label="Evidence coverage" result={uiJoin(uiCount(cells.filter(c => c.seen).length), ' / ', uiCount(cells.length))} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      {cells.map(({ label, seen }, index) => <TouchTarget key={index} onPress={() => setSelected(index)}
        accessibilityRole="button" accessibilityState={{ selected: index === active }}
        accessibilityLabel={uiJoin(label, ' · ', seen ? 'Observed' : 'Missing evidence')}
        style={{ flex: 1, minWidth: 48, borderRadius: 8, backgroundColor: active === index ? colors.primaryMuted : colors.surfaceAlt }}
        contentStyle={{ alignItems: 'stretch', minHeight: 48, justifyContent: 'center', paddingHorizontal: 6, gap: 4 }}>
        <View style={{ alignSelf: 'center' }}><AppIcon name={icons[index]!} size={20} color={seen ? colors.primary : colors.textMuted} /></View>
        <View style={{ height: 10, borderRadius: 5, backgroundColor: seen ? colors.primary : colors.surface,
          borderColor: seen ? colors.primary : colors.textMuted, borderWidth: 1, borderStyle: seen ? 'solid' : 'dashed' }} />
      </TouchTarget>)}
    </View>
    <AppText variant="small" accessibilityLiveRegion="polite">
      {uiJoin(cells[active]!.label, ' · ', cells[active]!.seen ? 'Observed' : 'Missing evidence')}
    </AppText>
    {library ? <BankReference url={library} title="Bank documents" /> : null}
    {active === 2 && feeRefs && cells[2]?.seen ?
      <FeeStages key={row.product_key} fees={detail.fees} refs={feeRefs} /> : null}
  </View>;
}

function ClauseStatus({ scope, duplicate }: {
  scope: { sources: (number | string)[]; depositCents: number[]; unparsedSources?: unknown; unparsedReasons?: unknown };
  duplicate?: number;
}) {
  const amounts = [...new Set(scope.depositCents)];
  const reasons = Array.isArray(scope.unparsedReasons) ? scope.unparsedReasons : null;
  const missing = reasons ? reasons.filter(r => r !== 'label' && r !== 'periodCode' && r !== 'website').length :
    Array.isArray(scope.unparsedSources) ? scope.unparsedSources.length : 0;
  return <>
    {amounts.length > 1 ? <AppText color="warning" weight="700">{uiLabel('Rule conflict')}</AppText> : null}
    {amounts.map(n => amounts.length > 1 || n !== duplicate ?
      <Fact key={n} label="Deposit evidence" result={money(n)} /> : null)}
    {reasons?.includes('website') ? <Fact label="Bank website" result="Review required" /> : null}
    {missing ? <Fact label="Unmeasured sources" result={uiJoin(uiCount(missing), ' / ', uiCount(scope.sources.length))} /> : null}
  </>;
}

function covered(signal: string, items: ReturnType<typeof readMeasurements>) {
  return items?.some(m => (signal === 'growth' && m.kind.startsWith('growth')) ||
    (signal === 'withdrawals' && m.kind === 'withdrawals') || (signal === 'purchases' && m.kind === 'activity'));
}

function tierNotes(row: RateRow, detail: DecisionDetail, tiers: NonNullable<DecisionGuide['tiers']>,
  context: RateConditionContext) {
  const scoped = scopedRateConditions(row, 'Savings', context);
  if (scoped.status !== 'available' || !detail.rateConditions ||
      scoped.sourceSha256 !== detail.rateConditions.sourceSha256) return [];
  const original = detail.rateConditions.entries;
  return tiers.filter(t => t?.rateIndex === row.rate_index && safeClues(t) &&
    typeof t.tierSourcePointer === 'string' && /\/tiers\/\d{1,5}$/.test(t.tierSourcePointer) &&
    Array.isArray(t.sources) && t.sources.length > 0 && t.sources.every(n => {
      const entry = Number.isSafeInteger(n) && original[n];
      return entry && entry.rateFamily === 'deposit' && entry.rateIndex === row.rate_index &&
        entry.tierSourcePointer === t.tierSourcePointer && scoped.entries.some(e =>
          e.sourcePointer === entry.sourcePointer && e.tierSourcePointer === entry.tierSourcePointer && e.text === entry.text);
    }));
}
