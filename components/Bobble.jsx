'use client';

import { useEffect, useRef, useState } from 'react';
import { play, wake } from './Sounds';

const POKES = ['wow', 'laugh', 'sulk', 'dizzy'];
const SLEEP_AFTER = 25000;
const LEAN = 8;
const popup = () => document.querySelector('[role="dialog"], dialog[open]');

export default function Bobble() {
  const root = useRef(null), head = useRef(null);
  const sim = useRef({ turn: 0, spin: 0, y: 0, vy: 0, to: 0, held: null, moved: false });
  const run = useRef(() => {});
  const calm = useRef(0), pokes = useRef(0), asleep = useRef(false);
  const [face, setFace] = useState('c-c');
  const [mood, setMood] = useState(null);

  const show = (name, ms = 1100) => {
    clearTimeout(calm.current);
    setMood(name);
    calm.current = setTimeout(() => {
      setMood(null);
      pokes.current = 0;
    }, ms);
  };

  useEffect(() => {
    new Image().src = '/art/mood.webp';
    const react = (e) => {
      if (e.target.closest?.('.copy')) show('wink', 1500);
      else if (e.target.closest?.('.nav-bulb')) show('star', 1500);
    };
    addEventListener('click', react);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => removeEventListener('click', react);

    const s = sim.current;
    let raf = 0, then = 0, nap = 0, shut = 0;
    const tick = (now) => {
      const dt = Math.min(0.032, (now - then) / 1000);
      then = now;
      if (s.held === null) {
        s.spin += ((s.to - s.turn) * 170 - s.spin * 3.4) * dt;
        s.turn = Math.max(-LEAN, Math.min(LEAN, s.turn + s.spin * dt));
      }
      s.vy += (-s.y * 300 - s.vy * 7) * dt;
      s.y += s.vy * dt;
      if (head.current) head.current.style.transform = `translateY(${s.y * 0.5}px) rotate(${s.turn}deg)`;
      raf = s.held !== null || Math.abs(s.spin) + Math.abs(s.vy) + Math.abs(s.to - s.turn) > 0.04 ? requestAnimationFrame(tick) : 0;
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
        setFace('c-c');
        setMood('sleep');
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
    const look = (e) => {
      if (popup()) {
        setFace('c-c');
        s.to = 0;
        return;
      }
      stir();
      if (e.pointerType !== 'mouse' || s.held !== null) return;
      const r = root.current.getBoundingClientRect();
      const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
      const near = Math.hypot(dx, dy) < 50, angle = Math.atan2(dy, dx);
      setFace(near ? 'c-c' : `${Math.sin(angle) < -0.38 ? 'u' : Math.sin(angle) > 0.38 ? 'd' : 'c'}-${Math.cos(angle) < -0.38 ? 'l' : Math.cos(angle) > 0.38 ? 'r' : 'c'}`);
      s.to = (dx / (Math.abs(dx) + 260)) * 2;
      run.current();
    };
    const blink = setInterval(() => {
      if (popup()) return;
      setMood((m) => m ?? 'blink');
      shut = setTimeout(() => setMood((m) => (m === 'blink' ? null : m)), 130);
    }, 4600);
    stir();
    addEventListener('pointermove', look, { passive: true });
    addEventListener('scroll', stir, { passive: true });
    addEventListener('keydown', stir);
    return () => {
      [nap, shut, calm.current].forEach(clearTimeout);
      clearInterval(blink);
      cancelAnimationFrame(raf);
      removeEventListener('click', react);
      removeEventListener('pointermove', look);
      removeEventListener('scroll', stir);
      removeEventListener('keydown', stir);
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
    if (Math.abs(s.turn) > 6) show('dizzy', 1500);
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
    show(POKES[Math.min(3, Math.floor(pokes.current++ / 2))]);
  };

  return (
    <button ref={root} type="button" className="bobble" onClick={poke} onPointerDown={grab} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} aria-label="Bobblehead of me. Boop it">
      <span ref={head} className="bobble-head" data-face={face} data-mood={mood ?? undefined} />
      <span className="bobble-hint" aria-hidden="true">{mood === 'sleep' ? 'zzz' : 'boop me'}</span>
    </button>
  );
}
