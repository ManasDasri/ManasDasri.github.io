'use client';

import { useEffect, useRef, useState } from 'react';

const EMAIL = 'mailto:dasarimanas049@gmail.com';
const READY = [
  ['what does Manas build?', 'developer tools and machine learning experiments, mostly. Sprout maps codebases, Flow is for studying with friends, and Atmos shows the air quality across India.', '/projects/'],
  ['open to work?', 'yes! AI/ML internships, research internships and freelance work.', EMAIL],
  ['what’s the stack?', 'Rust, Go, Python and TypeScript, mostly. the Stack section has the full list.', '/#stack'],
];

export function Words({ say }) {
  return say.split(' ').map((w, i) => <span key={i} style={{ '--i': i }}>{w} </span>);
}

export default function XenoChat({ log, setLog, busy, setBusy, onTour, onClose }) {
  const [text, setText] = useState('');
  const box = useRef(null), input = useRef(null), tour = useRef(null);

  useEffect(() => {
    (matchMedia('(hover: hover)').matches ? input : tour).current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [log, busy]);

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
      if (res.status === 429) line = { say: 'that’s all the questions i can take today. these i know by heart:', help: true };
      else if (res.ok) line = await res.json();
      else throw new Error(res.status);
    } catch {
      line = { say: 'i can’t think right now. these i know by heart:', help: true };
    }
    add({ ...line, who: 'xeno' });
    setBusy(false);
  };

  return (
    <>
      <div ref={box} className="xeno-log" aria-live="polite">
        <p><Words say="hi, i’m xeno! ask me anything about Manas, or take the tour." /></p>
        {log.map((m, i) => (
          <p key={i} className={m.who === 'you' ? 'xeno-you' : undefined}>
            {m.who === 'you' ? m.say : <Words say={m.say} />}
            {m.link && <a href={m.link} className="xeno-link" style={{ '--i': m.say.split(' ').length }}>{m.link === EMAIL ? 'email Manas' : 'take a look'}</a>}
          </p>
        ))}
        {busy && <p className="xeno-dots" role="status" aria-label="Xeno is thinking"><i /><i /><i /></p>}
      </div>
      {(!log.length || log.at(-1).help) && (
        <div className="xeno-ready">
          {READY.map(([q, say, link]) => <button key={q} type="button" onClick={() => add({ who: 'you', say: q }, { who: 'xeno', say, link })}>{q}</button>)}
        </div>
      )}
      <form className="xeno-ask" onSubmit={send}>
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={300} placeholder="text xeno" aria-label="Ask Xeno about Manas" enterKeyHint="send" autoComplete="off" />
        <button type="submit" aria-label="Send" disabled={!text.trim() || busy}>↑</button>
      </form>
      <div className="xeno-acts">
        <button ref={tour} type="button" className="xeno-go" onClick={onTour}>show me around</button>
        <button type="button" className="xeno-no" onClick={onClose}>bye</button>
        <span className="xeno-note">AI, can be wrong</span>
      </div>
    </>
  );
}
