'use client';

import { useEffect, useRef } from 'react';

const DOT = 7, LIFE = 2000, REACH = 62, WIDTH = 13, REST = 140;

export default function Ripples() {
  const ref = useRef(null);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const el = ref.current, ctx = el.getContext('2d'), main = document.getElementById('main');
    let left, right, raf = 0, rest = 0, px = -1e4, py = 0, drops = [];

    const size = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      el.width = innerWidth * dpr;
      el.height = innerHeight * dpr;
      ctx.scale(dpr, dpr);
      ({ left, right } = main.getBoundingClientRect());
    };
    const height = (x, y, t) => drops.reduce((sum, d) => {
      const age = (t - d.born) / LIFE, off = Math.hypot(x - d.x, y - d.y) - REACH * (1 - (1 - age) ** 1.7);
      const tail = off / (off > 0 ? WIDTH : WIDTH * 2);
      return sum + (1 - age) ** 1.3 * Math.cos(off * 0.25) * Math.exp(-tail * tail);
    }, 0);
    const frame = (t) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      drops = drops.filter((d) => t - d.born < LIFE);
      raf = drops.length ? requestAnimationFrame(frame) : 0;
      if (!raf) return;
      ctx.fillStyle = `rgb(${getComputedStyle(document.documentElement).getPropertyValue('--c-text').trim().split(/\s+/).join(',')})`;
      const far = REACH + WIDTH * 2, shift = scrollY % DOT, seen = new Set();
      drops.forEach((d) => {
        for (let y = Math.ceil((d.y - far) / DOT) * DOT - shift; y < d.y + far; y += DOT) for (let x = Math.ceil((d.x - far) / DOT) * DOT; x < d.x + far; x += DOT) {
          const key = x * 1e4 + y;
          if ((x > left - 24 && x < right + 24) || seen.has(key)) continue;
          seen.add(key);
          const h = Math.min(1, height(x, y, t));
          if (h < 0.08) continue;
          ctx.globalAlpha = 0.1 + h * 0.3;
          ctx.beginPath();
          ctx.arc(x, y, 0.6 + h * 1.5, 0, 7);
          ctx.fill();
        }
      });
    };
    const drop = (x, y) => {
      const tabs = document.querySelector('.page-tabs')?.getBoundingClientRect(), far = REACH + 20;
      if (tabs?.width && x > tabs.left - far && x < left && y > tabs.top - far && y < tabs.bottom + far) return;
      if (Math.hypot(x - px, y - py) < REACH) return;
      px = x;
      py = y;
      drops.push({ x, y, born: performance.now() });
      raf ||= requestAnimationFrame(frame);
    };
    const move = (e) => {
      clearTimeout(rest);
      if (e.pointerType === 'touch' || (e.clientX > left - 30 && e.clientX < right + 30)) return;
      rest = setTimeout(drop, REST, e.clientX, e.clientY);
    };

    size();
    addEventListener('pointermove', move, { passive: true });
    addEventListener('resize', size);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rest);
      removeEventListener('pointermove', move);
      removeEventListener('resize', size);
    };
  }, []);

  return <canvas ref={ref} className="ripples" aria-hidden="true" />;
}
