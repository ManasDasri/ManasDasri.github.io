'use client';

import { useEffect, useRef, useState } from 'react';
import PullCord from './PullCord';
import Popcon from './Popcon';
import { Mail } from 'jiggicons-react'; // the Contact pill keeps its Jiggicon
import { readTheme, setTheme } from '@/lib/themes';
import Goo from './Goo';
import { keySound, loadKeys } from './keysound';

const EMAIL = 'dasarimanas049@gmail.com';

// The pill bar that sticks to the top of the column, on every page. The theme switch is a
// lightbulb, lit in dark mode.
export function TopNav() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    // re-apply the saved theme too, in case anything redrew <html> without it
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
  // the goo rests on the page you're on and follows the pointer across the others
  const [here, setHere] = useState(null);
  const [hover, setHover] = useState(null);
  const items = useRef({});
  useEffect(() => setHere(links.find(([href]) => location.pathname.startsWith(href))?.[0] ?? null), []);
  const on = hover ?? here;
  // when the goo fades out it stays where it was, instead of jumping back to the first item
  const last = useRef(links[0][0]);
  if (on) last.current = on;

  return (
    <nav aria-label="Sections" className="sticky top-3 z-30 mx-3 sm:mx-4 mt-3 flex items-center gap-1 rounded-full border border-line bg-paper/85 backdrop-blur-md p-1 shadow-[0_6px_24px_-14px_rgb(0_0_0/0.35)]">
      <a href="/" aria-label="Home" className="shrink-0">
        <img src="/pfp-112.jpg" alt="" className="w-8 h-8 rounded-full object-cover" />
      </a>
      <div className="relative flex items-center gap-0.5 overflow-x-auto no-scrollbar" onPointerLeave={() => setHover(null)}>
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
              {/* on narrow screens the other pages are icons only, so all four fit */}
              <span className={here === href ? undefined : 'max-sm:sr-only'}>{label}</span>
            </span>
          </a>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event('open-ai-mode'))}
          className="flex items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-mute hover:bg-raised hover:text-text"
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
        <span className="relative">
          <button
            type="button"
            onClick={(e) => setTheme(dark ? 'light' : 'dark', e.currentTarget)}
            className="w-8 h-8 flex items-center justify-center rounded-full text-text/80 hover:bg-raised hover:text-text"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Popcon name="bulb" size={18} filled={dark} />
          </button>
          <PullCord onPull={(el) => setTheme(dark ? 'light' : 'dark', el)} label={dark ? 'Pull the cord for light mode' : 'Pull the cord for dark mode'} />
        </span>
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

