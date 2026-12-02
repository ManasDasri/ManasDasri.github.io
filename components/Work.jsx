'use client';

import { useEffect, useRef, useState } from 'react';
import { Scale, Brain, Sprout, Component, ChartLine, Video, Cloud, ChartCandlestick, ChartArea, CircleDot } from 'kubai-icons-react';
import RisoScene, { hasArt } from './RisoScene';

// one Kubai icon and colour per project; the colour is its folder's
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
  unclaimed: [CircleDot, '#1A4CF0'],
};

// status pills: green for anything people can use now, violet for research, amber for in progress
const STATUS = (s = '') =>
  /live|shipped|taking/.test(s) ? 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10'
  : /research|results/.test(s) ? 'text-[#7C5CFF] border-[#7C5CFF]/30 bg-[#7C5CFF]/10'
  : 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10';

// Work as folders: one per year; open a year and its projects are folders too. Opening a
// project's folder shows its riso print and where to go: the case study, the site, the code.
export default function Work({ years }) {
  const [year, setYear] = useState(years[0][0]);
  const [pick, setPick] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (pick && !dialog.current.open) dialog.current.showModal();
  }, [pick]);

  const list = years.find(([y]) => y === year)?.[1] ?? [];
  const key = (p) => p.slug ?? p.name;

  return (
    <div className="px-6 sm:px-9 pt-1 pb-4">
      <div className="flex items-end gap-6" role="tablist" aria-label="Years">
        {years.map(([y, l]) => (
          <button
            key={y}
            type="button"
            role="tab"
            aria-selected={year === y}
            onClick={() => setYear(y)}
            className={`year-folder ${year === y ? 'is-open' : ''}`}
          >
            <span className="folder" aria-hidden="true">
              <span className="folder-back" />
              <span className="folder-paper" />
              <span className="folder-front" />
            </span>
            <span className="block mt-1.5 font-fancy text-[1.5rem] leading-none text-text">{y}</span>
            <span className="block font-mono text-[10px] text-mute mt-0.5">{l.length} {l.length === 1 ? 'project' : 'projects'}</span>
          </button>
        ))}
      </div>

      <p className="font-mono text-[11px] text-mute mt-6 mb-3">~/work/{year}/</p>
      <ul key={year} className="list-none m-0 p-0 grid grid-cols-3 sm:grid-cols-4 gap-x-3 gap-y-5">
        {list.map((p, i) => {
          const [Icon, color] = ICONS[key(p)] ?? [Component, '#888888'];
          return (
            <li key={p.name} className="folder-in" style={{ '--i': i }}>
              <button type="button" onClick={() => setPick(p)} data-kubai-trigger className="proj-folder group w-full" style={{ '--f': color }}>
                <span className="folder" aria-hidden="true">
                  <span className="folder-back" />
                  <span className="folder-paper">{p.screenshots?.[0] && <img src={p.screenshots[0].src} alt="" loading="lazy" />}</span>
                  <span className="folder-front">
                    <span className="flex w-8 h-8 items-center justify-center rounded-lg bg-white/95 shadow-sm">
                      <Icon size={19} color={color} trigger="parent" />
                    </span>
                  </span>
                </span>
                <span className="block mt-2 text-[13px] font-medium text-text leading-tight truncate">{p.name}</span>
                <span className="flex items-center justify-center gap-1 font-mono text-[10px] text-mute mt-0.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                  {p.status}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialog} onClose={() => setPick(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()} className="proj-dialog">
        {pick && (
          <div>
            {hasArt(key(pick)) && <RisoScene scene={key(pick)} className="h-[150px] sm:h-[170px] border-b border-line" />}
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] text-mute">~/work/{year}/{key(pick)}</p>
                  <h3 className="text-xl font-medium tracking-tight mt-1">{pick.name}</h3>
                </div>
                <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className="shrink-0 w-8 h-8 rounded-full border border-line text-mute hover:text-text hover:bg-raised">×</button>
              </div>
              <p className="text-[15px] text-text/80 leading-relaxed mt-2">{pick.tagline}</p>
              {pick.status && <span className={`inline-block mt-3 font-mono text-[10px] border rounded-full px-2 py-0.5 ${STATUS(pick.status)}`}>{pick.status}</span>}
              <div className="flex flex-wrap gap-2 mt-5">
                {pick.slug && <a href={`/projects/${pick.slug}/`} className="btn btn-solid">Case study</a>}
                {pick.site && <a href={pick.site} target="_blank" rel="noopener noreferrer" className="btn">Website ↗</a>}
                {pick.repo && <a href={pick.repo} target="_blank" rel="noopener noreferrer" className="btn">GitHub ↗</a>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
