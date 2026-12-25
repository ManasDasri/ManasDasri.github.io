'use client';

import { useEffect, useState } from 'react';
import Popcon from './Popcon';
import { readTheme, setTheme } from '@/lib/themes';
import { warmFlick } from './keysound';

const LINKS = [['/projects/', 'Projects'], ['/writing/', 'Writing'], ['/reading/', 'Reading'], ['/resources/', 'Resources']];

export default function Nav() {
  const [dark, setDark] = useState(false);
  const [here, setHere] = useState('');
  useEffect(() => {
    const sync = () => setDark(readTheme() === 'dark');
    sync();
    setHere(location.pathname);
    window.addEventListener('theme-change', sync);
    return () => window.removeEventListener('theme-change', sync);
  }, []);
  return (
    <nav aria-label="Site" className="nav">
      <a href="/" className="nav-mark">nyxenn</a>
      <div className="nav-links">
        {LINKS.map(([href, label]) => <a key={href} href={href} aria-current={here.startsWith(href) ? 'page' : undefined}>{label}</a>)}
      </div>
      <div className="nav-end">
        <button type="button" className="nav-key" onClick={() => window.dispatchEvent(new Event('open-palette'))} aria-label="Open the command palette">⌘K</button>
        <button type="button" className="nav-bulb" onPointerEnter={warmFlick} onPointerDown={warmFlick} onFocus={warmFlick} onClick={(e) => setTheme(dark ? 'light' : 'dark', e.currentTarget)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Popcon name="bulb" size={18} filled={dark} />
        </button>
        <a href="#hello" className="nav-hello">Say hello</a>
      </div>
    </nav>
  );
}
