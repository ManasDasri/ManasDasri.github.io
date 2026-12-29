import { BLURBS, GRAINS, grain } from '@/lib/marks';

const CARDS = ['sprout', 'atmos', 'flow', 'forme', 'gradient-works', 'unclaimed'];
const RASTER = ['atmos', 'linklab'];

export const keyOf = (p) => p.slug ?? p.name;
export const cardOf = (p) => (CARDS.includes(keyOf(p)) ? `/previews/${keyOf(p)}.webp` : null);

export function Logo({ id }) {
  return <img src={`/previews/${id}-icon.${RASTER.includes(id) ? 'webp' : 'svg'}`} alt="" className="logo" />;
}

const TYPE = { numo: 'app', sprout: 'tool', atmos: 'app', flow: 'app', forme: 'library', 'clause-risk-review': 'ml', nerv: 'research', kairon: 'research', velora: 'app', 'gradient-works': 'studio', unclaimed: 'tool', linklab: 'rust' };

export default function Folder({ p, children }) {
  const key = keyOf(p);
  const wide = Math.max(0, Math.min(76, Math.round((TYPE[key].length + p.name.length) * 8.4 - 112)));
  const shape = `M14.5.5H${197 + wide}c7 0 11 3.5 14 9.5l9 18c3 6 7 9.5 14 9.5h${91.5 - wide}a14 14 0 0 1 14 14v184a14 14 0 0 1-14 14h-311a14 14 0 0 1-14-14v-221a14 14 0 0 1 14-14z`;
  return (
    <li className="folder">
      <a href={p.slug ? `/projects/${p.slug}/` : p.link}>
        <span className="folder-box">
          <svg viewBox="0 0 340 250" aria-hidden="true"><clipPath id={`folder-${key}`} clipPathUnits="objectBoundingBox"><path d={shape} transform="scale(0.0029412 0.004)" /></clipPath><path d={shape} /></svg>
          <span className="grain" style={{ ...grain(GRAINS[key]), clipPath: `url(#folder-${key})` }} />
          <span className="folder-name">
            <Logo id={key} /><span>{TYPE[key]} /</span><b data-vt="title">{p.name}</b>
            <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 9.500l7-7M3.800 2.500h5.700v5.700" /></svg>
          </span>
          <span className="folder-sheet" data-vt="cover"><img src={`/folders/${key}.webp`} alt="" loading="lazy" />{p.building && <span className="building"><i />Under construction<b>{p.badge}</b></span>}</span>
        </span>
        {!children && <span className="folder-about">{BLURBS[key] ?? p.tagline}</span>}
      </a>
      {children}
    </li>
  );
}
