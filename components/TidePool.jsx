'use client';

import { useState } from 'react';
import Glass from './Glass';
import Pool from './kit/TidePool';
import { CREATURES } from './kit/creatures.js';

const named = (finds, from) => {
  let started = 0;
  return Object.fromEntries(Object.entries(finds).filter(([date]) => date >= from).sort(([a], [b]) => a.localeCompare(b)).map(([date, { kind, text }]) => [date, kind === 'merge'
    ? { text, creature: 'turtle', label: 'First merge into a project' }
    : { text, creature: CREATURES[started++ % 6], label: 'New project' }]));
};

export default function TidePool({ years }) {
  const [tab, setTab] = useState(0);
  const { days, unit, note, href, finds = {} } = years[tab];
  return (
    <div className="pool">
      <Pool key={tab} days={days} unit={unit} finds={named(finds, days[0].date)} note={<a href={href} target="_blank" rel="noopener noreferrer">{note}</a>}>
        {years.map((y, i) => <button key={y.name} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}><Glass name={y.icon} size={17} />{y.name}</button>)}
      </Pool>
      {years.map((y, i) => (
        <ul key={y.name} hidden={i !== tab} className="pool-badges" aria-label={`${y.name} badges`}>
          {y.badges.map((b) => <li key={b.id}><a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.name} data-tip={b.name}><img src={`/badges/${b.id}.webp`} width="44" height="44" alt="" /></a></li>)}
        </ul>
      ))}
    </div>
  );
}
