'use client';

import { useEffect, useRef, useState } from 'react';

const EMAIL = 'mailto:dasarimanas049@gmail.com';
const READY = [
  ['what does Manas build?', 'developer tools and machine learning experiments, mostly. Sprout maps codebases, Flow is for studying with friends, and Atmos shows the air quality across India.', '/projects/'],
  ['open to work?', 'yes! AI/ML internships, research internships and freelance work.', EMAIL],
  ['what’s the stack?', 'Rust, Go, Python and TypeScript, mostly. the Stack section has the full list.', '/#stack'],
];

const HELLO = { who: 'xeno', say: 'hi, i’m xeno! ask me anything about Manas, or let me show you around.' };

export function Words({ say }) {
  return say.split(' ').map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>);
}

export default function XenoChat({ open, log, setLog, busy, setBusy, onTour, onClose }) {
  const [text, setText] = useState('');
  const input = useRef(null), form = useRef(null), fold = useRef(null);
  const asked = log.findLast((m) => m.who === 'you'), answer = log.findLast((m) => m.who === 'xeno') ?? HELLO;

  useEffect(() => {
    if (!open) return;
    if (matchMedia('(hover: hover)').matches) input.current.focus({ preventScroll: true });
    let gone = false;
    Promise.allSettled(fold.current.getAnimations().map((a) => a.finished)).then(() => {
      if (!gone) form.current.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    return () => { gone = true; };
  }, [open, answer]);

  const add = (...lines) => setLog((l) => [...l, ...lines]);
  const send = async (e) => {
    e.preventDefault();
    const q = text.trim();
    if (!q || busy) return;
    setText('');
    add({ who: 'you', say: q });
    setBusy(true);
    let line;
    try {
      const res = await fetch(location.hostname === 'localhost' ? 'http://localhost:8787' : 'https://xeno.nyxenn.xyz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(25000),
        body: JSON.stringify({ q, past: log.slice(-4).map(({ who, say }) => ({ who, say })) }),
      });
      if (res.status === 429) line = { say: 'that’s all the questions i can take today. the ones below i know by heart.' };
      else if (res.ok) line = await res.json();
      else throw new Error(res.status);
    } catch {
      line = { say: 'i can’t think right now. the ones below i know by heart.' };
    }
    add({ ...line, who: 'xeno' });
    setBusy(false);
  };

  return (
    <div ref={fold} className="xeno-talk" data-open={open || undefined} inert={open ? undefined : ''}>
      <div className="xeno-fold">
        <div className="xeno-page">
          <div className="xeno-words" data-asked={asked ? '' : undefined} aria-live="polite">
            {asked && <p className="xeno-asked">{asked.say}</p>}
            {busy ? (
              <p className="xeno-dots" role="status" aria-label="Xeno is thinking"><i /><i /><i /></p>
            ) : (
              <p key={log.length} className="xeno-answer">
                <Words say={answer.say} />
                {answer.link && <a href={answer.link} className="xeno-link" style={{ '--i': answer.say.split(' ').length }}>{answer.link === EMAIL ? 'email Manas' : 'take a look'}</a>}
              </p>
            )}
          </div>
          <div className="xeno-try">
            {READY.map(([q, say, link]) => <button key={q} type="button" disabled={busy} onClick={() => add({ who: 'you', say: q }, { who: 'xeno', say, link })}>{q}</button>)}
            <button type="button" onClick={onTour}>show me around</button>
            <button type="button" onClick={onClose}>bye</button>
          </div>
          <form ref={form} className="xeno-ask" onSubmit={send}>
            <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="write to xeno on this line" aria-label="Ask Xeno about Manas" enterKeyHint="send" autoComplete="off" />
            {text.trim() ? <button type="submit" disabled={busy} aria-label="Send">↵</button> : <span className="xeno-note">AI, can be wrong</span>}
          </form>
        </div>
      </div>
    </div>
  );
}
