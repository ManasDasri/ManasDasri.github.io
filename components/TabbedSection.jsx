'use client';

import { useEffect, useRef, useState } from 'react';
import Section, { InTab } from './Section';

const BRANCH = 'M124 46C142 46 138 14 156 14H252C270 14 266 46 286 46';

export default function TabbedSection({ id, title, tabs }) {
  const [active, setActive] = useState(tabs[0].id);
  const buttons = useRef({});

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
        className="branch-tabs"
        data-on={tabs.findIndex((t) => t.id === active)}
      >
        <svg aria-hidden="true">
          <path className="branch-rest" d="M4 46H2000" />
          <path className="branch-rest" d={BRANCH} />
          <path className="branch-main" pathLength="1" d="M4 46H124" />
          <path className="branch-pr" pathLength="1" d={BRANCH} />
          {[[12, 46], [34, 46], [94, 46], [174, 14], [234, 14]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}
          <circle className="branch-merge" cx="286" cy="46" r="4.5" />
        </svg>
        <i className="branch-head" aria-hidden="true" />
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
          >
            {t.label}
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
