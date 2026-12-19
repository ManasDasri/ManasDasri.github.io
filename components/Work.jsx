'use client';

import { useEffect, useRef, useState } from 'react';
import RisoScene, { hasArt } from './RisoScene';
import { EXT, MARKS as P } from '@/lib/marks';

const Mark = ({ d }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const STATUS = (s = '') =>
  /live|shipped|taking/.test(s) ? 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10'
  : /research|results/.test(s) ? 'text-[#7C5CFF] border-[#7C5CFF]/30 bg-[#7C5CFF]/10'
  : 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10';

const BACK = 'M7 4h30.5a5 5 0 0 1 4 2l5 6.5H113a7 7 0 0 1 7 7V89a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V11a7 7 0 0 1 7-7z';

function File({ d }) {
  return (
    <span className="tree-file" aria-hidden="true">
      <svg viewBox="0 0 26 32" width="26" height="32" fill="none" strokeWidth="1.2" strokeLinejoin="round">
        <path className="file-page" d="M4 1.5h12.5L24.5 9.5V28a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 28V4A2.5 2.5 0 0 1 4 1.5z" />
        <path className="file-ear" d="M16.5 1.5V7a2.5 2.5 0 0 0 2.5 2.5h5.5z" />
      </svg>
      <Mark d={d} />
    </span>
  );
}

function Folder({ open = false, shots }) {
  return (
    <span className={`gfolder ${open ? 'is-open' : ''}`} aria-hidden="true">
      <svg className="gfolder-back" viewBox="0 0 120 96" preserveAspectRatio="none"><path d={BACK} /></svg>
      {shots.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className="gfolder-sheet" style={{ '--k': i - (shots.length - 1) / 2 }} />)}
      <span className="gfolder-front" />
    </span>
  );
}

function Sheet({ p, leaving }) {
  const k = key(p), [color, d] = P[k] ?? ['#888888', 'M4 4h16v16H4z'];
  return (
    <span className={`pocket-sheet ${leaving ? 'is-leaving' : ''}`}>
      {p.screenshots?.[0]
        ? <img src={p.screenshots[0].src} alt="" />
        : hasArt(k) ? <RisoScene scene={k} className="w-full h-full" />
        : <span className="pocket-blank" style={{ color }}><Mark d={d} /></span>}
    </span>
  );
}

const key = (p) => p.slug ?? p.name;

export default function Work({ years }) {
  const [open, setOpen] = useState(() => Object.fromEntries(years.map(([y]) => [y, true])));
  const [lit, setLit] = useState(null);
  const [peek, setPeek] = useState(null);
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

  const total = years.reduce((n, [, l]) => n + l.length, 0);
  let g = 0;

  const hover = (p, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const top = r.top - root.current.getBoundingClientRect().top + r.height / 2;
    setPeek((was) => ({ p, top, from: was && was.p !== p ? was.p : null }));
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
            <Folder open={open[y]} shots={list.flatMap((p) => p.screenshots?.[0]?.src ?? []).slice(0, 3)} />
            <span className="tree-year-label">{y}</span>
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
                      onPointerEnter={(e) => { setLit([y, i]); hover(p, e); }}
                      onFocus={(e) => { setLit([y, i]); hover(p, e); }}
                      onBlur={() => { setLit(null); setPeek(null); }}
                      className="tree-row"
                    >
                      <File d={d} />
                      <span className="text-[14px] font-medium text-text shrink-0">{p.name}<span className="tree-ext">{EXT[key(p)]}</span></span>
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

      <div aria-hidden="true" className={`tree-peek ${peek ? 'is-on' : ''}`} style={{ top: peek?.top ?? 0 }}>
        {peek && (
          <div className="pocket gfolder">
            <svg className="gfolder-back" viewBox="0 0 120 96" preserveAspectRatio="none"><path d={BACK} /></svg>
            <span className="pocket-in">
              {peek.from && <Sheet key={`${key(peek.from)}-out`} p={peek.from} leaving />}
              <Sheet key={key(peek.p)} p={peek.p} />
            </span>
            <span className="pocket-front">
              <span className="text-[14px] font-medium leading-none text-text">{peek.p.name}<span className="tree-ext">{EXT[key(peek.p)]}</span></span>
              <span className="font-mono text-[10px] text-mute">open ↗</span>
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
