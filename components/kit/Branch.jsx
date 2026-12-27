'use client';

import { useEffect, useRef } from 'react';

const TONES = {
  indigo: { wood: ['#0b2450', '#456da8', '#e6ecf2'], petal: ['#16376f', '#6d8fc4', '#e9eef4'] },
  plum: { wood: ['#2a1712', '#7d5546', '#e9d2c0'], petal: ['#a82a50', '#ea8ba6', '#fdeaee'] },
  ink: { wood: ['#17181b', '#6b6d73', '#ececea'], petal: ['#3a3c42', '#9a9ca3', '#f4f3f0'] },
  gold: { wood: ['#33210c', '#94692c', '#f3dfae'], petal: ['#b0670c', '#efb443', '#fdf1cf'] },
};
export const tones = Object.keys(TONES);

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hash = (n) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
const noise = (x, lane = 0) => {
  const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f);
  return hash(i + lane * 57.3) * (1 - s) + hash(i + 1 + lane * 57.3) * s;
};
const weave = (x, y) => {
  const i = Math.floor(y), f = y - i, s = f * f * (3 - 2 * f);
  return noise(x, i) * (1 - s) + noise(x, i + 1) * s;
};
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const ramp = ([a, b, c]) => {
  const stops = [hex(a), hex(b), hex(c)];
  return (t) => {
    const k = clamp(t) * 2, i = Math.min(1, Math.floor(k));
    return `rgb(${stops[i].map((v, n) => Math.round(v + (stops[i + 1][n] - v) * (k - i))).join(' ')})`;
  };
};

function plant(seed) {
  const rnd = random(seed * 7919 + 13), between = (a, b) => a + rnd() * (b - a);
  const limbs = [], buds = [], blooms = [], STEP = 3, SPEED = 520;

  const limb = (x, y, angle, length, from, to, bend, wobble, born, depth) => {
    const lane = rnd() * 900, points = [], n = Math.max(3, Math.round(length / STEP));
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = angle + bend * t + (noise(i * STEP * (depth ? 0.035 : 0.013), lane) - 0.5) * wobble * Math.min(1, i / 30);
      const knots = 1 + (noise(i * STEP * 0.05, lane + 3) - 0.5) * (depth ? 0.3 : 0.34);
      points.push({ x, y, a, w: (to + (from - to) * (1 - t) ** 1.25) * knots });
      x += Math.cos(a) * STEP;
      y += Math.sin(a) * STEP;
    }
    const made = { points, born, depth, lane, time: length / (depth ? SPEED * 0.42 : SPEED) };
    limbs.push(made);
    return made;
  };
  const at = (l, t) => ({ ...l.points[Math.round(t * (l.points.length - 1))], when: l.born + l.time * t });
  const bud = (p, r) => buds.push({ x: p.x + Math.cos(p.a) * r * 0.8, y: p.y + Math.sin(p.a) * r * 0.8, a: p.a, r, born: p.when });
  const bloom = (x, y, r, born) => {
    if (blooms.some((b) => Math.hypot(b.x - x, b.y - y) < (b.r + r) * 0.86)) return false;
    return blooms.push({ x, y, r, born, turn: rnd() * 6.28, dark: rnd() < 0.42, lean: between(0.8, 1), tilt: rnd() * 3.14, seed: rnd() * 900 });
  };

  const stem = limb(-48, 30, between(-0.72, -0.5), between(900, 1000), 38, 2.8, between(1.5, 1.8), 1.7, 0, 0);
  let side = rnd() < 0.5 ? 1 : -1;
  for (let t = between(0.09, 0.12); t < 0.97; t += between(0.045, 0.07)) {
    const p = at(stem, t), reach = (between(62, 150) + p.w) * (1 - t * 0.4);
    const arm = limb(p.x, p.y, p.a + side * between(0.55, 1.05), reach, clamp(p.w * 0.42, 2.6, 8.5), 1.5, -side * between(0.1, 0.7), 1.3, p.when, 1);
    for (let k = between(0.3, 0.45), s = side; k < 0.92; k += between(0.2, 0.34), s = -s) {
      const q = at(arm, k), twig = limb(q.x, q.y, q.a + s * between(0.55, 0.95), between(12, 32), 2.1, 1.3, 0, 0.5, q.when, 2);
      bud(at(twig, 1), between(6, 11));
    }
    bud(at(arm, 1), between(4.5, 8));
    if (rnd() < 0.55) {
      const r = between(27, 38), gap = (k) => { const q = at(arm, k); return Math.hypot(q.x - p.x, q.y - p.y) - p.w; };
      let k = between(0.3, 0.7);
      while (k > 0 && gap(k) > r * 0.75 && gap(k) < r * 1.4) k -= 0.04;
      const q = at(arm, Math.max(k, 0));
      bloom(q.x, q.y, r, q.when + between(0.35, 0.9));
    }
    if (rnd() < 0.42) bloom(p.x + between(-12, 12), p.y + between(-1, 0.4) * p.w, between(33, 47), p.when + between(0.5, 1.1));
    side = -side;
  }
  bud(at(stem, 1), 5);

  const all = [...limbs.flatMap((l) => l.points.map((p) => [p.x, p.y, p.w])), ...buds.map((b) => [b.x, b.y, b.r]), ...blooms.map((b) => [b.x, b.y, b.r * 1.1])];
  const box = { right: Math.max(...all.map(([x, , r]) => x + r)), top: Math.min(...all.map(([, y, r]) => y - r)), bottom: Math.max(...all.map(([, y, r]) => y + r)) };
  const time = Math.max(...limbs.map((l) => l.born + l.time), ...buds.map((b) => b.born + 0.5), ...blooms.map((b) => b.born + 1.3));
  return { limbs, buds, blooms, box, time };
}

