// Two palettes (app/globals.css): light paper by default, and the night water of the old
// koi pond. The choice is saved, and applied as a class on <html> before first paint.
export const THEMES = {
  light: { name: 'Light', swatch: '#FAFAF7' },
  dark: { name: 'Dark', swatch: '#070B14' },
};
export const DEFAULT_THEME = 'light';

export function readTheme() {
  try {
    const t = localStorage.getItem('theme');
    return t in THEMES ? t : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

// Canvases listen for 'theme-change' and recolour what they're already drawing.
export function setTheme(key) {
  try {
    localStorage.setItem('theme', key);
  } catch {}
  document.documentElement.classList.toggle('dark', key === 'dark');
  window.dispatchEvent(new Event('theme-change'));
}

// A token's current colour as a CSS colour string, for canvases.
export function cssColor(token, alpha = 1) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--c-${token}`).trim() || '0 0 0';
  return alpha === 1 ? `rgb(${v})` : `rgb(${v} / ${alpha})`;
}

// Head script: applies a saved theme before first paint, so there's no flash.
export const THEME_SCRIPT = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;
