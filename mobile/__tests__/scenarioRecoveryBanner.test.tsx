import * as SecureStore from 'expo-secure-store';
import React from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { Alert, Platform, Text } from 'react-native';

import { ScenarioRecoveryBanner } from '../src/components/ScenarioRecoveryBanner';
import { useCustomerProfile } from '../src/hooks/useCustomerProfile';
import {
  ensureUserRateScenarioLoaded,
  resetUserRateScenarioStoreForTests,
} from '../src/hooks/useUserRateScenario';

type TestNode = {
  props: Record<string, unknown>;
  findByProps: (props: Record<string, unknown>) => TestNode;
};
type InspectableRenderer = ReactTestRenderer & { root: TestNode };

describe('ScenarioRecoveryBanner', () => {
  const originalOs = Platform.OS;

  beforeEach(() => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: 'android' });
    jest.clearAllMocks();
    resetUserRateScenarioStoreForTests();
  });

  afterAll(() => {
    Object.defineProperty(Platform, 'OS', { configurable: true, value: originalOs });
  });

  it('shows unavailable saved inputs without deleting them and provides retry', async () => {
    jest.mocked(SecureStore.getItemAsync).mockImplementation(async (key) => (
      key === 'user-rate-scenario-v1'
        ? JSON.stringify({ kind: 'ar.secure-value', schemaVersion: 1, generation: 'missing', chunks: 1 })
        : null
    ));
    await ensureUserRateScenarioLoaded();

    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<ScenarioRecoveryBanner />) as InspectableRenderer;
      await ensureUserRateScenarioLoaded();
    });
    expect(tree.root.findByProps({ accessibilityRole: 'alert' })).toBeTruthy();
    const dismiss = tree.root.findByProps({
      accessibilityLabel: 'Retry',
    });
    const values = new Map<string, string>();
    jest.mocked(SecureStore.getItemAsync).mockImplementation(async key => values.get(key) ?? null);
    jest.mocked(SecureStore.setItemAsync).mockImplementation(async (key, value) => { values.set(key, value); });
    await act(async () => {
      (dismiss.props.onPress as () => void)();
      await ensureUserRateScenarioLoaded();
    });
    expect(SecureStore.deleteItemAsync).not.toHaveBeenCalled();
    expect(() => tree.root.findByProps({ accessibilityRole: 'alert' })).toThrow();
    act(() => tree.unmount());
  });

  it('starts fresh only after confirmation and keeps the unreadable copy aside', async () => {
    let retryProfile!: () => Promise<void>;
    function ProfileStatus() {
      const { profile, error, retry } = useCustomerProfile();
      retryProfile = retry;
      return <Text accessibilityLabel={error ? 'Profile error' : profile ? 'Profile ready' : 'Loading profile'} />;
    }
    const values = new Map<string, string>([['ar.customer-profile.v1', '{corrupt']]);
    jest.mocked(SecureStore.getItemAsync).mockImplementation(async key => values.get(key) ?? null);
    jest.mocked(SecureStore.setItemAsync).mockImplementation(async (key, value) => { values.set(key, value); });
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    let tree!: InspectableRenderer;
    await act(async () => {
      tree = TestRenderer.create(<><ScenarioRecoveryBanner /><ProfileStatus /></>) as InspectableRenderer;
      await ensureUserRateScenarioLoaded();
    });
    await act(async () => { await retryProfile(); });
    expect(tree.root.findByProps({ accessibilityLabel: 'Profile error' })).toBeTruthy();
    const startFresh = tree.root.findByProps({ accessibilityLabel: 'Start fresh' });
    await act(async () => {
      (startFresh.props.onPress as () => void)();
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    expect(values.get('ar.customer-profile.v1')).toBe('{corrupt');
    expect(values.has('ar.customer-profile.set-aside.v1')).toBe(false);
    const buttons = alert.mock.calls[0][2] as { text: string; onPress?: () => void }[];
    await act(async () => {
      buttons.find(button => button.text === 'Start fresh')!.onPress!();
      await new Promise(resolve => setTimeout(resolve, 0));
      await ensureUserRateScenarioLoaded();
    });
    expect(SecureStore.deleteItemAsync).not.toHaveBeenCalled();
    expect(values.has('ar.customer-profile.set-aside.v1')).toBe(true);
    expect(tree.root.findByProps({ accessibilityLabel: 'Profile ready' })).toBeTruthy();
    expect(() => tree.root.findByProps({ accessibilityRole: 'alert' })).toThrow();
    alert.mockRestore();
    act(() => tree.unmount());
  });
});
