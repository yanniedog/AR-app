import {
  SAVE_TOUCH_ICON_DP,
  SAVE_TOUCH_TARGET_DP,
  saveTouchStyle,
} from '../src/components/product/saveTouchTarget';
import { TOUCH_TARGET_MIN } from '../src/components/TouchTarget';
import { COMPACT_ROW } from '../src/components/product/compactProductRow';

test('Save touch target is an explicit ≥48 dp square with a larger glyph than compact fact icons', () => {
  expect(SAVE_TOUCH_TARGET_DP).toBe(TOUCH_TARGET_MIN);
  expect(SAVE_TOUCH_TARGET_DP).toBeGreaterThanOrEqual(48);
  expect(saveTouchStyle).toEqual({
    width: 48,
    height: 48,
    minWidth: 48,
    minHeight: 48,
  });
  // Before N6 the Rates Save glyph used COMPACT_ROW.icon (16). Retention needs a
  // clearer star inside the same 48 dp hit box.
  expect(SAVE_TOUCH_ICON_DP).toBeGreaterThan(COMPACT_ROW.icon);
  expect(SAVE_TOUCH_ICON_DP).toBeLessThanOrEqual(SAVE_TOUCH_TARGET_DP);
});
