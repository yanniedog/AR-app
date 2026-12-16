import React from 'react';
import { useWindowDimensions, View } from 'react-native';

import type { MoveTone } from '../../lib/moveSemantics';
import { uiCount, uiJoin, uiProviderName, type UiChild, type UiCopy } from '../../lib/uiCopy';
import { useTheme } from '../../theme/ThemeProvider';
import { BankAvatar } from '../BankAvatar';
import { TouchTarget } from '../TouchTarget';
import { AppText } from '../ui';

/** The value can wrap below the bank. The facts always have the full text column. */
export function MarketBankRow({
  provider, rank, value, tone, accessibilityLabel, onPress, children, focused = false,
}: {
  provider: string;
  rank?: number;
  value: UiCopy;
  tone: MoveTone;
  accessibilityLabel: UiCopy;
  onPress: () => void;
  children: UiChild;
  focused?: boolean;
}) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  return (
    <TouchTarget fill accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}
      style={{ paddingVertical: 10, paddingHorizontal: focused ? 8 : 0,
        backgroundColor: focused ? theme.colors.primaryMuted : undefined }}
      contentStyle={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <View style={{ alignItems: 'center', gap: 4 }}>
        <BankAvatar provider={provider} size={32} />
        {rank != null ? (
          <AppText variant="small" weight="600" color="textMuted">{uiJoin('#', uiCount(rank))}</AppText>
        ) : null}
      </View>
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 8, rowGap: 4 }}>
          <AppText weight="600" style={{ flexGrow: 1, flexShrink: 1, flexBasis: 134 * Math.max(1, fontScale) }}>
            {uiProviderName({ provider })}
          </AppText>
          <AppText weight="700" color={tone === 'muted' ? 'textMuted' : tone}
            style={{ maxWidth: '100%', fontVariant: ['tabular-nums'] }}>{value}</AppText>
        </View>
        {children}
      </View>
    </TouchTarget>
  );
}
