'use client';

import { useEffect, useState } from 'react';
import { Lightbulb, Mail } from 'jiggicons-react';
import { readTheme, setTheme } from '@/lib/themes';

const EMAIL = 'dasarimanas049@gmail.com';

// The pill bar that sticks to the top of the column, on every page. The theme switch is a
// Jiggicon lightbulb that clicks, like a real light switch.
export function TopNav() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => setDark(readTheme() === 'dark');
    sync();
    window.addEventListener('theme-change', sync);
    return () => window.removeEventListener('theme-change', sync);
  }, []);

  const links = [
    ['/projects/', 'Projects'],
    ['/writing/', 'Writing'],
    ['/reading/', 'Reading'],
  ];
  const pill = 'rounded-full px-3 py-1.5 text-[13px] text-text/75 no-underline hover:bg-raised hover:text-text transition-colors';

  return (
    <nav aria-label="Sections" className="sticky top-3 z-30 mx-3 sm:mx-4 mt-3 flex items-center gap-1 rounded-full border border-line bg-paper/85 backdrop-blur-md p-1 shadow-[0_6px_24px_-14px_rgb(0_0_0/0.35)]">
      <a href="/" aria-label="Home" className="shrink-0">
        <img src="/pfp-112.jpg" alt="" className="w-8 h-8 rounded-full object-cover" />
      </a>
      <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
        {links.map(([href, label]) => (
          <a key={href} href={href} className={pill}>{label}</a>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('open-palette'))}
          className="hidden sm:flex items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-mute hover:bg-raised hover:text-text"
          aria-label="Open the command palette"
        >
          <kbd className="font-mono">⌘K</kbd>
        </button>
        <button
          type="button"
          onClick={() => setTheme(dark ? 'light' : 'dark')}
          className="w-8 h-8 flex items-center justify-center rounded-full text-text/80 hover:bg-raised hover:text-text"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <Lightbulb size={18} variant={dark ? 'solid' : 'outline'} animate="click" sound volume={0.35} />
        </button>
      </div>
    </nav>
  );
}

// "Good morning" by the visitor's own clock; blank until it's known, so it never flips.
export function Greeting() {
  const [word, setWord] = useState(null);
  useEffect(() => {
    const h = new Date().getHours();
    setWord(h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  }, []);
  return <span className={word ? '' : 'invisible'}>{word ?? 'Hello'}</span>;
}

// My time in India, ticking each minute.
export function LocalTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{time ?? '--:--'}</span>;
}

// The email cell of the socials grid: a click copies the address instead of opening mail.
export function CopyEmail({ className }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <button type="button" onClick={copy} className={className}>
      <span className="social-chip text-[#EA4335]">
        <Mail size={18} />
      </span>
      <span className="min-w-0 text-left">
        <span className="block text-sm text-text">Email</span>
        <span className="block font-mono text-[11px] text-mute truncate">{EMAIL}</span>
      </span>
      <span className="ml-auto font-mono text-[11px] text-mute" aria-live="polite">
        {copied ? <span className="text-text">copied ✓</span> : 'copy'}
      </span>
    </button>
  );
}

// "Index" beside the column on wide screens, marking the section in view.
export function IndexRail({ items }) {
  const [active, setActive] = useState(items[0][0]);
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen[0]) setActive(seen[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="hidden min-[1180px]:block fixed top-40 left-[calc(50%+23.75rem)] w-40">
      <p className="font-mono text-[10px] tracking-[0.2em] text-mute mb-3">INDEX</p>
      <ul className="list-none p-0 m-0 space-y-1.5 border-l border-line">
        {items.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`block -ml-px pl-3 border-l text-[13px] no-underline transition-colors ${active === id ? 'border-text text-text' : 'border-transparent text-mute hover:text-text'}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// Type a note and press ⌘/Ctrl + Enter: it opens your mail app with the note already in it.
export function NoteBox() {
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hi from your site')}&body=${encodeURIComponent(text)}`;
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      className="note-box rounded-xl border border-line bg-paper p-3"
    >
      <label htmlFor="note" className="sr-only">Leave me a note</label>
      <textarea
        id="note"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => (e.metaKey || e.ctrlKey) && e.key === 'Enter' && send()}
        placeholder="Start typing a note to me here…"
        className="w-full resize-none bg-transparent text-[15px] text-text placeholder:text-mute/80 outline-none"
      />
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-line">
        <span className="font-mono text-[11px] text-mute">
          <kbd className="font-mono">⌘</kbd> + <kbd className="font-mono">enter</kbd> opens it in your mail app
        </span>
        <button type="submit" disabled={!text.trim()} className="rounded-full bg-text text-ink px-3 py-1 text-xs font-medium disabled:opacity-30 transition-opacity">
          Send
        </button>
      </div>
    </form>
  );
}

// A small "Contact" pill that stays in the corner of the window.
export function ContactPill() {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-text text-paper pl-3 pr-4 py-2 text-[13px] font-medium no-underline shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] transition-transform hover:-translate-y-0.5"
    >
      <Mail size={16} />
      Contact
    </a>
  );
}
