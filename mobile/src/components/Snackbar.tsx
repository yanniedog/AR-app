import { uiLabel } from '../lib/uiCopy';
import React from 'react';
import { Pressable, View } from 'react-native';

import type { UndoSnack } from '../hooks/useUndoSnackbar';
import { useTheme } from '../theme/ThemeProvider';
import { TOUCH_TARGET_MIN } from './TouchTarget';
import { AppText } from './ui';

export function UndoSnackbar({
  snack,
  onUndo,
}: {
  snack: UndoSnack | null;
  onUndo: () => void;
}) {
  const theme = useTheme();
  if (!snack) return null;
  const undoLabel = uiLabel('Undo');

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: 16,
        zIndex: 100,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          paddingHorizontal: 16,
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.card,
          borderWidth: 1,
          borderColor: theme.colors.border,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: theme.dark ? 0.35 : 0.12,
          shadowRadius: 8,
          elevation: 6,
        }}
      >
        <AppText variant="small" style={{ flex: 1, paddingVertical: 12 }}>
          {snack.message}
        </AppText>
        <Pressable
          onPress={onUndo}
          accessibilityRole="button"
          accessibilityLabel={undoLabel}
          style={({ pressed }) => ({
            minWidth: TOUCH_TARGET_MIN,
            minHeight: TOUCH_TARGET_MIN,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <AppText variant="small" weight="700" style={{ color: theme.colors.primary }}>{undoLabel}</AppText>
        </Pressable>
      </View>
    </View>
  );
}
