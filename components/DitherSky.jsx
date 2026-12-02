'use client';

import { useEffect, useRef, useState } from 'react';
import { cssColor } from '@/lib/themes';

// A small pixel scene, ordered-dithered (Bayer 4x4) into the page's colours and scaled up
// with crisp pixels. scene="sky": clouds drift over hills, and the sun follows the pointer.
// scene="planet": a planet's rim rises from the bottom, lit from wherever the pointer is.
// A click sends a ripple through either. Drawn at a few thousand pixels a frame, only while
// on screen, and only once (then on pointer moves) for people who prefer reduced motion.

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, y) => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.15;
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// each scene returns, for one cell, how much ink (0 to 1) and whether it's the warm colour
function sky(x, y, W, H, t, p) {
  const nx = x / W, ny = y / H;
  // two ridges: a pale far one and a dense near one, the near one with a few warm windows
  const far = 0.58 + 0.13 * fbm(nx * 3 + 7, 1.3);
  const near = 0.74 + 0.12 * fbm(nx * 5 + 31, 4.1);
  if (ny > near) {
    const lit = hash(Math.floor(x / 2), Math.floor(y / 2)) > 0.985 && ny > near + 0.04;
    return [lit ? 1 : 0.9, lit];
  }
  if (ny > far) return [0.62 + 0.1 * (ny - far) / (near - far), false];
  // the sky is deepest at the top and pales toward the hills; clouds and the sun lift it
  let ink = 0.7 - 0.85 * ny;
  const cloud = smooth(0.48, 0.66, fbm(nx * 2.6 + t * 0.004, ny * 4.5 + 3));
  ink -= cloud * 0.75;
  const dx = (x - p.x) / H, dy = (y - p.y) / H;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < 0.1) return [1, true];
  if (d < 0.16) return [0.45 - (d - 0.1) * 6, true]; // a dithered corona
  ink -= Math.exp(-d * d * 10) * 0.4;
  return [ink, false];
}

function planet(x, y, W, H, t, p) {
  // a circle much wider than the canvas, its top edge a gentle arc
  const cx = W / 2, cy = H * 2.55, r = H * 2.05;
  const dx = x - cx, dy = y - cy;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d > r) {
    const k = (d - r) / (H * 0.08);
    const glow = Math.exp(-k * k) * 0.5;
    const star = hash(x, y) > 0.992 ? 0.6 + 0.4 * Math.sin(t * 0.08 + hash(y, x) * 40) : 0;
    return [Math.max(glow, star), false];
  }
  // lit from the pointer's side: sparse where it faces the light, dense on the night side
  const lx = p.x - cx, ly = p.y - cy;
  const ll = Math.hypot(lx, ly) || 1;
  const facing = (dx * lx + dy * ly) / (r * ll); // -1 to 1
  const land = smooth(0.52, 0.6, fbm(x * 0.04 + t * 0.006, y * 0.1));
  const ink = 0.55 - facing * 0.5 + land * 0.22;
  return [ink, land > 0.5 && facing > 0.55];
}

const SCENES = { sky, planet };

export default function DitherSky({ scene = 'sky', rows = 64, className = '', children }) {
  const canvas = useRef(null);
  // one cell is 3 CSS pixels: a phone gets fewer columns, not a squashed scene
  const [cols, setCols] = useState(224);
  useEffect(() => {
    const host = canvas.current.parentElement;
    const ro = new ResizeObserver(() => setCols(Math.max(100, Math.round(host.clientWidth / 3))));
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const W = cols, H = rows;
    el.width = W;
    el.height = H;
    const img = ctx.createImageData(W, H);
    const draw = SCENES[scene];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let colours;
    const rgb = (token) => cssColor(token).match(/\d+/g).map(Number);
    const readColours = () => (colours = { bg: rgb('ink'), dot: rgb('sky'), warm: rgb('signal') });
    readColours();

    const pointer = { x: W * 0.72, y: H * 0.4 };
    const target = { ...pointer };
    const ripples = [];
    let t = 0, raf = 0, visible = true, last = 0;

    const frame = (now = 0) => {
      raf = 0;
      if (!still && now - last < 33) return schedule(); // about 30 frames a second is plenty
      last = now;
      t += 1;
      pointer.x += (target.x - pointer.x) * 0.12;
      pointer.y += (target.y - pointer.y) * 0.12;
      const { bg, dot, warm } = colours;
      const data = img.data;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let [ink, isWarm] = draw(x, y, W, H, t, pointer);
          for (const r of ripples) {
            const d = Math.hypot(x - r.x, y - r.y) - r.age * 1.4;
            if (Math.abs(d) < 3) ink += 0.35 * (1 - r.age / 60);
          }
          const on = ink > BAYER[(y & 3) * 4 + (x & 3)];
          const c = on ? (isWarm ? warm : dot) : bg;
          const i = (y * W + x) * 4;
          data[i] = c[0];
          data[i + 1] = c[1];
          data[i + 2] = c[2];
          data[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      for (let i = ripples.length - 1; i >= 0; i--) if (++ripples[i].age > 60) ripples.splice(i, 1);
      if (!still || ripples.length || Math.abs(target.x - pointer.x) > 0.5) schedule();
    };
    const schedule = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const toCell = (e) => {
      const b = el.getBoundingClientRect();
      return { x: ((e.clientX - b.left) / b.width) * W, y: ((e.clientY - b.top) / b.height) * H };
    };
    const onMove = (e) => {
      const c = toCell(e);
      // the sun stays in the sky, above the hills; the planet's light can go anywhere
      target.x = Math.min(W, Math.max(0, c.x));
      target.y = scene === 'sky' ? Math.min(H * 0.5, Math.max(H * 0.36, c.y)) : c.y; // below the nav
      schedule();
    };
    const onDown = (e) => {
      ripples.push({ ...toCell(e), age: 0 });
      schedule();
    };
    const onTheme = () => {
      readColours();
      schedule();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    io.observe(el);
    const host = el.parentElement;
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onDown);
    window.addEventListener('theme-change', onTheme);
    document.addEventListener('visibilitychange', schedule);
    frame();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('theme-change', onTheme);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [scene, cols, rows]);

  return (
    <div className={`relative select-none touch-pan-y ${className}`}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="block w-full h-auto [image-rendering:pixelated]"
        style={{ aspectRatio: `${cols} / ${rows}` }}
      />
      {children}
    </div>
  );
}
