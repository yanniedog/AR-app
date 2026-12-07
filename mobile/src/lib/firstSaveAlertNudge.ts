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

/**
 * Atomically enable alerts for the still-saved target.
 * - `true` — subscribed and notifications enabled
 * - `false` — offer unavailable (do not enable notifications)
 * - `'gone'` — save was removed before the user confirmed
 */
export type EnableAlertsForSavedResult = boolean | 'gone';

export type FirstSaveAlertNudgeActions = {
  notificationsAlreadyEnabled: boolean;
  enableAlertsForSaved: () => EnableAlertsForSavedResult;
};

/** Sync gate so concurrent Saves cannot both pass the AsyncStorage read. */
let inProcessClaim: 'idle' | 'pending' | 'shown' = 'idle';

export async function firstSaveAlertNudgeAlreadyShown(): Promise<boolean> {
  if (inProcessClaim === 'shown') return true;
  try {
    return (await AsyncStorage.getItem(FIRST_SAVE_ALERT_NUDGE_KEY)) === '1';
  } catch {
    return false;
  }
}

export async function markFirstSaveAlertNudgeShown(): Promise<void> {
  inProcessClaim = 'shown';
  try {
    await AsyncStorage.setItem(FIRST_SAVE_ALERT_NUDGE_KEY, '1');
  } catch {
    // Persistence failure must not block Save; in-process claim still holds for this session.
  }
}

/** Test / recovery helper — does not appear in production UI. */
export async function resetFirstSaveAlertNudgeForTests(): Promise<void> {
  inProcessClaim = 'idle';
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
  if (inProcessClaim !== 'idle') return;
  inProcessClaim = 'pending';
  void (async () => {
    try {
      if (await firstSaveAlertNudgeAlreadyShown()) {
        inProcessClaim = 'shown';
        return;
      }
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
              const result = actions.enableAlertsForSaved();
              if (result === false) Alert.alert('Alert unavailable');
            })();
          },
        },
      ]);
    } catch {
      if (inProcessClaim === 'pending') inProcessClaim = 'idle';
    }
  })();
}
