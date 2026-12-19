'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const HER_SITE = 'https://anushreekasturi.vercel.app/';
const QUIET = 15 * 60 * 1000;
const W = 750, H = 400;
const PANE = { x: 186, y: 22, w: 378, h: 238 };
const STREET = PANE.y + 196;

const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pick = (list, s) => list[Math.floor(rnd(s) * list.length)];

function glow(g, x, y, r, color, a) {
  const f = g.createRadialGradient(x, y, 0, x, y, r);
  f.addColorStop(0, `rgb(${color} / ${a})`);
  f.addColorStop(0.72, `rgb(${color} / ${a * 0.8})`);
  f.addColorStop(1, `rgb(${color} / 0)`);
  g.fillStyle = f;
  g.fillRect(x - r, y - r, r * 2, r * 2);
}

function street(scale, dark) {
  const c = document.createElement('canvas');
  c.width = W * scale;
  c.height = H * scale;
  const g = c.getContext('2d');
  g.scale(scale, scale);
  const sky = g.createLinearGradient(0, PANE.y, 0, STREET);
  (dark ? ['#0d1330', '#2a2a55', '#5a4468'] : ['#aebccb', '#cdd5da', '#e6e0d6']).forEach((s, i) => sky.addColorStop(i / 2, s));
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  [[0.5, 46, 96], [0.8, 34, 60]].forEach(([near, wide, tall], row) => {
    for (let x = PANE.x - 20, i = row * 40; x < PANE.x + PANE.w + 20; i++) {
      const w = wide * (0.6 + rnd(i) * 0.8), h = tall * (0.6 + rnd(i + 9) * 0.9), top = STREET - h;
      g.fillStyle = dark ? `rgb(${26 - row * 8} ${28 - row * 8} ${56 - row * 16})` : `rgb(${176 - row * 34} ${184 - row * 32} ${192 - row * 30})`;
      g.fillRect(x, top, w + 1, h + 4);
      for (let wy = top + 7; wy < STREET - 14; wy += 10) for (let wx = x + 5; wx < x + w - 5; wx += 8) {
        const s = wx * 3.1 + wy * 7.7;
        if (rnd(s) > (dark ? 0.6 : 0.9)) { g.fillStyle = `rgb(255 ${190 + rnd(s + 1) * 40} 120 / ${(dark ? 0.5 : 0.6) * near})`; g.fillRect(wx, wy, 4, 5.5); }
        else if (!dark) { g.fillStyle = 'rgb(90 104 120 / 0.18)'; g.fillRect(wx, wy, 4, 5.5); }
      }
      x += w;
    }
  });
  const road = g.createLinearGradient(0, STREET, 0, PANE.y + PANE.h);
  road.addColorStop(0, dark ? '#1a1a34' : '#97a1aa');
  road.addColorStop(1, dark ? '#0e1024' : '#7e8992');
  g.fillStyle = road;
  g.fillRect(0, STREET, W, H - STREET);
  const lights = dark ? ['255 176 92', '255 206 140', '255 120 84', '120 190 255', '255 150 190'] : ['255 226 180', '255 240 214', '255 190 160'];
  for (let i = 0; i < (dark ? 34 : 14); i++) {
    const x = PANE.x + rnd(i + 200) * PANE.w, y = STREET - 8 - rnd(i + 230) ** 1.6 * 100, r = 4 + rnd(i + 260) * 9, col = pick(lights, i + 290);
    glow(g, x, y, r, col, (dark ? 0.2 : 0.3) + rnd(i + 320) * 0.3);
    g.fillStyle = `rgb(${col} / ${dark ? 0.07 : 0.05})`;
    g.fillRect(x - r * 0.4, STREET + 2, r * 0.8, 30 + rnd(i) * 10);
  }
  [0.13, 0.5, 0.87].forEach((k) => {
    const x = PANE.x + PANE.w * k;
    g.fillStyle = dark ? '#0a0c1c' : '#59646e';
    g.fillRect(x - 1, STREET - 84, 2, 88);
    glow(g, x, STREET - 86, dark ? 34 : 14, '255 196 120', dark ? 0.2 : 0.25);
    glow(g, x, STREET - 86, 6, '255 232 190', 0.95);
  });
  g.fillStyle = dark ? 'rgb(150 170 220 / 0.06)' : 'rgb(255 255 255 / 0.16)';
  g.fillRect(0, 0, W, H);
  return c;
}

const DROPS = Array.from({ length: 130 }, (_, i) => ({ x: PANE.x + rnd(i + 1) * PANE.w, y: PANE.y + rnd(i + 400) * PANE.h, r: 0.5 + rnd(i + 800) ** 3 * 1.7 }));
const RUNS = Array.from({ length: 15 }, (_, i) => ({ x: PANE.x + 6 + rnd(i + 31) * (PANE.w - 12), v: 14 + rnd(i + 61) * 26, o: rnd(i + 91) * 400, r: 1 + rnd(i + 121) * 0.9 }));
const CARS = [{ v: 46, o: 0, y: 12, c: '255 238 206' }, { v: -38, o: 260, y: 22, c: '255 70 56' }, { v: 58, o: 420, y: 13, c: '255 238 206' }];

