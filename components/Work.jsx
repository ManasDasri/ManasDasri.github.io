'use client';

import { useEffect, useRef, useState } from 'react';
import { Scale, Brain, Sprout, Component, ChartLine, Video, Cloud, ChartCandlestick, ChartArea } from 'kubai-icons-react';

// one Kubai icon and colour per project, so the list can be scanned by eye
const ICONS = {
  'clause-risk-review': [Scale, '#7C5CFF'],
  'med-eeg': [Brain, '#EC4899'],
  sprout: [Sprout, '#16A34A'],
  forme: [Component, '#3B6CF6'],
  'gradient-works': [ChartLine, '#F97316'],
  flow: [Video, '#0EA5E9'],
  atmos: [Cloud, '#14B8A6'],
  velora: [ChartCandlestick, '#CA8A04'],
  'Analogue Risk': [ChartArea, '#EF4444'],
};

// status pills: green for anything people can use now, violet for research, amber for in progress
const STATUS = (s = '') =>
  /live|shipped|taking/.test(s) ? 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10'
  : /research|results/.test(s) ? 'text-[#7C5CFF] border-[#7C5CFF]/30 bg-[#7C5CFF]/10'
  : 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10';

// Projects by the year they started. A row's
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
        <div key={year} className="py-3">
          <div className="flex items-baseline gap-2.5 px-6 sm:px-9 mb-1">
            <span className="font-fancy text-[1.7rem] leading-none text-text">{year}</span>
            <span className="font-mono text-[11px] text-mute">{list.length} {list.length === 1 ? 'project' : 'projects'}</span>
          </div>
          <ul className="list-none p-0 m-0">
            {list.map((p) => {
              const [Icon, color] = ICONS[p.slug ?? p.name] ?? [Component, '#888'];
              const href = p.slug ? `/projects/${p.slug}/` : p.link;
              const ext = !p.slug;
              return (
                <li key={p.name}>
                  <a
                    href={href}
                    {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onPointerEnter={() => hoverable() && p.screenshots?.[0] && setShot(p.screenshots[0])}
                    onPointerLeave={() => setShot(null)}
                    data-kubai-trigger
                    className="group flex items-center gap-3 px-6 sm:px-9 py-2.5 no-underline hover:bg-raised/70 transition-colors"
                  >
                    <span className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}1F` }}>
                      <Icon size={19} color={color} trigger="parent" />
                    </span>
                    <span className="min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-3">
                      <span className="block sm:inline text-[15px] font-medium text-text whitespace-nowrap">{p.name}</span>
                      <span className="block sm:inline text-sm text-mute truncate">{p.tagline}</span>
                    </span>
                    {p.status && (
                      <span className={`hidden md:inline font-mono text-[10px] border rounded-full px-2 py-0.5 whitespace-nowrap ${STATUS(p.status)}`}>{p.status}</span>
                    )}
                    <span aria-hidden="true" className="shrink-0 text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text">↗</span>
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
