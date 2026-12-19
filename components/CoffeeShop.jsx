'use client';

import FRAMES from '@/scripts/cafe/frames.json';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const HER_SITE = 'https://anushreekasturi.vercel.app/';
const QUIET = 15 * 60 * 1000;
const [W, H] = FRAMES.size;
const PANE = { x: 182, y: 16, w: 386, h: 250 };
const STREET = PANE.y + 200;

const INK = '#111830';
const FPS = 8;
const PALETTE = {
  night: { sky: '#20285e', far: '#2c3674', near: '#384389', road: '#1a2150', unlit: '#2a3370', rain: '#a9c8ff', drop: '#8fb4ff' },
  day: { sky: '#cfe0ee', far: '#b7cbe0', near: '#9db6d2', road: '#8ba3bf', unlit: '#8ba6c6', rain: '#ffffff', drop: '#eef6ff' },
};

const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function wobbly(g, points, seed, close = true) {
  g.beginPath();
  points.forEach(([x, y], i) => {
    const [a, b] = points[(i + 1) % points.length];
    if (!close && i === points.length - 1) return;
    const n = Math.max(2, Math.round(Math.hypot(a - x, b - y) / 9));
    for (let k = i ? 1 : 0; k <= n; k++) g.lineTo(x + ((a - x) * k) / n + (rnd(seed + i * 31 + k) - 0.5) * 1.5, y + ((b - y) * k) / n + (rnd(seed + i * 57 + k) - 0.5) * 1.5);
  });
  if (close) g.closePath();
}

function street(scale, dark) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), P = PALETTE[dark ? 'night' : 'day'];
  c.width = PANE.w * scale;
  c.height = PANE.h * scale;
  g.scale(scale, scale);
  g.translate(-PANE.x, -PANE.y);
  g.lineJoin = g.lineCap = 'round';
  g.strokeStyle = INK;
  g.fillStyle = P.sky;
  g.fillRect(PANE.x, PANE.y, PANE.w, PANE.h);
  [[P.far, 44, 92, 0], [P.near, 58, 52, 40]].forEach(([color, wide, tall, seed], row) => {
    for (let x = PANE.x - 16, i = seed; x < PANE.x + PANE.w; i++) {
      const w = wide * (0.7 + rnd(i) * 0.6), h = tall * (0.65 + rnd(i + 9) * 0.8), top = STREET - h;
      wobbly(g, [[x, STREET + 4], [x, top], [x + w, top - (rnd(i + 3) > 0.7 ? 9 : 0)], [x + w, STREET + 4]], i * 7);
      g.fillStyle = color;
      g.fill();
      g.lineWidth = row ? 1.8 : 1.3;
      g.stroke();
      for (let wy = top + 10; wy < STREET - 14; wy += 13) for (let wx = x + 7; wx < x + w - 9; wx += 11) {
        const s = wx * 3.1 + wy * 7.7;
        g.fillStyle = rnd(s) > (dark ? 0.55 : 0.88) ? '#f6c24a' : P.unlit;
        g.fillRect(wx + rnd(s + 1), wy + rnd(s + 2), 4.6, 6.4);
      }
      x += w + 2;
    }
  });
  g.fillStyle = P.road;
  g.fillRect(PANE.x, STREET + 2, PANE.w, 60);
  g.lineWidth = 1.8;
  wobbly(g, [[PANE.x, STREET + 2], [PANE.x + PANE.w, STREET + 2]], 77, false);
  g.stroke();
  return c;
}

const CARS = [{ v: 34, o: 60, y: 15, c: '#e8702e' }, { v: -27, o: 420, y: 25, c: '#f6c24a' }];

function car(g, x, y, way, color, dark, seed) {
  const at = (pts) => pts.map(([a, b]) => [x + a * way, y + b]);
  if (dark) {
    g.fillStyle = 'rgb(255 223 140 / 0.28)';
    g.beginPath(); at([[21, -6], [62, -11], [62, 5]]).forEach(([a, b]) => g.lineTo(a, b)); g.fill();
  }
  g.lineWidth = 1.7;
  g.fillStyle = color;
  wobbly(g, at([[-22, 0], [-22, -8], [-14, -10], [-8, -18], [7, -18], [13, -10], [22, -8], [22, 0]]), seed); g.fill(); g.stroke();
  g.fillStyle = '#cfe6fb';
  wobbly(g, at([[-9, -10], [-5, -15], [5, -15], [9, -10]]), seed + 9); g.fill(); g.stroke();
  for (const w of [-12, 12]) { g.fillStyle = INK; g.beginPath(); g.arc(x + w, y, 4.4, 0, 7); g.fill(); g.fillStyle = '#f7eedd'; g.beginPath(); g.arc(x + w, y, 1.5, 0, 7); g.fill(); }
}

