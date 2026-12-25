'use client';

import { useEffect, useRef, useState } from 'react';
import { play, wake } from './Sounds';
import { paintHead } from './Head';

const POKES = ['wow', 'laugh', 'cheeky', 'shy', 'love', 'cool', 'starry'];
const FED_UP = ['sulk', 'cry', 'dizzy'];
const HOVERS = [['.last-played', 'hum'], ['a[href$="resume.pdf"]', 'cool'], ['a[href*="cal.com"]', 'love'], ['.who a[href^="mailto:"]', 'shy']];
const SLEEP_AFTER = 25000;
const LEAN = 8;
const CELL = { blink: 4, wow: 5, laugh: 6, dizzy: 7, sleep: 8, wink: 9, star: 10, sulk: 11, love: 12, shy: 13, cry: 14, cheeky: 15, hum: 16, cool: 17, sweat: 18, starry: 19 };
const popup = () => document.querySelector('[role="dialog"], dialog[open]');

export default function Bobble() {
  const root = useRef(null), head = useRef(null), canvas = useRef(null);
  const sim = useRef({ turn: 0, spin: 0, y: 0, vy: 0, to: 0, held: null, moved: false, lx: 0, ly: 0, hx: 0, hy: 0, hvx: 0, hvy: 0, ex: 0, ey: 0, was: 0, is: 0, mix: 1 });
  const run = useRef(() => {});
  const calm = useRef(0), pokes = useRef(0), first = useRef(0), asleep = useRef(false);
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
    const paint = paintHead(canvas.current, '/art/head.webp', () => {
      paint(s);
      head.current.dataset.live = '';
    });
    const react = (e) => {
      if (e.target.closest?.('.copy')) show('wink', 1500);
      else if (e.target.closest?.('.nav-bulb')) show('star', 1500);
    };
    const notice = (e) => {
      const hit = e.pointerType === 'mouse' && !popup() && HOVERS.find(([at]) => e.target.closest?.(at));
      if (hit) show(hit[1], 1800);
    };
    addEventListener('click', react);
    addEventListener('pointerover', notice, { passive: true });
    const deaf = () => {
      removeEventListener('click', react);
      removeEventListener('pointerover', notice);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      run.current = () => {
        s.mix = 1;
        paint(s);
      };
      return deaf;
    }

    let raf = 0, then = 0, nap = 0, shut = 0, nextBlink = 0;
    const tick = (now) => {
      const dt = Math.min(0.032, (now - then) / 1000);
      then = now;
      s.hvx += ((s.lx - s.hx) * 70 - s.hvx * 12.5) * dt;
      s.hvy += ((s.ly - s.hy) * 70 - s.hvy * 12.5) * dt;
      s.hx += s.hvx * dt;
      s.hy += s.hvy * dt;
      const glide = 1 - Math.exp(-dt * 15);
      s.ex += (s.lx - s.ex) * glide;
      s.ey += (s.ly - s.ey) * glide;
      s.mix = Math.min(1, s.mix + dt * 11);
      const lean = s.to + s.hx * 3;
      if (s.held === null) {
        s.spin += ((lean - s.turn) * 170 - s.spin * 3.4) * dt;
        s.turn = Math.max(-LEAN, Math.min(LEAN, s.turn + s.spin * dt));
      }
      s.vy += (-s.y * 300 - s.vy * 7) * dt;
      s.y += s.vy * dt;
      if (head.current) head.current.style.transform = `translateY(${s.y * 0.5}px) rotate(${s.turn}deg)`;
      paint(s);
      const busy = Math.abs(s.spin) + Math.abs(s.vy) + Math.abs(lean - s.turn) + 9 * (Math.abs(s.hvx) + Math.abs(s.hvy) + Math.abs(s.lx - s.hx) + Math.abs(s.ly - s.hy));
      raf = s.held !== null || s.mix < 1 || busy > 0.04 ? requestAnimationFrame(tick) : 0;
    };
    run.current = () => {
      if (raf) return;
      then = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stir = () => {
      if (popup()) return;
      clearTimeout(nap);
      nap = setTimeout(() => {
        asleep.current = true;
        clearTimeout(calm.current);
        setMood('sleep');
        s.lx = 0;
        s.ly = 0.35;
        s.to = 3;
        run.current();
      }, SLEEP_AFTER);
      if (!asleep.current) return;
      asleep.current = false;
      s.to = 0;
      s.vy += 90;
      show('wow', 600);
      run.current();
    };
    const aim = (x, y) => {
      s.lx = x;
      s.ly = y;
      run.current();
    };
    const look = (e) => {
      if (popup()) return aim(0, 0);
      stir();
      if (e.pointerType !== 'mouse' || s.held !== null) return;
      const r = root.current.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, far = Math.hypot(dx, dy);
      aim(dx / (far + 190), dy / (far + 190));
    };
    const away = () => aim(0, 0);
    const blink = () => {
      nextBlink = setTimeout(blink, 2200 + Math.random() * 4200);
      if (popup()) return;
      setMood((m) => m ?? 'blink');
      shut = setTimeout(() => setMood((m) => (m === 'blink' ? null : m)), 160);
    };
    nextBlink = setTimeout(blink, 3000);
    stir();
    addEventListener('pointermove', look, { passive: true });
    document.addEventListener('pointerleave', away);
    addEventListener('scroll', stir, { passive: true });
    addEventListener('keydown', stir);
    return () => {
      [nap, shut, nextBlink, calm.current].forEach(clearTimeout);
      cancelAnimationFrame(raf);
      deaf();
      removeEventListener('pointermove', look);
      document.removeEventListener('pointerleave', away);
      removeEventListener('scroll', stir);
      removeEventListener('keydown', stir);
    };
  }, []);

  useEffect(() => {
    const s = sim.current, next = CELL[mood] ?? 0;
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
    if (!s.moved) show('sweat', 60000);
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
    show(Math.abs(s.turn) > 6 ? 'dizzy' : 'wow', 1500);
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
    const n = pokes.current++, mad = n % 10 > 6;
    show(mad ? FED_UP[(n % 10) - 7] : POKES[(first.current + n) % POKES.length], 1400);
  };

  return (
    <button ref={root} type="button" className="bobble" onClick={poke} onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} aria-label="Bobblehead of me. Boop it">
      <span ref={head} className="bobble-head" data-mood={mood ?? undefined}><canvas ref={canvas} width="300" height="300" /></span>
      <span className="bobble-hint" aria-hidden="true">{mood === 'sleep' ? 'zzz' : 'boop me'}</span>
    </button>
  );
}
