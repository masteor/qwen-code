import { createContext, useContext } from 'react';
import { WEB_PALETTES, type WebPalette } from './paletteThemes';

export { WEB_PALETTES, type WebPalette };

export const WebShellThemeId = {
  Dark: 'dark',
  Light: 'light',
} as const;

export type WebShellTheme =
  (typeof WebShellThemeId)[keyof typeof WebShellThemeId];

export const WEB_SHELL_THEMES: readonly WebShellTheme[] = [
  WebShellThemeId.Dark,
  WebShellThemeId.Light,
];

const ThemeContext = createContext<WebShellTheme>(WebShellThemeId.Dark);

export const ThemeProvider = ThemeContext.Provider;

export function useTheme(): WebShellTheme {
  return useContext(ThemeContext);
}

export const THEME_SETTING_KEY = 'ui.theme';
export const LANGUAGE_SETTING_KEY = 'general.language';

export function themeSettingToWebShellTheme(
  value: unknown,
  fallback?: WebShellTheme,
): WebShellTheme | undefined {
  if (value === WebShellThemeId.Light || value === 'Qwen Light')
    return WebShellThemeId.Light;
  if (value === WebShellThemeId.Dark || value === 'Qwen Dark')
    return WebShellThemeId.Dark;
  return fallback;
}

export function webShellThemeToSettingValue(theme: WebShellTheme): string {
  return theme === WebShellThemeId.Light ? 'Qwen Light' : 'Qwen Dark';
}

export function findWebPalette(
  value: unknown,
): WebPalette | undefined {
  if (typeof value !== 'string') return undefined;
  const lower = value.trim().toLowerCase();
  return WEB_PALETTES.find(
    (p) => p.name.toLowerCase() === lower || p.slug === lower,
  );
}

export function settingValueForSelection(
  selection: WebShellTheme | string,
): string {
  const palette = findWebPalette(selection);
  if (palette) return palette.name;
  return webShellThemeToSettingValue(
    selection === WebShellThemeId.Light
      ? WebShellThemeId.Light
      : WebShellThemeId.Dark,
  );
}

export function themeClassForPalette(palette: WebPalette | undefined): string {
  return `qtheme-${palette?.slug ?? ''}`;
}
