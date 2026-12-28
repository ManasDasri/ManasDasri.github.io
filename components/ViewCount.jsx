'use client';

import { useEffect, useState } from 'react';

const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;
const share = (n, size) => [Math.floor(n / size), n % size];

const LINES = [
  (n) => { const [teams, left] = share(n, 11); return ['That’s ', many(teams, 'cricket team'), left ? ` with ${left} on the bench.` : '.']; },
  (n) => { const [spiders, left] = share(n, 8); return ['That’s enough legs for ', many(spiders, 'spider'), left ? `, with ${many(left, 'leg')} left over.` : '.']; },
  (n) => { const [minutes, left] = share(n, 60); return ['At one a second, that’s ', many(minutes, 'minute'), left ? ` and ${many(left, 'second')}.` : '.']; },
  (n) => { const [games, left] = share(n, 2); return ['That’s ', many(games, 'chess game'), left ? ', with 1 person watching.' : '.']; },
  (n) => { const [type, max] = n < 65536 ? ['u16', 65535] : ['u32', 4294967295]; return ['That still fits in a ', type, `, with ${(max - n).toLocaleString('en')} to spare.`]; },
  (n) => ['Stacked a metre each, that’s ', `${Math.round(n / 8.28).toLocaleString('en')}%`, ' of the Burj Khalifa.'],
  (n) => ['One byte each, that fits on a floppy disk ', many(Math.floor(1474560 / n), 'time'), '.'],
];

export default function ViewCount() {
  const [count, setCount] = useState(0);
  const [line, setLine] = useState(0);
  useEffect(() => {
    fetch('https://manas049.goatcounter.com/counter/TOTAL.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.count && setCount(+String(d.count).replace(/\D/g, '')))
      .catch(() => {});
  }, []);
  if (!count) return null;
  const [before, fact, after] = LINES[line](count);
  return (
    <div className="tally">
      <button type="button" aria-live="polite" onClick={() => setLine((line + 1) % LINES.length)}>
        <span key={line} className="hi-word">{many(count, 'view')}. {before}<em>{fact}</em>{after}</span>
      </button>
      <small>tap for another</small>
    </div>
  );
}
