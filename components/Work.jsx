'use client';

import { useEffect, useRef, useState } from 'react';
import { Folder, Scale, Brain, Sprout, Component, ChartLine, Video, Cloud, ChartCandlestick, ChartArea, ArrowUpRight } from 'kubai-icons-react';

// one Kubai icon and colour per project, by slug (or name when there's no page)
const ICONS = {
  'clause-risk-review': [Scale, '#7C5CFF'],
  'med-eeg': [Brain, '#EC4899'],
  sprout: [Sprout, '#22A55B'],
  forme: [Component, '#3B6CF6'],
  'gradient-works': [ChartLine, '#F97316'],
  flow: [Video, '#0EA5E9'],
  atmos: [Cloud, '#14B8A6'],
  velora: [ChartCandlestick, '#EAB308'],
  'Analogue Risk': [ChartArea, '#EF4444'],
};

// Projects by the year they started, each year behind a folder that opens on hover. A row's
// screenshot floats beside the pointer while it's over the row (pointer devices only).
export default function Work({ years }) {
  const [shot, setShot] = useState(null);
  const card = useRef(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  useEffect(() => {
    const p = pos.current;
    const follow = () => {
      p.x += (p.tx - p.x) * 0.18;
      p.y += (p.ty - p.y) * 0.18;
      if (card.current) card.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${(p.tx - p.x) * 0.04}deg)`;
      p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.3 ? requestAnimationFrame(follow) : 0;
    };
    const onMove = (e) => {
      p.tx = e.clientX + 24;
      p.ty = e.clientY - 70;
      if (!p.raf) p.raf = requestAnimationFrame(follow);
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(p.raf);
    };
  }, []);

  const hoverable = () => matchMedia('(hover: hover)').matches;

  return (
    <div className="relative">
      {years.map(([year, list]) => (
        <div key={year} data-kubai-trigger className="group/year py-3">
          <div className="flex items-center gap-2.5 px-6 sm:px-9 mb-1">
            <Folder size={30} trigger="parent" color="#F5A524" />
            <span className="font-fancy text-2xl text-text/90">{year}</span>
            <span className="font-mono text-[11px] text-mute">{list.length} {list.length === 1 ? 'project' : 'projects'}</span>
          </div>
          <ul className="list-none p-0 m-0">
            {list.map((p) => {
              const [Icon, color] = ICONS[p.slug ?? p.name] ?? [Folder, '#888'];
              const href = p.slug ? `/projects/${p.slug}/` : p.link;
              const ext = !p.slug;
              return (
                <li key={p.name}>
                  <a
                    href={href}
                    {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    data-kubai-trigger
                    onPointerEnter={() => hoverable() && p.screenshots?.[0] && setShot(p.screenshots[0])}
                    onPointerLeave={() => setShot(null)}
                    className="group flex items-center gap-3 px-6 sm:px-9 py-2.5 no-underline hover:bg-raised/70 transition-colors"
                  >
                    <span className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}1A` }}>
                      <Icon size={20} color={color} trigger="parent" />
                    </span>
                    <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-3">
                      <span className="block sm:inline text-[15px] font-medium text-text whitespace-nowrap">{p.name}</span>
                      <span className="block sm:inline text-sm text-mute truncate">{p.tagline}</span>
                    </span>
                    {p.status && (
                      <span className="hidden md:inline font-mono text-[10px] text-mute border border-line rounded-full px-2 py-0.5 whitespace-nowrap">{p.status}</span>
                    )}
                    <ArrowUpRight size={16} trigger="parent" className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      {/* the floating screenshot */}
      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 w-64 rounded-xl border border-line bg-paper p-1.5 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)] transition-opacity duration-200 ${shot ? 'opacity-100' : 'opacity-0'}`}
      >
        {shot && <img src={shot.src} alt="" className="block w-full aspect-[16/10] object-cover object-top rounded-lg" />}
      </div>
    </div>
  );
}
