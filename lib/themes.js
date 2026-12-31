import { flick } from '@/components/keysound';

export const THEMES = {
  light: { name: 'Light', swatch: '#FAFAF7' },
  dark: { name: 'Dark', swatch: '#070B14' },
};

export function readTheme() {
  try {
    const t = localStorage.getItem('theme');
    return t in THEMES ? t : 'light';
  } catch {
    return 'light';
  }
}

const apply = (key) => {
  try {
    localStorage.setItem('theme', key);
  } catch {}
  document.documentElement.classList.toggle('dark', key === 'dark');
  window.dispatchEvent(new Event('theme-change'));
};

export function setTheme(key, from) {
  const root = document.documentElement;
  flick(key === 'light');
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(key);
  if (matchMedia('(hover: none)').matches) return document.startViewTransition(() => apply(key));
  const r = from?.getBoundingClientRect?.();
  const x = r ? r.left + r.width / 2 : innerWidth - 40;
  const y = r ? r.top + r.height / 2 : 24;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 160;
  root.style.setProperty('--vt-x', `${x}px`);
  root.style.setProperty('--vt-y', `${y}px`);
  root.classList.add('theme-vt');
  const t = document.startViewTransition(() => apply(key));
  t.ready.then(() =>
    root.animate(
      { '--vt-r': ['0px', `${end}px`] },
      { duration: 900, fill: 'forwards',
        easing: 'cubic-bezier(.45,0,.25,1)', pseudoElement: '::view-transition-new(root)' },
    ),
  );
  t.finished.finally(() => root.classList.remove('theme-vt'));
}

export const THEME_SCRIPT = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;
