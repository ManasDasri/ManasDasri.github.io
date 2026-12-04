'use client';

import { useEffect, useRef, useState } from 'react';
import { pixelReveal, unmask } from './pixelWave';

// AI mode: the page becomes what an agent reads, the site as plain markdown (/llms.txt), with
// a button to copy it into a chat. Opened from the nav; Esc or the button closes it. Going in,
// a wave of pixels from the nav's AI button builds AI mode over the site cell by cell; coming
// back, the wave runs from the Exit button and rebuilds the site the same way.
export default function AiMode() {
  const dialog = useRef(null);
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const veil = useRef(null); // cobalt flashes at the wave's front, over the page and under AI mode
  const exit = useRef(null);
  const busy = useRef(false);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const origin = (el = document.querySelector('nav [aria-label^="AI mode"]')) => {
    const r = el?.getBoundingClientRect();
    return r && { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const open = async () => {
    const d = dialog.current;
    if (busy.current || d.open) return;
    busy.current = true;
    if (!text) fetch('/llms.txt').then((r) => r.text()).catch(() => 'Couldn’t load /llms.txt.').then(setText);
    const run = !still() && pixelReveal(d, { show: true, from: origin(), front: veil.current });
    d.showModal();
    await run;
    unmask(d);
    busy.current = false;
  };
  const close = async () => {
    const d = dialog.current;
    if (busy.current) return;
    busy.current = true;
    if (!still()) await pixelReveal(d, { show: false, from: origin(exit.current), front: veil.current });
    d.close();
    unmask(d);
    busy.current = false;
  };
  useEffect(() => {
    window.addEventListener('open-ai-mode', open);
    return () => window.removeEventListener('open-ai-mode', open);
  });

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
    <canvas ref={veil} className="pixel-veil" aria-hidden="true" />
    <dialog ref={dialog} className="ai-mode" aria-label="AI mode: this site as plain text" onCancel={(e) => { e.preventDefault(); close(); }}>
      <div className="sticky top-0 flex items-center gap-3 border-b border-line bg-paper/95 backdrop-blur px-5 py-3">
        <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
        <p className="font-mono text-[11px] text-mute mr-auto">AI mode · the site as an agent reads it · <a href="/llms.txt" className="underline hover:text-text">/llms.txt</a></p>
        <button type="button" onClick={copy} className="btn !py-1 !px-3 text-[12px]">{copied ? 'Copied' : 'Copy for your AI'}</button>
        <button ref={exit} type="button" onClick={close} className="btn btn-solid !py-1 !px-3 text-[12px]">Exit</button>
      </div>
      <pre className="m-0 px-5 sm:px-8 py-6 font-mono text-[12.5px] leading-relaxed text-text/85 whitespace-pre-wrap">{text || 'Loading…'}</pre>
    </dialog>
    </>
  );
}
