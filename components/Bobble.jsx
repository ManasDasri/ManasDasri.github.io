'use client';

import { useEffect, useRef, useState } from 'react';
import { play, wake } from './Sounds';

const POKES = ['wow', 'laugh', 'cheeky', 'shy', 'love', 'cool', 'starry', 'wink', 'hum', 'star', 'sweat'];
const FED_UP = ['sulk', 'cry', 'dizzy'];
const MOODS = ['wow', 'laugh', 'dizzy', 'wink', 'star', 'sulk', 'love', 'shy', 'cry', 'cheeky', 'hum', 'cool', 'sweat', 'starry', 'vibe'];
const LEAN = 8, WAYS = 16, REST = 16, SLICE = (Math.PI * 2) / WAYS;
const cell = (i, cols, rows) => `${((i % cols) * 100) / (cols - 1)}% ${(Math.floor(i / cols) * 100) / (rows - 1)}%`;
const popup = () => document.querySelector('[role="dialog"], dialog[open]');

export default function Bobble() {
  const root = useRef(null), head = useRef(null);
  const sim = useRef({ turn: 0, spin: 0, y: 0, vy: 0, x: 0, vx: 0, to: 0, lift: 0, held: null, moved: false });
  const run = useRef(() => {});
  const calm = useRef(0), pokes = useRef(0), first = useRef(0);
  const [way, setWay] = useState(REST);
  const [mood, setMood] = useState(null);
  const [music, setMusic] = useState(false);
  const listening = useRef(false);

  const show = (name, ms = 1100) => {
    clearTimeout(calm.current);
    setMood(name);
    calm.current = setTimeout(() => {
      setMood(null);
      first.current += pokes.current;
      pokes.current = 0;
    }, ms);
  };

  useEffect(() => {
    new Image().src = '/art/bob-moods.webp';
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = sim.current;
    let raf = 0, then = 0, shut = 0, nextBlink = 0, idle = 0;
    const tick = (now) => {
      const dt = Math.min(0.032, (now - then) / 1000);
      then = now;
      if (s.held === null) {
        s.spin += ((s.to * 3 - s.turn) * 170 - s.spin * 6) * dt;
        s.turn = Math.max(-LEAN, Math.min(LEAN, s.turn + s.spin * dt));
      }
      s.vx += ((s.to * 3.5 - s.x) * 150 - s.vx * 14) * dt;
      s.x += s.vx * dt;
      s.vy += ((s.lift * 2.5 - s.y) * 260 - s.vy * 9) * dt;
      s.y += s.vy * dt;
      head.current.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.turn}deg)`;
      const busy = Math.abs(s.spin) + Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.to * 3 - s.turn) + Math.abs(s.to * 3.5 - s.x) + Math.abs(s.lift * 2.5 - s.y);
      raf = s.held !== null || busy > 0.04 ? requestAnimationFrame(tick) : 0;
    };
    if (!still) run.current = () => {
      if (raf) return;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const rest = () => {
      s.to = s.lift = 0;
      setWay(REST);
      run.current();
    };
    const look = (e) => {
      if (popup()) return rest();
      if (e.pointerType !== 'mouse' || s.held !== null) return;
      clearTimeout(idle);
      if (listening.current) idle = setTimeout(rest, 2500);
      const r = root.current.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, far = Math.hypot(dx, dy);
      s.to = dx / Math.hypot(dx, dy, 150);
      s.lift = dy / Math.hypot(dx, dy, 150);
      const angle = Math.atan2(dy, dx) / SLICE;
      setWay((old) => {
        if (far < (old === REST ? 52 : 40)) return REST;
        const off = Math.abs(((angle - old + WAYS * 1.5) % WAYS) - WAYS / 2);
        return old !== REST && off < 0.6 ? old : (Math.round(angle) + WAYS) % WAYS;
      });
      run.current();
    };
    const blink = () => {
      nextBlink = setTimeout(blink, 2200 + Math.random() * 4200);
      if (popup()) return;
      setMood((m) => m ?? 'blink');
      shut = setTimeout(() => setMood((m) => (m === 'blink' ? null : m)), 130);
    };
    if (!still) nextBlink = setTimeout(blink, 3000);
    const tune = (e) => {
      listening.current = e.detail;
      setMusic(e.detail);
      if (e.detail) idle = setTimeout(rest, 2500);
    };
    addEventListener('music', tune);
    addEventListener('pointermove', look, { passive: true });
    document.addEventListener('pointerleave', rest);
    return () => {
      removeEventListener('music', tune);
      [shut, nextBlink, idle, calm.current].forEach(clearTimeout);
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', look);
      document.removeEventListener('pointerleave', rest);
    };
  }, []);

  const grab = (e) => {
    const s = sim.current;
    s.held = e.clientX;
    s.from = s.turn;
    s.moved = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const drag = (e) => {
    const s = sim.current;
    if (s.held === null || (!s.moved && Math.abs(e.clientX - s.held) < 5)) return;
    s.moved = true;
    s.turn = Math.max(-LEAN, Math.min(LEAN, s.from + (e.clientX - s.held) * 0.12));
    s.spin = 0;
    run.current();
  };
  const drop = (e) => {
    const s = sim.current;
    if (s.held === null) return;
    s.held = null;
    if (!s.moved) return;
    play('boing', e.clientX);
    run.current();
  };
  const poke = (e) => {
    const s = sim.current;
    if (s.moved) {
      s.moved = false;
      return;
    }
    const r = e.currentTarget.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2;
    s.spin += x > r.left + r.width / 2 ? -60 : 60;
    s.vy += 150;
    run.current();
    wake().then(() => play('boing', x), () => {});
    const n = pokes.current++, mad = n % 14 > 10;
    show(mad ? FED_UP[(n % 14) - 11] : POKES[(first.current + n) % POKES.length], 1400);
  };

  const vibing = music && way === REST && (!mood || mood === 'blink');
  const face = MOODS.indexOf(vibing ? 'vibe' : mood);
  return (
    <button ref={root} type="button" className="bobble" data-music={music || undefined} onClick={poke} onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} aria-label="Bobblehead of me. Boop it">
      <span ref={head} className="bobble-head" data-mood={mood ?? undefined}>
        <i style={{ backgroundPosition: cell(way + (mood === 'blink' ? 18 : 0), 6, 6), opacity: face < 0 ? 1 : 0 }} />
        {face >= 0 && <i className="bobble-mood" style={{ backgroundPosition: cell(face, 5, 3) }} />}
        {music && <i className="bobble-phones" style={{ backgroundPosition: cell(face < 0 ? way : REST, 6, 3) }} />}
      </span>
      {vibing && <span className="bobble-notes" aria-hidden="true"><b>♪</b><b>♫</b><b>♪</b></span>}
      <span className="bobble-hint" aria-hidden="true">boop me</span>
    </button>
  );
}
