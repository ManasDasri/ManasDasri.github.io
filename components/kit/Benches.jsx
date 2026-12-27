'use client';

import { useRef, useState } from 'react';
import Glass, { names } from '../Glass';
import Signature from './Signature';
import Surge from './Surge';

const INKS = [['Ink', 'rgb(var(--c-pop))'], ['Sea', '#1f9d8a'], ['Gold', '#d9952b'], ['Ember', '#d2542f']];
const METALS = [['Mixed', undefined, 'conic-gradient(#4fa3e0, #4fbcae, #f3b74a, #8296ab, #4fa3e0)'], ['Blue', 'blue', '#4fa3e0'], ['Steel', 'steel', '#8296ab'], ['Gold', 'gold', '#f3b74a'], ['Sea', 'sea', '#4fbcae']];
const PENS = [['Black', 'rgb(var(--c-text))', 'rgb(var(--c-text))'], ['Blue', 'rgb(var(--c-pop))', 'rgb(var(--c-pop))'], ['Sea', '#1f9d8a'], ['Ember', '#d2542f']];
const PAD = [1000, 460];
const HELLO = '150 268 0 196 214 37 226 130 90 214 92 116 192 118 158 182 210 217 176 322 277 196 262 356 228 226 385 248 250 418 246 304 454 268 322 474 302 290 516 340 246 548 332 214 572 304 232 611 302 290 653 330 322 682 372 296 725 424 196 796 434 118 842 416 96 861 398 150 932 396 270 1002 422 322 1037 462 292 1091 512 196 1156 522 118 1202 504 96 1222 486 150 1293 484 270 1362 510 322 1398 556 290 1456 596 234 1497 570 220 1527 544 262 1573 560 316 1612 604 312 1651 626 262 1693 604 224 1724 640 236 1772 706 224 1813 800 206 1864';

const thin = (s) => {
  if (s.length < 3) return s;
  const a = s[0], b = s[s.length - 1], long = Math.hypot(b.x - a.x, b.y - a.y);
  let far = 0, at = 0;
  for (let i = 1; i < s.length - 1; i++) {
    const off = long ? Math.abs((b.x - a.x) * (a.y - s[i].y) - (a.x - s[i].x) * (b.y - a.y)) / long : Math.hypot(s[i].x - a.x, s[i].y - a.y);
    if (off > far) [far, at] = [off, i];
  }
  return far < 2 ? [a, b] : [...thin(s.slice(0, at + 1)).slice(0, -1), ...thin(s.slice(at))];
};

function useCopy() {
  const [done, setDone] = useState(null), timer = useRef(0);
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    clearTimeout(timer.current);
    dispatchEvent(new Event('copied'));
    setDone(key);
    timer.current = setTimeout(() => setDone(null), 1600);
  };
  return [done, copy];
}

function Dots({ label, items, value, onPick }) {
  return (
    <div className="kit-dots" role="group" aria-label={label}>
      {items.map(([name, pick, dot = pick]) => (
        <button key={name} type="button" aria-label={name} aria-pressed={pick === value} onClick={() => onPick(pick)}><i style={{ '--dot': dot }} /></button>
      ))}
    </div>
  );
}

