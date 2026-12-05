import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

import { ensurePermissions } from '../data/notifications';
import type { RateRow } from '../types';
import { uiJoin, uiProductName, uiProviderName } from './uiCopy';

/** One-shot retention nudge after the first successful Save while alerts are off. */
export const FIRST_SAVE_ALERT_NUDGE_KEY = 'ar.first-save-alert-nudge.v1';

export type FirstSaveAlertNudgeTarget = {
  row: RateRow;
  scope: 'rate' | 'product';
};

export type FirstSaveAlertNudgeActions = {
  notificationsAlreadyEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  subscribeSaved: () => boolean | void;
};

export async function firstSaveAlertNudgeAlreadyShown(): Promise<boolean> {
  try {
    return (await AsyncStorage.getItem(FIRST_SAVE_ALERT_NUDGE_KEY)) === '1';
  } catch {
    return false;
  }
}

export async function markFirstSaveAlertNudgeShown(): Promise<void> {
  try {
    await AsyncStorage.setItem(FIRST_SAVE_ALERT_NUDGE_KEY, '1');
  } catch {
    // Persistence failure must not block Save; the next Save may re-offer once.
  }
}

/** Test / recovery helper — does not appear in production UI. */
export async function resetFirstSaveAlertNudgeForTests(): Promise<void> {
  await AsyncStorage.removeItem(FIRST_SAVE_ALERT_NUDGE_KEY);
}

/**
 * After the first successful Save with alerts off, offer Enable alerts once.
 * Title/actions are admitted labels; body is provider · product identity only.
 */
export function maybeOfferFirstSaveAlertNudge(
  target: FirstSaveAlertNudgeTarget,
  actions: FirstSaveAlertNudgeActions,
): void {
  if (actions.notificationsAlreadyEnabled) return;
  void (async () => {
    if (await firstSaveAlertNudgeAlreadyShown()) return;
    await markFirstSaveAlertNudgeShown();
    const facts = uiJoin(uiProviderName(target.row), ' · ', uiProductName(target.row));
    Alert.alert('Enable alerts', facts, [
      { text: 'Not now', style: 'cancel' },
      {
        text: 'Alerts on',
        onPress: () => {
          void (async () => {
            if (!(await ensurePermissions())) {
              Alert.alert('Notifications disabled');
              return;
            }
            actions.setNotificationsEnabled(true);
            actions.subscribeSaved();
          })();
        },
      },
    ]);
  })();
}
