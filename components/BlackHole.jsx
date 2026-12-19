'use client';

import { useEffect, useRef } from 'react';
import { token } from './RisoScene';

const PX = 2;
const FPS = 12;
const CW = 4, CH = 6;
const GLYPHS = [
  '000000000000010', '000010000010000', '000000111000000', '000010111010000', '000111000111000', '000101010101000', '001010100010001', '111001011000010',
  '111101101101111', '110010010010111', '111100100100111', '110101101101110', '111100111100100', '101101111101101', '101110100110101',
  '111101111101111', '101111101111101', '110101110101110', '101111111101101', '111101111110101', '101101111111101', '111100111100111',
];

const hash = (x, y = 0) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const pair = (x, y) => [0, 2, 3, 1][(x & 1) + (y & 1) * 2];
const BAYER = Float32Array.from({ length: 64 }, (_, i) => { const x = i & 7, y = i >> 3; return (pair(x, y) * 16 + pair(x >> 1, y >> 1) * 4 + pair(x >> 2, y >> 2)) / 64; });
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const pack = ([r, g, b]) => ((255 << 24) | (Math.round(b * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(r * 255)) >>> 0;

const TILT = 0.15, ROLL = -0.2;
const EYE = [0, 18 * Math.sin(TILT), -18 * Math.cos(TILT)];

function ring(k) {
  return { n: 7 + Math.floor(k * 0.35), at: hash(k, 3), speed: 0.48 * (k / 4) ** -1.5, k };
}

function ray(u, v) {
  const c = Math.cos(ROLL), s = Math.sin(ROLL), x = c * u + s * v, y = -s * u + c * v;
  let dx = x, dy = y * Math.cos(TILT) - Math.sin(TILT), dz = y * Math.sin(TILT) + Math.cos(TILT);
  const len = Math.hypot(dx, dy, dz);
  dx /= len; dy /= len; dz /= len;
  let [px, py, pz] = EYE, near = 99, clear = 1;
  const h2 = (py * dz - pz * dy) ** 2 + (pz * dx - px * dz) ** 2 + (px * dy - py * dx) ** 2, hits = [];
  for (let i = 0; i < 130; i++) {
    const r = Math.hypot(px, py, pz);
    near = Math.min(near, r);
    if (r < 1) return { near, eaten: true, hits };
    if (r > 22) break;
    const step = r * 0.055, qx = px + dx * step, qy = py + dy * step, qz = pz + dz * step;
    if (py * qy < 0) {
      const t = py / (py - qy), cx = px + (qx - px) * t, cz = pz + (qz - pz) * t, d = Math.hypot(cx, cz);
      if (d > 2.7 && d < 10) {
        const edge = Math.min(1, (d - 2.7) / 0.4), k = d * 4;
        const toward = ((cz * dx - cx * dz) / d) * (0.72 / Math.sqrt(d - 1));
        hits.push({
          r: d, turn: Math.atan2(cz, cx) / (2 * Math.PI), f: k % 1, a: ring(Math.floor(k)), b: ring(Math.floor(k) + 1),
          gain: clear * edge * edge * (3 - 2 * edge) * (1 - (d - 2.7) / 7.3) ** 1.25 * (1 + toward) ** -2.6 * 1.1,
        });
        clear *= 0.45;
      }
    }
    const pull = (-1.5 * h2 * step) / (qx * qx + qy * qy + qz * qz) ** 2.5;
    dx += qx * pull; dy += qy * pull; dz += qz * pull;
    px = qx; py = qy; pz = qz;
  }
  return { near, eaten: false, hits };
}

function streak({ n, at, speed, k }, turn, t) {
  const x = (((turn + at + t * speed) % 1) + 1) % 1 * n, i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f);
  return hash(i, k) * (1 - e) + hash((i + 1) % n, k) * e;
}

function light(hits, t, fed) {
  let sum = 0;
  for (const { r, turn, f, a, b, gain } of hits) {
    const wave = fed < 3 ? Math.exp(-(((r - 10.5 + fed * 5) * 1.3) ** 2)) * 2.2 : 0;
    sum += gain * (0.22 + 1.15 * (streak(a, turn, t) * (1 - f) + streak(b, turn, t) * f) + wave);
  }
  return 1 - Math.exp(-1.25 * sum);
}

function shape(w, h) {
  const focal = Math.min(305, w * 1.1), mx = w * 0.485, my = h * 0.54;
  const cells = [];
  for (let y = 0; y < h; y += CH) for (let x = 0; x < w; x += CW) {
    const { hits } = ray((x + CW / 2 - mx) / focal, (my - y - CH / 2) / focal);
    if (hits.length) cells.push({ x, y, hits, seed: hash(x, y) });
  }
  const reach = Array.from({ length: Math.ceil(Math.hypot(w, h)) * 2 }, (_, i) => ray(i / 2 / focal, 0));
  const near = new Float32Array(w * h), eaten = new Uint8Array(w * h);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const hit = reach[Math.round(Math.hypot(x + 0.5 - mx, y + 0.5 - my) * 2)];
    near[i] = hit.near;
    eaten[i] = hit.eaten ? 1 : 0;
  }
  return { w, h, cells, near, eaten };
}

