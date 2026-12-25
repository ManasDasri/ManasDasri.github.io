'use client';

import { useRef, useState } from 'react';
import Glass from './Glass';

const W = 700, H = 250, SEA = 34, SWELL = 92;
const day = (d) => new Date(`${d}T00:00:00Z`);
const nice = (d) => day(d).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;
const scatter = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const out = { target: '_blank', rel: 'noopener noreferrer' };

function level(values) {
  const top = Math.max(...values, 1), last = values.length - 1;
  return (x) => {
    const at = Math.max(0, Math.min(last, (x / W) * last)), i = Math.min(last - 1, Math.floor(at));
    const t = (1 - Math.cos((at - i) * Math.PI)) / 2;
    return H - SEA - Math.sqrt((values[i] * (1 - t) + values[i + 1] * t) / top) * SWELL;
  };
}

const crest = (y) => Array.from({ length: 141 }, (_, i) => `${i ? 'L' : 'M'}${i * 5} ${y(i * 5).toFixed(1)}`).join('');

export default function Tide({ commits, solves, solved }) {
  const box = useRef(null);
  const [x, setX] = useState(null);

  const weeks = [];
  commits.forEach((d, i) => { (weeks[Math.floor(i / 7)] ??= { from: d.date, total: 0 }).total += d.count; });
  const totals = weeks.map((w) => w.total);
  const calm = totals.map((_, i) => { const near = totals.slice(Math.max(0, i - 3), i + 4); return near.reduce((a, b) => a + b, 0) / near.length; });
  const ease = (v) => v.map((n, i) => ((v[i - 1] ?? n) + 2 * n + (v[i + 1] ?? n)) / 4);
  const y = level(ease(ease(totals))), swell = level(calm), line = crest(y);
  const start = day(commits[0].date), span = day(commits.at(-1).date) - start;
  const stars = (solves ?? []).filter((d) => d.count && day(d.date) >= start).map((d) => {
    const sx = 8 + Math.min(1, (day(d.date) - start) / span) * (W - 16), sky = Math.min(y(sx), swell(sx)) - 26, high = sx < 450 ? 64 : 14;
    return { ...d, x: sx, y: high + scatter(day(d.date) / 864e5) * Math.max(10, sky - high), r: 1 + Math.min(4, d.count) * 0.42 };
  });

  const boat = x ?? W - 34, k = Math.round((boat / W) * (weeks.length - 1)), week = weeks[k];
  const until = weeks[k + 1] ? day(weeks[k + 1].from) : Infinity;
  const found = stars.filter((s) => day(s.date) >= day(week.from) && day(s.date) < until);
  const tilt = Math.max(-13, Math.min(13, (Math.atan2(y(boat + 12) - y(boat - 12), 24) * 90) / Math.PI));
  const year = many(commits.reduce((n, d) => n + d.count, 0), 'contribution');

  const sail = (e) => {
    const r = box.current.getBoundingClientRect(), scale = Math.max(r.width / W, r.height / H);
    setX(Math.max(16, Math.min(W - 16, W - (r.right - e.clientX) / scale)));
  };

  return (
    <figure className="tide">
      <div ref={box} className="tide-view" onPointerMove={sail} onPointerDown={sail} onPointerLeave={() => setX(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMax slice" role="img" aria-label={`My last year as a sea at night. The waves are my GitHub weeks, ${year} in all. Each star is a day I submitted on LeetCode, ${solved ?? 0} problems solved.`}>
          <defs>
            <clipPath id="tide-near"><path d={`${line}L${W} ${H}L0 ${H}z`} /></clipPath>
            <clipPath id="tide-far"><path d={`${crest(swell)}L${W} ${H}L0 ${H}z`} /></clipPath>
          </defs>
          {stars.map((s) => <circle key={s.date} cx={s.x} cy={s.y} r={found.includes(s) && x !== null ? s.r + 1.4 : s.r} className="tide-star" style={{ '--d': `${(s.x % 7) * -0.9}s` }} />)}
          <g clipPath="url(#tide-far)" className="tide-far"><image href="/art/sea.webp" x="-60" y={H - 170} width="840" height="252" preserveAspectRatio="none" /></g>
          <g className="tide-boat" style={{ transform: `translate(${boat}px, ${y(boat) + 1}px) rotate(${tilt}deg) scale(1.25)` }}>
            <path d="M0-23 9-7H-9z" fill="#f7f4ea" /><path d="M0-23 9-7H0z" fill="#c9d3e8" /><path d="M-17-9-9 2H9L17-9 0-6z" fill="#fffdf6" /><path d="M0-6 17-9 9 2H0z" fill="#b4c1dd" />
          </g>
          <g clipPath="url(#tide-near)"><image href="/art/sea.webp" x="0" y={H - 150} width={W} height="210" preserveAspectRatio="none" /></g>
          <path d={line} className="tide-foam is-soft" /><path d={line} className="tide-foam" />
        </svg>
      </div>
      <p className="tide-log" aria-hidden="true">
        <b>Week of {nice(week.from)}</b>{many(week.total, 'contribution')}{found.length > 0 && `, ${many(found.length, 'LeetCode day')}`}
      </p>
      <figcaption>
        <span><Glass name="github" size={18} />The waves are my <a href="https://github.com/ManasDasri" {...out}>GitHub</a> year, {year}.</span>
        {stars.length > 0 && <span><Glass name="leetcode" size={18} />Every star is a <a href="https://leetcode.com/u/ManasDasari/" {...out}>LeetCode</a> day, {solved} problems solved.</span>}
      </figcaption>
    </figure>
  );
}
