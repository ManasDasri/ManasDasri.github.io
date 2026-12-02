'use client';

import { useRef, useState } from 'react';

// A contribution row that, on hover or focus, raises a small card with the pull request
// itself: its title and how big the change was, in GitHub's own +/− terms. The card slides
// along with the pointer.
const date = (d) => new Date(d).toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function OssPeek({ o, pr, children, ...props }) {
  const [show, setShow] = useState(false);
  const [x, setX] = useState(0);
  const row = useRef(null);
  const [owner] = o.repo.split('/');
  const total = pr ? pr.additions + pr.deletions : 0;
  const green = pr ? Math.round((5 * pr.additions) / Math.max(1, total)) : 0;

  return (
    <a
      ref={row}
      {...props}
      onPointerEnter={() => setShow(true)}
      onPointerLeave={() => setShow(false)}
      onPointerMove={(e) => {
        const r = row.current.getBoundingClientRect();
        setX(Math.max(0, Math.min(r.width - 300, e.clientX - r.left - 40)));
      }}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      className={`${props.className} relative`}
    >
      {children}
      <span role="tooltip" className={`oss-peek ${show ? 'is-on' : ''}`} style={{ left: x }}>
        <span className="flex items-center gap-2 font-mono text-[10.5px] text-mute">
          <img src={`https://github.com/${owner}.png?size=40`} alt="" className="w-4 h-4 rounded-[4px]" />
          {o.repo} <span className="text-text/70">{o.pr}</span>
          <span className="ml-auto text-[#8957E5]">● merged</span>
        </span>
        <span className="block mt-2 text-[13.5px] leading-snug text-text font-medium">{pr?.title ?? o.about}</span>
        {pr ? (
          <span className="flex items-center gap-2 mt-2.5 font-mono text-[10.5px] text-mute">
            <span className="text-[#1A7F37] dark:text-[#3FB950]">+{pr.additions.toLocaleString()}</span>
            <span className="text-[#CF222E] dark:text-[#F85149]">−{pr.deletions.toLocaleString()}</span>
            <span className="flex gap-[2px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={`w-2 h-2 rounded-[2px] ${i < green ? 'bg-[#2DA44E]' : i < (total ? 5 : 0) ? 'bg-[#CF222E]' : 'bg-line'}`} />
              ))}
            </span>
            <span>· {pr.files} {pr.files === 1 ? 'file' : 'files'}</span>
            <span className="ml-auto">{date(pr.mergedAt)}</span>
          </span>
        ) : (
          <span className="block mt-2 font-mono text-[10.5px] text-mute">{o.prs} merged pull requests · {o.area}</span>
        )}
      </span>
    </a>
  );
}
