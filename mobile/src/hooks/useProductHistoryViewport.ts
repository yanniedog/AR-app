import { useCallback, useEffect, useRef, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';

/** Start preparing history once the reader scrolls it into the next half-viewport.
 * Layout alone must not arm preparation: product open still needs Save/Calculate
 * taps while history sits just below the first screen. */
export function useProductHistoryViewport(productKey: string) {
  const scrollRef = useRef<ScrollView>(null);
  const viewport = useRef({ height: 0, offset: 0, scrolled: false });
  const marker = useRef<{ key: string; top: number } | null>(null);
  const [preparedKey, setPreparedKey] = useState<string | null>(null);
  useEffect(() => {
    viewport.current.offset = 0;
    viewport.current.scrolled = false;
    marker.current = null;
    setPreparedKey(null);
  }, [productKey]);
  const check = useCallback(() => {
    const { height, offset, scrolled } = viewport.current;
    if (!scrolled || marker.current?.key !== productKey || height <= 0) return;
    if (marker.current.top <= offset + height * 1.5) setPreparedKey(productKey);
  }, [productKey]);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    viewport.current.height = e.nativeEvent.layout.height;
    check();
  }, [check]);
  const onMarkerLayout = useCallback((e: LayoutChangeEvent) => {
    marker.current = { key: productKey, top: e.nativeEvent.layout.y };
    check();
  }, [check, productKey]);
  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    viewport.current.offset = e.nativeEvent.contentOffset.y;
    viewport.current.scrolled = true;
    check();
  }, [check]);
  const scrollToHistory = useCallback(() => {
    if (!scrollRef.current || marker.current?.key !== productKey) return false;
    viewport.current.scrolled = true;
    viewport.current.offset = marker.current.top;
    scrollRef.current.scrollTo({ y: marker.current.top, animated: false });
    check();
    return true;
  }, [check, productKey]);
  return { near: preparedKey === productKey, scrollRef, onLayout, onScroll, onMarkerLayout, scrollToHistory };
}
