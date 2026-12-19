import PageShell from '@/components/PageShell';
import resources from '@/content/resources.json';
import { RisoPrint } from '@/components/RisoScene';

export const metadata = {
  title: 'Resources · Manas Dasari',
  description: 'Links, tools and guides I keep coming back to.',
  alternates: { canonical: '/resources/' },
};

export default function Resources() {
  const groups = Object.entries(Object.groupBy(resources, (r) => r.category || 'misc'));
  return (
    <PageShell title="Resources" intro="Links, tools and guides I keep coming back to." doodle="resources" flush>
      {!groups.length && <p className="px-6 sm:px-9 pb-12 text-sm text-mute">Nothing here yet.</p>}
      {groups.map(([label, items]) => (
        <section key={label} aria-label={label} className="hatch-top pt-10 pb-14">
          <h2 className="sec-title capitalize px-6 sm:px-9 mb-6">{label}</h2>
          <ul className="lit ruled sm:grid-cols-3 list-none m-0 p-0">
            {items.map((r) => (
              <li key={r.url} className="grid grid-cols-[minmax(0,1fr)]">
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="resource">
                  <RisoPrint seed={r.url} about={r} className="resource-print" />
                  <span className="cert-title">{r.title}</span>
                  <span className="font-mono text-[11px] text-mute">{new URL(r.url).hostname.replace(/^www\./, '')}</span>
                  {r.note && <span className="text-[13.5px] leading-relaxed text-text/75">{r.note}</span>}
                </a>
              </li>
            ))}
            {items.length % 3 > 0 && <li className="bg-paper max-sm:hidden" style={{ gridColumn: `span ${3 - (items.length % 3)}` }} aria-hidden="true" />}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
