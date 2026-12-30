'use client';

import { useEffect, useRef, useState } from 'react';

const PLACES = [
  ['auto', 'Bengaluru auto'], ['soudha', 'Vidhana Soudha'], ['kingfisher', 'Kingfisher Towers'], ['silkboard', 'Silk Board, still red'], ['dosa', 'Vidyarthi Bhavan'],
  ['metro', 'Namma Metro'], ['blossom', 'Blossom Book House'], ['glass', 'Lalbagh Glass House'], ['cornerhouse', 'Corner House, DBC'], ['flowers', 'KR Market'],
  ['bull', 'Nandi, Bull Temple'], ['stadium', 'Chinnaswamy Stadium'], ['palace', 'Bangalore Palace'], ['library', 'Cubbon Park library'],
];

export default function Bengaluru() {
  const [at, setAt] = useState(0);
  const over = useRef(false);
  const [id, name] = PLACES[at % PLACES.length];

  useEffect(() => {
    PLACES.forEach(([p]) => { new Image().src = `/art/blr/${p}.webp`; });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const turn = setInterval(() => !over.current && !document.hidden && setAt((n) => n + 1), 2500);
    return () => clearInterval(turn);
  }, []);

  return (
    <span className="who-city">Bengaluru<button type="button" className="blr" aria-label="Show another bit of Bengaluru" onClick={() => setAt(at + 1)} onPointerEnter={() => { over.current = true; }} onPointerLeave={() => { over.current = false; }}>
      <span key={at} data-tip={name}><img src={`/art/blr/${id}.webp`} alt="" /></span>
    </button></span>
  );
}
