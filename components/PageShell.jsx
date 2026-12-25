import Shell from './Shell';
import Glass from './Glass';
import Surge from './kit/Surge';

const ICONS = { Projects: ['folder'], Writing: ['pen'], Reading: ['book', 'sea'], Resources: ['bookmark', 'blue'], Components: ['toggle', 'steel'] };

export default function PageShell({ title, intro, art, children }) {
  const [icon, tone] = ICONS[title] ?? [];
  return (
    <Shell art={art}>
      <header className="page-head">
        <h1 className="rise morph page-title" data-vt="title">{icon && <Glass name={icon} tone={tone} size={38} />}{title}</h1>
        <p className="page-intro"><Surge>{intro}</Surge></p>
      </header>
      {children}
    </Shell>
  );
}
