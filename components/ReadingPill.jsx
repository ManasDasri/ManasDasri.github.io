'use client';

import { useEffect, useRef, useState } from 'react';

export default function ReadingPill({ headings = '#main section h2' }) {
  const [sections, setSections] = useState([]);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const heads = [...document.querySelectorAll(headings)];
    const list = heads.map((h) => ({ el: h.closest('section') ?? h, label: h.textContent.trim() }));
    setSections(list);
    const footer = document.querySelector('#main > footer');
    let raf = 0;
    const update = () => {
      raf = 0;
      const end = scrollY + footer.getBoundingClientRect().top - innerHeight;
      setProgress(end > 0 ? Math.min(1, scrollY / end) : 1);
      let k = -1;
      list.forEach((s, i) => { if (s.el.getBoundingClientRect().top < innerHeight * 0.35) k = i; });
      setCurrent(k);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [headings]);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!root.current.contains(e.target)) setOpen(false); };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('pointerdown', away);
    addEventListener('keydown', esc);
    return () => {
      removeEventListener('pointerdown', away);
      removeEventListener('keydown', esc);
    };
  }, [open]);

  const done = progress >= 1;
  useEffect(() => { if (done) setOpen(false); }, [done]);

  const label = !sections.length ? `${Math.round(progress * 100)}% read` : current >= 0 ? sections[current].label : 'Overview';
  const C = 2 * Math.PI * 7;

  return (
    <div ref={root} className={`fixed bottom-5 left-[calc(50%-60px)] sm:left-1/2 -translate-x-1/2 z-40 transition-[opacity,transform,visibility] duration-300 ${done ? 'invisible opacity-0 translate-y-4' : ''}`}>
      {open && (
        <ul className="reading-menu absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 sm:w-56 list-none m-0 p-1.5 rounded-2xl border border-line bg-paper/95 backdrop-blur shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]">
          {sections.map((s, i) => (
            <li key={s.label}>
              <button
                type="button"
                onClick={() => { s.el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setOpen(false); }}
                className={`w-full flex items-center gap-2 text-left rounded-xl px-3 py-1.5 text-[13px] ${i === current ? 'bg-raised text-text' : 'text-text/70 hover:bg-raised/70 hover:text-text'}`}
              >
                <span className="font-mono text-[10px] text-mute w-4">{String(i + 1).padStart(2, '0')}</span>
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        onClick={() => sections.length && setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Reading progress ${Math.round(progress * 100)}%, in ${label}. Show sections`}
        className="flex items-center gap-2 w-max max-w-[calc(100vw-144px)] sm:max-w-sm rounded-full border border-line bg-paper/90 backdrop-blur pl-2 pr-3.5 py-1.5 shadow-[0_10px_30px_-14px_rgb(0_0_0/0.45)]"
      >
        <svg viewBox="0 0 18 18" className="w-[18px] h-[18px] shrink-0 -rotate-90" aria-hidden="true">
          <circle cx="9" cy="9" r="7" fill="none" stroke="rgb(var(--c-line))" strokeWidth="2" />
          <circle cx="9" cy="9" r="7" fill="none" stroke="rgb(var(--c-pop))" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} style={{ transition: 'stroke-dashoffset 0.25s ease-out' }} />
        </svg>
        <span key={sections.length ? label : 'pct'} className="reading-label truncate text-[13px] text-text">{label}</span>
      </button>
    </div>
  );
}
