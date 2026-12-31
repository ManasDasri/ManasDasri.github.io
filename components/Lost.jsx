'use client';

import { useEffect, useRef, useState } from 'react';
import Art from './Art';
import { readTheme, setTheme } from '@/lib/themes';

const PIECES = [
  { id: 'a', text: '4', x: -0.27, y: -0.06, r: -8 },
  { id: 'b', text: '0', x: 0, y: 0.02, r: 5 },
  { id: 'c', text: '4', x: 0.26, y: -0.04, r: 11 },
  { id: 'd', text: '?', x: 0.4, y: 0.27, r: -14, small: true },
  { id: 'e', text: '●', x: -0.4, y: 0.3, r: 0, small: true },
];

const scatter = () =>
  Object.fromEntries(PIECES.map((p) => [p.id, { x: (Math.random() - 0.5) * 0.8, y: (Math.random() - 0.5) * 0.55, r: (Math.random() - 0.5) * 50 }]));

export default function Lost() {
  const [pos, setPos] = useState(() => Object.fromEntries(PIECES.map((p) => [p.id, { x: p.x, y: p.y, r: p.r }])));
  const [top, setTop] = useState(null);
  const [dark, setDark] = useState(false);
  const [dragging, setDragging] = useState(null);
  const drag = useRef(null);
  const table = useRef(null);

  useEffect(() => setDark(readTheme() === 'dark'), []);

  const down = (id) => (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const b = table.current.getBoundingClientRect();
    drag.current = { id, sx: e.clientX, sy: e.clientY, start: pos[id], w: b.width, h: b.height };
    setTop(id);
    setDragging(id);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const x = d.start.x + (e.clientX - d.sx) / d.w;
    const y = d.start.y + (e.clientY - d.sy) / d.h;
    setPos((p) => ({ ...p, [d.id]: { x, y, r: d.start.r + (e.clientX - d.sx) * 0.05 } }));
  };
  const up = () => {
    drag.current = null;
    setDragging(null);
  };

  const pill = 'rounded-full px-3.5 py-2 text-sm text-text/80 no-underline hover:bg-raised hover:text-text transition-colors';

  return (
    <main id="main" className="lost-table relative h-[100svh] overflow-hidden select-none" ref={table} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <Art show={['clouds']} />
      <a href="/" className="absolute left-4 top-4 z-20 flex items-center gap-2 rounded-full border border-line bg-paper pl-1 pr-3.5 py-1 text-sm text-text no-underline shadow-[0_6px_20px_-12px_rgb(0_0_0/0.4)]">
        <img src="/pfp-112.jpg" alt="" className="w-7 h-7 rounded-full object-cover" />
        Manas Dasari
      </a>

      <div className="absolute inset-x-0 top-[14%] text-center pointer-events-none px-6">
        <h1 className="text-xl font-medium tracking-tight">This page doesn&rsquo;t exist.</h1>
        <p className="text-sm text-mute mt-1.5">Nothing lives at this address. Rearrange the pieces, or head back.</p>
      </div>

      {PIECES.map((p) => {
        const s = pos[p.id];
        return (
          <button
            key={p.id}
            type="button"
            aria-label={`drag the ${p.text}`}
            onPointerDown={down(p.id)}
            className={`lost-piece absolute left-1/2 top-[55%] touch-none ${p.small ? 'text-[7rem]' : 'text-[clamp(9rem,22vw,17rem)]'} ${dragging === p.id ? '' : 'transition-transform duration-500'}`}
            style={{
              transform: `translate(-50%, -50%) translate(${s.x * 100}vw, ${s.y * 100}svh) rotate(${s.r}deg)`,
              zIndex: top === p.id ? 10 : 1,
            }}
          >
            {p.text}
          </button>
        );
      })}

      <nav aria-label="Pages" className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-full border border-line bg-paper p-1 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)]">
        <a href="/" className={pill}>Home</a>
        <a href="/projects/" className={pill}>Projects</a>
        <a href="/writing/" className={pill}>Writing</a>
        <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />
        <button type="button" onClick={() => setPos(scatter())} className={pill}>Shuffle</button>
        <button
          type="button"
          onClick={(e) => {
            setTheme(dark ? 'light' : 'dark', e.currentTarget);
            setDark(!dark);
          }}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-text text-paper"
        >
          <span className="popcon">
            <svg width="17" height="17" viewBox="0 0 24 24" fill={dark ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 17.5h6M10 20.5h4" />
              <path className="pc" d="M9 17.5c0-2-2.5-3.5-2.5-7a5.5 5.5 0 0 1 11 0c0 3.5-2.5 5-2.5 7" />
            </svg>
          </span>
        </button>
      </nav>
    </main>
  );
}
