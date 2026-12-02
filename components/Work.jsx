'use client';

import { useEffect, useRef, useState } from 'react';
import RisoScene, { hasArt } from './RisoScene';

// Each project's mark, drawn as one thin line on a 24 grid, its colour (shown on hover and
// as its status dot), and a one-liner short enough to sit on the row.
const P = {
  forme: ['#3B6CF6', 'M12 3l3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z'],
  unclaimed: ['#0D9488', 'M6 21V4M6 4h11l-2.5 4L17 12H6', 'Open source issues nobody has claimed'],
  'gradient-works': ['#F97316', 'M3 5c5 0 5 13 9 13s4-6 9-6M12 18m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0'],
  sprout: ['#16A34A', 'M12 21v-8M12 13C12 9 9.5 7 5 7c0 4 2.5 6 7 6zM12 11c0-3 2-5 6.5-5 0 3-2 5-6.5 5z', 'Codebase maps for you and your AI agent'],
  'Analogue Risk': ['#EF4444', 'M3 20h18M3 16l5-6 4 3 4-6 5 5', 'Market risk from historical analogues'],
  'clause-risk-review': ['#7C5CFF', 'M12 4v16M8 20h8M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z', 'Does legal pretraining spot risky clauses?'],
  velora: ['#CA8A04', 'M3 12h4M7 12l14-7M7 12l14 7M7 12h14'],
  'med-eeg': ['#EC4899', 'M2 12h4l2-5 3 10 3-8 2 3h6', 'Can two EEG numbers track focus?'],
  flow: ['#0EA5E9', 'M3 7h12v10H3zM15 10.5l6-3v9l-6-3'],
  atmos: ['#14B8A6', 'M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3', 'A denser, cheaper air quality network'],
};
const Mark = ({ d }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

// status pills: green for anything people can use now, violet for research, amber for in progress
const STATUS = (s = '') =>
  /live|shipped|taking/.test(s) ? 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10'
  : /research|results/.test(s) ? 'text-[#7C5CFF] border-[#7C5CFF]/30 bg-[#7C5CFF]/10'
  : 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10';

// A folder, drawn like the system's: a back with a tab and a front flap that tips open.
function Folder({ open = false }) {
  return (
    <span className={`gfolder ${open ? 'is-open' : ''}`} aria-hidden="true">
      <svg className="gfolder-back" viewBox="0 0 120 96" preserveAspectRatio="none">
        <path d="M7 4h30.5a5 5 0 0 1 4 2l5 6.5H113a7 7 0 0 1 7 7V89a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V11a7 7 0 0 1 7-7z" />
      </svg>
      <span className="gfolder-sheet" />
      <span className="gfolder-front" />
    </span>
  );
}

// Work as the output of `tree ~/work`. When it scrolls into view the command types itself,
// the folders drop in, the trunk and branches grow and the rows blur into focus, one after
// another. Folders open and close. Pointing at a project lights its branch back to the
// folder and raises a print of it beside the list; clicking opens where to go next.
export default function Work({ years }) {
  const [open, setOpen] = useState(() => Object.fromEntries(years.map(([y]) => [y, true])));
  const [lit, setLit] = useState(null); // [year, index]
  const [peek, setPeek] = useState(null); // { p, year, top }
  const [play, setPlay] = useState(false);
  const [pick, setPick] = useState(null);
  const [year, setYear] = useState(null);
  const root = useRef(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (pick && !dialog.current.open) dialog.current.showModal();
  }, [pick]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setPlay(true), io.disconnect()), { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const key = (p) => p.slug ?? p.name;
  const total = years.reduce((n, [, l]) => n + l.length, 0);
  let g = 0; // running row number across years, for the stagger

  const hover = (p, y, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const top = r.top - root.current.getBoundingClientRect().top + r.height / 2;
    setPeek({ p, year: y, top });
  };

  return (
    <div ref={root} className="work-tree relative px-6 sm:px-9 pt-1 pb-4" data-play={play || undefined} onPointerLeave={() => { setLit(null); setPeek(null); }}>
      <p className="font-mono text-[11px] text-mute mb-4 flex items-center">
        <span className="text-pop mr-1.5">$</span>
        <span className="tree-cmd">tree ~/work</span>
        <span className="tree-caret" aria-hidden="true" />
      </p>

      {years.map(([y, list], yi) => (
        <div key={y} className="mb-3">
          <button
            type="button"
            onClick={() => setOpen((o) => ({ ...o, [y]: !o[y] }))}
            aria-expanded={open[y]}
            className={`tree-year ${open[y] ? 'is-open' : ''}`}
            style={{ '--g': g + yi }}
          >
            <Folder open={open[y]} />
            <span className="tree-year-label font-fancy">{y}</span>
            <span className="font-mono text-[10.5px] text-mute">{list.length} {list.length === 1 ? 'project' : 'projects'}</span>
          </button>

          <div className={`tree-wrap ${open[y] ? 'is-open' : ''}`}>
            <ul className="tree">
              {list.map((p, i) => {
                const [color, d, short] = P[key(p)] ?? ['#888888', 'M4 4h16v16H4z'];
                const on = lit && lit[0] === y && i <= lit[1];
                const end = lit && lit[0] === y && i === lit[1];
                const n = g++ + yi + 1;
                return (
                  <li key={p.name} className={`${on ? 'lit' : ''} ${end ? 'lit-end' : ''}`} style={{ '--i': i, '--g': n, '--c': color }}>
                    <button
                      type="button"
                      onClick={() => { setYear(y); setPick(p); }}
                      onPointerEnter={(e) => { setLit([y, i]); hover(p, y, e); }}
                      onFocus={(e) => { setLit([y, i]); hover(p, y, e); }}
                      onBlur={() => { setLit(null); setPeek(null); }}
                      className="tree-row"
                    >
                      <span className="tree-icon"><Mark d={d} /></span>
                      <span className="text-[14px] font-medium text-text shrink-0">{p.name}</span>
                      <span className="text-[13.5px] text-mute truncate min-w-0 hidden sm:block">{(short ?? p.tagline).replace(/\.$/, '')}</span>
                      <span className="ml-auto flex items-center gap-2 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} title={p.status} />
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

      <p className="tree-sum font-mono text-[10.5px] text-mute mt-4" style={{ '--g': total + years.length }}>{years.length} directories, {total} projects</p>

      {/* the print that rides beside the list */}
      <div aria-hidden="true" className={`tree-peek ${peek ? 'is-on' : ''}`} style={{ top: peek?.top ?? 0 }}>
        {peek && (
          <div key={key(peek.p)} className="tree-peek-card">
            {peek.p.screenshots?.[0]
              ? <img src={peek.p.screenshots[0].src} alt="" className="w-full aspect-[16/10] object-cover object-top rounded-[6px]" />
              : hasArt(key(peek.p)) && <RisoScene scene={key(peek.p)} className="w-full aspect-[16/10] rounded-[6px]" />}
            <span className="flex items-baseline justify-between mt-2 px-0.5">
              <span className="font-fancy text-[1.3rem] leading-none text-text">{peek.p.name}</span>
              <span className="font-mono text-[10px] text-mute">{peek.year}</span>
            </span>
          </div>
        )}
      </div>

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
