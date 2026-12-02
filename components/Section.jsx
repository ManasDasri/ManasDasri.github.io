'use client';

import { createContext, useContext, useRef } from 'react';
import { useInView } from 'framer-motion';

// Inside a TabbedSection tab, a Section is just its content: the tab group owns the title.
export const InTab = createContext(false);

// A hatched strip across the whole window (kept for pages that still use it).
export function Band({ className = '' }) {
  return <div className={`band ${className}`} aria-hidden="true" />;
}

// The title and note sit above the content; the content rises in when scrolled to, with
// the same motion as a page entrance.
export default function Section({ id, title, note, children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  if (useContext(InTab)) return children;
  return (
    <>
      <section id={id} className="hatch-top px-6 sm:px-9 pt-8 pb-12">
        <header className="mb-5">
          <h2 className="text-base font-medium tracking-tight text-text leading-none">{title}</h2>
          {note && <p className="font-mono text-[11px] text-mute leading-relaxed mt-2">{note}</p>}
        </header>
        <div ref={ref} className={`reveal min-w-0 ${seen ? 'in' : ''}`}>
          {children}
        </div>
      </section>
    </>
  );
}
