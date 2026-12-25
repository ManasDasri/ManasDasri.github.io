import { BLURBS } from '@/lib/marks';

const CARDS = ['sprout', 'atmos', 'flow', 'forme', 'gradient-works', 'unclaimed'];
const VECTOR = ['sprout', 'flow', 'forme', 'gradient-works', 'unclaimed', 'velora'];

export const keyOf = (p) => p.slug ?? p.name;
export const cardOf = (p) => (CARDS.includes(keyOf(p)) ? `/previews/${keyOf(p)}.webp` : null);

export function Logo({ id }) {
  return <img src={`/previews/${id}-icon.${VECTOR.includes(id) ? 'svg' : 'webp'}`} alt="" className="logo" />;
}

export default function Folder({ p, children }) {
  const key = keyOf(p), src = cardOf(p) ?? p.screenshots?.[0]?.src ?? `/og/project-${key}.png`;
  return (
    <li className="folder">
      <a href={p.slug ? `/projects/${p.slug}/` : p.link}>
        <span className="folder-box">
          <svg viewBox="0 0 340 250" aria-hidden="true"><path d="M14.500.500H182c7 0 11 3.500 14 9.500l9 18c3 6 7 9.500 14 9.500h106.500a14 14 0 0 1 14 14v184a14 14 0 0 1-14 14h-311a14 14 0 0 1-14-14v-221a14 14 0 0 1 14-14z" /></svg>
          <span className="folder-name" data-vt="title"><Logo id={key} /><b>{p.name}</b></span>
          <span className="folder-sheet"><img src={src} alt="" loading="lazy" data-vt="cover" /><img src={src} alt="" loading="lazy" /></span>
        </span>
        {!children && <span className="folder-about">{BLURBS[key] ?? p.tagline}</span>}
      </a>
      {children}
    </li>
  );
}
