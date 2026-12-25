'use client';

import { useEffect, useRef, useState } from 'react';
import Popcon from './Popcon';
import { Mail } from 'jiggicons-react';
import { readTheme, setTheme } from '@/lib/themes';
import Goo from './Goo';
import Ink from './Ink';
import { keySound, loadKeys, warmFlick } from './keysound';

const EMAIL = 'dasarimanas049@gmail.com';

export function TopNav() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sync = () => {
      const t = readTheme();
      document.documentElement.classList.toggle('dark', t === 'dark');
      setDark(t === 'dark');
    };
    sync();
    window.addEventListener('theme-change', sync);
    return () => window.removeEventListener('theme-change', sync);
  }, []);

  const links = [
    ['/projects/', 'Projects', 'folder'],
    ['/writing/', 'Writing', 'pen'],
    ['/reading/', 'Reading', 'book'],
    ['/resources/', 'Resources', 'bookmark'],
  ];
  const pill = 'relative rounded-full px-3 py-1.5 text-[13.5px] no-underline';
  const [here, setHere] = useState(null);
  const [hover, setHover] = useState(null);
  const items = useRef({});
  useEffect(() => setHere(links.find(([href]) => location.pathname.startsWith(href))?.[0] ?? null), []);
  const on = hover ?? here;
  const last = useRef(links[0][0]);
  if (on) last.current = on;

  return (
    <nav aria-label="Sections" className="top-nav sticky top-3 z-30 mx-3 sm:mx-4 mt-3 flex items-center gap-1 rounded-full border border-line bg-paper/85 backdrop-blur-md p-1 shadow-[0_6px_24px_-14px_rgb(0_0_0/0.35)]">
      <a href="/" aria-label="Home" className="shrink-0">
        <img src="/pfp-112.jpg" alt="" className="w-8 h-8 rounded-full object-cover" />
      </a>
      <div className="nav-links relative flex items-center gap-1.5 sm:gap-2.5 min-w-0" onPointerLeave={() => setHover(null)}>
        <Goo target={items.current[last.current]} show={on != null} />
        {links.map(([href, label, icon]) => (
          <a
            key={href}
            href={href}
            ref={(el) => (items.current[href] = el)}
            onPointerEnter={() => setHover(href)}
            onFocus={() => setHover(href)}
            onBlur={() => setHover(null)}
            aria-current={here === href ? 'page' : undefined}
            className={pill}
          >
            <span className="goo-label inline-flex items-center gap-1.5">
              <Popcon name={icon} />
              <span>{label}</span>
            </span>
          </a>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('open-ai-mode'))}
          className="hidden sm:flex items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-mute hover:bg-raised hover:text-text"
          aria-label="AI mode: this site as plain text for agents"
          title="AI mode: this site as plain text for agents"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
          AI
        </button>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('open-palette'))}
          className="hidden sm:flex items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-mute hover:bg-raised hover:text-text"
          aria-label="Open the command palette"
        >
          <kbd className="font-mono">⌘K</kbd>
        </button>
        <a
          href="https://github.com/ManasDasri/ManasDasri.github.io"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full text-text/80 hover:bg-raised hover:text-text"
          aria-label="Source code for this site on GitHub"
          title="Source code for this site"
        >
          <Popcon name="github" size={16} />
        </a>
        <button
          type="button"
          onPointerEnter={warmFlick}
          onPointerDown={warmFlick}
          onFocus={warmFlick}
          onClick={(e) => setTheme(dark ? 'light' : 'dark', e.currentTarget)}
          className="theme-bulb w-8 h-8 flex items-center justify-center rounded-full text-text/80 hover:bg-raised hover:text-text"
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <Popcon name="bulb" size={18} filled={dark} />
        </button>
      </div>
    </nav>
  );
}

const SENDERS = [
  [/chatgpt|openai/, 'ChatGPT'], [/claude\.ai/, 'Claude'], [/perplexity/, 'Perplexity'], [/gemini\.google/, 'Gemini'],
  [/github\.com/, 'GitHub'], [/linkedin|lnkd\.in/, 'LinkedIn'], [/^t\.co$|^x\.com$|twitter\.com/, 'X'], [/reddit/, 'Reddit'], [/ycombinator/, 'Hacker News'],
];
const sender = () => {
  const from = new URLSearchParams(location.search).get('utm_source') || (document.referrer && new URL(document.referrer).hostname) || '';
  return SENDERS.find(([re]) => re.test(from.toLowerCase()))?.[1];
};