function bark(g, limb, from, to, color) {
  const { points, lane, depth, skip = 0 } = limb, last = points.length - 1;
  const edge = (o, v) => [o.x - Math.sin(o.a) * o.w * v, o.y + Math.cos(o.a) * o.w * v];
  const base = (p, q) => {
    g.fillStyle = color(0.03);
    g.beginPath();
    [edge(p, -1), edge(q, -1), edge(q, 1), edge(p, 1)].forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.fill();
  };
  if (!from) base(points[0], points[1]);
  for (let i = from; i < to; i++) {
    const p = points[i], q = points[i + 1], strands = Math.max(4, Math.round(p.w * 1.05));
    if (i + 2 <= last) base(q, points[i + 2]);
    g.lineWidth = (p.w * 2.3) / strands;
    for (let k = 0; k < strands; k++) {
      const v = ((k + 0.5) / strands) * 2 - 1, twist = v * 4.2 + noise((i + skip) * 0.022, lane + 7) * 3.4;
      const round = 1 - Math.min(1, Math.abs(v + 0.18) / 1.02) ** 1.7;
      const fibre = weave((i + skip) * 0.055, lane + twist * 2.6) - 0.5, patch = weave((i + skip) * 0.03, lane + 300 + twist * 0.7) - 0.5;
      const t = round * (depth ? 0.55 : 0.66) + (fibre * 0.62 + patch * 0.7) * clamp(round * 1.7, 0.16);
      g.strokeStyle = color(t);
      const [x, y] = edge(p, v * 0.95), [u, w] = edge(q, v * 0.95);
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u + (u - x) * 0.35, w + (w - y) * 0.35);
      g.stroke();
    }
  }
}

