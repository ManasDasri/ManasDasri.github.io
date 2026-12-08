import { bubble } from '@/components/keysound';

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
const apply = (key) => {
  try {
    localStorage.setItem('theme', key);
  } catch {}
  document.documentElement.classList.toggle('dark', key === 'dark');
  window.dispatchEvent(new Event('theme-change'));
};

// Flicking the bulb: it stutters like a real filament catching (or dying), and the new theme
// spreads out from it as light does, with a soft edge rather than a hard circle. Browsers
// without view transitions, or with reduced motion, just switch.
export function setTheme(key, from) {
  const root = document.documentElement;
  bubble(key === 'light');
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(key);
  const r = from?.getBoundingClientRect?.();
  const x = r ? r.left + r.width / 2 : innerWidth - 40;
  const y = r ? r.top + r.height / 2 : 24;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 160;
  from?.animate?.(
    [{ opacity: 1 }, { opacity: 0.25, offset: 0.15 }, { opacity: 1, offset: 0.3 }, { opacity: 0.4, offset: 0.45 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }],
    { duration: 520 },
  );
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.classList.add('theme-vt');
  const t = document.startViewTransition(() => apply(key));
  t.ready.then(() =>
    root.animate(
      // a quick flicker at the bulb, then the light (or the dark) rolls out
      { '--vt-r': ['0px', '18px', '6px', '26px', `${end}px`] , offset: [0, 0.08, 0.14, 0.22, 1] },
      { duration: 1100, easing: 'cubic-bezier(.45,0,.25,1)', pseudoElement: '::view-transition-new(root)' },
    ),
  );
  t.finished.finally(() => root.classList.remove('theme-vt'));
}

// A token's current colour as a CSS colour string, for canvases.
export function cssColor(token, alpha = 1) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--c-${token}`).trim() || '0 0 0';
  return alpha === 1 ? `rgb(${v})` : `rgb(${v} / ${alpha})`;
}

// Head script: applies a saved theme before first paint, so there's no flash.
export const THEME_SCRIPT = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;