export function Greeting() {
  const [word, setWord] = useState(null);
  useEffect(() => {
    const who = sender();
    if (who) return setWord(`${who} sent you? Hi`);
    const h = new Date().getHours();
    setWord(h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening');
  }, []);
  return <span className={word ? '' : 'invisible'}>{word ?? 'Hello'}</span>;
}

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
    <button type="button" onClick={copy} className={className} style={{ '--brand': '#EA4335' }}>
      <span className="social-chip text-[#EA4335]">
        <Popcon name="mail" size={18} />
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

export function IndexRail({ items }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id));
    let raf = 0;
    const update = () => {
      raf = 0;
      let k = 0;
      els.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 8) k = els.length - 1;
      setActive(k);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="page-tabs">
      {items.map(([id, label], i) => (
        <a key={id} href={`#${id}`} aria-current={i === active ? 'location' : undefined} style={{ '--i': Math.abs(i - active) }}>
          <span><span>{label}</span></span>
        </a>
      ))}
    </nav>
  );
}

let ctx;
const audio = () => {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
};
const pop = (key, up = false) => {
  const c = audio();
  keySound(c, c.destination, c.currentTime, key, up);
};
const QUIET = ['Shift', 'Meta', 'Control', 'Alt', 'CapsLock', 'Tab'];

export function NoteBox() {
  const [text, setText] = useState('');
  const [sound, setSound] = useState(true);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    try {
      setSound(localStorage.getItem('note-sound') !== 'off');
    } catch {}
  }, []);
  const toggle = () => {
    setSound(!sound);
    try {
      localStorage.setItem('note-sound', sound ? 'off' : 'on');
    } catch {}
    if (!sound) loadKeys(audio()).then(() => pop('Enter'));
  };
  const send = () => {
    if (!text.trim()) return;
    if (sound) pop('Enter');
    setSent(true);
    setTimeout(() => setSent(false), 1800);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hi from your site')}&body=${encodeURIComponent(text)}`;
  };
  const down = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') return send();
    if (sound && !e.repeat && !QUIET.includes(e.key)) pop(e.key);
  };
  const up = (e) => sound && !QUIET.includes(e.key) && pop(e.key, true);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      className="note-box relative rounded-xl border border-line bg-paper p-3"
    >
      <span className="sticker note-plane" data-sent={sent || undefined} style={{ rotate: `${text.length % 2 ? -9 : 5}deg` }} aria-hidden="true">
        <Ink name="Plane" size={62} />
      </span>
      <label htmlFor="note" className="sr-only">Leave me a note</label>
      <textarea
        id="note"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={down}
        onKeyUp={up}
        onFocus={() => sound && loadKeys(audio())}
        placeholder="Start typing a note to me here…"
        className="w-full resize-none bg-transparent font-['Shadows_Into_Light',cursive] text-[21px] leading-[1.45] tracking-[0.01em] text-text placeholder:font-body placeholder:text-[14px] placeholder:tracking-normal placeholder:text-mute/80 outline-none"
      />
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-dashed border-line">
        <span className="flex items-center gap-3 font-mono text-[11px] text-mute min-w-0">
          <button
            type="button"
            onClick={toggle}
            className="note-sound shrink-0"
            aria-pressed={sound}
            title="Keyboard sounds as you type"
          >
            <span className={`note-sound-dot ${sound ? 'is-on' : ''}`} aria-hidden="true" />
            sound {sound ? 'on' : 'off'}
          </button>
          <span className="hidden sm:inline truncate">
            <kbd className="font-mono">⌘</kbd> + <kbd className="font-mono">enter</kbd> opens it in your mail app
          </span>
        </span>
        <button type="submit" disabled={!text.trim()} className="rounded-full bg-text text-ink px-3 py-1 text-xs font-medium disabled:opacity-30 transition-opacity">
          Send
        </button>
      </div>
    </form>
  );
}

export function ContactPill({ children }) {
  return (
    <>
      <button
        type="button"
        popovertarget="contact-menu"
        className="contact-pill magnetic fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-text text-paper p-[15px] sm:pl-3 sm:pr-4 sm:py-2 text-[13px] font-medium shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] hover:-translate-y-0.5"
      >
        <Mail size={16} />
        <span className="max-sm:sr-only">Contact</span>
      </button>
      <div
        id="contact-menu"
        popover="auto"
        className="contact-menu"
        onClick={(e) => e.target.closest('a') && e.currentTarget.hidePopover()}
      >
        <div className="contact-head">
          <p className="contact-hello">say hello!</p>
          <img src="/pfp-112.jpg" alt="" className="contact-photo" />
        </div>
        {children}
      </div>
    </>
  );
}
