import React from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';

import { AppTabBar } from '../src/components/AppTabBar';
import { getTabBarLayout } from '../src/lib/androidChrome';

const mockNavigate = jest.fn();
const mockDismissTo = jest.fn();
const mockHaptic = jest.fn();
let mockPathname = '/product/a';
let mockHydrated = true;
let mockFontScale = 1;

jest.mock('expo-router', () => ({
  router: { navigate: (...args: unknown[]) => mockNavigate(...args), dismissTo: (...args: unknown[]) => mockDismissTo(...args) },
  usePathname: () => mockPathname,
  useNavigationContainerRef: () => ({ current: null }),
}));
jest.mock('../src/data/store', () => ({
  useStore: (selector: (state: unknown) => unknown) => selector({ hydrated: mockHydrated }),
}));
jest.mock('../src/theme/fonts', () => ({ ...jest.requireActual('../src/theme/fonts'), fontStyle: (weight: string) => ({ fontFamily: 'sans-serif', fontWeight: weight }) }));
jest.mock('../src/hooks/useReducedMotion', () => ({ useReducedMotion: () => true }));
jest.mock('../src/lib/haptics', () => ({ hapticSelection: () => mockHaptic() }));
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 24, right: 7, bottom: 16, left: 3 }),
}));
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({
  default: () => ({ width: 320, height: 640, scale: 1, fontScale: mockFontScale }),
}));

type TestNode = {
  props: {
    accessibilityLabel?: string;
    accessibilityRole?: string;
    accessibilityState?: { selected: boolean };
    onPress?: () => void;
    style?: StyleProp<ViewStyle> | ((state: { pressed: boolean }) => ViewStyle);
    numberOfLines?: number;
    allowFontScaling?: boolean;
    maxFontSizeMultiplier?: number;
    adjustsFontSizeToFit?: boolean;
  };
  findAll: (predicate: (node: TestNode) => boolean) => TestNode[];
  findAllByType: (type: React.ElementType) => TestNode[];
};
let tree: ReactTestRenderer & { root: TestNode; toJSON: () => unknown };
beforeEach(() => {
  mockPathname = '/product/a';
  mockHydrated = true;
  mockFontScale = 1;
  mockNavigate.mockClear();
  mockDismissTo.mockClear();
  mockHaptic.mockClear();
});
afterEach(() => act(() => tree?.unmount()));
const mount = () => act(() => { tree = TestRenderer.create(<AppTabBar />) as typeof tree; });
const styleOf = (node: TestNode) => StyleSheet.flatten(typeof node.props.style === 'function' ? node.props.style({ pressed: false }) : node.props.style);
const controls = () => [...new Map(tree.root.findAll((node) => node.props.accessibilityRole === 'tab' && typeof node.props.onPress === 'function' && node.props.style != null).map((node) => [node.props.accessibilityLabel, node])).values()];

it('keeps all three destinations visible on product details and returns to the retained Rates results', () => {
  mount();
  const tabs = controls();
  expect(tabs.map((tab) => tab.props.accessibilityLabel)).toEqual(['Rates', 'Saved', 'Market']);
  expect(tabs.map((tab) => tab.props.accessibilityState?.selected)).toEqual([true, false, false]);
  act(() => tabs[0].props.onPress!());
  expect(mockDismissTo).toHaveBeenCalledWith('/(tabs)/browse');
});

it('can leave a calculator directly for Market without unwinding stack history', () => {
  mockPathname = '/calculator';
  mount();
  const tabs = controls();
  expect(tabs[0].props.accessibilityState?.selected).toBe(true);
  act(() => tabs[2].props.onPress!());
  expect(mockDismissTo).toHaveBeenCalledWith('/(tabs)/market');
});

it('does not append duplicate navigation when reselecting the current root', () => {
  mockPathname = '/market';
  mount();
  act(() => controls()[2].props.onPress!());
  expect(mockNavigate).not.toHaveBeenCalled();
  expect(mockHaptic).toHaveBeenCalledTimes(1);
});

it.each(['/onboarding', '/compare'])('hides primary navigation during %s', (path) => {
  mockPathname = path;
  mount();
  expect(tree.toJSON()).toBeNull();
});

it('reserves large-text label height and all bottom/side safe-area insets', () => {
  mockFontScale = 2;
  mount();
  const bar = tree.root.findAllByType(View).find((view) => view.props.accessibilityRole === 'tablist')!;
  expect(styleOf(bar)?.height).toBe(getTabBarLayout(2).contentHeight + 16);
  expect(styleOf(bar)).toMatchObject({ paddingBottom: 16, paddingLeft: 3, paddingRight: 7 });
  expect(controls()).toHaveLength(3);
  for (const label of tree.root.findAllByType(Text)) expect(label.props.numberOfLines).toBe(2);
  for (const tab of controls()) expect(styleOf(tab)?.minHeight).toBeGreaterThanOrEqual(48);
});

it('refreshes native label metrics through font growth and shrink without replacing tab targets', () => {
  mount();
  const targets = controls();
  let previousLabels = tree.root.findAllByType(Text);
  for (const scale of [2, 1.8, 1]) {
    mockFontScale = scale;
    act(() => tree.update(<AppTabBar />));
    const labels = tree.root.findAllByType(Text);
    expect(labels).toHaveLength(3);
    labels.forEach((label, index) => {
      expect(label).not.toBe(previousLabels[index]);
      expect(label.props.numberOfLines).toBe(getTabBarLayout(scale).labelLines);
      expect(label.props.allowFontScaling).not.toBe(false);
      expect(label.props.maxFontSizeMultiplier).toBeUndefined();
      expect(label.props.adjustsFontSizeToFit).not.toBe(true);
      expect(styleOf(label)).toMatchObject({ fontSize: 12, lineHeight: 13 });
    });
    controls().forEach((target, index) => expect(target).toBe(targets[index]));
    expect(controls().map((target) => target.props.accessibilityState?.selected)).toEqual([true, false, false]);
    const bar = tree.root.findAllByType(View).find((view) => view.props.accessibilityRole === 'tablist')!;
    expect(styleOf(bar)?.height).toBe(getTabBarLayout(scale).contentHeight + 16);
    previousLabels = labels;
  }
  act(() => tree.update(<AppTabBar />));
  tree.root.findAllByType(Text).forEach((label, index) => expect(label).toBe(previousLabels[index]));
  expect(mockNavigate).not.toHaveBeenCalled();
  expect(mockDismissTo).not.toHaveBeenCalled();
  expect(mockHaptic).not.toHaveBeenCalled();
  act(() => controls()[1].props.onPress!());
  expect(mockDismissTo).toHaveBeenCalledTimes(1);
  expect(mockDismissTo).toHaveBeenCalledWith('/(tabs)/watchlist');
});