function drawBud(g, b, k, color) {
  g.save();
  g.translate(b.x, b.y);
  g.rotate(b.a);
  g.scale(k, k);
  const shine = g.createRadialGradient(b.r * 0.15, -b.r * 0.3, 0, 0, 0, b.r * 1.08);
  [[0, 1], [0.35, 0.8], [0.8, 0.38], [1, 0.12]].forEach(([at, t]) => shine.addColorStop(at, color(t)));
  g.fillStyle = shine;
  g.beginPath();
  g.ellipse(0, 0, b.r * 1.04, b.r * 0.94, 0, 0, 6.3);
  g.fill();
  g.strokeStyle = color(0.2);
  g.lineWidth = 0.6;
  for (const bow of [-0.55, 0.1, 0.6]) {
    g.beginPath();
    g.moveTo(-b.r * 0.9, 0);
    g.quadraticCurveTo(0, b.r * bow * 1.5, b.r * 0.72, b.r * bow * 0.35);
    g.globalAlpha = 0.4;
    g.stroke();
  }
  g.globalAlpha = 1;
  g.fillStyle = color(0.06);
  g.beginPath();
  g.ellipse(-b.r * 0.86, 0, b.r * 0.32, b.r * 0.5, 0, 0, 6.3);
  g.fill();
  g.restore();
}

function petal(b, scale, color) {
  const size = b.r * 1.3, c = document.createElement('canvas');
  c.width = c.height = Math.ceil(size * scale);
  const g = c.getContext('2d');
  g.scale(scale, scale);
  g.translate(size / 2, size - 1);
  const long = b.r, wide = b.r * 0.485, shape = new Path2D();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-wide * 0.5, -long * 0.16, -wide * 1.3, -long * 0.5, -wide * 0.86, -long * 0.82);
  shape.bezierCurveTo(-wide * 0.6, -long * 1.04, -wide * 0.2, -long * 1.03, wide * 0.04, -long * 0.96);
  shape.bezierCurveTo(wide * 0.3, -long * 1.05, wide * 0.72, -long * 0.98, wide * 0.92, -long * 0.76);
  shape.bezierCurveTo(wide * 1.26, -long * 0.46, wide * 0.5, -long * 0.16, 0, 0);
  const wash = g.createRadialGradient(0, 0, long * 0.05, 0, -long * 0.1, long);
  (b.dark ? [[0, 0], [0.45, 0.12], [0.8, 0.32], [1, 0.52]] : [[0, 0.22], [0.3, 0.55], [0.7, 0.84], [1, 1]]).forEach(([at, t]) => wash.addColorStop(at, color(t)));
  g.fillStyle = wash;
  g.fill(shape);
  g.save();
  g.clip(shape);
  for (let i = 0; i < 7; i++) {
    const x = (hash(b.seed + i) - 0.5) * wide * 1.9, y = -long * (0.3 + hash(b.seed + i + 9) * 0.65), r = long * (0.16 + hash(b.seed + i + 20) * 0.24);
    const blot = g.createRadialGradient(x, y, 0, x, y, r), t = b.dark ? (i % 2 ? 0.04 : 0.52) : i % 2 ? 0.46 : 1;
    blot.addColorStop(0, color(t));
    blot.addColorStop(1, color(t).replace(')', ' / 0)'));
    g.globalAlpha = 0.42;
    g.fillStyle = blot;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.strokeStyle = color(b.dark ? 0.72 : 0.3);
  for (let i = -5; i <= 5; i++) {
    g.globalAlpha = 0.13 + hash(b.seed + i * 3) * 0.2;
    g.lineWidth = 0.55;
    g.beginPath();
    g.moveTo(0, -long * 0.08);
    g.quadraticCurveTo(i * wide * 0.17, -long * 0.45, i * wide * 0.19, -long * (0.96 - Math.abs(i) * 0.035));
    g.stroke();
  }
  g.restore();
  g.globalAlpha = 0.85;
  g.lineWidth = 0.9;
  g.strokeStyle = color(b.dark ? 0.78 : 0.3);
  g.stroke(shape);
  return c;
}

const spring = (t) => (t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(5.5 * t));

