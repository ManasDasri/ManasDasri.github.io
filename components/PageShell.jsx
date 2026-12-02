import Shell from './Shell';

// An index page (projects, writing, reading): a way home, a title, then the page's content.
export default function PageShell({ title, intro, children }) {
  return (
    <Shell>
      <header className="px-6 sm:px-9 pt-10 pb-8">
        <a href="/" className="rise font-mono text-[11px] text-mute hover:text-text no-underline">← home</a>
        <h1 className="rise text-[clamp(2.4rem,7vw,3.4rem)] font-medium tracking-tight leading-none mt-6" style={{ '--i': 1 }}>{title}</h1>
        {intro && <p className="rise text-mute leading-relaxed mt-4 max-w-[52ch]" style={{ '--i': 2 }}>{intro}</p>}
      </header>
      <div className="rise hatch-top px-6 sm:px-9 pt-8 pb-16" style={{ '--i': 3 }}>
        {children}
      </div>
    </Shell>
  );
}
