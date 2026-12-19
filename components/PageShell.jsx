import Shell from './Shell';
import Doodle from './Doodle';

export default function PageShell({ title, intro, doodle, flush = false, children }) {
  return (
    <Shell>
      <header className="page-head">
        <a href="/" className="rise font-mono text-[11px] text-mute hover:text-text no-underline">← home</a>
        <h1 className="rise page-title" style={{ '--i': 1 }}>{title}</h1>
        {intro && <p className="rise text-[15px] text-text/75 leading-relaxed mt-4 max-w-[38ch]" style={{ '--i': 2 }}>{intro}</p>}
        {doodle && <Doodle name={doodle} />}
      </header>
      <div className={`rise ${flush ? '' : 'hatch-top px-6 sm:px-9 pt-8 pb-16'}`} style={{ '--i': 3 }}>
        {children}
      </div>
    </Shell>
  );
}
