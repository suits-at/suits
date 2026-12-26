export type Theme = 'light' | 'dark';

export const themeStorageKey = 'theme';

/** Browser UI colors. Keep in sync with `--color-surface` in global.css. */
export const themeColors: Record<Theme, string> = {
  light: '#ffffff',
  dark: '#1c1c1c',
};

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}