// "Index" beside the column on wide screens, marking the section in view.
// The page as a column of dashes beside the text: a long dash for each section and short ones
// for what's in it. It shows while you scroll and fades when you stop; near the pointer the
// dashes grow and the sections' names appear, and a click jumps there.
const TICKS = 4; // short dashes after each section's own dash
export function IndexRail({ items }) {
  const [active, setActive] = useState(0);
  const [awake, setAwake] = useState(false);
  // where the pointer is along the rail, eased each frame so the dashes glide instead of
  // jumping with every mouse event; amp fades the swell in and out
  const [view, setView] = useState({ y: 0, amp: 0 });
  const target = useRef(null);
  const kick = useRef(() => {});
  const rail = useRef(null);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id));
    let raf = 0, sleep = 0;
    const update = () => {
      raf = 0;
      let k = 0;
      els.forEach((el, i) => { if (el && el.getBoundingClientRect().top < innerHeight * 0.4) k = i; });
      // the last sections may be too short to reach that line: at the bottom, the last one is on
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 8) k = els.length - 1;
      setActive(k);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      setAwake(true);
      clearTimeout(sleep);
      sleep = setTimeout(() => setAwake(false), 1400);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
      clearTimeout(sleep);
    };
  }, [items]);

  useEffect(() => {
    let raf = 0;
    const st = { y: 0, amp: 0 };
    const tick = () => {
      const t = target.current;
      const goal = t == null ? 0 : 1;
      if (t != null) st.y = st.amp < 0.05 ? t : st.y + (t - st.y) * 0.28;
      st.amp += (goal - st.amp) * 0.2;
      const moving = Math.abs(goal - st.amp) > 0.004 || (t != null && Math.abs(t - st.y) > 0.2);
      if (!moving) st.amp = goal;
      setView({ y: st.y, amp: st.amp });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    kick.current = () => raf || (raf = requestAnimationFrame(tick));
    return () => cancelAnimationFrame(raf);
  }, []);

  const rows = items.flatMap(([id, label], i) => [{ id, label, i, head: true }, ...Array.from({ length: TICKS }, (_, t) => ({ id, i, t }))]);
  const ROW = 9; // px between dashes
  const pull = (k) => view.amp * Math.exp(-(((k * ROW + 4 - view.y) / 26) ** 2)); // 1 under the pointer, 0 far away

  return (
    <nav
      aria-label="On this page"
      ref={rail}
      onPointerMove={(e) => {
        target.current = e.clientY - rail.current.getBoundingClientRect().top;
        kick.current();
      }}
      onPointerLeave={() => {
        target.current = null;
        kick.current();
      }}
      className={`hidden min-[1180px]:block fixed z-20 top-1/2 -translate-y-1/2 right-[calc(50%+25.25rem)] w-36 py-3 transition-opacity duration-500 ${awake || view.amp > 0.05 ? 'opacity-100' : 'opacity-30'}`}
    >
      <ul className="list-none p-0 m-0">
        {rows.map((r, k) => {
          const p = pull(k);
          const on = r.i === active;
          const base = r.head ? 22 : 12;
          return (
            <li key={`${r.id}-${r.t ?? 'h'}`} style={{ height: ROW }} className="relative flex items-center justify-end">
              <a
                href={`#${r.id}`}
                tabIndex={r.head ? 0 : -1}
                aria-hidden={r.head ? undefined : true}
                aria-current={r.head && on ? 'true' : undefined}
                className="group absolute inset-y-[-1px] right-0 left-0 flex items-center justify-end gap-2 no-underline"
              >
                {r.head && (
                  <span
                    className={`absolute right-[58px] font-mono text-[10px] whitespace-nowrap ${on ? 'text-text' : 'text-mute'}`}
                    style={{ opacity: Math.max(p, on && awake ? 0.9 : 0), transform: `translateX(${-p * 4}px)` }}
                  >
                    {r.label}
                  </span>
                )}
                <span
                  className={`block h-px origin-right transition-colors duration-200 ${on ? (r.head ? 'bg-pop' : 'bg-text/70') : r.head ? 'bg-text/55' : 'bg-text/25'} group-focus-visible:bg-text`}
                  style={{ width: base, transform: `scaleX(${1 + p * (r.head ? 1.3 : 1.6)})` }}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Type a note and press ⌘/Ctrl + Enter: it opens your mail app with the note already in it.
// Typing in the note box sounds like a calm mechanical keyboard (components/keysound.js).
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
  useEffect(() => setSound(localStorage.getItem('note-sound') !== 'off'), []);
  const toggle = () => {
    setSound(!sound);
    localStorage.setItem('note-sound', sound ? 'off' : 'on');
    if (!sound) loadKeys(audio()).then(() => pop('Enter'));
  };
  const send = () => {
    if (!text.trim()) return;
    if (sound) pop('Enter');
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
      className="note-box rounded-xl border border-line bg-paper p-3"
    >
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

// A small "Contact" pill that stays in the corner of the window. It opens a little menu
// (a native popover, so Esc and clicking away close it) with the ways to reach me, which
// Shell renders and passes in.
export function ContactPill({ children }) {
  return (
    <>
      <button
        type="button"
        popovertarget="contact-menu"
        className="contact-pill magnetic fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-full bg-text text-paper pl-3 pr-4 py-2 text-[13px] font-medium shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] hover:-translate-y-0.5"
      >
        <Mail size={16} />
        Contact
      </button>
      <div
        id="contact-menu"
        popover="auto"
        className="contact-menu"
        onClick={(e) => e.target.closest('a') && e.currentTarget.hidePopover()}
      >
        <div className="contact-head">
          <p className="contact-hello">say hello!</p>
          <span className="contact-stamp" aria-hidden="true"><img src="/pfp-112.jpg" alt="" /></span>
        </div>
        {children}
      </div>
    </>
  );
}
