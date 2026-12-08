import PageShell from '@/components/PageShell';
import resources from '@/content/resources.json';
import { RisoPrint } from '@/components/RisoScene';

export const metadata = {
  title: 'Resources · Manas Dasari',
  description: 'Links, tools and guides I keep coming back to.',
  alternates: { canonical: '/resources/' },
};

const linkClass = 'text-text underline decoration-line underline-offset-4 hover:decoration-signal hover:text-signal transition-colors';

// Edited at app.pagescms.org (see .pages.yml), or by hand in content/resources.json.
export default function Resources() {
  const groups = Object.entries(Object.groupBy(resources, (r) => r.category || 'misc'));
  return (
    <PageShell title="Resources" intro="Links, tools and guides I keep coming back to.">
      {!groups.length && <p className="text-sm text-mute">Nothing here yet.</p>}
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {groups.map(([label, items]) => (
          <div key={label}>
            <h3 className="text-[18px] text-text mb-3">{label}</h3>
            <ul className="list-none p-0 m-0 flex flex-col gap-4">
              {items.map((r) => (
                <li key={r.url} className="flex gap-4 text-sm leading-relaxed">
                  {/* a riso print of what it's about, generated from its words (components/RisoScene.jsx) */}
                  <RisoPrint seed={r.url} about={r} className="shrink-0 w-[88px] h-[66px] rounded-md border border-line" />
                  <span className="min-w-0">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{r.title}</a>
                    <span className="block font-mono text-[11px] text-mute mt-0.5">{new URL(r.url).hostname.replace(/^www\./, '')}</span>
                    {r.note && <span className="block text-mute mt-1">{r.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
