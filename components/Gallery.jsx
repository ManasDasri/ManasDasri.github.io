'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export default function Gallery({ shots, cover }) {
  const dialog = useRef(null), grid = useRef(null);
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const d = dialog.current;
    if (open == null) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) d.showModal();
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % shots.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + shots.length) % shots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, shots.length]);

  const zoom = (k) => {
    const root = document.documentElement, thumb = grid.current.querySelectorAll('img')[k ?? open];
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return setOpen(k);
    root.classList.add('zoom-vt');
    thumb.classList.toggle('zoomed', k != null);
    const t = document.startViewTransition(() => {
      flushSync(() => setOpen(k));
      thumb.classList.toggle('zoomed', k == null);
    });
    t.finished.finally(() => {
      root.classList.remove('zoom-vt');
      thumb.classList.remove('zoomed');
    });
  };

  const shot = open == null ? null : shots[open];
  return (
    <>
      <div ref={grid} className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, k) => (
          <figure key={s.src} className={`m-0 ${k === 0 ? 'sm:col-span-2' : ''}`}>
            <button type="button" onClick={() => zoom(k)} className="block w-full cursor-zoom-in rounded-lg focus-visible:outline-offset-4" aria-label={`Enlarge: ${s.alt}`}>
              <img src={s.src} alt={s.alt} loading="lazy" data-vt={cover && k === 0 ? 'cover' : undefined} className="w-full rounded-lg border border-line hover:border-signal/50 transition-colors" />
            </button>
            <figcaption className="font-mono text-xs text-mute mt-2">{s.alt}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onCancel={(e) => { e.preventDefault(); zoom(null); }}
        onClick={(e) => e.target === dialog.current && zoom(null)}
        className="m-auto max-w-[min(1200px,94vw)] w-full bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        {shot && (
          <figure className="m-0">
            <img src={shot.src} alt={shot.alt} className="zoomed w-full rounded-lg border border-line" />
            <figcaption className="flex items-center gap-4 mt-3 font-mono text-xs text-text/80">
              <span className="flex-1">{shot.alt}</span>
              {shots.length > 1 && <span className="text-mute">{open + 1} / {shots.length} · ← →</span>}
              <button type="button" onClick={() => zoom(null)} className="text-mute hover:text-signal border border-line rounded px-2 py-0.5">
                close · esc
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
