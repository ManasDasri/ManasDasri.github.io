'use client';

import { useRef, useState } from 'react';
import Glass from './Glass';

const W = 700, TOP = 20, DAY = 864e5, LEVELS = [1, 2, 3, 4];
const SHORE = 6, TURTLE = 6, PEARL = 7;
const time = (d) => Date.parse(`${d}T00:00:00Z`);
const say = (t, o) => new Date(t).toLocaleDateString('en', { timeZone: 'UTC', ...o });
const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;
const f = (n) => +n.toFixed(1);

function Creature({ i, x, y, size }) {
  return (
    <svg x={f(x - size / 2)} y={f(y - size / 2)} width={size} height={size} viewBox={`${(i % 4) * 96} ${Math.floor(i / 4) * 96} 96 96`}>
      <image href="/art/pool.webp" width="384" height="192" />
    </svg>
  );
}

function Bead({ level, x, y, r }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={`url(#bead-${level})`} />
      <ellipse cx={x - r * 0.18} cy={y - r * 0.52} rx={r * 0.52} ry={r * 0.27} fill="#fff" opacity={level > 2 ? 0.5 : 0.22} />
    </>
  );
}

export default function TidePool({ years }) {
  const chart = useRef(null);
  const [tab, setTab] = useState(0);
  const [spot, setSpot] = useState(null);
  const { days, unit, note, href, finds = {} } = years[tab];

  const first = time(days[0].date), last = time(days.at(-1).date);
  const zero = first - new Date(first).getUTCDay() * DAY, cols = Math.floor((last - zero) / DAY / 7) + 1, step = W / cols;
  const busy = days.map((d) => d.count).filter(Boolean).sort((a, b) => a - b);
  const marks = [0.3, 0.6, 0.85].map((q) => busy[Math.floor(q * busy.length)]);
  const best = days.reduce((a, b) => (b.count > a.count ? b : a));
  let started = 0;
  const pool = days.map(({ date, count }) => {
    const t = time(date), n = Math.round((t - zero) / DAY);
    const find = date === best.date && count ? { kind: 'best', text: 'Busiest day' } : finds[date];
    return {
      t, count, find,
      x: f((Math.floor(n / 7) + 0.5) * step), y: f(TOP + ((n % 7) + 0.5) * step),
      level: count && 1 + marks.filter((m) => count > m).length,
      creature: find && (find.kind === 'best' ? PEARL : find.kind === 'merge' ? TURTLE : started++ % SHORE),
    };
  });
  const over = pool.find((d) => d.t === spot);
  const kinds = new Set(pool.map((d) => d.find?.kind));

  const months = [];
  for (let c = 0; c < cols - 1; c++) {
    const name = say(zero + c * 7 * DAY, { month: 'short' });
    if (name !== months.at(-1)?.name) months.push({ name, x: f(c * step) });
  }
  if (months[1]?.x - months[0].x < 26) months.shift();

  const point = (e) => {
    const r = chart.current.getBoundingClientRect(), k = W / r.width;
    const col = Math.max(0, Math.min(cols - 1, Math.floor(((e.clientX - r.left) * k) / step))), row = Math.max(0, Math.min(6, Math.floor(((e.clientY - r.top) * k - TOP) / step)));
    setSpot(Math.max(first, Math.min(last, zero + (col * 7 + row) * DAY)));
  };

  return (
    <figure className="pool">
      <figcaption>
        {years.map((y, i) => <button key={y.name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}><Glass name={y.icon} size={17} />{y.name}</button>)}
        {over
          ? <span>{over.find && <b>{over.find.text}, </b>}{many(over.count, unit)}, {say(over.t, { month: 'short', day: 'numeric' })}</span>
          : <a href={href} target="_blank" rel="noopener noreferrer">{note}</a>}
      </figcaption>
      <div className="pool-year">
        <svg ref={chart} viewBox={`0 0 ${W} ${f(TOP + step * 7)}`} onPointerMove={point} onPointerDown={point} onPointerLeave={() => setSpot(null)} role="img" aria-label={`${years[tab].name}, ${note}. One glass bead for each day with its count, brighter on busier days.`}>
          <defs>
            {LEVELS.map((n) => <radialGradient key={n} id={`bead-${n}`} cx=".5" cy="1" r=".95"><stop className={`bead-glow-${n}`} /><stop offset="1" className={`bead-${n}`} /></radialGradient>)}
          </defs>
          {months.map((m) => <text key={m.x} x={m.x} y="9">{m.name}</text>)}
          <g key={tab} className="pool-tide">
            {pool.map(({ t, x, y, level, count, creature }) => {
              if (creature !== undefined) return <Creature key={t} i={creature} x={x} y={y} size={f(step * 1.04)} />;
              if (!level) return <circle key={t} cx={x} cy={y} r={f(step * 0.44)} className="pool-dry" />;
              return <g key={t}><Bead level={level} x={x} y={y} r={f(step * 0.46)} /><text x={x} y={f(y + 2.2)} className={`pool-n n-${level}`} style={{ fontSize: count > 99 ? 4.8 : 6.4 }}>{count}</text></g>;
            })}
          </g>
        </svg>
      </div>
      <div className="pool-key">
        <span>Less {LEVELS.map((n) => <svg key={n} width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><Bead level={n} x={6.5} y={6.5} r={6} /></svg>)} More</span>
        {[['new', 0, 'New project'], ['merge', TURTLE, 'First merge into a project'], ['best', PEARL, 'Busiest day']].map(([kind, i, text]) => kinds.has(kind) && (
          <span key={kind}><svg width="19" height="19" viewBox="0 0 19 19" aria-hidden="true"><Creature i={i} x={9.5} y={9.5} size={19} /></svg>{text}</span>
        ))}
      </div>
      {years.map((y, i) => (
        <ul key={y.name} hidden={i !== tab} className="pool-badges" aria-label={`${y.name} badges`}>
          {y.badges.map((b) => <li key={b.id}><a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.name} data-tip={b.name}><img src={`/badges/${b.id}.webp`} width="44" height="44" alt="" /></a></li>)}
        </ul>
      ))}
    </figure>
  );
}
