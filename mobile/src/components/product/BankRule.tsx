import React from 'react';
import { View } from 'react-native';
import { useAuditExternalLinks } from '../../hooks/useAuditExternalLinks';
import { useTrustedExternalUrl } from '../ExternalLinkConfirmation';
import { uiCount, uiDate, uiJoin, uiLabel, type UiCopy } from '../../lib/uiCopy';
import { evidenceReview, type AccountRule } from '../../data/disclosureGuide';
import { useTheme } from '../../theme/ThemeProvider';
import { AppText, Button } from '../ui';
import { Fact, money } from '../viz/DecisionGraphics';

export function BankReference({ url, title }: { url: string; title: UiCopy }) {
  const { requestExternalUrl } = useTrustedExternalUrl();
  const target = { url, purpose: 'lender_source', label: 'Source' } as const;
  useAuditExternalLinks([target]);
  return <Button title={title} variant="ghost" icon="open-outline" onPress={() => requestExternalUrl(target)} />;
}

export function BankRule({ rule, conflict }: { rule: AccountRule; conflict?: boolean }) {
  const { colors } = useTheme();
  const deposit = rule.deposit == null ? null : money(rule.deposit);
  const limit = rule.withdrawals;
  const tiles: [UiCopy, UiCopy][] = [];
  if (deposit) tiles.push(['Deposit minimum', deposit]);
  else if (rule.depositRequired) tiles.push(['Deposit required', uiLabel('Yes')]);
  if (limit != null) tiles.push(['Maximum withdrawals', uiCount(limit)]);
  if (rule.minimumBalance) tiles.push(['Minimum monthly balance', money(rule.minimumBalance)]);
  if (rule.linkedVisa) tiles.push(['Visa Debit purchases', uiCount(rule.linkedVisa)]);
  if (rule.cap) tiles.push(['Reviewed product cap', money(rule.cap)]);
  if (rule.minimumHeld) tiles.push(['Minimum retained balance', money(rule.minimumHeld)]);
  if (rule.dailyWithdrawal) tiles.push(['Daily withdrawal limit', money(rule.dailyWithdrawal)]);
  if (rule.memberLimit) tiles.push(['Accounts per member', uiCount(rule.memberLimit)]);
  if (rule.maxAge) tiles.push(['Maximum age', uiCount(rule.maxAge)]);
  return <View style={{ gap: 8 }} testID="bank-rule">
    <Fact label={uiJoin('Bank rule', ' · ', 'Product only')} result={uiJoin('Reviewed', ' · ', uiDate(rule.reviewed ?? evidenceReview))} />
    {conflict ? <AppText color="warning" weight="700">{uiLabel('Rule conflict')}</AppText> : null}
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
      {tiles.map(([label, number]) => <View key={label} accessible accessibilityLabel={uiJoin(label, ' · ', number)}
        style={{ flexBasis: 125, flexGrow: 1, gap: 4, padding: 10, borderRadius: 12, backgroundColor: colors.surface }}>
        <AppText variant="small" color="textMuted">{label}</AppText>
        <AppText variant="h3" weight="700" color={label === 'Maximum withdrawals' && limit === 0 ? 'warning' : 'text'}>{number}</AppText>
        {label === 'Maximum withdrawals' || label === 'Visa Debit purchases' ?
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {[1, 2, 3, 4, 5].map(i => <View key={i} style={{ width: 12, height: 12, borderRadius: 6, borderWidth: 1,
              borderColor: colors.textMuted, backgroundColor: i <= (limit ?? rule.linkedVisa ?? 0) ? colors.primary : colors.surface }} />)}
          </View> : null}
      </View>)}
    </View>
    {rule.transfersIncluded ? <AppText variant="small">{uiLabel('Transfers included')}</AppText> : null}
    {rule.spendMe ? <>
      <Fact label="External funds" result="SpendME" />
      <Fact label="Account holder" result="Same name · Individual" />
      <Fact label="Projected bonus" result="Following month" />
      <Fact label="Opening month" result="Monthly criteria waived" />
    </> : null}
    {rule.nominatedOnly ? <Fact label="Transfers" result="Nominated account only" /> : null}
    {rule.cutoff ? <Fact label="Deposit cutoff" result={rule.cutoff === 'lastDay1700' ? '5 pm on final day' :
      uiJoin('Last business day', ' · ', 'Before processing')} /> : null}
    {rule.internalExit ? <>
      <Fact label="Linked account" result="MyState Glide" />
      <Fact label="Outgoing transfers" result="MyState accounts only" />
      <AppText variant="small" color="textMuted">{uiLabel('No returned payments')}</AppText>
    </> : null}
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
      <BankReference url={rule.url} title="Product reference" />
      {rule.terms ? <BankReference url={rule.terms} title="Check bank terms" /> : null}
    </View>
  </View>;
}
