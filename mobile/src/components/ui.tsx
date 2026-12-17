import type { UiChild } from '../lib/uiCopy';
import Ionicons from './icons/AppIcon';
import React from 'react';
import {
  ActivityIndicator,
  Platform,
  type PressableProps,
  StyleSheet,
  Text,
  type TextProps,
  useWindowDimensions,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { hapticLightImpact, hapticSelection } from '../lib/haptics';
import type { Palette } from '../theme/colors';
import { fontStyle } from '../theme/fonts';
import type { FontVariant } from '../theme/theme';
import { TYPOGRAPHY } from '../theme/typography';
import { useTheme } from '../theme/ThemeProvider';
import { LedgerText } from './ledger/LedgerText';
import { TouchTarget } from './TouchTarget';
import { PressFeedback } from './PressFeedback';
import { uiJoin, type UiCopy, type UiTextProps, type UiNativeProps } from '../lib/uiCopy';

export function androidRipple(color: string, borderless = false) {
  return Platform.OS === 'android' ? { color, borderless } : undefined;
}

export function AppText({
  variant = 'body',
  color = 'text',
  weight,
  style,
  ...rest
}: Omit<UiNativeProps<TextProps>, 'children'> & UiTextProps & {
  variant?: FontVariant;
  color?: keyof Palette;
  weight?: '400' | '500' | '600' | '700' | '800';
}) {
  const theme = useTheme();
  const { fontScale } = useWindowDimensions();
  const requestedWeight = weight === '800' ? '700' : (weight ?? TYPOGRAPHY[variant].weight);
  // Native SP metrics can remain cached when two enlarged scales have identical text props.
  return (
    <Text
      key={fontScale}
      allowFontScaling
      style={[
        {
          color: theme.colors[color],
          fontSize: theme.font[variant],
          // Fixed line heights clip glyphs at large accessibility text sizes.
          lineHeight: fontScale > 1 ? undefined : theme.lineHeight[variant],
          ...fontStyle(requestedWeight),
          letterSpacing: variant === 'rateHero' ? -0.65 : variant === 'h2' || variant === 'rate' ? -0.35 : 0,
        },
        (variant === 'rate' || variant === 'rateHero') && { fontVariant: ['tabular-nums'] },
        style,
        // Compact caller overrides are useful at normal scale, but become
        // clipping constraints once the OS enlarges the glyphs.
        fontScale > 1 && { lineHeight: undefined },
      ]}
      {...rest}
    />
  );
}

export function Card({
  style,
  children,
  variant = 'plain',
  accessibilityViewIsModal,
  ...rest
}: UiNativeProps<ViewProps> & { variant?: 'plain' | 'outlined' | 'elevated' }) {
  const theme = useTheme();
  // Working sheets need their own surface; ordinary content belongs to the page.
  const contained = accessibilityViewIsModal || variant === 'elevated';
  return (
    <View
      accessibilityViewIsModal={accessibilityViewIsModal}
      style={[
        {
          backgroundColor: contained ? theme.ledger.raised : 'transparent',
          borderRadius: contained ? theme.radius.md : 0,
          paddingHorizontal: contained ? theme.spacing(4) : 0,
          paddingVertical: theme.spacing(4),
          ...(variant === 'outlined' ? { borderTopWidth: StyleSheet.hairlineWidth } : null),
          borderColor: theme.ledger.rule,
          ...(contained ? { padding: theme.spacing(4), borderWidth: StyleSheet.hairlineWidth } : null),
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

export function Row({ style, gap = 8, ...rest }: UiNativeProps<ViewProps> & { gap?: number }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]} {...rest} />;
}

export function Divider({ style }: { style?: ViewStyle }) {
  const theme = useTheme();
  return (
    <View style={[{ height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border }, style]} />
  );
}

export function Chip({
  label,
  selected,
  onPress,
  icon,
}: {
  label: UiCopy;
  selected?: boolean;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const theme = useTheme();
  // The touch target keeps the 48 dp minimum; only the visible lozenge is compact.
  return (
    <TouchTarget
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: !!selected }}
      hitSlop={0}
      style={{ minWidth: 48, maxWidth: '100%', justifyContent: 'center', alignItems: 'stretch' }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          minHeight: 30,
          maxWidth: '100%',
          paddingHorizontal: 12,
          paddingVertical: 5,
          borderRadius: 9,
          // A soft fill marks the control as tappable without an outline.
          backgroundColor: selected ? theme.colors.primaryMuted : theme.colors.surfaceAlt,
          overflow: 'hidden',
        }}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={14}
            color={selected ? theme.ledger.eucalyptusDeep : theme.colors.textMuted}
          />
        ) : null}
        <Text
          style={{
            color: selected ? theme.ledger.eucalyptusDeep : theme.colors.textMuted,
            ...fontStyle(selected ? '600' : '500'),
            fontSize: theme.font.small,
            flexShrink: 1,
            ...(Platform.OS === 'web' ? { overflowWrap: 'anywhere' } : {}),
          }}
        >
          {label}
        </Text>
      </View>
    </TouchTarget>
  );
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading,
  disabled,
  style,
  hapticOnPress,
  accessibilityState,
  accessibilityLabel,
  testID,
  auditControlId,
  android_ripple,
}: {
  title: UiCopy;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  /** Light impact on press (e.g. filter Apply). */
  hapticOnPress?: boolean;
  accessibilityState?: PressableProps['accessibilityState'];
  accessibilityLabel?: UiCopy;
  testID?: string;
  auditControlId?: string;
  android_ripple?: PressableProps['android_ripple'] | null;
}) {
  const theme = useTheme();
  const bg = variant === 'primary' ? theme.ledger.primary : variant === 'secondary' ? theme.colors.surfaceAlt : 'transparent';
  const fg = variant === 'primary' ? theme.ledger.onPrimary : theme.ledger.ink;
  const rippleColor =
    variant === 'primary' ? theme.colors.onPrimary : theme.colors.primaryMuted;
  return (
    <PressFeedback
      auditControlId={auditControlId}
      accessibilityRole="button"
      testID={testID}
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{
        ...accessibilityState,
        disabled: !!(disabled || loading),
        busy: !!loading,
      }}
      onPress={() => {
        if (hapticOnPress) hapticLightImpact();
        onPress?.();
      }}
      disabled={disabled || loading}
      android_ripple={android_ripple === undefined
        ? androidRipple(rippleColor, variant === 'ghost')
        : android_ripple}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          minWidth: 48,
          minHeight: 48,
          paddingHorizontal: 18,
          paddingVertical: 13,
          borderRadius: variant === 'ghost' ? theme.radius.sm : theme.radius.lg,
          backgroundColor: bg,
          borderWidth: variant === 'secondary' ? 1 : 0,
          borderColor: theme.ledger.controlRule,
          overflow: 'hidden',
          ...(disabled ? { opacity: 0.6 } : null),
        },
        style,
      ]}
    >
      <View style={{ opacity: loading ? 0 : 1, minWidth: 0, maxWidth: '100%', flexShrink: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          {icon ? <Ionicons name={icon} size={18} color={fg} /> : null}
          <Text style={{ color: fg, ...fontStyle('600'), fontSize: theme.font.body, flexShrink: 1, textAlign: 'center', ...(Platform.OS === 'web' ? { overflowWrap: 'anywhere' } : {}) }}>{title}</Text>
      </View>
      {loading ? <ActivityIndicator color={fg} style={{ position: 'absolute', alignSelf: 'center' }} /> : null}
    </PressFeedback>
  );
}

