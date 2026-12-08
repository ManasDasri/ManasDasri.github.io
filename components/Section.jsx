'use client';

import { createContext, useContext, useRef } from 'react';
import { useInView } from 'framer-motion';

export const InTab = createContext(false);

export function Band({ className = '' }) {
  return <div className={`band ${className}`} aria-hidden="true" />;
}

export default function Section({ id, title, note, children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  if (useContext(InTab)) return children;
  return (
    <>
      <section id={id} className="hatch-top px-6 sm:px-9 pt-8 pb-12">
        <header className="mb-5">
          <h2 className="sec-title">{title}</h2>
          {note && <p className="sec-note mt-2">{note}</p>}
        </header>
        <div ref={ref} className={`reveal min-w-0 ${seen ? 'in' : ''}`}>
          {children}
        </div>
      </section>
    </>
  );
}
