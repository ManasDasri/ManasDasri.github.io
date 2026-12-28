'use client';

import { useEffect, useRef, useState } from 'react';

const FONT = ['0e11111111110e', '040c040404040e', '0e11010204081f', '1f02040201110e', '02060a121f0202', '1f101e0101110e', '0608101e11110e', '1f010204080808', '0e11110e11110e', '0e11110f01020c'];
const ROWS = 11, GOLD = [246, 168, 44], TURN = 10, START = -1.75;
const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));

function pattern(n, cols) {
  const s = String(n), on = new Set(), left = (cols - (s.length * 6 - 1)) / 2;
  [...s].forEach((d, i) => {
    for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (parseInt(FONT[d].slice(y * 2, y * 2 + 2), 16) & (16 >> x)) on.add((y + 2) * cols + left + i * 6 + x);
  });
  return on;
}

function fit(canvas, scale) {
  const { clientWidth: w, clientHeight: h } = canvas.isConnected ? canvas : canvas.like, g = canvas.getContext('2d');
  if (canvas.width !== Math.round(w * scale) || canvas.height !== Math.round(h * scale)) { canvas.width = Math.round(w * scale); canvas.height = Math.round(h * scale); }
  g.setTransform(scale, 0, 0, scale, 0, 0);
  g.clearRect(0, 0, w, h);
  return [g, w, h];
}

function lens(clock, aim) {
  const strike = clock > 1 ? 1 : [0, 0.55, 0.1, 0.75, 0.3, 0.9, 0.6, 1][Math.floor(clock * 8)];
  const far = Math.hypot(...aim), [ux, uy] = aim.map((v) => v / far);
  return [0, Math.PI].map((half) => {
    const turn = START + (clock * 2 * Math.PI) / TURN + half, x = ux * Math.cos(turn), y = uy + 0.62 * Math.sin(turn), size = Math.hypot(x, y);
    const near = Math.max(0, Math.sin(turn));
    return { x: x / size, y: y / size, reach: far * 2 * Math.min(1, size), side: Math.cos(turn), near, spread: 0.1 + 0.3 * near ** 3, power: strike * (0.45 + 0.55 * Math.abs(Math.cos(turn))) };
  });
}

function touch(beams, x, y) {
  return Math.min(1, beams.reduce((sum, b) => {
    const along = x * b.x + y * b.y;
    if (along <= 0 || along > b.reach) return sum;
    const off = Math.abs(x * b.y - y * b.x) / (along * b.spread + 4);
    return sum + b.power * Math.max(0, 1 - off * off) * Math.min(1, 1.7 * (1 - along / b.reach));
  }, 0));
}

const motes = Array.from({ length: 70 }, (_, i) => ({ x: (i * 0.618034) % 1, y: (i * 0.754878) % 1, r: 0.5 + ((i * 7) % 10) / 9, v: 0.4 + ((i * 3) % 7) / 7 }));