function inks(dark) {
  const paper = token('paper'), pop = token('pop'), orange = [0.91, 0.44, 0.18], yellow = [0.965, 0.76, 0.29], cream = [1, 0.97, 0.88], navy = [0.067, 0.094, 0.188];
  const hot = dark ? cream : navy;
  return Object.fromEntries(Object.entries({
    paper, hot, cream, orange, halo: mix(paper, pop, 0.85), hole: dark ? mix(paper, [0, 0, 0], 0.6) : navy,
    warm: dark ? yellow : orange, cool: mix(pop, orange, 0.35), ember: mix(orange, paper, 0.45),
  }).map(([k, v]) => [k, pack(v)]));
}

function backdrop({ w, h, near, eaten }, c) {
  const out = new Uint32Array(w * h).fill(c.paper);
  for (let i = 0; i < out.length; i++) {
    const x = i % w, y = (i - x) / w, th = BAYER[(x & 7) + (y & 7) * 8];
    if (eaten[i]) out[i] = c.hole;
    else if (near[i] < 1.72) out[i] = c.hot;
    else if (0.66 * Math.exp(-(near[i] - 1.5) * 0.4) - 0.05 > th + 0.02) out[i] = c.halo;
  }
  for (let y = 2; y < h - 2; y += 3) for (let x = 2; x < w - 2; x += 3) {
    const i = y * w + x, s = hash(x * 0.37, y * 0.73);
    if (near[i] < 5 || s < 0.9955) continue;
    for (const j of s > 0.998 ? [i, i - 1, i + 1, i - w, i + w] : [i]) out[j] = c.hot;
  }
  return out;
}

export default function BlackHole({ children }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current, g = el.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0, visible = false, fedAt = -1e9, scene, back, c, image, px;

    const draw = (now) => {
      const { w, h, cells, eaten } = scene, t = still ? 40 : 40 + (now / 1000) % 3600, fed = (now - fedAt) / 1000;
      px.set(back);
      for (const { x, y, hits, seed } of cells) {
        const L = light(hits, t, fed);
        if (L < 0.06) continue;
        const pick = hash(seed * 91, Math.floor(t * 1.5 + seed * 9));
        const bits = GLYPHS[L < 0.4 ? Math.floor(L * 15) : L < 0.72 ? 6 + Math.floor(pick * 9) : 15 + Math.floor(pick * 7)];
        const heat = L > 0.46 ? c.warm : L > 0.22 ? c.orange : c.cool;
        for (let v = 0; v < CH && y + v < h; v++) for (let u = 0; u < CW && x + u < w; u++) {
          const i = (y + v) * w + x + u;
          if (u < 3 && v < 5 && bits[u + v * 3] === '1') px[i] = L > 0.72 ? (eaten[i] ? c.cream : c.hot) : heat;
          else if (L * 0.5 > BAYER[((x + u) & 7) + ((y + v) & 7) * 8] + 0.12) px[i] = c.ember;
          else if (!eaten[i]) px[i] = c.paper;
        }
      }
      g.putImageData(image, 0, 0);
    };
    const paint = () => {
      clearTimeout(timer);
      if (!visible || document.hidden || !scene) return;
      draw(performance.now());
      if (!still) timer = setTimeout(() => requestAnimationFrame(paint), 1000 / FPS);
    };
    const dress = () => {
      c = inks(document.documentElement.classList.contains('dark'));
      back = backdrop(scene, c);
      paint();
    };
    const fit = () => {
      const w = Math.ceil(el.clientWidth / PX), h = Math.ceil(el.clientHeight / PX);
      if (!w || !h || (scene?.w === w && scene.h === h)) return;
      el.width = w;
      el.height = h;
      image = g.createImageData(w, h);
      px = new Uint32Array(image.data.buffer);
      scene = shape(w, h);
      dress();
    };
    const feed = () => { fedAt = performance.now(); };
    const ro = new ResizeObserver(() => { if (scene) fit(); });
    ro.observe(el);
    const io = new IntersectionObserver((es) => {
      visible = es.at(-1).isIntersecting;
      if (visible) fit();
      paint();
    });
    io.observe(el);
    const theme = () => { if (scene) dress(); };
    el.addEventListener('click', feed);
    window.addEventListener('theme-change', theme);
    document.addEventListener('visibilitychange', paint);
    return () => {
      visible = false;
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener('click', feed);
      window.removeEventListener('theme-change', theme);
      document.removeEventListener('visibilitychange', paint);
    };
  }, []);

  return (
    <div id="footer" className="hole">
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}
