import { ringPath, sealRings } from '@/lib/seal';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function Rosette({ name, at = 'seal', rings = sealRings(name), detail, className = '' }) {
  return (
    <svg className={`rosette ${className}`} viewBox="-104 -104 208 208" aria-hidden="true">
      {rings.map((r, k) => {
        const id = `${at}-${slug(name)}-${k}`;
        return (
          <g key={k} className="rosette-ring">
            <path id={id} pathLength="1" d={ringPath(r, detail)} />
            {Array.from({ length: r.lobes - 1 }, (_, i) => (
              <use key={i} href={`#${id}`} transform={`rotate(${(((i + 1) * 360) / r.lobes).toFixed(2)})`} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
