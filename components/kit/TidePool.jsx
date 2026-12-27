'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { CREATURES, SHEET } from './creatures.js';
import './tide-pool.css';

const W = 700, TOP = 20, DAY = 864e5, LEVELS = [1, 2, 3, 4];
const time = (d) => Date.parse(`${d}T00:00:00Z`);
const say = (t, o) => new Date(t).toLocaleDateString('en', { timeZone: 'UTC', ...o });
const f = (n) => +n.toFixed(1);
const EMPTY = Array.from({ length: 371 }, (_, i) => ({ date: new Date(Date.UTC(2023, 0, 1 + i)).toISOString().slice(0, 10), count: 0 }));

function highlights(days) {
  const finds = {}, months = {};
  let run = 0, long = 0, end;
  days.forEach((d) => {
    run = d.count ? run + 1 : 0;
    if (run > long) [long, end] = [run, d.date];
    const m = d.date.slice(0, 7);
    if (d.count > (months[m]?.count ?? 0)) months[m] = d;
  });
  Object.values(months).forEach((d, i) => { finds[d.date] = { text: `Best day in ${say(time(d.date), { month: 'long' })}`, creature: CREATURES[i % 6], label: 'Best day of a month' }; });
  if (long > 2) finds[end] = { text: `${long} days in a row`, creature: 'turtle', label: 'Longest streak' };
  return finds;
}

function useYear(user, given) {
  const [year, setYear] = useState({});
  useEffect(() => {
    if (given || !user) return;
    const stop = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status === 404 ? `GitHub has no user called ${user}` : 'GitHub’s numbers aren’t loading right now'))))
      .then((d) => setYear({ user, days: d.contributions }))
      .catch((e) => e.name !== 'AbortError' && setYear({ user, error: e instanceof TypeError ? 'GitHub’s numbers aren’t loading right now' : e.message }));
    return () => stop.abort();
  }, [user, given]);
  if (given) return { days: given };
  return year.user === user ? year : {};
}

function Creature({ id, name, x, y, size }) {
  const i = CREATURES.indexOf(name);
  return (
    <svg x={f(x - size / 2)} y={f(y - size / 2)} width={size} height={size} viewBox={`${(i % 4) * 96} ${Math.floor(i / 4) * 96} 96 96`}>
      <use href={`#${id}sea`} />
    </svg>
  );
}

function Bead({ id, level, x, y, r }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={`url(#${id}${level})`} />
      <ellipse cx={x - r * 0.18} cy={y - r * 0.52} rx={r * 0.52} ry={r * 0.27} fill="#fff" opacity={level > 2 ? 0.5 : 0.22} />
    </>
  );
}

export default function TidePool({ user, days: given, finds, unit = 'contribution', note, children, className }) {
  const id = useId().replace(/\W/g, ''), chart = useRef(null);
  const [spot, setSpot] = useState(null);
  const { days = EMPTY, error } = useYear(user, given);
  const many = (n) => `${n.toLocaleString('en')} ${unit}${n === 1 ? '' : 's'}`;

  const first = time(days[0].date), last = time(days[days.length - 1].date);
  const zero = first - new Date(first).getUTCDay() * DAY, cols = Math.floor((last - zero) / DAY / 7) + 1, step = W / cols;
  const busy = days.map((d) => d.count).filter(Boolean).sort((a, b) => a - b);
  const marks = [0.3, 0.6, 0.85].map((q) => busy[Math.floor(q * busy.length)]);
  const best = days.reduce((a, b) => (b.count > a.count ? b : a));
  const special = { ...(finds ?? highlights(days)), ...(best.count && { [best.date]: { text: 'Busiest day', creature: 'pearl', label: 'Busiest day' } }) };
  const labels = {};
  const pool = days.map(({ date, count }, i) => {
    const t = time(date), n = Math.round((t - zero) / DAY), found = special[date];
    const find = typeof found === 'string' ? { text: found, creature: CREATURES[i % 6] } : found;
    if (find?.label) labels[find.label] ??= find.creature;
    return { t, count, find, x: f((Math.floor(n / 7) + 0.5) * step), y: f(TOP + ((n % 7) + 0.5) * step), level: count && 1 + marks.filter((m) => count > m).length };
  });
  const over = busy.length > 0 && pool.find((d) => d.t === spot);
  const total = many(days.reduce((n, d) => n + d.count, 0));

  const months = [];
  for (let c = 0; days !== EMPTY && c < cols - 1; c++) {
    const name = say(zero + c * 7 * DAY, { month: 'short' });
    if (name !== months[months.length - 1]?.name) months.push({ name, x: f(c * step) });
  }
  if (months[1]?.x - months[0]?.x < 26) months.shift();

  const point = (e) => {
    const r = chart.current.getBoundingClientRect(), k = W / r.width;
    const col = Math.max(0, Math.min(cols - 1, Math.floor(((e.clientX - r.left) * k) / step))), row = Math.max(0, Math.min(6, Math.floor(((e.clientY - r.top) * k - TOP) / step)));
    setSpot(Math.max(first, Math.min(last, zero + (col * 7 + row) * DAY)));
  };

  return (
    <figure className={`tide-pool ${className ?? ''}`}>
      <figcaption>
        {children}
        <span className="tide-note" aria-live="polite">
          {error ?? (over ? <>{over.find && <b>{over.find.text}, </b>}{many(over.count)}, {say(over.t, { month: 'short', day: 'numeric' })}</> : note ?? (days === EMPTY ? 'Filling the pool…' : `${total}${user ? ' in the last year' : ''}`))}
        </span>
      </figcaption>
      <div className="tide-year">
        <svg ref={chart} viewBox={`0 0 ${W} ${f(TOP + step * 7)}`} onPointerMove={point} onPointerDown={point} onPointerLeave={(e) => e.pointerType === 'mouse' && setSpot(null)} role="img" aria-label={`${total}. One glass bead for each day with its count, brighter on busier days.`}>
          <defs>
            <image id={`${id}sea`} href={SHEET} width="384" height="192" />
            {LEVELS.map((n) => <radialGradient key={n} id={`${id}${n}`} cx=".5" cy="1" r=".95"><stop className={`tide-glow-${n}`} /><stop offset="1" className={`tide-bead-${n}`} /></radialGradient>)}
          </defs>
          {months.map((m) => <text key={m.x} x={m.x} y="9">{m.name}</text>)}
          <g key={`${user}${first}${total}`} className="tide-in">
            {pool.map(({ t, x, y, level, count, find }, i) => {
              if (find) return <Creature key={i} id={id} name={find.creature} x={x} y={y} size={f(step * 1.04)} />;
              if (!level) return <circle key={i} cx={x} cy={y} r={f(step * 0.44)} className="tide-dry" />;
              return <g key={i}><Bead id={id} level={level} x={x} y={y} r={f(step * 0.46)} /><text x={x} y={f(y + 2.2)} className={`tide-n tide-n-${level}`} style={{ fontSize: count > 99 ? 4.8 : 6.4 }}>{count}</text></g>;
            })}
          </g>
        </svg>
      </div>
      {busy.length > 0 && (
        <div className="tide-key">
          <span>Less {LEVELS.map((n) => <svg key={n} width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><Bead id={id} level={n} x={6.5} y={6.5} r={6} /></svg>)} More</span>
          {Object.entries(labels).map(([label, name]) => <span key={label}><svg width="19" height="19" viewBox="0 0 19 19" aria-hidden="true"><Creature id={id} name={name} x={9.5} y={9.5} size={19} /></svg>{label}</span>)}
        </div>
      )}
    </figure>
  );
}
