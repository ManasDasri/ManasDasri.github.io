'use client';

import { useEffect, useRef, useState } from 'react';
import { play, wake } from './Sounds';
import { paintHead, stay } from './Head';

const POKES = ['wow', 'laugh', 'cheeky', 'shy', 'love', 'cool', 'starry', 'wink', 'hum', 'star', 'sweat'];
const FED_UP = ['sulk', 'cry', 'dizzy'];
const LEAN = 8;
const FACES = ['blink', 'wow', 'laugh', 'dizzy', 'wink', 'star', 'sulk', 'love', 'shy', 'cry', 'cheeky', 'hum', 'cool', 'sweat', 'starry'];
const BLINK = 15;
const popup = () => document.querySelector('[role="dialog"], dialog[open]');

export default function Bobble() {
  const root = useRef(null), head = useRef(null), canvas = useRef(null);
  const sim = useRef({ turn: 0, spin: 0, y: 0, vy: 0, held: null, moved: false, lx: 0, ly: 0, hx: 0, hy: 0, hvx: 0, hvy: 0, col: 2, row: 1, past: 7, seen: 7, fade: 1, was: 0, is: 0, mix: 1 });
  const run = useRef(() => {});
  const calm = useRef(0), pokes = useRef(0), first = useRef(0);
  const [mood, setMood] = useState(null);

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
    const s = sim.current;
    const paint = paintHead(canvas.current, () => {
      paint(s);
      head.current.dataset.live = '';
    });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      run.current = () => {
        s.mix = 1;
        paint(s);
      };
      return undefined;
    }

    let raf = 0, then = 0, shut = 0, nextBlink = 0;
    const tick = (now) => {
      const dt = Math.min(0.032, (now - then) / 1000);
      then = now;
      const face = s.is > BLINK ? 0 : 1;
      s.col = stay((s.lx * face + 1) * 2, s.col);
      s.row = stay(s.ly * face + 1, s.row);
      const tx = s.col / 2 - 1, ty = s.row - 1;
      s.hvx += ((tx - s.hx) * 70 - s.hvx * 12.5) * dt;
      s.hvy += ((ty - s.hy) * 70 - s.hvy * 12.5) * dt;
      s.hx += s.hvx * dt;
      s.hy += s.hvy * dt;
      s.mix = Math.min(1, s.mix + dt * 11);
      s.fade = Math.min(1, s.fade + dt * 14);
      const lean = s.lx * 4;
      if (s.held === null) {
        s.spin += ((lean - s.turn) * 170 - s.spin * 3.4) * dt;
        s.turn = Math.max(-LEAN, Math.min(LEAN, s.turn + s.spin * dt));
      }
      s.vy += (-s.y * 300 - s.vy * 7) * dt;
      s.y += s.vy * dt;
      paint(s);
      const busy = Math.abs(s.spin) + Math.abs(s.vy) + Math.abs(lean - s.turn) + 9 * (Math.abs(s.hvx) + Math.abs(s.hvy) + Math.abs(tx - s.hx) + Math.abs(ty - s.hy));
      raf = s.held !== null || s.mix < 1 || s.fade < 1 || busy > 0.04 ? requestAnimationFrame(tick) : 0;
    };
    run.current = () => {
      if (raf) return;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const aim = (x, y) => {
      s.lx = x;
      s.ly = y;
      run.current();
    };
    const look = (e) => {
      if (popup()) return aim(0, 0);
      if (e.pointerType !== 'mouse' || s.held !== null) return;
      const r = root.current.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, far = Math.hypot(dx, dy);
      aim(dx / (far + 45), dy / (far + 45));
    };
    const away = () => aim(0, 0);
    const blink = () => {
      nextBlink = setTimeout(blink, 2200 + Math.random() * 4200);
      if (popup()) return;
      setMood((m) => m ?? 'blink');
      shut = setTimeout(() => setMood((m) => (m === 'blink' ? null : m)), 160);
    };
    nextBlink = setTimeout(blink, 3000);
    addEventListener('pointermove', look, { passive: true });
    document.addEventListener('pointerleave', away);
    return () => {
      [shut, nextBlink, calm.current].forEach(clearTimeout);
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', look);
      document.removeEventListener('pointerleave', away);
    };
  }, []);

  useEffect(() => {
    const s = sim.current, next = mood ? BLINK + FACES.indexOf(mood) : 0;
    if (next === s.is) return;
    s.was = s.is;
    s.is = next;
    s.mix = 0;
    run.current();
  }, [mood]);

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

  return (
    <button ref={root} type="button" className="bobble" onClick={poke} onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} aria-label="Bobblehead of me. Boop it">
      <span ref={head} className="bobble-head" data-mood={mood ?? undefined}><canvas ref={canvas} width="300" height="300" /></span>
      <span className="bobble-hint" aria-hidden="true">boop me</span>
    </button>
  );
}
