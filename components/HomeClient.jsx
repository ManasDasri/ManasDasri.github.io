'use client';

import { useEffect, useRef, useState } from 'react';
import Ink from './Ink';
import { keySound, loadKeys } from './keysound';

const EMAIL = 'dasarimanas049@gmail.com';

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