function shine(canvas, haze, lamp, size, beams, clock, dark) {
  const [g, w, h] = fit(canvas, 0.75), flash = Math.max(...beams.map((b) => b.near ** 14)) * Math.min(1, clock), on = Math.max(...beams.map((b) => b.power));
  const warm = dark ? '255 226 164' : '255 190 80', glow = dark ? '255 190 88' : '250 176 62';
  const ball = (x, y, rx, ry, stops) => {
    g.save();
    g.translate(x, y);
    g.scale(1, ry / rx);
    const fill = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    stops.forEach(([at, tone, a]) => fill.addColorStop(at, `rgb(${tone} / ${a})`));
    g.fillStyle = fill;
    g.fillRect(-rx, -rx, rx * 2, rx * 2);
    g.restore();
  };
  if (dark) g.globalCompositeOperation = 'lighter';
  beams.forEach((b) => {
    if (!g.createConicGradient) return;
    const half = Math.atan(b.spread), back = (size * 0.016) / b.spread, x = lamp.x - b.x * back, y = lamp.y - b.y * back, far = b.reach + back;
    const [k] = fit(haze, 0.5), cone = k.createConicGradient(Math.atan2(b.y, b.x) - half, x, y), fall = k.createRadialGradient(x, y, 0, x, y, far);
    for (let i = 0; i <= 12; i++) cone.addColorStop((i / 12) * (half / Math.PI), `rgb(${glow} / ${Math.sin((i / 12) * Math.PI) ** 2})`);
    cone.addColorStop(Math.min(1, half / Math.PI + 0.001), `rgb(${glow} / 0)`);
    k.fillStyle = cone;
    k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'source-atop';
    const heart = k.createRadialGradient(x, y, 0, x, y, far * 0.5);
    heart.addColorStop(0, `rgb(${warm})`);
    heart.addColorStop(1, `rgb(${warm} / 0)`);
    k.fillStyle = heart;
    k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'destination-in';
    [[0, 0], [back / far, 0], [(back / far) * 1.25, 1], [0.12, 0.92], [0.35, 0.56], [0.7, 0.2], [0.9, 0.05], [1, 0]].sort((a, c) => a[0] - c[0]).forEach(([at, a]) => fall.addColorStop(Math.min(1, at), `rgb(0 0 0 / ${a * b.power * (dark ? 1 : 0.95 - 0.55 * b.near)})`));
    k.fillStyle = fall;
    k.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'source-over';
    g.drawImage(haze, 0, 0, w, h);
  });
  motes.forEach((m) => {
    const x = ((m.x + clock * 0.006 * m.v) % 1) * w, y = ((m.y + Math.sin(clock * 0.5 * m.v + m.x * 9) * 0.02 + 1) % 1) * h, hit = touch(beams, x - lamp.x, y - lamp.y);
    if (hit < 0.04) return;
    g.fillStyle = `rgb(${dark ? '255 232 184' : '214 134 20'} / ${hit * 0.85})`;
    g.beginPath();
    g.arc(x, y, m.r * 1.15, 0, 7);
    g.fill();
  });
  const halo = size * (0.2 + 0.26 * flash);
  ball(lamp.x, lamp.y, halo, halo, [[0, warm, on * (0.26 + 0.5 * flash)], [0.14, warm, on * (0.15 + 0.34 * flash)], [0.36, glow, on * (0.07 + 0.13 * flash)], [0.65, glow, on * (0.018 + 0.04 * flash)], [1, glow, 0]]);
  g.save();
  g.beginPath();
  g.rect(lamp.x - size * 0.053, lamp.y - size * 0.031, size * 0.106, size * 0.063);
  g.clip();
  ball(lamp.x, lamp.y, size * 0.075, size * 0.05, [[0, warm, on * 0.32], [1, glow, on * 0.2]]);
  beams.forEach((b) => ball(lamp.x + b.x * size * 0.034 * Math.abs(b.side), lamp.y, size * 0.03, size * 0.034, [[0, dark ? '255 250 232' : warm, b.power * (0.22 + 0.6 * b.near)], [1, warm, 0]]));
  g.restore();
  if (flash > 0.01) {
    ball(lamp.x, lamp.y, size * 0.95 * flash, size * 0.014, [[0, warm, 0.85 * flash], [0.3, glow, 0.3 * flash], [1, glow, 0]]);
    ball(lamp.x, lamp.y, size * 0.011, size * 0.34 * flash + 1, [[0, warm, 0.7 * flash], [0.4, glow, 0.2 * flash], [1, glow, 0]]);
    ball(lamp.x, lamp.y, size * 0.07 * flash + 1, size * 0.07 * flash + 1, [[0, dark ? '255 253 244' : '255 214 130', flash], [0.4, warm, 0.6 * flash], [1, warm, 0]]);
  }
}

function sea(canvas, count) {
  const css = getComputedStyle(canvas), rgb = (name) => css.getPropertyValue(name).trim().split(/\s+/).map(Number);
  let cols = 0, dots, before, after;
  return ({ beams, lamp, origin, clock, dt, age, still, dark }) => {
    const [g, w, h] = fit(canvas, Math.min(devicePixelRatio, 2)), pitch = h / ROWS, wide = Math.round(w / pitch) | 1;
    if (wide !== cols) {
      cols = wide;
      dots = Array.from({ length: cols * ROWS }, () => ({ size: 0, glow: 0 }));
      before = pattern(count - 1, cols);
      after = pattern(count, cols);
      dt = 1e4;
    }
    const found = age >= 0, ink = rgb('--c-text'), pop = rgb('--c-pop'), hot = dark ? [255, 246, 223] : [8, 58, 98];
    const on = found ? after : before, inset = (w - cols * pitch) / 2;
    dots.forEach((dot, i) => {
      const col = i % cols, row = Math.floor(i / cols), x = inset + (col + 0.5) * pitch, y = (row + 0.5) * pitch;
      const hit = still ? 0 : touch(beams, origin.x + x - lamp.x, origin.y + y - lamp.y);
      dot.size += ((on.has(i) ? 1 : 0) - dot.size) * (1 - Math.exp(-dt / 0.17));
      dot.glow = Math.max(hit, dot.glow * Math.exp(-dt / 1.15));
      const ring = found && !still ? Math.exp(-(((Math.hypot(col - cols / 2, (row - ROWS / 2) * 1.6) - age * 20) / 2.6) ** 2) - age * 0.9) : 0;
      const swell = still ? 0.5 : ring * 1.5 + (Math.sin(col * 0.34 - clock * 1.5 + row * 0.5) + Math.sin(col * 0.14 + clock * 0.9 - row * 0.8) + 2) / 4;
      const edge = Math.max(0, 1 - Math.hypot((col + 0.5) / cols - 0.5, ((row + 0.5) / ROWS - 0.5) * 0.62) * 2);
      const fade = dot.size + (1 - dot.size) * Math.min(1, edge * 1.7);
      const calm = mix(ink, found ? pop : ink, dot.size), lit = mix(GOLD, hot, dot.size);
      const alpha = Math.min(0.6, 0.1 + 0.2 * swell) * (1 - dot.size) + (found ? 0.88 : 0.26) * dot.size;
      g.fillStyle = `rgb(${mix(calm, lit, dot.glow).join(' ')} / ${(fade * (alpha + (0.95 - alpha) * dot.glow)).toFixed(3)})`;
      g.beginPath();
      g.arc(x, y, pitch * ((0.1 + 0.1 * swell + 0.09 * dot.glow) * (1 - dot.size) + (0.42 + 0.05 * dot.glow) * dot.size), 0, 7);
      g.fill();
    });
  };
}

