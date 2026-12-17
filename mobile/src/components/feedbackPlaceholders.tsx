import Ionicons from './icons/AppIcon';
import React, { useEffect, useMemo, useRef } from 'react';
import { Animated as RNAnimated, Easing as RNEasing, StyleSheet, View, type DimensionValue } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AppText } from './ui';
import type { UiChild, UiCopy } from '../lib/uiCopy';
import { COMPACT_ROW } from './product/compactProductRow';
import { SAVE_TOUCH_ICON_DP, saveTouchStyle } from './product/saveTouchTarget';
import { FirstLoadProgress } from './FirstLoadProgress';

export function EmptyState({
  icon = 'search',
  title,
  fill,
  compact = false,
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  title: UiCopy;
  compact?: boolean;
  /** When true, fills the screen with the themed background (tab empty states). */
  fill?: boolean;
}) {
  const theme = useTheme();
  if (compact) return <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
    <Ionicons name={icon} size={20} color={theme.colors.textMuted} />
    <AppText variant="small" weight="700" style={{ flexShrink: 1 }}>{title}</AppText>
  </View>;
  return (
    <View
      style={[
        { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 24 },
        fill && { flex: 1, backgroundColor: theme.colors.bg, justifyContent: 'center' },
      ]}
    >
      <Ionicons name={icon} size={42} color={theme.colors.textFaint} />
      <AppText variant="h3" style={{ marginTop: 12, textAlign: 'center' }}>
        {title}
      </AppText>
    </View>
  );
}

// One native pulse per block. The placeholders have known sizes, so they
// need no layout callbacks, per-box animation nodes or interaction handles.
function LoadingPulse({ children }: { children: UiChild }) {
  const motionAllowed = useReducedMotion() === false;
  const progress = useRef(new RNAnimated.Value(0)).current;
  const opacity = useMemo(() => progress.interpolate({
    inputRange: [0, 0.5, 1], outputRange: [1, 0.63, 1],
  }), [progress]);
  useEffect(() => {
    if (!motionAllowed) return;
    progress.setValue(0);
    const loop = RNAnimated.loop(RNAnimated.timing(progress, {
      toValue: 1, duration: 1500, easing: RNEasing.linear, useNativeDriver: true, isInteraction: false,
    }));
    loop.start();
    return () => {
      loop.stop();
      progress.stopAnimation();
    };
  }, [motionAllowed, progress]);
  return <RNAnimated.View style={{ opacity: motionAllowed ? opacity : 1 }}>{children}</RNAnimated.View>;
}

function PlaceholderBox({ height, width, borderRadius }: {
  height: number; width: DimensionValue; borderRadius: number;
}) {
  const theme = useTheme();
  return <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants"
    style={{ height, width, borderRadius, backgroundColor: theme.colors.skeleton }} />;
}

function ProductCardSkeleton() {
  const theme = useTheme();
  return (
    <View
      testID="loading-product-row"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: COMPACT_ROW.gap,
        paddingVertical: COMPACT_ROW.rowInset,
        paddingHorizontal: 0,
        backgroundColor: 'transparent',
        borderRadius: 0,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: theme.ledger.rule,
        minHeight: COMPACT_ROW.minHeight,
      }}
    >
      <View testID="loading-bank-slot" style={{ width: COMPACT_ROW.lenderSlot, minHeight: COMPACT_ROW.action, justifyContent: 'center' }}>
        <PlaceholderBox height={COMPACT_ROW.bankLogo} width={COMPACT_ROW.bankLogo} borderRadius={12} />
      </View>
      <View style={{ flex: 1, minWidth: 0, paddingHorizontal: COMPACT_ROW.gap }}>
        {[128, 94, 72].map(width => (
          <View key={width} style={{ height: COMPACT_ROW.lineHeight, justifyContent: 'center' }}>
            <PlaceholderBox height={12} width={width} borderRadius={theme.radius.sm} />
          </View>
        ))}
      </View>
      <View testID="loading-save-slot" style={{ width: saveTouchStyle.width, minHeight: saveTouchStyle.minHeight, alignItems: 'center', justifyContent: 'center' }}>
        <PlaceholderBox height={SAVE_TOUCH_ICON_DP} width={SAVE_TOUCH_ICON_DP} borderRadius={theme.radius.sm} />
      </View>
    </View>
  );
}

/** Product-card-shaped placeholders for lists and browse remounts. */
export function LoadingRows({ count = 6 }: { count?: number }) {
  return (
    <View accessibilityRole="progressbar" accessibilityLabel="Loading content">
      <LoadingPulse>{Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}</LoadingPulse>
    </View>
  );
}

/**
 * Whole-screen placeholder for the window between a screen mounting and the
 * core payload being in memory (a cold start, or the first paint after Clear
 * cache). Screens used to render `null` here, which reads as a broken app.
 */
export function ScreenSkeleton({ rows = 4 }: { rows?: number }) {
  const theme = useTheme();
  return (
    <View
      style={{ flex: 1, backgroundColor: theme.colors.bg, padding: 16, gap: 12 }}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading rates"
    >
      <FirstLoadProgress />
      <PlaceholderBox height={18} width="46%" borderRadius={theme.radius.sm} />
      <PlaceholderBox height={12} width="72%" borderRadius={theme.radius.sm} />
      <View style={{ height: 4 }} />
      <LoadingRows count={rows} />
    </View>
  );
}

const DETAIL_LINE_WIDTHS: DimensionValue[] = ['68%', '52%', '44%'];

/** Compact loading lines for product detail groups. */
export function DetailLoadingLines({ lines = 3 }: { lines?: number }) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading product details"
    >
      <LoadingPulse>
        <View style={{ gap: 10 }}>
          {Array.from({ length: lines }).map((_, i) => (
            <PlaceholderBox
              key={i}
              height={14}
              width={DETAIL_LINE_WIDTHS[i % DETAIL_LINE_WIDTHS.length]}
              borderRadius={theme.radius.sm}
            />
          ))}
        </View>
      </LoadingPulse>
    </View>
  );
}
