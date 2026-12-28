'use client';

import { useEffect, useRef, useState } from 'react';

const FONT = ['0e11111111110e', '040c040404040e', '0e11010204081f', '1f02040201110e', '02060a121f0202', '1f101e0101110e', '0608101e11110e', '1f010204080808', '0e11110e11110e', '0e11110f01020c'];
const ROWS = 11, LIFE = 3.2;
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

function pattern(n, cols) {
  const s = String(n), on = new Set(), left = (cols - (s.length * 6 - 1)) / 2;
  [...s].forEach((d, i) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (parseInt(FONT[d].slice(y * 2, y * 2 + 2), 16) & (16 >> x)) on.add((y + 2) * cols + left + i * 6 + x);
  });
  return on;
}

function water(canvas, count, calm) {
  const g = canvas.getContext('2d'), css = getComputedStyle(canvas), rgb = (name) => css.getPropertyValue(name).trim().split(/\s+/).map(Number);
  let cols, dots, before, after, frame, last = 0, drops = [], ticked = calm;
  const draw = (now) => {
    const { clientWidth: w, clientHeight: h } = canvas, dpr = Math.min(devicePixelRatio, 2), pitch = h / ROWS, wide = Math.round(w / pitch) | 1;
    const fresh = wide !== cols, ink = rgb('--c-text'), pop = rgb('--c-pop');
    if (fresh) [cols, before, after, dots] = [wide, pattern(count - 1, wide), pattern(count, wide), new Array(wide * ROWS).fill(0)];
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.scale(dpr, dpr);
    const ease = fresh || !last ? 1 : 1 - Math.exp((last - now) / 160), left = (w - cols * pitch) / 2;
    last = now;
    drops = drops.filter((d) => now - d.at < LIFE * 1000);
    dots.forEach((size, i) => {
      const col = i % cols, row = Math.floor(i / cols);
      let x = left + (col + 0.5) * pitch, y = (row + 0.5) * pitch, wave = 0, dx = 0, dy = 0;
      drops.forEach((d) => {
        const age = Math.max(0, now - d.at) / 1000, far = Math.hypot(x - d.x, y - d.y) / pitch, off = far - age * 15;
        const push = d.force * Math.exp(-((off / 1.9) ** 2) - age * 1.1) * Math.min(1, age * 6);
        wave += push;
        dx += (push * (x - d.x)) / (far * pitch + 1);
        dy += (push * (y - d.y)) / (far * pitch + 1);
      });
      wave = Math.min(1, wave);
      size = dots[i] = size + (((ticked ? after : before).has(i) ? 1 : 0) - size) * ease;
      const edge = Math.min(1, 1.7 * Math.max(0, 1 - 2 * Math.hypot((col + 0.5) / cols - 0.5, ((row + 0.5) / ROWS - 0.5) * 0.62)));
      const alpha = (0.17 + 0.6 * wave) * edge * (1 - size) + 0.9 * size;
      g.fillStyle = `rgb(${mix(ink, pop, Math.max(size, wave)).join(' ')} / ${alpha.toFixed(3)})`;
      g.beginPath();
      g.arc(x + dx * pitch * 0.45, y + dy * pitch * 0.45, pitch * ((0.12 + 0.17 * wave) * (1 - size) + 0.42 * size), 0, 7);
      g.fill();
    });
    frame = drops.length ? requestAnimationFrame(draw) : (last = 0);
  };
  const redraw = () => { if (!frame) draw(performance.now()); };
  const drop = (x, y, force) => {
    drops = [...drops.slice(-9), { x, y, force, at: performance.now() }];
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
  };
  redraw();
  return {
    drop,
    redraw,
    arrive() {
      if (ticked) return;
      ticked = true;
      const pitch = canvas.clientHeight / ROWS;
      drop(canvas.clientWidth / 2 + (String(count).length - 1) * 3 * pitch, canvas.clientHeight / 2, 1);
    },
    stop: () => cancelAnimationFrame(frame),
  };
}

export default function ViewCount() {
  const canvas = useRef(null), pool = useRef(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(+String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!count) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, { drop, redraw, arrive, stop } = water(canvas.current, count, calm);
    pool.current = calm ? null : drop;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = setTimeout(arrive, 700);
    }, { threshold: 0.8 });
    io.observe(canvas.current);
    addEventListener('theme-change', redraw);
    addEventListener('resize', redraw);
    return () => { io.disconnect(); clearTimeout(timer); stop(); removeEventListener('theme-change', redraw); removeEventListener('resize', redraw); };
  }, [count]);
  if (!count) return null;
  const trail = { x: 0, y: 0 };
  const touch = (e) => {
    const { offsetX: x, offsetY: y } = e.nativeEvent, tap = e.type === 'pointerdown';
    if (!tap && (e.pointerType !== 'mouse' || Math.hypot(x - trail.x, y - trail.y) < 26)) return;
    Object.assign(trail, { x, y });
    pool.current?.(x, y, tap ? 1 : 0.4);
  };
  const views = `${count.toLocaleString('en')} views`;
  return (
    <p className="tally" role="img" aria-label={views}>
      <canvas ref={canvas} onPointerMove={touch} onPointerDown={touch} />
      <small>views. That last ripple was you.</small>
    </p>
  );
}
