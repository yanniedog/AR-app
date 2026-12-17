import React from 'react';
import { View } from 'react-native';
import { measurementGroups, type MeasureKind, readMeasurements } from '../../data/bonusMeasurements';
import { uiCount, uiDate, uiDuration, uiJoin, uiLabel, uiRateRangeEndpoint, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText } from '../ui';
import { money } from '../viz/DecisionGraphics';

const label: Record<MeasureKind, UiCopy> = {
  dailyMonthly: 'Daily accrual · Monthly payment', tiered: 'Tiered rate', wholeBalance: 'Whole balance',
  dailyClosing: 'Daily closing balance', paidLastDay: 'Paid on final day',
  calculatedToPenultimate: 'Accrual to second-last business day',
  paidLastBusinessDay: 'Paid on last business day', existingCustomers: 'Existing customers',
  newCustomers: 'New customers', newAccounts: 'New accounts', nonNegative: 'Zero or positive balance',
  additionalToBase: 'In addition to base', glideOrBasic: 'Glide or Basic link',
  applicableUpToCents: 'Rate applies up to', portionAboveCents: 'Portion above',
  introMonths: 'Introductory period', priorHoldingMonths: 'Previous holding exclusion',
  baseOtherwise: 'Base rate if missed', baseMilliPercent: 'Base rate if missed',
  fixedBonusMilliPercent: 'Fixed bonus rate', unconditionalMilliPercent: 'Rate regardless of bonus',
  openedBefore: 'Opened before', minAge: 'Minimum age', maxAge: 'Maximum age',
  positiveBalance: 'Balance above zero', creditThroughout: 'In credit all month',
  closureForfeit: 'Closing month bonus loss', noTransfers: 'No transfers',
  loseBoth: 'Fixed and variable bonus loss', combinedGrowth: 'Combined balance growth',
  excludeOffsets: 'Month-end offsets excluded', onlineOpening: 'Online opening',
  newToProduct: 'New to product only', standardAbove: 'Standard rate above cap',
  growth: 'Growth required', growthCents: 'Balance increase', growthUnder21Cents: uiJoin('Balance increase', ' · ', 'Under 21'),
  growthFrom21Cents: uiJoin('Balance increase', ' · ', 'Age 21+'), interestExcluded: 'Interest excluded',
  deposit: 'Deposit required', singleCents: 'Single deposit', spendMeCents: 'SpendME',
  withdrawals: 'Maximum withdrawals', withdrawalCents: 'Maximum withdrawn', activity: 'Qualifying transactions',
  penultimateBankingDay: 'Second-last banking day', lastBusinessDay: 'Last business day',
  fundsOlderDays: 'Funds held longer than', noBonusAboveCents: 'No bonus above', firstMonths: 'First months',
  combinedAboveCents: 'Combined balance above', combinedCapCents: 'Combined balance cap',
  bonusCapCents: 'Bonus cap', lowestBalance: 'Lowest monthly balance', tierPortions: 'Balance portions',
  seasonalForfeit: 'Jan–Oct withdrawals', linkedByDays: 'Link by', invitation: 'Selected customers',
  interestNotDeposit: 'Interest credits excluded from deposits',
  locked: 'Lock enabled', noticeDays: 'Notice to unlock', community: 'Community payment', fallback: 'Fallback rate',
};

type Group = ReturnType<typeof measurementGroups>[number];
function quantity({ unit, kind }: Group, n: number): UiCopy {
  if (unit === 'money') return money(n);
  if (unit === 'rate') return uiRateRangeEndpoint(n / 100_000);
  if (unit === 'date') return uiDate(String(n).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3'));
  if (unit === 'boundary') return n ? 'On or before' : 'Before';
  if (unit === 'flag') return kind === 'seasonalForfeit' ? 'Closure and bonus loss' : 'Yes';
  if (unit === 'days' || unit === 'months') return uiDuration(n, unit);
  return uiCount(n);
}

function sourceLabel(sources: readonly ('term' | number)[]): UiCopy {
  const term = sources.includes('term');
  if (!term) return 'Condition wording';
  return sources.length > 1 ? uiJoin('Rate wording', ' · ', 'Condition wording') : 'Rate wording';
}

/** Counts have literal marks. Monetary amounts retain their cents. Never
 * average contradictory deadlines or give a zero value to a missing field. */
export function BonusMeasures({ items }: { items: ReturnType<typeof readMeasurements> }) {
  const { colors } = useTheme();
  if (!items) return <AppText color="warning">{uiLabel('Unverified scope')}</AppText>;
  if (!items.length) return null;
  return <View style={{ gap: 6 }} testID="bonus-measures">
    <AppText variant="tiny" color="textMuted">{uiJoin('CDR', ' · ', 'Review required')}</AppText>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {measurementGroups(items).map(group => {
        const { kind, values, conflict } = group;
        const count = !conflict && (kind === 'activity' || kind === 'withdrawals') ? values[0] : undefined;
        const tone = conflict || count === 0 || ['noTransfers', 'loseBoth', 'closureForfeit', 'seasonalForfeit'].includes(kind)
          ? 'warning' : 'text';
        return <View key={kind} accessible style={{ flexGrow: 1, flexBasis: conflict ? '100%' : 128,
          backgroundColor: colors.surface, padding: 10, gap: 4, borderRadius: 12 }}>
          <AppText variant="tiny" color="textMuted">{label[kind]}</AppText>
          {conflict ? <AppText color="warning" weight="700">{uiLabel('Rule conflict')}</AppText> : null}
          {values.map(n => {
            const sources = items.find(item => item.kind === kind && item.value === n)!.sources;
            return <View key={n} style={{ gap: 4 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4, flexWrap: 'wrap' }}>
                {conflict ? <AppText variant="small" color="textMuted">{sourceLabel(sources)}</AppText> : null}
                <AppText weight="700" color={tone}>{quantity(group, n)}</AppText>
              </View>
              {group.unit === 'boundary' ? <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
                testID={n ? 'inclusive-deadline' : 'exclusive-deadline'}
                style={{ flexDirection: 'row', alignItems: 'center', height: 14 }}>
                <View style={{ height: 4, borderTopLeftRadius: 2, borderBottomLeftRadius: 2,
                  backgroundColor: colors.primary, flex: 4 }} />
                <View style={{ height: 14, width: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.primary,
                  backgroundColor: n ? colors.primary : colors.surface }} />
                <View style={{ height: 1, backgroundColor: colors.textMuted, flex: 1 }} />
              </View> : null}
            </View>;
          })}
          {count && count <= 20 ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
            {Array.from({ length: count }, (_, i) => <View key={i} style={{ width: 8, height: 8, borderRadius: 4,
              backgroundColor: kind === 'activity' ? colors.primary : colors.textMuted }} />)}
          </View> : null}
        </View>;
      })}
    </View>
  </View>;
}
