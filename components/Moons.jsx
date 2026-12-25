'use client';

import { useRef, useState } from 'react';
import Glass from './Glass';

const W = 700, TOP = 20, R = 4.6, DAY = 864e5;
const LIT = [0, 0.27, 0.5, 0.75, 1];
const time = (d) => Date.parse(`${d}T00:00:00Z`);
const say = (t, o) => new Date(t).toLocaleDateString('en', { timeZone: 'UTC', ...o });
const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;
const moon = (x, y, lit) => (lit === 1 ? disc(x, y, R) : `M${x} ${y - R}A${R} ${R} 0 0 1 ${x} ${y + R}A${(Math.abs(1 - 2 * lit) * R).toFixed(2)} ${R} 0 0 ${lit > 0.5 ? 1 : 0} ${x} ${y - R}z`);

export default function Moons({ years }) {
  const chart = useRef(null);
  const [tab, setTab] = useState(0);
  const [spot, setSpot] = useState(null);
  const { days, unit, note, href } = years[tab];

  const first = time(days[0].date), last = time(days.at(-1).date);
  const zero = first - new Date(first).getUTCDay() * DAY, cols = Math.floor((last - zero) / DAY / 7) + 1, step = W / cols;
  const place = (t) => { const n = Math.round((t - zero) / DAY); return [+((Math.floor(n / 7) + 0.5) * step).toFixed(1), +(TOP + ((n % 7) + 0.5) * step).toFixed(1)]; };
  const counts = new Map(days.map((d) => [time(d.date), d.count]));
  const busy = [...counts.values()].filter(Boolean).sort((a, b) => a - b);
  const marks = [0.3, 0.6, 0.85].map((q) => busy[Math.floor(q * busy.length)]);
  let quiet = '', lit = '';
  counts.forEach((n, t) => {
    const [x, y] = place(t);
    if (n) lit += moon(x, y, LIT[1 + marks.filter((m) => n > m).length]);
    else quiet += disc(x, y, 1.1);
  });

  const months = [];
  for (let c = 0; c < cols - 1; c++) {
    const name = say(zero + c * 7 * DAY, { month: 'short' });
    if (name !== months.at(-1)?.name) months.push({ name, x: c * step });
  }
  if (months[1]?.x - months[0].x < 26) months.shift();

  const point = (e) => {
    const r = chart.current.getBoundingClientRect(), k = W / r.width;
    const col = Math.max(0, Math.min(cols - 1, Math.floor(((e.clientX - r.left) * k) / step))), row = Math.max(0, Math.min(6, Math.floor(((e.clientY - r.top) * k - TOP) / step)));
    setSpot(Math.max(first, Math.min(last, zero + (col * 7 + row) * DAY)));
  };
  const ring = spot === null ? null : place(spot);

  return (
    <figure className="moons">
      <figcaption>
        {years.map((y, i) => <button key={y.name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}><Glass name={y.icon} size={17} />{y.name}</button>)}
        {spot === null
          ? <a href={href} target="_blank" rel="noopener noreferrer">{note}</a>
          : <span>{many(counts.get(spot) ?? 0, unit)}, {say(spot, { weekday: 'short', month: 'short', day: 'numeric' })}</span>}
      </figcaption>
      <div className="moons-year">
        <svg ref={chart} viewBox={`0 0 ${W} ${(TOP + step * 7).toFixed(1)}`} onPointerMove={point} onPointerDown={point} onPointerLeave={() => setSpot(null)} role="img" aria-label={`${years[tab].name}, ${note}. One moon for each day, fuller on busier days.`}>
          {months.map((m) => <text key={m.x} x={m.x} y="9">{m.name}</text>)}
          <g key={tab}><path d={quiet} className="moons-quiet" /><path d={lit} /></g>
          {ring && <circle cx={ring[0]} cy={ring[1]} r={R + 1.5} />}
        </svg>
      </div>
      {years.map((y, i) => (
        <ul key={y.name} hidden={i !== tab} className="moons-badges" aria-label={`${y.name} badges`}>
          {y.badges.map((b) => <li key={b.id}><a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.name} data-tip={b.name}><img src={`/badges/${b.id}.webp`} width="44" height="44" alt="" /></a></li>)}
        </ul>
      ))}
    </figure>
  );
}
