'use client';

import { useRef, useState } from 'react';
import Glass from './Glass';

const W = 700, H = 282, PAD = 11, SKY = 58, SHORE = 170, SEA = 186, R = 5.1, DAY = 864e5;
const LIT = [0, 0.3, 0.52, 0.76, 1];
const time = (d) => Date.parse(`${d}T00:00:00Z`);
const say = (t, o) => new Date(t).toLocaleDateString('en', { timeZone: 'UTC', ...o });
const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;
const swell = (x) => SHORE + Math.sin(x / 31) * 2.4 + Math.sin(x / 83) * 3;
const shore = `${Array.from({ length: 101 }, (_, i) => `${i ? 'L' : 'M'}${i * 7} ${swell(i * 7).toFixed(1)}`).join('')}`;
const out = { target: '_blank', rel: 'noopener noreferrer' };

const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
const moon = (x, y, lit) => (lit === 1 ? disc(x, y, R) : `M${x} ${y - R}A${R} ${R} 0 0 1 ${x} ${y + R}A${(Math.abs(1 - 2 * lit) * R).toFixed(2)} ${R} 0 0 ${lit > 0.5 ? 1 : 0} ${x} ${y - R}z`);
const glint = (x, y, level) => { const a = 2.4 + level * 0.75, b = 0.7 + level * 0.62; return `M${x - a} ${y}Q${x} ${y - 2 * b} ${x + a} ${y}Q${x} ${y + 2 * b} ${x - a} ${y}z`; };

export default function Tide({ commits, solves, solved }) {
  const chart = useRef(null);
  const [spot, setSpot] = useState(null);

  const first = time(commits[0].date), last = time(commits.at(-1).date);
  const zero = first - new Date(first).getUTCDay() * DAY, cols = Math.floor((last - zero) / DAY / 7) + 1;
  const step = (W - PAD * 2) / cols;
  const place = (t, top) => { const n = Math.round((t - zero) / DAY); return [+(PAD + (Math.floor(n / 7) + 0.5) * step).toFixed(1), +(top + ((n % 7) + 0.5) * step).toFixed(1)]; };
  const busy = commits.map((d) => d.count).filter(Boolean).sort((a, b) => a - b);
  const marks = [0.3, 0.6, 0.85].map((q) => busy[Math.floor(q * busy.length)]);
  const sky = new Map(commits.map((d) => [time(d.date), { ...d, level: d.count && 1 + marks.filter((m) => d.count > m).length }]));
  const sea = new Map((solves ?? []).filter((d) => time(d.date) >= first && time(d.date) <= last).map((d) => [time(d.date), d]));
  const draw = (days, top, shape) => LIT.map((_, level) => [...days].filter(([, d]) => d.level === level).map(([t]) => shape(...place(t, top), level)).join(''));
  const moons = draw(sky, SKY, (x, y, level) => (level ? moon(x, y, LIT[level]) : ''));
  const dark = draw(new Map([...sky].map(([t, d]) => [t, { ...d, level: 0 }])), SKY, (x, y) => disc(x, y, R))[0];
  const glints = draw(sea, SEA, (x, y, level) => (level ? glint(x, y, level) : disc(x, y, 1.1)));

  const months = [];
  for (let c = 0; c < cols - 1; c++) {
    const t = zero + c * 7 * DAY, name = say(t, { month: 'short' });
    if (name !== months.at(-1)?.name) months.push({ name, x: PAD + c * step });
  }
  if (months[1]?.x - months[0].x < 26) months.shift();

  const at = spot ?? last, [x, y] = place(at, SKY), [, deep] = place(at, SEA);
  const year = many(commits.reduce((n, d) => n + d.count, 0), 'contribution');
  const sail = (e) => {
    const r = chart.current.getBoundingClientRect(), k = W / r.width;
    const px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k, top = py < SHORE ? SKY : SEA;
    const col = Math.max(0, Math.min(cols - 1, Math.floor((px - PAD) / step))), row = Math.max(0, Math.min(6, Math.floor((py - top) / step)));
    setSpot(Math.max(first, Math.min(last, zero + (col * 7 + row) * DAY)));
  };

  return (
    <figure className="tide">
      <div className="tide-view">
        <svg ref={chart} viewBox={`0 0 ${W} ${H}`} onPointerMove={sail} onPointerDown={sail} onPointerLeave={() => setSpot(null)} role="img" aria-label={`Two heatmaps of my last year. In the sky, a moon for every day on GitHub, fuller on busier days, ${year} in all. On the water, a glint for every day on LeetCode, ${solved ?? 0} problems solved.`}>
          <defs><clipPath id="tide-sea"><path d={`${shore}V${H}H0z`} /></clipPath></defs>
          {months.map((m) => <text key={m.x} x={m.x} y={SKY - 7} className="tide-month">{m.name}</text>)}
          <path d={dark} className="tide-dark" />
          {moons.map((d, level) => d && <path key={level} d={d} className={`tide-moon is-${level}`} />)}
          <g className="tide-boat" style={{ transform: `translate(${Math.max(20, Math.min(W - 20, x))}px, ${swell(x) + 3}px)` }}>
            <g className="tide-bob"><path d="M0-23 9-7H-9z" fill="#f7f4ea" /><path d="M0-23 9-7H0z" fill="#c9d3e8" /><path d="M-17-9-9 2H9L17-9 0-6z" fill="#fffdf6" /><path d="M0-6 17-9 9 2H0z" fill="#b4c1dd" /></g>
          </g>
          <g clipPath="url(#tide-sea)"><image href="/art/sea.webp" x="0" y={SHORE - 8} width={W} height="210" preserveAspectRatio="none" /><rect y={SHORE - 8} width={W} height={H} className="tide-deep" /></g>
          <path d={shore} className="tide-foam is-soft" /><path d={shore} className="tide-foam" />
          {glints.map((d, level) => d && <path key={level} d={d} className={`tide-glint is-${level}`} />)}
          {spot !== null && <><circle cx={x} cy={y} r={R + 2} className="tide-ring" /><circle cx={x} cy={deep} r={R + 2} className="tide-ring" /></>}
        </svg>
      </div>
      <p className="tide-log" aria-hidden="true">
        <b>{say(at, { weekday: 'short', month: 'short', day: 'numeric' })}</b> {many(sky.get(at)?.count ?? 0, 'contribution')}{sea.get(at)?.count > 0 && `, ${many(sea.get(at).count, 'LeetCode submission')}`}
      </p>
      <figcaption>
        <span><Glass name="github" size={18} /> The moons are my <a href="https://github.com/ManasDasri" {...out}>GitHub</a> days, {year}.</span>
        {sea.size > 0 && <span><Glass name="leetcode" size={18} /> The gold is <a href="https://leetcode.com/u/ManasDasari/" {...out}>LeetCode</a>, {solved} problems solved.</span>}
      </figcaption>
    </figure>
  );
}
