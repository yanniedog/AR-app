import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { IconAction } from '../src/components/IconAction';
import { PressFeedback } from '../src/components/PressFeedback';
import { SAVE_TOUCH_ICON_DP, saveTouchStyle } from '../src/components/product/saveTouchTarget';
import AppIcon from '../src/components/icons/AppIcon';

const mockShow = jest.fn(), mockDismiss = jest.fn();
jest.mock('../src/components/WordBubble', () => ({ useWordBubble: () => ({ anchorRef: { current: null }, show: mockShow, dismiss: mockDismiss, overlay: null }) }));
jest.mock('../src/theme/ThemeProvider', () => ({ useTheme: () => jest.requireActual('../src/theme/theme').lightTheme }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
type Tree = ReactTestRenderer & { root: { findByType: (type: unknown) => { props: Record<string, any> }; findAllByType: (type: unknown) => { props: Record<string, any> }[] } };
afterEach(() => jest.clearAllMocks());

test('a held icon names itself without performing or duplicating its exact action', () => {
  const save = jest.fn();
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<IconAction word="Save" icon="star-outline" onPress={save} accessibilityState={{ selected: false }} testID="exact-tier" />) as Tree; });
  try {
    const target = tree.root.findByType(PressFeedback);
    act(() => { target.props.onPressIn(); target.props.onLongPress(); target.props.onPress(); });
    expect(mockShow).toHaveBeenCalledTimes(1);
    expect(save).not.toHaveBeenCalled();
    act(() => { target.props.onPressIn(); target.props.onPress(); });
    expect(save).toHaveBeenCalledTimes(1);
    expect(mockDismiss).toHaveBeenCalledTimes(1);
    expect(target.props).toMatchObject({ testID: 'exact-tier', accessibilityLabel: 'Save', accessibilityState: { selected: false, disabled: false } });
  } finally { act(() => tree.unmount()); }
});

test('dense callers cannot reduce hit targets and disabled actions remain inert', () => {
  const action = jest.fn();
  let tree!: Tree;
  act(() => { tree = TestRenderer.create(<IconAction word="Compare" icon="git-compare" onPress={action} disabled style={{ width: 20, minWidth: 20, minHeight: 20 }} />) as Tree; });
  try {
    const target = tree.root.findByType(PressFeedback);
    expect(target.props.style).toMatchObject({ minWidth: 48, minHeight: 48 });
    act(() => target.props.onPress());
    expect(action).not.toHaveBeenCalled();
    expect(target.props.accessibilityState.disabled).toBe(true);
  } finally { act(() => tree.unmount()); }
});

test('Rates Save IconAction renders the 24 dp glyph inside an explicit 48 dp square', () => {
  let tree!: Tree;
  act(() => {
    tree = TestRenderer.create(
      <IconAction word="Save" icon="star-outline" onPress={jest.fn()} size={SAVE_TOUCH_ICON_DP} style={saveTouchStyle} />,
    ) as Tree;
  });
  try {
    expect(tree.root.findByType(PressFeedback).props.style).toMatchObject(saveTouchStyle);
    const icon = tree.root.findAllByType(AppIcon)[0] ?? tree.root.findAllByType('AppIcon')[0];
    expect(icon.props.size).toBe(SAVE_TOUCH_ICON_DP);
    expect(icon.props.size).toBeGreaterThan(16);
  } finally { act(() => tree.unmount()); }
});
