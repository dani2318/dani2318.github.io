import { DEFAULT_THEME, THEME_KEYS, THEME_STORAGE_KEY, type ThemeKey } from '../data/portfolio';

const root = document.documentElement;
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-set-theme]');

const isTheme = (value: unknown): value is ThemeKey => THEME_KEYS.includes(value as ThemeKey);

function sync() {
  const current = isTheme(root.dataset.theme) ? root.dataset.theme : DEFAULT_THEME;
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setTheme === current)));
}

export function setTheme(theme: ThemeKey) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked; the theme still applies to this page view.
  }
  sync();
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    if (isTheme(button.dataset.setTheme)) setTheme(button.dataset.setTheme);
  });
});

// Keep other open tabs in step.
window.addEventListener('storage', (event) => {
  if (event.key === THEME_STORAGE_KEY && isTheme(event.newValue)) {
    root.dataset.theme = event.newValue;
    sync();
  }
});

sync();
