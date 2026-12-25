import { byRank, projects } from '@/lib/data';
import PageShell from '@/components/PageShell';
import KoiShot from '@/components/KoiShot';
import { RisoPrint } from '@/components/RisoScene';
import { inksFor } from '@/lib/press';
import Rosette from '@/components/Rosette';

export const metadata = {
  title: 'Projects · Manas Dasari',
  description: 'Everything I’ve built: ML research, developer tools, real-time apps, quant research and an applied AI studio.',
  alternates: { canonical: '/projects/' },
};

const textLink = 'font-mono text-[11px] text-mute hover:text-text no-underline';

export default function Projects() {
  const list = [...projects].sort(byRank);
  return (
    <PageShell title="Projects" intro="Everything I’ve built: ML research, developer tools, real-time apps and an applied AI studio." doodle="projects" flush>
      <ul className="lit ruled list-none m-0 p-0 sm:grid-cols-2">
        {list.map((p) => {
          const site = p.link && !p.link.includes('github.com') ? p.link : null;
          const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link?.includes('github.com') ? p.link : null);
          const href = p.slug ? `/projects/${p.slug}/` : repo;
          const out = p.slug ? {} : { target: '_blank', rel: 'noopener noreferrer' };
          return (
            <li key={p.name} className="project-cell">
              <a href={href} {...out} className="group block no-underline" aria-label={p.name}>
                {p.screenshots?.length ? (
                  <KoiShot>
                    <img src={p.screenshots[0].src} alt="" loading="lazy" />
                  </KoiShot>
                ) : (
                <span className="shot" style={{ background: inksFor(p.slug)[0] }}>
                  <RisoPrint scene={p.slug} inks={inksFor(p.slug)} className="shot-art" />
                </span>
                )}
              </a>
              <div className="flex items-start justify-between gap-3 mt-3">
                <span className="font-mono text-[11px] text-mute pt-1">
                  {p.kind}
                  {p.badge ? ` · ${p.badge}` : ''}
                </span>
                <span className="flex items-center gap-3 pt-1">
                  {site && (
                    <a href={site} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} website`} className={`${textLink} tap`}>site ↗</a>
                  )}
                  {repo && (
                    <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className={`${textLink} tap`}>code ↗</a>
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 mt-1">
                <a
                  href={href}
                  {...out}
                  className="w-fit font-fancy text-[1.6rem] leading-tight text-text no-underline hover:underline underline-offset-4"
                  style={p.slug ? { viewTransitionName: `project-${p.slug}` } : undefined}
                >
                  {p.name}
                </a>
                <Rosette name={p.name} at="cell" detail={9} className="cell-seal" />
              </div>
              <p className="text-sm text-text/75 leading-relaxed mt-2 mb-0 line-clamp-3">{p.description}</p>
              {p.proof && <p className="font-mono text-[11px] leading-relaxed text-text mt-2 mb-0">{p.proof}</p>}
              <p className="font-mono text-[11px] text-mute mt-3 mb-0">{p.tags.map((t) => t.label).join(' · ')}</p>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
