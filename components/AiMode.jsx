'use client';

import { useEffect, useRef, useState } from 'react';
import { pixelWave, clearWave } from './pixelWave';

// AI mode: the page becomes what an agent reads, the site as plain markdown (/llms.txt), with
// a button to copy it into a chat. Opened from the nav; Esc or the button closes it. Going in
// and out, a wave of pixels rolls out from the nav's AI button and covers the window, and
// the other side is revealed as the pixels clear in the same order.
export default function AiMode() {
  const dialog = useRef(null);
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const veil = useRef(null); // over the page
  const inner = useRef(null); // over AI mode (a modal sits in the top layer, above the page's)
  const busy = useRef(false);
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const origin = () => {
    const r = document.querySelector('[aria-label^="AI mode"]')?.getBoundingClientRect();
    return r && { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const open = async () => {
    if (busy.current || dialog.current.open) return;
    busy.current = true;
    if (!text) fetch('/llms.txt').then((r) => r.text()).catch(() => 'Couldn’t load /llms.txt.').then(setText);
    const from = origin();
    if (!still()) await pixelWave(veil.current, { mode: 'in', from });
    dialog.current.showModal();
    clearWave(veil.current);
    if (!still()) {
      await pixelWave(inner.current, { mode: 'out', from });
      clearWave(inner.current);
    }
    busy.current = false;
  };
  const close = async () => {
    if (busy.current) return;
    busy.current = true;
    const from = origin();
    if (!still()) await pixelWave(inner.current, { mode: 'in', from });
    dialog.current.close();
    clearWave(inner.current);
    if (!still()) {
      await pixelWave(veil.current, { mode: 'out', from });
      clearWave(veil.current);
    }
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
        <button type="button" onClick={close} className="btn btn-solid !py-1 !px-3 text-[12px]">Exit</button>
      </div>
      <pre className="m-0 px-5 sm:px-8 py-6 font-mono text-[12.5px] leading-relaxed text-text/85 whitespace-pre-wrap">{text || 'Loading…'}</pre>
      <canvas ref={inner} className="pixel-veil" aria-hidden="true" />
    </dialog>
    </>
  );
}
