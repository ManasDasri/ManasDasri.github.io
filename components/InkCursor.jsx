'use client';

import { useEffect, useRef } from 'react';
import { DOODLES, drawDoodle, sketch } from './doodles';

const HOT = 'a, button, summary, label, [role="button"], [role="tab"], [cmdk-item]';
const LIFE = 1900;
const SIZE = 0.56;
const FLASH = 480;
const rnd = (n) => { const s = Math.sin(n * 91.7) * 43758.5453; return s - Math.floor(s); };

export default function InkCursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current, c = el.getContext('2d');
    if (!c) return;
    let bag = [], stamps = [], link = null, flash = { x: 0, y: 0, t: -1e4 }, raf = 0, text = '', pop = '';
    const colours = () => {
      const s = getComputedStyle(document.documentElement);
      text = `rgb(${s.getPropertyValue('--c-text')})`;
      pop = `rgb(${s.getPropertyValue('--c-pop')})`;
    };
    const size = () => {
      const r = Math.min(2, devicePixelRatio || 1);
      el.width = innerWidth * r;
      el.height = innerHeight * r;
      c.setTransform(r, 0, 0, r, 0, 0);
      c.lineCap = c.lineJoin = 'round';
    };
    const ray = (ox, oy, a, r1, r2, w) => {
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(ox + Math.cos(a) * r1, oy + Math.sin(a) * r1);
      c.lineTo(ox + Math.cos(a) * r2, oy + Math.sin(a) * r2);
      c.stroke();
    };
    const frame = () => {
      const now = performance.now();
      c.clearRect(0, 0, innerWidth, innerHeight);
      const lit = (now - flash.t) / FLASH;
      if (lit < 1) {
        const boil = Math.floor(now / 110), out = 1 - (1 - Math.min(1, lit * 3)) ** 3;
        c.globalAlpha = lit < 0.6 ? 1 : (1 - lit) / 0.4;
        c.strokeStyle = pop;
        [-0.15, -0.8, -1.45].forEach((a, i) => {
          const j = (n) => rnd(boil * 7 + i * 3 + n) - 0.5;
          ray(flash.x, flash.y, a + j(1) * 0.2, 3 + out * 2, 4 + out * (i === 1 ? 10 : 7.5) + j(3) * 2, 2.2);
        });
      }
      stamps = stamps.filter((s) => now - s.t < LIFE);
      for (const s of stamps) {
        const age = now - s.t, q = age / 420;
        if (q < 1) {
          const out = 1 - (1 - q) ** 3;
          c.strokeStyle = pop;
          c.globalAlpha = 1 - q;
          for (let i = 0; i < 9; i++) {
            const long = 13 + rnd(s.seed + i) * 13;
            ray(s.x, s.y, i * 0.698 + rnd(s.seed + i * 5) * 0.3, 5 + out * long * 0.75, 7 + out * long, 2 * (1 - q * 0.5));
          }
        }
        const gone = Math.max(0, (age - LIFE + 350) / 350);
        c.save();
        c.globalAlpha = 1 - gone;
        c.translate(s.dx, s.dy - gone * 8);
        c.scale(SIZE, SIZE);
        drawDoodle(c, s.doodle, s.frames, age, text);
        c.restore();
      }
      c.globalAlpha = 1;
      if (stamps.length || lit < 1) raf = requestAnimationFrame(frame);
      else { raf = 0; c.clearRect(0, 0, innerWidth, innerHeight); }
    };
    const wake = () => { if (!raf) { colours(); raf = requestAnimationFrame(frame); } };
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const over = e.target.closest?.('nav') ? null : e.target.closest?.(HOT) ?? null;
      if (over === link) return;
      link = over;
      if (!over) return;
      const r = over.getClientRects()[0];
      if (!r) return;
      flash = { x: Math.min(innerWidth - 16, r.right + 1), y: Math.max(16, r.top - 1), t: performance.now() };
      wake();
    };
    const down = (e) => {
      if (e.pointerType !== 'mouse' || e.button || e.target.closest?.('nav')) return;
      if (!bag.length) bag = DOODLES.map((d) => [Math.random(), d]).sort((a, b) => a[0] - b[0]).map((d) => d[1]);
      const doodle = bag.pop(), seed = Math.random() * 99;
      stamps.push({
        x: e.clientX, y: e.clientY, seed, doodle, frames: sketch(doodle, seed), t: performance.now(),
        dx: Math.max(10, Math.min(innerWidth - 46, e.clientX - 13)),
        dy: e.clientY > 90 ? e.clientY - 46 : e.clientY + 34,
      });
      wake();
    };
    const out = () => { link = null; };
    size();
    addEventListener('resize', size);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', down, { passive: true });
    addEventListener('theme-change', colours);
    document.documentElement.addEventListener('pointerleave', out);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', down);
      removeEventListener('theme-change', colours);
      document.documentElement.removeEventListener('pointerleave', out);
    };
  }, []);
  return <canvas ref={ref} className="ink-cursor" aria-hidden="true" />;
}
