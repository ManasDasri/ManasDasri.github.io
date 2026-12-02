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
  unclaimed: [CircleDot, '#0D9488'],
};

// status pills: green for anything people can use now, violet for research, amber for in progress
const STATUS = (s = '') =>
  /live|shipped|taking/.test(s) ? 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10'
  : /research|results/.test(s) ? 'text-[#7C5CFF] border-[#7C5CFF]/30 bg-[#7C5CFF]/10'
  : 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10';

// A folder, drawn like the system's: a back with a tab (SVG, so the tab's curve stays crisp)
// and a flat front flap that tips open on hover. Neutral paper tones; colour only on the icon.
function Folder({ open = false, children }) {
  return (
    <span className={`gfolder ${open ? 'is-open' : ''}`} aria-hidden="true">
      <svg className="gfolder-back" viewBox="0 0 120 96" preserveAspectRatio="none">
        <path d="M7 4h30.5a5 5 0 0 1 4 2l5 6.5H113a7 7 0 0 1 7 7V89a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V11a7 7 0 0 1 7-7z" />
      </svg>
      <span className="gfolder-sheet" />
      <span className="gfolder-front">{children}</span>
    </span>
  );
}

// Work as the output of `tree ~/work`: a folder per year, its projects hanging off the
// trunk as branches. Folders open and close; pointing at a project lights its branch back to
// the folder. Opening a project shows its riso print and where to go: the case study, the
// site, the code.
export default function Work({ years }) {
  const [open, setOpen] = useState(() => Object.fromEntries(years.map(([y]) => [y, true])));
  const [lit, setLit] = useState(null); // [year, index] of the branch being pointed at
  const [pick, setPick] = useState(null);
  const [pickYear, setPickYear] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (pick && !dialog.current.open) dialog.current.showModal();
  }, [pick]);

  const key = (p) => p.slug ?? p.name;
  const total = years.reduce((n, [, l]) => n + l.length, 0);
  const year = pickYear;

  return (
    <div className="px-6 sm:px-9 pt-1 pb-4">
      <p className="font-mono text-[11px] text-mute mb-4"><span className="text-pop">$</span> tree ~/work</p>

      {years.map(([y, list]) => (
        <div key={y} className="mb-3">
          <button
            type="button"
            onClick={() => setOpen((o) => ({ ...o, [y]: !o[y] }))}
            aria-expanded={open[y]}
            className={`tree-year group ${open[y] ? 'is-open' : ''}`}
          >
            <Folder open={open[y]} />
            <span className="tree-year-label font-fancy">{y}</span>
            <span className="font-mono text-[10.5px] text-mute">{list.length} {list.length === 1 ? 'project' : 'projects'}</span>
          </button>

          <div className={`tree-wrap ${open[y] ? 'is-open' : ''}`}>
            <ul className="tree" onPointerLeave={() => setLit(null)}>
              {list.map((p, i) => {
                const [Icon, color] = ICONS[key(p)] ?? [Component, '#888888'];
                const on = lit && lit[0] === y && i <= lit[1];
                const end = lit && lit[0] === y && i === lit[1];
                return (
                  <li key={p.name} className={`${on ? 'lit' : ''} ${end ? 'lit-end' : ''}`} style={{ '--i': i }}>
                    <button
                      type="button"
                      onClick={() => { setPickYear(y); setPick(p); }}
                      onPointerEnter={() => setLit([y, i])}
                      onFocus={() => setLit([y, i])}
                      onBlur={() => setLit(null)}
                      data-kubai-trigger
                      className="tree-row group"
                    >
                      <span className="tree-icon" style={{ color }}><Icon size={15} color={color} trigger="parent" /></span>
                      <span className="text-[14px] font-medium text-text shrink-0">{p.name}</span>
                      <span className="text-[13.5px] text-mute truncate min-w-0 hidden sm:block">{p.tagline}</span>
                      <span className="ml-auto flex items-center gap-1.5 shrink-0 font-mono text-[10px] text-mute">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                        <span className="hidden sm:inline">{p.status}</span>
                        <span className="tree-arrow" aria-hidden="true">↗</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ))}

      <p className="font-mono text-[10.5px] text-mute mt-4">{years.length} directories, {total} projects</p>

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
              <p className="text-[14px] text-text/80 leading-relaxed mt-2">{pick.tagline}</p>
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
