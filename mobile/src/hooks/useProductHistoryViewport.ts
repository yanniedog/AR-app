import { useCallback, useRef, useState } from 'react';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';

/** Start preparing history half a viewport before it reaches the reader. */
export function useProductHistoryViewport(productKey: string) {
  const scrollRef = useRef<ScrollView>(null);
  const viewport = useRef({ height: 0, offset: 0 });
  const marker = useRef<{ key: string; top: number } | null>(null);
  const [preparedKey, setPreparedKey] = useState<string | null>(null);
  const check = useCallback(() => {
    const { height, offset } = viewport.current;
    if (marker.current?.key === productKey && height > 0 && marker.current.top <= offset + height * 1.5) {
      setPreparedKey(productKey);
    }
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
    check();
  }, [check]);
  const scrollToHistory = useCallback(() => {
    if (!scrollRef.current || marker.current?.key !== productKey) return false;
    scrollRef.current.scrollTo({ y: marker.current.top, animated: false });
    return true;
  }, [productKey]);
  return { near: preparedKey === productKey, scrollRef, onLayout, onScroll, onMarkerLayout, scrollToHistory };
}
