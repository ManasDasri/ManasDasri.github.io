'use client';

import { useState } from 'react';

const RATIO = { alchemist: 1.513, butter: 1.507, zen: 1.423, fifth: 1.533, meditations: 1.643 };

export default function Shelf({ books }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="shelf">
      <ul className="shelf-row">
        {books.map((b, i) => (
          <li key={b.title} className="tome" data-open={i === open || undefined} style={{ '--spine': b.spine, '--art': `url(/covers/${b.cover}-spine.webp)`, '--thick': b.thick, '--ratio': RATIO[b.cover] ?? 1.51 }}>
            <button type="button" aria-pressed={i === open} aria-label={`${b.title} by ${b.author}`} onPointerMove={(e) => e.pointerType === 'mouse' && (e.movementX || e.movementY) && setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}>
              <span className="tome-box">
                <span className="tome-spine" />
                <img src={`/covers/${b.cover}.webp`} alt="" width="300" height="454" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="shelf-board" aria-hidden="true" />
      <p className="shelf-label" key={open}><b>{books[open].title}</b> {books[open].author}</p>
    </div>
  );
}
