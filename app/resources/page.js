import PageShell from '@/components/PageShell';
import resources from '@/content/resources.json';

export const metadata = {
  title: 'Resources · Manas Dasari',
  description: 'Links, tools and guides I keep coming back to.',
  alternates: { canonical: '/resources/' },
};

export default function Resources() {
  const groups = Object.entries(Object.groupBy(resources, (r) => r.category || 'misc'));
  return (
    <PageShell title="Resources" intro="Links, tools and guides I keep coming back to." art={['shark']}>
      {!groups.length && <p className="text-sm text-mute">Nothing here yet.</p>}
      {groups.map(([label, items]) => (
        <section key={label} aria-label={label} className="part">
          <h2 className="sec-title capitalize mb-5">{label}</h2>
          <ul className="mounts">
            {items.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer">
                  <span className="mount">{r.art ? <img src={`/resources/${r.art}.webp`} alt="" loading="lazy" width="816" height="520" /> : <i className="mount-print" />}</span>
                  <b>{r.title}</b>
                  <span className="mount-line">{new URL(r.url).hostname.replace(/^www\./, '')}</span>
                  {r.note && <span className="mount-line">{r.note}</span>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