function rain(g, back, scale, t, dark) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(back, 0, 0);
  g.setTransform(scale, 0, 0, scale, 0, 0);
  for (const { v, o, y, c } of CARS) {
    const span = PANE.w + 700, x = PANE.x - 60 + (((t * v + o) % span) + span) % span;
    if (x > PANE.x + PANE.w + 40) continue;
    for (const dx of [0, 11]) {
      glow(g, x + dx, STREET + y, 9, c, dark ? 0.75 : 0.5);
      g.fillStyle = `rgb(${c} / ${dark ? 0.12 : 0.1})`;
      g.fillRect(x + dx - 2, STREET + y + 4, 4, 24);
    }
  }
  g.lineWidth = 0.6;
  g.strokeStyle = dark ? 'rgb(190 206 255 / 0.2)' : 'rgb(255 255 255 / 0.5)';
  g.beginPath();
  for (let i = 0; i < 70; i++) {
    const v = 260 + rnd(i + 7) * 160, y = PANE.y - 20 + ((t * v + rnd(i + 17) * 900) % (PANE.h + 40)), x = PANE.x + rnd(i + Math.floor((t * v + rnd(i + 17) * 900) / (PANE.h + 40)) * 3.7) * PANE.w;
    g.moveTo(x, y);
    g.lineTo(x - 1.6, y + 11);
  }
  g.stroke();
  const bead = (x, y, r) => {
    g.fillStyle = dark ? 'rgb(12 16 40 / 0.5)' : 'rgb(70 84 98 / 0.4)';
    g.beginPath(); g.ellipse(x, y, r, r * 1.2, 0, 0, 7); g.fill();
    g.fillStyle = dark ? 'rgb(255 214 160 / 0.6)' : 'rgb(255 255 255 / 0.9)';
    g.beginPath(); g.arc(x, y + r * 0.45, r * 0.5, 0, 7); g.fill();
  };
  for (const { x, y, r } of DROPS) bead(x, y, r);
  for (const { x, v, o, r } of RUNS) {
    const q = t * v * 0.5 + o, y = PANE.y - 10 + ((q + Math.sin(q * 0.13) * 7) % (PANE.h + 90)), sx = x + Math.sin(y * 0.09 + o) * 1.8;
    const trail = g.createLinearGradient(0, y - 46, 0, y);
    trail.addColorStop(0, 'rgb(255 255 255 / 0)');
    trail.addColorStop(1, dark ? 'rgb(200 214 255 / 0.22)' : 'rgb(255 255 255 / 0.55)');
    g.strokeStyle = trail;
    g.lineWidth = r;
    g.beginPath();
    for (let k = 46; k >= 0; k -= 6) g.lineTo(x + Math.sin((y - k) * 0.09 + o) * 1.8, y - k);
    g.stroke();
    bead(sx, y, r * 1.25);
  }
}

export default function CoffeeShop({ sessions = [], children }) {
  const canvas = useRef(null);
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
    const el = canvas.current, g = el.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    el.width = W * scale;
    el.height = H * scale;
    let raf = 0, last = 0, visible = false, back, dark;
    const t0 = performance.now();
    const draw = (now) => rain(g, back, scale, reduced ? 4 : 4 + (now - t0) / 1000, dark);
    const frame = (now) => {
      raf = 0;
      if (now - last > 32) { last = now; draw(now); }
      schedule();
    };
    function schedule() { if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(frame); }
    const rebuild = () => {
      dark = document.documentElement.classList.contains('dark');
      back = street(scale, dark);
      draw(performance.now());
    };
    rebuild();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; setInView(e.intersectionRatio > 0.5); schedule(); }, { threshold: [0, 0.5] });
    io.observe(el.closest('.cafe'));
    window.addEventListener('theme-change', rebuild);
    document.addEventListener('visibilitychange', schedule);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('theme-change', rebuild);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, []);

  return (
    <div id="footer" data-in-view={inView || undefined} className="cafe">
      <div className="cafe-room">
        <canvas ref={canvas} aria-hidden="true" />
        <img src="/cafe/day.webp" width="1200" height="640" alt="" loading="lazy" className="dark:hidden" />
        <img src="/cafe/night.webp" width="1200" height="640" alt="" loading="lazy" className="hidden dark:block" />
        <span className="cafe-steam" style={{ left: '46%', top: '65.5%' }} aria-hidden="true"><i /><i /></span>
        <span className="cafe-steam" style={{ left: '56.8%', top: '57%' }} aria-hidden="true"><i /><i /></span>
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
