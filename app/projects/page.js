import { byRank, projects } from '@/lib/data';
import PageShell from '@/components/PageShell';
import Folder from '@/components/Folder';

export const metadata = {
  title: 'Projects · Manas Dasari',
  description: 'Everything I’ve built: ML research, developer tools, real-time apps, quant research and an applied AI studio.',
  alternates: { canonical: '/projects/' },
};

const FIRST = ['forme', 'flow', 'atmos', 'sprout', 'numo'];
const order = (a, b) => FIRST.indexOf(b.slug) - FIRST.indexOf(a.slug) || byRank(a, b);
const out = { target: '_blank', rel: 'noopener noreferrer' };

export default function Projects() {
  return (
    <PageShell title="Projects" intro="Everything I’ve built: developer tools, real-time apps, ML research and an applied AI studio. Open a folder to see how each one works." art={['shark', 'ray', 'turtle']}>
      <section className="part">
        <ul className="folders">
          {[...projects].sort(order).map((p) => {
            const site = p.link && !p.link.includes('github.com') ? p.link : null;
            const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link);
            return (
              <Folder key={p.name} p={p}>
                <p className="folder-about">{p.description}</p>
                <p className="folder-links">
                  <span>{p.kind}</span>
                  {p.film && <a href={`/projects/${p.slug}/#film`} aria-label={`${p.name} launch film`}>Film</a>}
                  {site && <a href={site} {...out} aria-label={`${p.name} website`}>Site ↗</a>}
                  <a href={repo} {...out} aria-label={`${p.name} on GitHub`}>Code ↗</a>
                </p>
              </Folder>
            );
          })}
        </ul>
      </section>
    </PageShell>
  );
}
