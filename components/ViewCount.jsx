'use client';

import { useEffect, useRef, useState } from 'react';

const FONT = ['0e11111111110e', '040c040404040e', '0e11010204081f', '1f02040201110e', '02060a121f0202', '1f101e0101110e', '0608101e11110e', '1f010204080808', '0e11110e11110e', '0e11110f01020c'];
const ROWS = 11, GOLD = [246, 168, 44];
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

function pattern(n, cols) {
  const s = String(n), on = new Set(), left = (cols - (s.length * 6 - 1)) / 2;
  [...s].forEach((d, i) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (parseInt(FONT[d].slice(y * 2, y * 2 + 2), 16) & (16 >> x)) on.add((y + 2) * cols + left + i * 6 + x);
  });
  return on;
}

function sea(canvas, beam, lamp, count) {
  const g = canvas.getContext('2d'), css = getComputedStyle(canvas), light = getComputedStyle(beam);
  const rgb = (name) => css.getPropertyValue(name).trim().split(/\s+/).map(Number);
  let cols = 0, dots, before, after, last = 0;
  return (now, found, still) => {
    const w = canvas.clientWidth, dpr = Math.min(devicePixelRatio, 2), pitch = canvas.clientHeight / ROWS, wide = Math.round(w / pitch) | 1;
    if (wide !== cols) {
      cols = wide;
      dots = Array.from({ length: cols * ROWS }, () => ({ size: 0, glow: 0 }));
      before = pattern(count - 1, cols);
      after = pattern(count, cols);
      last = 0;
    }
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(canvas.clientHeight * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, canvas.clientHeight);
    const dt = last ? Math.min(now - last, 60) : 1e4, t = now / 1000, dark = document.documentElement.classList.contains('dark');
    last = now;
    const ink = rgb('--c-text'), pop = rgb('--c-pop'), hot = dark ? [255, 246, 223] : [8, 58, 98];
    const box = canvas.getBoundingClientRect(), from = lamp.getBoundingClientRect(), angle = parseFloat(light.getPropertyValue('--beam')), power = still ? 0 : +light.opacity;
    const age = found && !still ? (now - found) / 1000 : 9;
    const on = found ? after : before, inset = (w - cols * pitch) / 2;
    dots.forEach((dot, i) => {
      const col = i % cols, row = Math.floor(i / cols), x = inset + (col + 0.5) * pitch, y = (row + 0.5) * pitch;
      const toward = (Math.atan2(box.left + x - from.left, from.top - box.top - y) * 180) / Math.PI + 360;
      const hit = power * Math.max(0, 1 - Math.abs((toward % 360) - angle) / 9);
      dot.size += ((on.has(i) ? 1 : 0) - dot.size) * (1 - Math.exp(-dt / 170));
      dot.glow = Math.max(hit, dot.glow * Math.exp(-dt / 1150));
      const ring = Math.exp(-(((Math.hypot(col - cols / 2, (row - ROWS / 2) * 1.6) - age * 15) / 2.2) ** 2) - age * 0.9);
      const swell = still ? 0.5 : ring * 1.5 + (Math.sin(col * 0.42 - t * 1.5 + row * 0.5) + Math.sin(col * 0.17 + t * 0.9 - row * 0.8) + 2) / 4;
      const edge = Math.max(0, 1 - Math.hypot((col + 0.5) / cols - 0.5, ((row + 0.5) / ROWS - 0.5) * 0.62) * 2);
      const fade = dot.size + (1 - dot.size) * Math.min(1, edge * 1.7);
      const calm = mix(ink, found ? pop : ink, dot.size), lit = mix(GOLD, hot, dot.size);
      const alpha = Math.min(0.6, 0.1 + 0.2 * swell) * (1 - dot.size) + (found ? 0.88 : 0.26) * dot.size;
      g.fillStyle = `rgb(${mix(calm, lit, dot.glow).join(' ')} / ${(fade * (alpha + (0.95 - alpha) * dot.glow)).toFixed(3)})`;
      g.beginPath();
      g.arc(x, y, pitch * ((0.09 + 0.1 * swell + 0.09 * dot.glow) * (1 - dot.size) + (0.41 + 0.05 * dot.glow) * dot.size), 0, 7);
      g.fill();
    });
  };
}

export default function ViewCount() {
  const scene = useRef(null), canvas = useRef(null), beam = useRef(null), lamp = useRef(null);
  const [count, setCount] = useState(0);
  const [lit, setLit] = useState(false);
  const [found, setFound] = useState(false);
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(+String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!count) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, draw = sea(canvas.current, beam.current, lamp.current, count);
    let timer, frame, seen = +still;
    const loop = (now) => { draw(now, seen, still); frame = requestAnimationFrame(loop); };
    const once = () => draw(performance.now(), seen, still);
    once();
    setFound(still);
    const io = new IntersectionObserver(([e]) => {
      setLit(e.isIntersecting);
      cancelAnimationFrame(frame);
      if (still || !e.isIntersecting) return;
      frame = requestAnimationFrame(loop);
      timer ??= setTimeout(() => { seen = performance.now(); setFound(true); }, 2300);
    }, { threshold: 0.4 });
    io.observe(scene.current);
    addEventListener('theme-change', once);
    addEventListener('resize', once);
    return () => { io.disconnect(); clearTimeout(timer); cancelAnimationFrame(frame); removeEventListener('theme-change', once); removeEventListener('resize', once); };
  }, [count]);
  if (!count) return null;
  const views = `${count.toLocaleString('en')} views`;
  return (
    <div className="tally" data-lit={lit || undefined} data-found={found || undefined}>
      <i ref={beam} className="tally-beam" /><i ref={lamp} className="tally-lamp" />
      <p ref={scene} className="tally-n" data-tip={views} role="img" aria-label={views}><canvas ref={canvas} /><small>ships have passed this light. You’re one of them.</small></p>
      <svg className="tally-boat" viewBox="0 0 120 84" aria-hidden="true">
        <g strokeLinejoin="round" strokeWidth="1">
          <path d="M60 6 92 52H60z" fill="#c9d6e6" stroke="#8fa6c2" /><path d="M60 6 28 52h32z" fill="#fbfcfd" stroke="#a9bbd0" />
          <path d="M4 38 32 76h56l28-38-24 14H28z" fill="#eef3f8" stroke="#8fa6c2" /><path d="M60 52h32l24-14-28 38H60z" fill="#a9bdd6" stroke="#8fa6c2" /><path d="M28 52h64l-32 10z" fill="#5f7fa6" opacity=".55" />
        </g>
      </svg>
    </div>
  );
}
