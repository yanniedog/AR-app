import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import type { LayoutChangeEvent, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';
import { useProductHistoryViewport } from '../src/hooks/useProductHistoryViewport';

const layout = (y: number, height: number) => ({ nativeEvent: { layout: { y, height, x: 0, width: 360 } } }) as LayoutChangeEvent;
const scroll = (y: number) => ({ nativeEvent: { contentOffset: { x: 0, y } } }) as NativeSyntheticEvent<NativeScrollEvent>;

test('offscreen history waits for a measured approach and a different product needs its own measurement', () => {
  let view!: ReturnType<typeof useProductHistoryViewport>;
  function Probe({ product }: { product: string }) {
    view = useProductHistoryViewport(product);
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe product="A" />); });
  try {
    act(() => { view.onLayout(layout(0, 600)); view.onMarkerLayout(layout(2400, 40)); });
    expect(view.near).toBe(false);
    const scrollTo = jest.fn();
    view.scrollRef.current = { scrollTo } as unknown as ScrollView;
    act(() => { expect(view.scrollToHistory()).toBe(true); });
    expect(scrollTo).toHaveBeenCalledWith({ y: 2400, animated: false });
    expect(view.near).toBe(true);
    act(() => view.onScroll(scroll(0)));
    expect(view.near).toBe(true);
    act(() => tree.update(<Probe product="B" />));
    expect(view.near).toBe(false);
    expect(view.scrollToHistory()).toBe(false);
    act(() => {
      view.onMarkerLayout(layout(300, 40));
      view.onScroll(scroll(0));
    });
    expect(view.near).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('layout alone does not arm history while Save remains on the first screen', () => {
  let view!: ReturnType<typeof useProductHistoryViewport>;
  function Probe() {
    view = useProductHistoryViewport('loan');
    return null;
  }
  let tree!: ReactTestRenderer;
  act(() => { tree = TestRenderer.create(<Probe />); });
  try {
    act(() => { view.onLayout(layout(0, 600)); view.onMarkerLayout(layout(300, 40)); });
    expect(view.near).toBe(false);
    act(() => view.onScroll(scroll(0)));
    expect(view.near).toBe(true);
  } finally { act(() => tree.unmount()); }
});
