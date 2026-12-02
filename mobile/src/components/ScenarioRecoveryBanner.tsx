import React from 'react';
import { Alert, Pressable, View } from 'react-native';

import { useUserRateScenario } from '../hooks/useUserRateScenario';
import { useTheme } from '../theme/ThemeProvider';
import { AppText, androidRipple } from './ui';
import { uiJoin, uiLabel } from '../lib/uiCopy';

/**
 * A failed encrypted read is retained and retryable. Starting fresh is the user's
 * explicit, confirmed choice, and sets the unreadable copy aside rather than deleting it.
 */
export function ScenarioRecoveryBanner() {
  const theme = useTheme();
  const { warning, dismissWarning, storageStatus, retryLoad, startFresh } = useUserRateScenario();
  const failed = storageStatus === 'error';

  if (!warning && !failed) return null;

  const confirmStartFresh = () => {
    // Consequences as factual rows, not prose (docs/UI_COPY_CONTRACT.md).
    Alert.alert(uiLabel('Start fresh?'), uiJoin(uiLabel('Saved inputs'), ': ', uiLabel('Set aside'), ' / ', uiLabel('This device'), ' · ', uiLabel('Inputs'), ': ', uiLabel('Empty')), [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Start fresh', style: 'destructive', onPress: () => void startFresh() },
    ]);
  };
  const actionStyle = ({ pressed }: { pressed: boolean }) => ({
    minWidth: 56,
    minHeight: 48,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderRadius: theme.radius.sm,
    opacity: pressed ? 0.72 : 1,
    overflow: 'hidden' as const,
  });

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingLeft: 14,
        paddingRight: 8,
        paddingVertical: 10,
        borderLeftWidth: 4,
        borderBottomWidth: 1,
        borderColor: theme.ledger.wattle,
        backgroundColor: theme.ledger.raised,
      }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="tiny" weight="700" color="warning">
          {uiLabel('Saved inputs')}
        </AppText>
        <AppText variant="small" color="text">
          {uiLabel(failed ? 'Unavailable' : 'Current values')}
        </AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={uiLabel(failed ? 'Retry' : 'Dismiss')}
        onPress={failed ? () => void retryLoad() : dismissWarning}
        hitSlop={4}
        android_ripple={androidRipple(theme.colors.primaryMuted, true)}
        style={actionStyle}
      >
        <AppText variant="small" weight="700" color="primary">
          {uiLabel(failed ? 'Retry' : 'Done')}
        </AppText>
      </Pressable>
      {failed ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={uiLabel('Start fresh')}
          onPress={confirmStartFresh}
          hitSlop={4}
          android_ripple={androidRipple(theme.colors.primaryMuted, true)}
          style={actionStyle}
        >
          <AppText variant="small" weight="700" color="primary">
            {uiLabel('Start fresh')}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