const BEADS = Array.from({ length: 46 }, (_, i) => ({ x: PANE.x + 4 + rnd(i + 1) * (PANE.w - 8), y: PANE.y + rnd(i + 400) * PANE.h, r: 0.9 + rnd(i + 800) ** 2 * 1.7 }));
const RUNS = Array.from({ length: 9 }, (_, i) => ({ x: PANE.x + 12 + ((i + rnd(i + 31) * 0.7) / 9) * (PANE.w - 20), v: 16 + rnd(i + 61) * 20, o: rnd(i + 91) * 500 }));

function weather(g, back, scale, tick, dark) {
  const P = PALETTE[dark ? 'night' : 'day'], t = tick / FPS;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(back, 0, 0);
  g.setTransform(scale, 0, 0, scale, -PANE.x * scale, -PANE.y * scale);
  g.lineJoin = g.lineCap = 'round';
  g.strokeStyle = INK;
  CARS.forEach(({ v, o, y, c }, i) => {
    const span = PANE.w + 520;
    car(g, PANE.x - 60 + (((t * v + o) % span) + span) % span, STREET + y, Math.sign(v), c, dark, i * 40 + (tick % 3) * 5);
  });
  g.strokeStyle = P.rain;
  g.globalAlpha = dark ? 0.6 : 0.95;
  g.lineWidth = 1.2;
  g.beginPath();
  for (let i = 0; i < 46; i++) {
    const s = tick * 13 + i, x = PANE.x + rnd(s) * PANE.w, y = PANE.y + rnd(s + 0.5) * (PANE.h - 12), n = 7 + rnd(s + 0.2) * 7;
    g.moveTo(x, y);
    g.lineTo(x - n * 0.2, y + n);
  }
  g.stroke();
  g.globalAlpha = 1;
  const bead = (x, y, r) => {
    g.beginPath();
    g.moveTo(x, y - r * 1.9);
    g.bezierCurveTo(x + r * 0.5, y - r * 0.8, x + r, y - r * 0.3, x + r, y + r * 0.2);
    g.arc(x, y + r * 0.2, r, 0, Math.PI);
    g.bezierCurveTo(x - r, y - r * 0.3, x - r * 0.5, y - r * 0.8, x, y - r * 1.9);
    g.fillStyle = P.drop;
    g.fill();
    if (r > 1.7) { g.lineWidth = 1; g.stroke(); }
  };
  g.strokeStyle = INK;
  for (const { x, y, r } of BEADS) bead(x, y, r);
  for (const { x, v, o } of RUNS) {
    const y = PANE.y - 20 + ((t * v + o) % (PANE.h + 160)), way = (k) => x + Math.sin(k * 0.07 + o) * 2.4;
    g.strokeStyle = P.drop;
    g.globalAlpha = 0.5;
    g.lineWidth = 1.6;
    g.beginPath();
    for (let k = 40; k >= 0; k -= 5) g.lineTo(way(y - k), y - k);
    g.stroke();
    g.globalAlpha = 1;
    g.strokeStyle = INK;
    bead(way(y), y, 2.7);
  }
}

const TALK = 8, REST = -1, BLINK = 8;
const SIP = [9, 10, 11, 12, 13, 14, 13, 14, 13, 12, 11, 10, 9];

function poses(tick, talking) {
  const turn = tick % 168;
  const him = talking === 'me' ? tick % TALK : tick % 37 === 0 ? BLINK : REST;
  const her = talking === 'her' ? tick % TALK : turn < SIP.length ? SIP[turn] : tick % 29 === 0 ? BLINK : REST;
  return { him, her };
}

const picture = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const scenery = (look) => Promise.all([picture(`/cafe/${look}.webp`), picture(`/cafe/him-${look}.webp`), picture(`/cafe/her-${look}.webp`)]).then(([room, him, her]) => ({ room, him, her }));