export function SignBench() {
  const [strokes, setStrokes] = useState([]);
  const [color, setColor] = useState(PENS[0][1]);
  const [weight, setWeight] = useState(11);
  const [live, setLive] = useState(false);
  const [run, setRun] = useState(0);
  const [done, copy] = useCopy();
  const pen = useRef(false), clock = useRef(0), idle = useRef(0);
  const again = () => { setLive(false); setRun((n) => n + 1); };
  const point = (e, now) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: Math.round(((e.clientX - r.left) / r.width) * PAD[0]), y: Math.round(((e.clientY - r.top) / r.height) * PAD[1]), t: Math.round(now - clock.current) };
  };
  const down = (e) => {
    if (!e.isPrimary || e.button) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    clearTimeout(idle.current);
    pen.current = true;
    const last = strokes.at(-1)?.at(-1);
    clock.current = e.timeStamp - (last ? last.t + 140 : 0);
    setLive(true);
    setStrokes([...strokes, [point(e, e.timeStamp)]]);
  };
  const drag = (e) => {
    if (!pen.current) return;
    const p = point(e, e.timeStamp);
    setStrokes((all) => {
      const now = all.at(-1), q = now.at(-1);
      return Math.hypot(p.x - q.x, p.y - q.y) < 5 ? all : [...all.slice(0, -1), [...now, p]];
    });
  };
  const up = () => {
    if (!pen.current) return;
    pen.current = false;
    setStrokes((all) => [...all.slice(0, -1), thin(all.at(-1))]);
    idle.current = setTimeout(again, 900);
  };
  const clear = () => { clearTimeout(idle.current); setStrokes([]); again(); };
  const ink = strokes.length ? strokes.map((s) => s.map((p) => `${p.x} ${p.y} ${p.t}`).join(' ')).join('|') : HELLO;
  const tag = `<Signature${weight === 9 ? '' : ` weight={${weight}}`} style={{ width: 240 }} ink="${ink}" />`;
  return (
    <div className="kit">
      <div className="kit-pad" style={{ color }} onPointerDown={down} onPointerMove={drag} onPointerUp={up} onPointerCancel={up}>
        <Signature key={live ? 'live' : run} ink={ink} weight={weight} still={live} box={`0 0 ${PAD.join(' ')}`} />
        <span>{!strokes.length ? 'Sign here' : live ? 'Lift your pen and it signs back' : 'Add another stroke, or copy it below'}</span>
      </div>
      <div className="kit-bar">
        <Dots label="Ink" items={PENS} value={color} onPick={setColor} />
        <label>Nib <input type="range" min="5" max="20" value={weight} onChange={(e) => setWeight(+e.target.value)} /></label>
        <button type="button" className="kit-btn" onClick={again}>Replay</button>
        <button type="button" className="kit-btn" disabled={!strokes.length} onClick={clear}>Clear</button>
        <button type="button" className="kit-btn" onClick={() => copy('tag', tag)}><span aria-live="polite">{done ? 'Copied' : strokes.length ? 'Copy my signature' : 'Copy this one'}</span></button>
      </div>
    </div>
  );
}

export function SurgeBench() {
  const [text, setText] = useState('Every word arrives a moment after the last, like ink finding the paper.');
  const [ink, setInk] = useState(INKS[0][1]);
  const [step, setStep] = useState(60);
  const [run, setRun] = useState(0);
  const again = () => setRun((n) => n + 1);
  return (
    <div className="kit">
      <div className="kit-stage"><p key={run} style={{ '--surge': ink, '--surge-step': `${step}ms` }}><Surge>{text}</Surge></p></div>
      <div className="kit-bar">
        <input type="text" value={text} maxLength={140} aria-label="Your text" onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && again()} />
        <Dots label="Colour" items={INKS} value={ink} onPick={(c) => { setInk(c); again(); }} />
        <label>Gap <input type="range" min="10" max="160" step="10" value={step} onChange={(e) => { setStep(+e.target.value); again(); }} /></label>
        <button type="button" className="kit-btn" onClick={again}>Replay</button>
      </div>
    </div>
  );
}

export function IconBench() {
  const [metal, setMetal] = useState();
  const [done, copy] = useCopy();
  const take = (name) => copy(name, `<Glass name="${name}"${metal ? ` tone="${metal}"` : ''} />`);
  return (
    <div className="kit">
      <div className="kit-icons">
        {names.map((name) => (
          <button key={name} type="button" aria-label={`Copy the ${name} tag`} onClick={() => take(name)}><Glass name={name} size={44} tone={metal} /><span aria-live="polite">{done === name ? 'Copied' : name}</span></button>
        ))}
      </div>
      <div className="kit-bar">Metal <Dots label="Metal" items={METALS} value={metal} onPick={setMetal} /></div>
    </div>
  );
}

export function Install({ font, runs }) {
  const [way, setWay] = useState('npx');
  const [done, copy] = useCopy();
  return (
    <div className="kit kit-code">
      <div className="kit-bar kit-run">
        <div className="kit-ways" role="group" aria-label="Install with">
          {Object.keys(runs).map((name) => <button key={name} type="button" className={`kit-tab ${font}`} aria-pressed={name === way} onClick={() => setWay(name)}>{name}</button>)}
        </div>
        <code className={font}>{runs[way].split(' ').map((word, i) => <span key={word} className={`t-${i === 0 ? 'key' : /nyxenn/.test(word) ? 'str' : i === 1 ? 'prop' : 'fun'}`}>{i ? ` ${word}` : word}</span>)}</code>
        <button type="button" className="kit-btn" onClick={() => copy('run', runs[way])}>{done === 'run' ? 'Copied' : 'Copy'}</button>
      </div>
    </div>
  );
}
