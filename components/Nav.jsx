'use client';

import { useEffect, useState } from 'react';
import Glass from './Glass';
import { readTheme, setTheme } from '@/lib/themes';
import { warmFlick } from './keysound';
import { play, soundOn, wake } from './Sounds';

const LINKS = [['/projects/', 'Projects', 'folder'], ['/writing/', 'Writing', 'pen'], ['/reading/', 'Reading', 'book', 'sea'], ['/resources/', 'Resources', 'bookmark', 'blue'], ['/components/', 'Components', 'toggle', 'steel']];

export default function Nav() {
  const [dark, setDark] = useState(false);
  const [here, setHere] = useState('');
  const [sound, setSound] = useState(true);
  useEffect(() => {
    const sync = () => setDark(readTheme() === 'dark');
    sync();
    setHere(location.pathname);
    setSound(soundOn());
    window.addEventListener('theme-change', sync);
    return () => window.removeEventListener('theme-change', sync);
  }, []);
  const toggleSound = () => {
    try {
      localStorage.setItem('sound', sound ? 'off' : 'on');
    } catch {}
    setSound(!sound);
    if (!sound) wake().then(() => play('chime'));
  };
  return (
    <nav aria-label="Site" className="nav">
      <a href="/" className="nav-mark">nyxenn</a>
      <div className="nav-links">
        {LINKS.map(([href, label, icon, tone]) => <a key={href} href={href} aria-current={here.startsWith(href) ? 'page' : undefined}><Glass name={icon} tone={tone} size={16} />{label}</a>)}
      </div>
      <div className="nav-end">
        <button type="button" className="nav-key" onClick={() => window.dispatchEvent(new Event('open-palette'))} aria-label="Search the site"><Glass name="search" size={16} /><kbd>⌘K</kbd></button>
        <button type="button" className="nav-sound" onClick={toggleSound} aria-pressed={sound} aria-label="Interface sounds" data-tip={sound ? 'Sounds on' : 'Sounds off'}><Glass name="sound" size={20} /></button>
        <button type="button" className="nav-bulb" onPointerEnter={warmFlick} onPointerDown={warmFlick} onFocus={warmFlick} onClick={(e) => setTheme(dark ? 'light' : 'dark', e.currentTarget)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Glass name="bulb" size={23} />
        </button>
      </div>
    </nav>
  );
}
