import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ledgerMotionDuration } from '../../theme/motion';
import type { UiChild } from '../../lib/uiCopy';

/** Motion lives on the native compositor. Only decorative ink changes,
 * and its final size is reserved from the first layout. */
export function ChartInk({ revision, children, height }: { revision: string; children: UiChild; height: number }) {
  const duration = ledgerMotionDuration(useReducedMotion(), 'navigation');
  const reveal = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!duration) { reveal.setValue(1); return; }
    reveal.setValue(0);
    const transition = Animated.timing(reveal, { toValue: 1, duration,
      easing: Easing.out(Easing.cubic), useNativeDriver: true, isInteraction: false });
    transition.start();
    return () => transition.stop();
  }, [duration, revision, reveal]);
  return <Animated.View pointerEvents="none" accessible={false} accessibilityElementsHidden
    importantForAccessibility="no-hide-descendants" style={{ alignSelf: 'stretch', height, justifyContent: 'center',
      opacity: reveal.interpolate({ inputRange: [0, 1], outputRange: [.6, 1] }),
      transform: [{ translateY: reveal.interpolate({ inputRange: [0, 1], outputRange: [3, 0] }) }] }}>
    {children}
  </Animated.View>;
}