function drawBloom(g, b, age, color) {
  if (age <= 0) return;
  g.save();
  g.translate(b.x, b.y);
  g.rotate(b.tilt);
  g.scale(1, b.lean);
  g.rotate(b.turn - b.tilt);
  const size = b.r * 1.3;
  for (const i of [0, 2, 4, 1, 3]) {
    const k = spring(clamp((age - i * 0.07) / 0.85));
    if (k <= 0) continue;
    g.save();
    g.rotate((i * Math.PI * 2) / 5 + (1 - k) * 0.7);
    g.scale(k * (i % 2 ? -1 : 1), k);
    g.drawImage(b.sprite, -size / 2, -(size - 1), size, size);
    g.restore();
  }
  const open = clamp((age - 0.55) / 0.5);
  if (open) {
    g.strokeStyle = g.fillStyle = color(b.dark ? 1 : 0.04);
    g.lineWidth = 0.8;
    for (let i = 0; i < 13; i++) {
      const a = (i / 13) * 6.283 + hash(b.seed + i) * 0.3, r = b.r * (0.3 + hash(b.seed + i + 5) * 0.24) * open;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      g.stroke();
      g.beginPath();
      g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.35 * open, 0, 6.3);
      g.fill();
    }
    g.beginPath();
    g.arc(0, 0, b.r * 0.085 * open, 0, 6.3);
    g.fill();
  }
  g.restore();
}

export default function Branch({ seed = 1, tone = 'indigo', time = 4.5, flip = false, className, style }) {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current, layers = [...el.children].map((c) => c.getContext('2d'));
    const tree = plant(seed), { wood, petal: petals } = TONES[tone] ?? TONES.indigo, timber = ramp(wood), blush = ramp(petals);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, start = 0, now = calm ? tree.time : 0, width = 0, height = 0;

    const paint = () => {
      const [back, front, flowers] = layers;
      tree.limbs.forEach((l) => {
        const last = l.points.length - 1, reach = Math.floor(clamp((now - l.born) / l.time) * last);
        if (reach > l.drawn) bark(l.depth ? back : front, l, l.drawn, reach, timber);
        l.drawn = Math.max(l.drawn, reach);
      });
      flowers.clearRect(0, tree.box.top - 20, tree.box.right + 40, tree.box.bottom - tree.box.top + 40);
      tree.limbs.forEach((l) => {
        if (!l.drawn || l.drawn >= l.points.length - 1) return;
        const tip = l.points.slice(l.drawn, l.drawn + 2 + Math.round(l.points[l.drawn].w * 1.1)), n = tip.length - 1;
        bark(flowers, { ...l, skip: l.drawn, points: tip.map((p, i) => ({ ...p, w: p.w * Math.sqrt(1 - i / n) })) }, 0, n, timber);
      });
      tree.buds.forEach((b) => now > b.born && drawBud(flowers, b, spring(clamp((now - b.born) / 0.5)), blush));
      tree.blooms.forEach((b) => drawBloom(flowers, b, now - b.born, blush));
    };
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h || (w === width && h === height)) return;
      width = w;
      height = h;
      const dpr = Math.min(devicePixelRatio || 1, 2), { right, top, bottom } = tree.box;
      const scale = Math.min((w * 0.97) / right, (h * 0.96) / (bottom - top)) * dpr;
      const drop = (h * dpr - (bottom - top) * scale) / 2 - top * scale;
      layers.forEach((g) => {
        g.canvas.width = w * dpr;
        g.canvas.height = h * dpr;
        g.setTransform(scale, 0, 0, scale, 0, drop);
      });
      tree.limbs.forEach((l) => { l.drawn = 0; });
      tree.blooms.forEach((b) => { b.sprite = petal(b, scale, blush); });
      paint();
    };
    const tick = (t) => {
      start ||= t;
      now = Math.min(((t - start) / (time * 1000)) * tree.time, tree.time);
      paint();
      if (now < tree.time) frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(fit);
    size.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (!calm) frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, [seed, tone, time]);

  const layer = { position: 'absolute', inset: 0, width: '100%', height: '100%' };
  return (
    <div ref={box} aria-hidden="true" className={className} style={{ position: 'relative', aspectRatio: '3 / 2', transform: flip ? 'scaleX(-1)' : undefined, ...style }}>
      <canvas style={layer} /><canvas style={layer} /><canvas style={layer} />
    </div>
  );
}
