'use client';

import { createContext, useContext } from 'react';

export const InTab = createContext(false);

export function Band({ className = '' }) {
  return <div className={`band ${className}`} aria-hidden="true" />;
}

export default function Section({ id, title, note, children }) {
  if (useContext(InTab)) return children;
  return (
    <>
      <section id={id} className="hatch-top px-6 sm:px-9 pt-8 pb-12">
        <header className="mb-5">
          <h2 className="sec-title">{title}</h2>
          {note && <p className="sec-note mt-2">{note}</p>}
        </header>
        <div className="section-body min-w-0">
          {children}
        </div>
      </section>
    </>
  );
}
