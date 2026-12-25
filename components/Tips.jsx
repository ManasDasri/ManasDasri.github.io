'use client';

import { useEffect, useRef, useState } from 'react';
import Glass from './Glass';
import { Logo } from './Folder';

const SKIP = '.tome button, .folders a, .posts a, .nav-links a, .nav-mark, .foot-end a, .credits a, .more, .bobble';
const LINKS = [
  [/^mailto:/, 'mail'], [/\.pdf$/, 'file'], [/cal\.com/, 'calendar'], [/github\.com\/search/, 'merge'],
  [/linkedin\.com/, 'linkedin'], [/leetcode\.com/, 'leetcode'], [/^\/writing\//, 'pen'], [/^https:\/\/github\.com\/ManasDasri/, 'github'],
];

const LONGEST = 32;
const labelled = (label) => (label && label.length <= LONGEST ? { label } : null);

function tipFor(el) {
  if (el.dataset.tip) return labelled(el.dataset.tip);
  if (el.matches(SKIP)) return null;
  if (!el.textContent.trim()) return labelled(el.getAttribute('aria-label'));
  const href = el.getAttribute('href') ?? '';
  const project = href.match(/^\/projects\/([\w-]+)/)?.[1];
  if (project) return { project };
  const icon = LINKS.find(([test]) => test.test(href))?.[1];
  if (icon) return { icon };
  const owner = href.match(/^https:\/\/github\.com\/([\w-]+)/)?.[1];
  return owner ? { owner } : null;
}

export default function Tips() {
  const [tip, setTip] = useState(null);
  const [on, setOn] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    let over = null;
    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = e.target.closest?.('a, button, [data-tip]') ?? null;
      if (el !== over) {
        over = el;
        const next = el && tipFor(el);
        if (next) setTip(next);
        setOn(Boolean(next));
      }
      if (over) box.current.style.translate = `${Math.max(40, Math.min(innerWidth - 40, e.clientX))}px ${e.clientY}px`;
    };
    const hide = () => {
      over = null;
      setOn(false);
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('scroll', hide, { passive: true });
    document.addEventListener('pointerleave', hide);
    return () => {
      removeEventListener('pointermove', move);
      removeEventListener('scroll', hide);
      document.removeEventListener('pointerleave', hide);
    };
  }, []);

  return (
    <div ref={box} className="tip" data-on={on || undefined} aria-hidden="true">
      {tip && (
        <span className={tip.label ? 'tip-label' : 'tip-tile'}>
          {tip.label}
          {tip.project && <Logo id={tip.project} />}
          {tip.icon && <Glass name={tip.icon} size={28} />}
          {tip.owner && <img src={`https://github.com/${tip.owner}.png?size=80`} alt="" className="logo" />}
        </span>
      )}
    </div>
  );
}
