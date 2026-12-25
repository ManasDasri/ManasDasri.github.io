import Shell from './Shell';
import Wet from './Wet';

export default function PageShell({ title, intro, art, children }) {
  return (
    <Shell art={art}>
      <header className="page-head">
        <h1 className="rise morph page-title" data-vt="title">{title}</h1>
        <p className="page-intro"><Wet>{intro}</Wet></p>
      </header>
      {children}
    </Shell>
  );
}
