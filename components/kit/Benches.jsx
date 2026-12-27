'use client';

import { useRef, useState } from 'react';
import Glass, { names } from '../Glass';
import Branch from './Branch';
import Surge from './Surge';

const INKS = [['Ink', 'rgb(var(--c-pop))'], ['Sea', '#1f9d8a'], ['Gold', '#d9952b'], ['Ember', '#d2542f']];
const METALS = [['Mixed', undefined, 'conic-gradient(#4fa3e0, #4fbcae, #f3b74a, #8296ab, #4fa3e0)'], ['Blue', 'blue', '#4fa3e0'], ['Steel', 'steel', '#8296ab'], ['Gold', 'gold', '#f3b74a'], ['Sea', 'sea', '#4fbcae']];
const BARKS = [['Indigo', 'indigo', '#456da8'], ['Plum', 'plum', '#ea8ba6'], ['Ink', 'ink', '#6b6d73'], ['Gold', 'gold', '#efb443']];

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

export function BranchBench() {
  const [seed, setSeed] = useState(7);
  const [tone, setTone] = useState('indigo');
  const [done, copy] = useCopy();
  const tag = `<Branch seed={${seed}}${tone === 'indigo' ? '' : ` tone="${tone}"`} />`;
  return (
    <div className="kit">
      <Branch key={`${seed}${tone}`} seed={seed} tone={tone} className="kit-branch" />
      <div className="kit-bar">
        <Dots label="Colour" items={BARKS} value={tone} onPick={setTone} />
        <button type="button" className="kit-tag" aria-label={`Copy ${tag}`} onClick={() => copy('tag', tag)}><code aria-live="polite">{done ? 'Copied' : tag}</code></button>
        <button type="button" className="kit-btn" onClick={() => setSeed(1 + Math.floor(Math.random() * 999))}>Grow another</button>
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
