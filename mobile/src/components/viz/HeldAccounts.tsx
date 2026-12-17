import React from 'react';
import { View } from 'react-native';
import type { heldAccountOptions } from '../../data/bonusEvidence';
import { uiCount, uiJoin, uiLabel, uiProductName, uiProviderName } from '../../lib/uiCopy';
import { chartPanel as ink } from '../../theme/chartPanel';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';
import AppIcon from '../icons/AppIcon';
import { ChartInk } from './ChartInk';
import { linkedAccount, money } from './DecisionGraphics';

type Option = ReturnType<typeof heldAccountOptions>[number];

export function HeldAccounts({ options, selected, toggle }: {
  options: Option[]; selected: readonly string[]; toggle: (key: string) => void;
}) {
  const peak = Math.max(1, ...options.map(o => o.rule.minimum));
  if (!options.length) return <AppText color="textMuted">{uiLabel('No additional matches')}</AppText>;
  return <View testID="held-accounts" style={{ gap: 6, backgroundColor: ink.fill, borderRadius: 16, padding: 10 }}>
    <AppText variant="tiny" style={{ color: ink.helper }}>
      {uiJoin('Deposit target', ' · ', 'Session only', ' · ', uiCount(options.length))}
    </AppText>
    {options.map(({ row, rule }) => {
      const checked = selected.includes(row.product_key);
      const target = money(rule.minimum);
      const name = uiJoin(uiProviderName(row), ' · ', uiProductName(row));
      const destination = rule.bank === 'mystate' ? uiJoin('NPP credit', ' · ', linkedAccount(rule.bank)) :
        rule.bank === 'geelong' ? uiJoin('Online banking', ' · ', 'Transfer only') :
        rule.bank === 'judo' ? uiLabel('Nominated account only') : linkedAccount(rule.bank);
      const linked = rule.bank === 'mystate' ? uiJoin('Linked account', ' · ', 'MyState Glide') : null;
      const color = checked ? ink.marker : ink.primary;
      return <TouchTarget key={row.product_key} accessibilityRole="checkbox" accessibilityState={{ checked }}
        accessibilityLabel={uiJoin(name, ' · ', destination, ' · ', 'Deposit target', ' · ', target,
          linked ? uiJoin(' · ', linked) : null)}
        testID={'held-tier-' + rule.bank + '-' + rule.index} onPress={() => toggle(row.product_key)}
        contentStyle={{ alignItems: 'stretch', minHeight: 56, gap: 4, padding: 8 }}
        style={{ backgroundColor: checked ? ink.rail : ink.fill, borderRadius: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AppIcon name={checked ? 'checkmark-circle' : 'square-outline'} color={color} size={20} />
          <AppText variant="small" weight="700" style={{ color, flex: 1 }}>{name}</AppText>
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between' }}>
          <AppText variant="tiny" style={{ color: ink.helper }}>{destination}</AppText>
          <AppText variant="tiny" weight="700" style={{ color }}>{target}</AppText>
        </View>
        {linked ? <AppText variant="tiny" style={{ color: ink.helper }}>{linked}</AppText> : null}
        <ChartInk height={8} revision={String(peak)}>
          <View style={{ borderRadius: 3, height: 6, backgroundColor: ink.axis }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * rule.minimum / peak}%`,
              backgroundColor: checked ? ink.marker : ink.area }} />
          </View>
        </ChartInk>
      </TouchTarget>;
    })}
  </View>;
}
