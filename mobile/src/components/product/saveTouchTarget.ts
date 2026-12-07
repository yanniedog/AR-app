import { TOUCH_TARGET_MIN } from '../TouchTarget';

/**
 * Rates-row Save is the retention hook (N6). Keep an explicit square so Android
 * accessibility / explorer measure ≥48 dp even when the star glyph is smaller.
 */
export const SAVE_TOUCH_TARGET_DP = TOUCH_TARGET_MIN;
/** Visible star size inside the 48 dp target (was 16 via COMPACT_ROW.icon). */
export const SAVE_TOUCH_ICON_DP = 24;

export const saveTouchStyle = {
  width: SAVE_TOUCH_TARGET_DP,
  height: SAVE_TOUCH_TARGET_DP,
  minWidth: SAVE_TOUCH_TARGET_DP,
  minHeight: SAVE_TOUCH_TARGET_DP,
} as const;