export default function CoffeeShop({ sessions = [], children }) {
  const glass = useRef(null), room = useRef(null), talking = useRef({ who: null, until: 0 });
  const [inView, setInView] = useState(false);
  const [said, setSaid] = useState(0);
  const [session, setSession] = useState(-1);
  const [quiet, setQuiet] = useState(false);
  const [tabShown, setTabShown] = useState(true);
  const chat = useRef(null), tops = useRef(new Map());
  const talk = sessions[session] ?? [];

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
    if (!said || quiet) return;
    const line = talk[said - 1] ?? '';
    talking.current = { who: (said - 1) % 2 ? 'her' : 'me', until: performance.now() + Math.min(2600, 500 + line.length * 38) };
  }, [said, quiet, talk]);

  useEffect(() => {
    const stage = room.current, g = stage.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pane = glass.current, pg = pane.getContext('2d'), scale = Math.min(2, window.devicePixelRatio || 1);
    pane.width = PANE.w * scale;
    pane.height = PANE.h * scale;
    const t0 = performance.now(), loaded = {};
    let raf = 0, last = -1, visible = false, gone = false, back, dark, art, was = {};
    const actors = (now, tick) => {
      if (!art) return;
      const next = reduced ? { him: REST, her: REST } : poses(tick, now < talking.current.until ? talking.current.who : null);
      for (const who of ['him', 'her']) {
        if (next[who] === was[who]) continue;
        const [x, y, w, h] = FRAMES.people[who].box;
        g.clearRect(x, y, w, h);
        if (next[who] === REST) g.drawImage(art.room, x, y, w, h, x, y, w, h);
        else g.drawImage(art[who], next[who] * w, 0, w, h, x, y, w, h);
      }
      was = next;
    };
    const draw = (now) => {
      const tick = reduced ? 40 : 40 + Math.floor(((now - t0) / 1000) * FPS);
      if (tick === last) return;
      last = tick;
      weather(pg, back, scale, tick, dark);
      actors(now, tick);
    };
    const frame = (now) => {
      raf = 0;
      if (back) draw(now);
      schedule();
    };
    function schedule() { if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(frame); }
    const dress = async () => {
      dark = document.documentElement.classList.contains('dark');
      const look = dark ? 'night' : 'day';
      const next = await (loaded[look] ??= scenery(look)).catch(() => { delete loaded[look]; return null; });
      if (gone || !next || look !== (document.documentElement.classList.contains('dark') ? 'night' : 'day')) return;
      art = next;
      back = street(scale, dark);
      was = {};
      last = -1;
      g.clearRect(0, 0, W, H);
      g.drawImage(art.room, 0, 0);
      draw(performance.now());
      stage.dataset.ready = '';
      schedule();
    };
    const onTheme = () => { if (back) dress(); };
    const soon = new IntersectionObserver(([e]) => { if (e.isIntersecting) { soon.disconnect(); dress(); } }, { rootMargin: '900px' });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; setInView(e.intersectionRatio > 0.5); schedule(); }, { threshold: [0, 0.5] });
    const box = stage.closest('.cafe');
    soon.observe(box);
    io.observe(box);
    window.addEventListener('theme-change', onTheme);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      soon.disconnect();
      io.disconnect();
      window.removeEventListener('theme-change', onTheme);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  return (
    <div id="footer" data-in-view={inView || undefined} className="cafe">
      <div className="cafe-room">
        <canvas ref={glass} className="cafe-glass" style={{ left: `${PANE.x / 7.5}%`, top: `${PANE.y / 4}%`, width: `${PANE.w / 7.5}%`, height: `${PANE.h / 4}%` }} aria-hidden="true" />
        <canvas ref={room} width={W} height={H} className="cafe-stage" aria-hidden="true" />
        <svg className="cafe-steam" style={{ left: '46%', top: '65.5%' }} viewBox="0 0 16 22" aria-hidden="true"><path d="M5 20c-4-4 3-6 0-10s1-5 0-8" /><path d="M11 20c-4-4 3-6 0-10s1-5 0-8" /></svg>
        <svg className="cafe-steam" style={{ left: '56.8%', top: '57%' }} viewBox="0 0 16 22" aria-hidden="true"><path d="M5 20c-4-4 3-6 0-10s1-5 0-8" /><path d="M11 20c-4-4 3-6 0-10s1-5 0-8" /></svg>
        <a className="cafe-who" href={HER_SITE} target="_blank" rel="noopener noreferrer" aria-label="My friend’s site, in a new tab" />
      </div>
      <div className="cafe-chat" ref={chat}>
        {shown.map(([line, key, i], k) => (
          <p key={key} data-k={key} className={`cafe-line ${i % 2 ? 'her' : 'me'}${k === 0 && shown.length === 3 ? ' old' : ''}`}>{line}</p>
        ))}
        {quiet && <p className="cafe-line cafe-hush">they’re quiet for a while, just watching the rain</p>}
      </div>
      {children}
    </div>
  );
}
