'use client';

import { useEffect, useRef, useState } from 'react';
import Section, { InTab } from './Section';
import Goo from './Goo';

export default function TabbedSection({ id, title, tabs }) {
  const [active, setActive] = useState(tabs[0].id);
  const [hover, setHover] = useState(null);
  const buttons = useRef({});
  const [, rerender] = useState(0);
  useEffect(() => rerender(1), []);

  useEffect(() => {
    const open = () => {
      const tab = tabs.find((t) => `#${t.id}` === window.location.hash);
      if (!tab) return;
      setActive(tab.id);
      document.getElementById(id)?.scrollIntoView();
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, [id, tabs]);

  const onKey = (e) => {
    const i = tabs.findIndex((t) => t.id === active);
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = tabs[(i + d + tabs.length) % tabs.length].id;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <Section id={id} title={title} note={tabs.find((t) => t.id === active).note}>
      <div
        role="tablist"
        aria-label={title}
        onKeyDown={onKey}
        onPointerLeave={() => setHover(null)}
        className="segmented mb-6 max-w-full overflow-x-auto"
        style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))`, '--seg-count': tabs.length, '--seg-index': tabs.findIndex((t) => t.id === active) }}
      >
        <Goo target={buttons.current[hover ?? active]} />
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => (buttons.current[t.id] = el)}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onPointerEnter={() => setHover(t.id)}
          >
            <span className="goo-label">{t.label}</span>
          </button>
        ))}
      </div>
      <InTab.Provider value={true}>
        {tabs.map((t) => (
          <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id}>
            {t.content}
          </div>
        ))}
      </InTab.Provider>
    </Section>
  );
}
