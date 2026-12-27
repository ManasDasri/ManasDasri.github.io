'use client';

import { useEffect, useId, useRef, useState } from 'react';
import './signature.css';

const read = (ink) => ink.split('|').map((s) => {
  const n = s.trim().split(/[ ,]+/).map(Number);
  return Array.from({ length: Math.floor(n.length / 3) }, (_, i) => ({ x: n[i * 3], y: n[i * 3 + 1], t: n[i * 3 + 2] }));
}).filter((s) => s.length);

const curve = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);

function draw(points, weight) {
  if (points.every((p) => Math.hypot(p.x - points[0].x, p.y - points[0].y) < 3)) {
    const { x, y, t } = points[0], r = weight * 0.62;
    return { shape: `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`, spine: `M${x} ${y}h0.1`, from: t, long: 60 };
  }
  const at = (i) => points[Math.min(points.length - 1, Math.max(0, i))], line = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const steps = Math.max(2, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y) / 5)), speed = Math.hypot(c.x - b.x, c.y - b.y) / Math.max(1, c.t - b.t);
    for (let k = 0; k < steps; k++) line.push({ x: curve(a.x, b.x, c.x, d.x, k / steps), y: curve(a.y, b.y, c.y, d.y, k / steps), speed });
  }
  const end = at(points.length - 1);
  line.push({ x: end.x, y: end.y, speed: line[line.length - 1].speed });

  let width = weight * 0.8;
  const left = [], right = [];
  line.forEach((p, i) => {
    const q = line[Math.max(0, i - 1)], r = line[Math.min(line.length - 1, i + 1)], a = Math.atan2(r.y - q.y, r.x - q.x);
    width += (weight * Math.max(0.36, 1.25 - p.speed * 0.42) - width) * 0.14;
    const w = (width / 2) * Math.min(1, 0.55 + i * 0.09, 0.3 + (line.length - 1 - i) * 0.09);
    left.push([p.x + Math.sin(a) * w, p.y - Math.cos(a) * w]);
    right.unshift([p.x - Math.sin(a) * w, p.y + Math.cos(a) * w]);
  });
  const path = (list) => list.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
  return { shape: `M${path([...left, ...right])}Z`, spine: `M${path(line.map((p) => [p.x, p.y]))}`, from: points[0].t, long: Math.max(60, end.t - points[0].t) };
}

export default function Signature({ ink, weight = 9, speed = 1, still = false, box, className, style, ...rest }) {
  const id = useId().replace(/\W/g, ''), svg = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.4 });
    io.observe(svg.current);
    return () => io.disconnect();
  }, []);

  const strokes = read(ink), all = strokes.flat();
  if (!box) {
    const xs = all.map((p) => p.x), ys = all.map((p) => p.y), pad = weight;
    const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad;
    box = all.length ? `${x} ${y} ${Math.max(...xs) + pad - x} ${Math.max(...ys) + pad - y}` : '0 0 1 1';
  }
  return (
    <svg ref={svg} viewBox={box} fill="currentColor" role="img" aria-label="Signature" className={`ink-sign ${className ?? ''}`} style={style} data-still={still || undefined} data-seen={seen || undefined} {...rest}>
      {strokes.map((points, i) => {
        const { shape, spine, from, long } = draw(points, weight);
        if (still) return <path key={i} d={shape} />;
        return (
          <g key={i}>
            <mask id={`${id}${i}`} maskUnits="userSpaceOnUse" x="-9999" y="-9999" width="19998" height="19998">
              <path d={spine} pathLength="1" fill="none" stroke="#fff" strokeWidth={weight * 1.7} strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: `${from / speed}ms`, animationDuration: `${long / speed}ms` }} />
            </mask>
            <path d={shape} mask={`url(#${id}${i})`} />
          </g>
        );
      })}
    </svg>
  );
}
