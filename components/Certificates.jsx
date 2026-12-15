'use client';

import { useEffect, useRef, useState } from 'react';

export default function Certificates({ items }) {
  const list = useRef(null);
  const card = useRef(null);
  const [on, setOn] = useState(null);
  const at = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  useEffect(() => () => cancelAnimationFrame(at.current.raf), []);

  const place = () => {
    const p = at.current;
    const dx = p.tx - p.x, dy = p.ty - p.y;
    p.x += dx * 0.16;
    p.y += dy * 0.16;
    card.current.style.transform = `translate(${p.x}px, ${p.y}px)`;
    p.raf = Math.abs(dx) + Math.abs(dy) > 0.2 ? requestAnimationFrame(place) : 0;
  };
  const aim = (x, y, jump) => {
    const p = at.current;
    p.tx = x;
    p.ty = y;
    if (jump) Object.assign(p, { x, y });
    p.raf ||= requestAnimationFrame(place);
  };
  const follow = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = list.current.getBoundingClientRect();
    aim((e.clientX - r.left) * 0.04, e.clientY - r.top, on === null || matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
  const focus = (e, i) => {
    if (!e.currentTarget.matches(':focus-visible')) return;
    aim(0, e.currentTarget.parentElement.offsetTop + e.currentTarget.offsetHeight / 2, true);
    setOn(i);
  };

  return (
    <div ref={list} className="certs" data-on={on !== null || undefined} onPointerMove={follow} onPointerLeave={() => setOn(null)}>
      <ul className="lit ruled list-none m-0 p-0">
        {items.map((c, i) => (
          <li key={c.title} className="grid">
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cert"
              data-on={on === i || undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}
              onFocus={(e) => focus(e, i)}
              onBlur={() => setOn(null)}
            >
              <img src={c.image} alt="" loading="lazy" className="cert-thumb" />
              <span className="min-w-0">
                <span className="cert-name">{c.title}</span>
                <span className="cert-meta">{c.logo}{c.issuer}</span>
              </span>
              <span className="cert-date">{c.issued}</span>
            </a>
          </li>
        ))}
      </ul>
      <div ref={card} className="cert-card" aria-hidden="true">
        {items.map((c, i) => <img key={c.title} src={c.image} alt="" loading="lazy" className="cert-print" data-on={on === i || undefined} />)}
      </div>
    </div>
  );
}
