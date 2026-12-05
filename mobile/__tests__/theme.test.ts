import { contrastRatio, ensureTextContrast, similarInk, withAlpha } from '../src/theme/colors';
import { BRAND_SOURCE_COLOR, paletteFromM3Scheme } from '../src/theme/m3Palette';
import { darkTheme, lightTheme, resolveM3Theme, resolveTheme } from '../src/theme/theme';
import type { Material3Scheme, Material3Theme } from '@pchmn/expo-material3-theme';

const mockDarkScheme: Material3Scheme = {
  primary: '#8ab4f8',
  onPrimary: '#062e6f',
  primaryContainer: '#1e2a3d',
  onPrimaryContainer: '#d3e3fd',
  secondary: '#bec8d6',
  onSecondary: '#28323f',
  secondaryContainer: '#3e4855',
  onSecondaryContainer: '#dae3f0',
  tertiary: '#3b82f6',
  onTertiary: '#ffffff',
  tertiaryContainer: '#1b3a6b',
  onTertiaryContainer: '#d3e3fd',
  background: '#0b0e11',
  onBackground: '#edf3f9',
  surface: '#161d26',
  onSurface: '#edf3f9',
  surfaceVariant: '#2a3442',
  onSurfaceVariant: '#98a6b5',
  outline: '#6f7d8c',
  outlineVariant: '#2a3442',
  inverseSurface: '#edf3f9',
  inverseOnSurface: '#102033',
  inversePrimary: '#2563eb',
  error: '#ef4444',
  onError: '#ffffff',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
  shadow: '#000000',
  scrim: '#05080cb8',
  surfaceDisabled: '#161d2661',
  onSurfaceDisabled: '#edf3f961',
  backdrop: '#05080cb8',
  surfaceContainer: '#1b2530',
  surfaceContainerLow: '#12181f',
  surfaceContainerLowest: '#0b0e11',
  surfaceContainerHigh: '#212d3a',
  surfaceContainerHighest: '#2a3442',
  surfaceBright: '#3a4654',
  surfaceDim: '#0b0e11',
  surfaceTint: '#8ab4f8',
  elevation: {
    level0: 'transparent',
    level1: '#161d26',
    level2: '#1b2530',
    level3: '#212d3a',
    level4: '#2a3442',
    level5: '#3a4654',
  },
};

const mockLightScheme: Material3Scheme = {
  ...mockDarkScheme,
  background: '#f3f6fa',
  onBackground: '#102033',
  surface: '#ffffff',
  onSurface: '#102033',
  onSurfaceVariant: '#4f6276',
  outline: '#7a8a9a',
  outlineVariant: '#dce3eb',
  surfaceContainer: '#eef3f8',
  surfaceContainerLow: '#edf2f8',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerHigh: '#ffffff',
  surfaceContainerHighest: '#e7ecf4',
  primary: '#2563eb',
  primaryContainer: '#e8effd',
  scrim: '#10203347',
};

const mockMaterial3: Material3Theme = { dark: mockDarkScheme, light: mockLightScheme };

describe('resolveTheme', () => {
  it('returns light theme when mode is light', () => {
    expect(resolveTheme('light', 'dark')).toBe(lightTheme);
  });
  it('returns dark theme when mode is dark', () => {
    expect(resolveTheme('dark', 'light')).toBe(darkTheme);
  });
  it('follows system appearance when mode is system', () => {
    expect(resolveTheme('system', 'light')).toBe(lightTheme);
    expect(resolveTheme('system', 'dark')).toBe(darkTheme);
  });
  it('defaults to dark when system appearance is unknown', () => {
    expect(resolveTheme('system', null)).toBe(darkTheme);
    expect(resolveTheme('system', undefined)).toBe(darkTheme);
  });
});

