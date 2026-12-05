import type { Material3Scheme } from '@pchmn/expo-material3-theme';

import { DARK, ensureTextContrast, LIGHT, similarInk, type Palette } from './colors';

/** Brand seed when Material You / dynamic color is unavailable (iOS, older Android, Expo Go). */
export const BRAND_SOURCE_COLOR = '#2563eb';

/** Status and data-ink colors stay fixed across dynamic schemes. */
const SEMANTIC = {
  dark: {
    success: DARK.success,
    warning: DARK.warning,
    danger: DARK.danger,
    rba: DARK.rba,
    onRba: DARK.onRba,
    rateLoan: DARK.rateLoan,
    rateDeposit: DARK.rateDeposit,
    favorite: DARK.favorite,
    repaymentPI: DARK.repaymentPI,
    repaymentIO: DARK.repaymentIO,
  },
  light: {
    success: LIGHT.success,
    warning: LIGHT.warning,
    danger: LIGHT.danger,
    rba: LIGHT.rba,
    onRba: LIGHT.onRba,
    rateLoan: LIGHT.rateLoan,
    rateDeposit: LIGHT.rateDeposit,
    favorite: LIGHT.favorite,
    repaymentPI: LIGHT.repaymentPI,
    repaymentIO: LIGHT.repaymentIO,
  },
} as const;

/**
 * Map Material 3 scheme roles onto the app Palette.
 * Surface hierarchy uses surfaceContainer* tokens for tonal elevation.
 */
export function paletteFromM3Scheme(scheme: Material3Scheme, dark: boolean): Palette {
  const semantic = dark ? SEMANTIC.dark : SEMANTIC.light;
  const appSurfaces = [
    scheme.background,
    scheme.surface,
    scheme.surfaceContainerLow,
    scheme.surfaceContainerHigh,
    scheme.primaryContainer,
  ];
  const labelSurfaces = [...appSurfaces, scheme.primaryContainer];
  function repaymentInk(preferred: string, alternate: string, accent: string): string {
    for (const shade of [preferred, alternate]) {
      const ink = ensureTextContrast(shade, labelSurfaces, dark);
      if (!similarInk(ink, scheme.primary)) return ink;
    }
    return ensureTextContrast(accent, labelSurfaces, dark);
  }
  return {
    bg: scheme.background,
    surface: scheme.surface,
    surfaceAlt: scheme.surfaceContainerLow,
    card: scheme.surfaceContainerHigh,
    border: scheme.outlineVariant,
    text: scheme.onSurface,
    textMuted: scheme.onSurfaceVariant,
    textFaint: ensureTextContrast(scheme.outline, appSurfaces, dark),
    primary: ensureTextContrast(scheme.primary, labelSurfaces, dark),
    primaryMuted: scheme.primaryContainer,
    onPrimary: scheme.onPrimary,
    success: semantic.success,
    warning: semantic.warning,
    danger: semantic.danger,
    chip: scheme.surfaceContainer,
    chipText: scheme.onSurfaceVariant,
    shadow: scheme.shadow,
    skeleton: scheme.surfaceContainerHighest,
    overlay: scheme.scrim,
    rba: semantic.rba,
    onRba: semantic.onRba,
    rateLoan: semantic.rateLoan,
    rateDeposit: semantic.rateDeposit,
    favorite: semantic.favorite,
    repaymentPI: repaymentInk(semantic.repaymentPI, dark ? '#C4FAFF' : '#003B49', dark ? '#4EE1FA' : '#001B24'),
    repaymentIO: repaymentInk(semantic.repaymentIO, dark ? '#F0DDFF' : '#49216D', dark ? '#D77BFF' : '#30104F'),
  };
}
