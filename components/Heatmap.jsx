import Glass from './Glass';

const STEP = 6.4;
const nice = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export default function Heatmap({ icon, name, href, note, unit, days }) {
  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((lead + days.length) / 7);
  return (
    <div className="heat">
      <p><Glass name={icon} size={18} /><a href={href} target="_blank" rel="noopener noreferrer">{name}</a><span>{note}</span></p>
      <svg viewBox={`0 0 ${weeks * STEP - 1.4} ${7 * STEP - 1.4}`} role="img" aria-label={`${name}: ${note}`}>
        {days.map((d, i) => (
          <rect key={d.date} x={Math.floor((i + lead) / 7) * STEP} y={((i + lead) % 7) * STEP} width="5" height="5" rx="1.3" data-level={d.level} data-tip={`${d.count || 'No'} ${unit}${d.count === 1 ? '' : 's'}, ${nice(d.date)}`} />
        ))}
      </svg>
    </div>
  );
}
