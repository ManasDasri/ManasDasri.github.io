'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PX, WHO, paint, paintStill } from '@/lib/camp';

const HER_SITE = 'https://anushreekasturi.vercel.app/';
const paperInk = () => getComputedStyle(document.documentElement).getPropertyValue('--c-paper').trim().split(/\s+/).map(Number);
const QUIET = 15 * 60 * 1000;

export default function Campfire({ sessions = [], children }) {
  const canvas = useRef(null);
  const [spots, setSpots] = useState(null);
  const [inView, setInView] = useState(false);
  const [said, setSaid] = useState(0);
  const [session, setSession] = useState(-1);
  const [quiet, setQuiet] = useState(false);
  const talk = sessions[session] ?? [];

  const [tabShown, setTabShown] = useState(true);
  const chat = useRef(null), tops = useRef(new Map());

  useEffect(() => { if (sessions.length) setSession(Math.floor(Math.random() * sessions.length)); }, [sessions]);
  useEffect(() => {
    if (quiet) {
      const id = setTimeout(() => { setQuiet(false); setSaid(0); setSession((i) => (i + 1) % sessions.length); }, QUIET);
      return () => clearTimeout(id);
    }
    if (!inView || !tabShown || !talk.length) return;
    const last = said ? talk[said - 1] : '';
    const beat = said ? 1400 + last.length * 45 + Math.random() * 1200 : 900;
    const id = setTimeout(() => (said < talk.length ? setSaid((n) => n + 1) : setQuiet(true)), said < talk.length ? beat : beat + 6000);
    return () => clearTimeout(id);
  }, [inView, tabShown, said, talk, quiet, sessions.length]);
  useEffect(() => {
    const on = () => setTabShown(!document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);
  const shown = quiet ? [] : Array.from({ length: Math.min(3, said) }, (_, k) => said - Math.min(3, said) + k).map((i) => [talk[i], `${session}-${i}`, i]);

  useLayoutEffect(() => {
    const els = [...(chat.current?.children ?? [])];
    for (const el of els) {
      const was = tops.current.get(el.dataset.k), now = el.offsetTop;
      if (was != null && was !== now) el.animate([{ transform: `translateY(${was - now}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
    tops.current = new Map(els.map((el) => [el.dataset.k, el.offsetTop]));
  });

  useEffect(() => {
    const el = canvas.current, ctx = el.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0, visible = true, W = 0, H = 0, still = null;
    const t0 = performance.now();
    const draw = (now) => paint(ctx, W, H, reduced ? 4 : (now - t0) / 1000, still);
    const frame = (now) => {
      raf = 0;
      if (now - last > 100) { last = now; draw(now); }
      if (!reduced) schedule();
    };
    function schedule() { if (!raf && visible && !document.hidden && still) raf = requestAnimationFrame(frame); }
    const rebuild = () => {
      W = el.width = Math.ceil(el.clientWidth / PX);
      H = el.height = Math.ceil(el.clientHeight / PX);
      if (!W || !H) return;
      still = paintStill(W, H, document.documentElement.classList.contains('dark'), paperInk());
      const at = (o, w, h) => ({ left: `${(o.x / W) * 100}%`, top: `${(o.y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });
      setSpots({ her: at(still.L.her, WHO.w, WHO.h), chat: { left: `${(still.L.fire.x / W) * 100}%`, bottom: `${(1 - (still.L.me.y - 4) / H) * 100}%` } });
      last = 0;
      draw(performance.now());
      schedule();
    };
    const ro = new ResizeObserver(rebuild);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; setInView(e.intersectionRatio > 0.5); schedule(); }, { threshold: [0, 0.5] });
    io.observe(el);
    window.addEventListener('theme-change', rebuild);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('theme-change', rebuild);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  return (
    <div id="footer" data-in-view={inView || undefined} className="camp relative select-none overflow-hidden h-[320px] sm:h-[400px]">
      <canvas ref={canvas} aria-hidden="true" className="block w-full h-full bg-paper [image-rendering:pixelated]" />
      {spots && (
        <>
          <a className="camp-who" style={spots.her} href={HER_SITE} target="_blank" rel="noopener noreferrer" aria-label="My friend’s site, in a new tab" />
          <div className="camp-chat" style={spots.chat} ref={chat}>
            {shown.map(([line, key, i], k) => (
              <p key={key} data-k={key} className={`camp-line ${i % 2 ? 'her' : 'me'}${k === 0 && shown.length === 3 ? ' old' : ''}`}>{line}</p>
            ))}
            {quiet && <p className="camp-line camp-hush">they’re quiet for a while, just enjoying the night</p>}
          </div>
        </>
      )}
      {children}
    </div>
  );
}