describe('paletteFromM3Scheme', () => {
  it('maps surfaceContainer roles onto palette elevation tokens', () => {
    const dark = paletteFromM3Scheme(mockDarkScheme, true);
    expect(dark.bg).toBe(mockDarkScheme.background);
    expect(dark.surface).toBe(mockDarkScheme.surface);
    expect(dark.surfaceAlt).toBe(mockDarkScheme.surfaceContainerLow);
    expect(dark.card).toBe(mockDarkScheme.surfaceContainerHigh);
    expect(dark.chip).toBe(mockDarkScheme.surfaceContainer);
    expect(dark.skeleton).toBe(mockDarkScheme.surfaceContainerHighest);
  });

  it('keeps fixed semantic status colors', () => {
    const dark = paletteFromM3Scheme(mockDarkScheme, true);
    const light = paletteFromM3Scheme(mockLightScheme, false);
    expect(dark.success).toBe(darkTheme.colors.success);
    expect(light.warning).toBe(lightTheme.colors.warning);
  });

  it('keeps dynamic faint text readable across every mapped app surface', () => {
    for (const palette of [
      paletteFromM3Scheme(mockLightScheme, false),
      paletteFromM3Scheme(mockDarkScheme, true),
    ]) {
      for (const background of [palette.bg, palette.surface, palette.surfaceAlt, palette.card, palette.primaryMuted]) {
        expect(contrastRatio(palette.textFaint, background)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe('resolveM3Theme', () => {
  it('builds a dynamic theme for the resolved appearance', () => {
    const theme = resolveM3Theme('dark', 'light', mockMaterial3);
    expect(theme.dark).toBe(true);
    expect(theme.colors.primary).toBe(mockDarkScheme.primary);
    expect(theme.colors.card).toBe(mockDarkScheme.surfaceContainerHigh);
  });
});

describe('theme palettes', () => {
  it('includes overlay token in both palettes', () => {
    expect(lightTheme.colors.overlay).toMatch(/^#/);
    expect(darkTheme.colors.overlay).toMatch(/^#/);
  });

  it('keeps faint normal-size text above 4.5:1 on every static app surface', () => {
    for (const theme of [lightTheme, darkTheme]) {
      for (const background of [
        theme.colors.bg,
        theme.colors.surface,
        theme.colors.surfaceAlt,
        theme.colors.card,
      ]) {
        expect(contrastRatio(theme.colors.textFaint, background)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('keeps blue actions distinct from all financial status roles', () => {
    expect(darkTheme.colors.bg).toBe('#101A2B');
    expect(lightTheme.colors.bg).toBe('#FFFFFF');
    for (const theme of [lightTheme, darkTheme]) {
      expect(new Set([theme.colors.primary, theme.colors.success, theme.colors.warning, theme.colors.danger]).size).toBe(4);
      expect(theme.colors.rba).toBe(theme.colors.primary);
      expect(theme.colors.favorite).toBe(theme.colors.primary);
      expect(theme.colors.rateLoan).toBe(theme.colors.warning);
      expect(theme.colors.rateDeposit).toBe(theme.colors.success);
      expect(theme.colors.onRba).toBe(theme.colors.onPrimary);
      expect(contrastRatio(theme.colors.onPrimary, theme.colors.primary)).toBeGreaterThanOrEqual(4.5);
      for (const role of ['primary', 'success', 'warning', 'danger'] as const) {
        expect(contrastRatio(theme.colors[role], theme.colors.bg)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('uses cyan for principal and interest and lavender for interest only in both appearance modes', () => {
    expect(darkTheme.colors.repaymentPI).toBe('#80D8E9');
    expect(darkTheme.colors.repaymentIO).toBe('#C4A5F4');
    expect(lightTheme.colors.repaymentPI).toBe('#006579');
    expect(lightTheme.colors.repaymentIO).toBe('#7044A3');
  });

  it('keeps repayment labels distinct from status and action roles and readable on list surfaces', () => {
    for (const palette of [
      lightTheme.colors, darkTheme.colors,
      paletteFromM3Scheme(mockLightScheme, false), paletteFromM3Scheme(mockDarkScheme, true),
    ]) {
      expect(new Set([palette.repaymentPI, palette.repaymentIO, palette.primary,
        palette.success, palette.warning, palette.danger, palette.mortgageFixed, palette.mortgageVariable]).size).toBe(8);
      for (const background of [palette.bg, palette.surface, palette.surfaceAlt, palette.card, palette.primaryMuted]) {
        expect(contrastRatio(palette.mortgageFixed, background)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(palette.mortgageVariable, background)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(palette.repaymentPI, background)).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(palette.repaymentIO, background)).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it('preserves repayment label contrast when the dynamic primary matches either label', () => {
    for (const [scheme, dark] of [[mockDarkScheme, true], [mockLightScheme, false]] as const) {
      const initial = paletteFromM3Scheme(scheme, dark);
      for (const role of ['repaymentPI', 'repaymentIO', 'mortgageFixed', 'mortgageVariable'] as const) {
        const primary = initial[role].toLowerCase();
        const palette = paletteFromM3Scheme({ ...scheme, primary }, dark);
        expect(palette[role].toLowerCase()).not.toBe(primary);
        for (const surface of [palette.bg, palette.surface, palette.surfaceAlt, palette.card, palette.primaryMuted]) {
          expect(contrastRatio(palette[role], surface)).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it.each([
    [mockLightScheme, false, 'repaymentPI', '#005061'],
    [mockDarkScheme, true, 'repaymentIO', '#DAC1FA'],
  ] as const)('keeps overlapping preferred and alternate shades distinct from primary', (scheme, dark, role, primary) => {
    const palette = paletteFromM3Scheme({ ...scheme, primary }, dark);
    expect(similarInk(palette[role], primary)).toBe(false);
    for (const surface of [palette.bg, palette.surface, palette.surfaceAlt, palette.card, palette.primaryMuted]) {
      expect(contrastRatio(palette[role], surface)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('includes rate typography tokens and line heights', () => {
    expect(lightTheme.font.rate).toBe(24);
    expect(lightTheme.font.rateHero).toBe(32);
    expect(lightTheme.lineHeight.rate).toBe(32);
    expect(lightTheme.lineHeight.rateHero).toBe(40);
    expect(darkTheme.lineHeight.body).toBe(24);
  });

  it('exports brand seed for Material You fallback', () => {
    expect(BRAND_SOURCE_COLOR).toBe('#2563eb');
  });
});

describe('withAlpha', () => {
  it('converts hex to rgba', () => {
    expect(withAlpha('#3b82f6', 0.35)).toBe('rgba(59, 130, 246, 0.35)');
  });
});

describe('ensureTextContrast', () => {
  it('retains compliant colors and minimally strengthens low-contrast dynamic ink', () => {
    expect(ensureTextContrast('#172231', ['#ffffff'], false)).toBe('#172231');
    const adjusted = ensureTextContrast(
      mockLightScheme.outline,
      [mockLightScheme.background, mockLightScheme.surface, mockLightScheme.surfaceContainerLow],
      false,
    );
    expect(adjusted).not.toBe(mockLightScheme.outline);
    expect(contrastRatio(adjusted, mockLightScheme.surfaceContainerLow)).toBeGreaterThanOrEqual(4.5);
  });

  it('strengthens dark dynamic ink towards white', () => {
    const adjusted = ensureTextContrast('#33404c', ['#0d1117', '#19212b'], true);
    expect(contrastRatio(adjusted, '#19212b')).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps primary text readable on primaryMuted in static and dynamic light themes', () => {
    expect(contrastRatio(lightTheme.colors.primary, lightTheme.colors.primaryMuted)).toBeGreaterThanOrEqual(4.5);
    const dynamicLight = paletteFromM3Scheme(mockLightScheme, false);
    expect(contrastRatio(dynamicLight.primary, dynamicLight.primaryMuted)).toBeGreaterThanOrEqual(4.5);
  });
});
