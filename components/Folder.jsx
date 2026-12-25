import { MARKS } from '@/lib/marks';

const CARDS = ['sprout', 'flow', 'forme', 'gradient-works', 'unclaimed'];
const LOGOS = { sprout: 'sprout-icon.svg', flow: 'flow-icon.svg', forme: 'forme-icon.svg', atmos: 'atmos-icon.webp' };

export const keyOf = (p) => p.slug ?? p.name;
export const cardOf = (p) => (CARDS.includes(keyOf(p)) ? `/previews/${keyOf(p)}.webp` : null);

export function Logo({ id: key }) {
  if (LOGOS[key]) return <img src={`/previews/${LOGOS[key]}`} alt="" className="logo" />;
  return <svg viewBox="0 0 24 24" className="logo logo-mark" aria-hidden="true"><path d={MARKS[key]?.[1] ?? 'M4 4h16v16H4z'} /></svg>;
}

export default function Folder({ p, children }) {
  const key = keyOf(p);
  return (
    <li className="folder">
      <a href={p.slug ? `/projects/${p.slug}/` : p.link}>
        <span className="folder-tab">
          <Logo id={key} /><b>{p.name}</b>
          <svg viewBox="0 0 34 36" aria-hidden="true"><path d="M0 0C9 0 12 5 16 14L20 24C24 33 27 36 34 36H0z" /></svg>
        </span>
        <span className="folder-body">
          <img src={cardOf(p) ?? p.screenshots?.[0]?.src ?? `/og/project-${key}.png`} alt="" loading="lazy" className="folder-sheet" />
          <span className="folder-flap">
            <span>{(MARKS[key]?.[2] ?? p.tagline).replace(/\.$/, '')}</span>
            <time>{p.started?.slice(0, 4)}</time>
          </span>
        </span>
      </a>
      {children}
    </li>
  );
}
