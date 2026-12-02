'use client';

import { useEffect, useRef, useState } from 'react';

// AI mode: the page becomes what an agent reads, the site as plain markdown (/llms.txt), with
// a button to copy it into a chat. Opened from the nav; Esc or the button closes it.
export default function AiMode() {
  const dialog = useRef(null);
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const open = async () => {
    dialog.current.showModal();
    if (!text) setText(await fetch('/llms.txt').then((r) => r.text()).catch(() => 'Couldn’t load /llms.txt.'));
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
    <dialog ref={dialog} className="ai-mode" aria-label="AI mode: this site as plain text">
      <div className="sticky top-0 flex items-center gap-3 border-b border-line bg-paper/95 backdrop-blur px-5 py-3">
        <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
        <p className="font-mono text-[11px] text-mute mr-auto">AI mode · the site as an agent reads it · <a href="/llms.txt" className="underline hover:text-text">/llms.txt</a></p>
        <button type="button" onClick={copy} className="btn !py-1 !px-3 text-[12px]">{copied ? 'Copied' : 'Copy for your AI'}</button>
        <button type="button" onClick={() => dialog.current.close()} className="btn btn-solid !py-1 !px-3 text-[12px]">Exit</button>
      </div>
      <pre className="m-0 px-5 sm:px-8 py-6 font-mono text-[12.5px] leading-relaxed text-text/85 whitespace-pre-wrap">{text || 'Loading…'}</pre>
    </dialog>
  );
}