export function SectionHeading({
  title,
  action,
}: {
  title: UiCopy;
  action?: UiChild;
}) {
  return (
    <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <View style={{ flex: 1, paddingRight: action ? 12 : 0 }}>
        <LedgerText variant="heading">{title}</LedgerText>
      </View>
      {action}
    </Row>
  );
}

export function Disclosure({
  title,
  open,
  onToggle,
  children,
  icon = 'chevron-down',
}: {
  title: UiCopy;
  open: boolean;
  onToggle: () => void;
  children: UiChild;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const theme = useTheme();
  return (
    <Card variant="outlined" style={{ padding: 0, overflow: 'hidden' }}>
      <PressFeedback
        onPress={onToggle}
        accessibilityRole="button"
        accessibilityLabel={uiJoin(open ? 'Hide' : 'Show', ' ', title)}
        accessibilityState={{ expanded: open }}
        android_ripple={androidRipple(theme.colors.primaryMuted)}
        contentStyle={{ width: '100%' }}
        style={{
          minHeight: 64,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 0,
          paddingVertical: theme.spacing(3),
          gap: theme.spacing(3),
        }}
      >
        <View style={{ flex: 1 }}>
          <AppText variant="body" weight="600">{title}</AppText>
        </View>
        <Ionicons
          name={open ? 'chevron-up' : icon}
          size={20}
          color={theme.colors.textMuted}
        />
      </PressFeedback>
      {open ? <View style={{ paddingTop: theme.spacing(2), paddingBottom: theme.spacing(4) }}>{children}</View> : null}
    </Card>
  );
}

export function IconButton({
  icon,
  onPress,
  color,
  size = 22,
  accessibilityLabel,
  disabled,
  style,
  ...rest
}: UiNativeProps<PressableProps> & {
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  color?: keyof Palette;
  size?: number;
  disabled?: boolean;
  style?: ViewStyle;
}) {
  const theme = useTheme();
  return (
    <PressFeedback
      onPress={() => {
        if (disabled) return;
        hapticSelection();
        onPress?.();
      }}
      disabled={disabled}
      hitSlop={0}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      android_ripple={androidRipple(theme.colors.primaryMuted, true)}
      style={[
        {
          minWidth: 48,
          minHeight: 48,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: theme.radius.sm,
          overflow: 'hidden',
          ...(disabled ? { opacity: 0.45 } : null),
        },
        style,
      ]}
      {...rest}
    >
      <Ionicons name={icon} size={size} color={theme.colors[color ?? 'text']} />
    </PressFeedback>
  );
}

export function Badge({ label, tone = 'muted' }: { label: UiCopy; tone?: 'muted' | 'success' | 'warning' | 'danger' | 'primary' }) {
  const theme = useTheme();
  const map: Record<string, string> = {
    muted: theme.colors.chipText,
    success: theme.colors.success,
    warning: theme.colors.warning,
    danger: theme.colors.danger,
    primary: theme.colors.primary,
  };
  return (
    <View
      style={{
        paddingVertical: 4,
      }}
    >
      <Text style={{ color: map[tone], fontSize: theme.font.tiny, ...fontStyle('600') }}>{label}</Text>
    </View>
  );
}