export default function ViewCount() {
  const scene = useRef(null), light = useRef(null), dots = useRef(null), mark = useRef(null), boat = useRef(null);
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
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, water = sea(dots.current, count), haze = Object.assign(document.createElement('canvas'), { like: light.current }), arrive = (-START * TURN) / (2 * Math.PI);
    let frame, last = 0, clock = still ? arrive : 0;
    const draw = (dt) => {
      const n = scene.current, lamp = { x: mark.current.offsetLeft, y: mark.current.offsetTop }, origin = { x: n.offsetLeft, y: n.offsetTop };
      const beams = lens(clock, [origin.x + n.offsetWidth / 2 - lamp.x, origin.y + dots.current.clientHeight / 2 - lamp.y]), dark = document.documentElement.classList.contains('dark');
      shine(light.current, haze, lamp, (light.current.clientWidth - lamp.x) / 0.245, beams, clock, dark);
      water({ beams, lamp, origin, clock, dt, age: clock - arrive, still, dark });
      const b = boat.current, at = b.getBoundingClientRect(), base = light.current.getBoundingClientRect(), hit = touch(beams, at.left + at.width / 2 - base.left - lamp.x, at.top + at.height / 2 - base.top - lamp.y);
      b.style.setProperty('--hit', hit.toFixed(2));
    };
    const loop = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.06) : 0.016;
      last = now;
      clock += dt;
      if (clock >= arrive) setFound(true);
      draw(dt);
      frame = requestAnimationFrame(loop);
    };
    const once = () => draw(1e4);
    once();
    setFound(still);
    const io = new IntersectionObserver(([e]) => {
      setLit(e.isIntersecting);
      cancelAnimationFrame(frame);
      last = 0;
      if (!still && e.isIntersecting) frame = requestAnimationFrame(loop);
    }, { threshold: 0.4 });
    io.observe(scene.current);
    addEventListener('theme-change', once);
    addEventListener('resize', once);
    return () => { io.disconnect(); cancelAnimationFrame(frame); removeEventListener('theme-change', once); removeEventListener('resize', once); };
  }, [count]);
  if (!count) return null;
  const views = `${count.toLocaleString('en')} views`;
  return (
    <div className="tally" data-lit={lit || undefined} data-found={found || undefined}>
      <canvas ref={light} className="tally-light" /><i ref={mark} className="tally-lamp" />
      <p ref={scene} className="tally-n" data-tip={views} role="img" aria-label={views}><canvas ref={dots} /><small>ships have passed this light. You’re one of them.</small></p>
      <svg ref={boat} className="tally-boat" viewBox="0 0 120 84" aria-hidden="true">
        <g strokeLinejoin="round" strokeWidth="1">
          <path d="M60 6 92 52H60z" fill="#c9d6e6" stroke="#8fa6c2" /><path d="M60 6 28 52h32z" fill="#fbfcfd" stroke="#a9bbd0" />
          <path d="M4 38 32 76h56l28-38-24 14H28z" fill="#eef3f8" stroke="#8fa6c2" /><path d="M60 52h32l24-14-28 38H60z" fill="#a9bdd6" stroke="#8fa6c2" /><path d="M28 52h64l-32 10z" fill="#5f7fa6" opacity=".55" />
        </g>
      </svg>
    </div>
  );
}
