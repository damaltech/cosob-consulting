export const THEME_STORAGE_KEY = 'cosob-theme'

export function initialThemeMode() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}
