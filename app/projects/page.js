import { SiGithub } from 'react-icons/si';
import { byRank, projects } from '@/lib/data';
import PageShell from '@/components/PageShell';
import KoiShot from '@/components/KoiShot';

export const metadata = {
  title: 'Projects · Manas Dasari',
  description: 'Everything I’ve built: ML research, developer tools, real-time apps, quant research and an applied AI studio.',
  alternates: { canonical: '/projects/' },
};

const textLink = 'font-mono text-[11px] text-mute hover:text-text no-underline';

// Every project as a card, the featured ones first, then newest first: a picture (or, for one
// with nothing to show yet, the GitHub mark on a dotted tile), what it is, what it does, a line of evidence where
// there is one, and links to the site and the source.
export default function Projects() {
  const list = [...projects].sort(byRank);
  return (
    <PageShell title="Projects" intro="Everything I’ve built: ML research, developer tools, real-time apps and an applied AI studio.">
      <ul className="list-none m-0 p-0 grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {list.map((p) => {
          const site = p.link && !p.link.includes('github.com') ? p.link : null;
          const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link?.includes('github.com') ? p.link : null);
          const href = p.slug ? `/projects/${p.slug}/` : repo;
          const out = p.slug ? {} : { target: '_blank', rel: 'noopener noreferrer' };
          return (
            <li key={p.name} className="flex flex-col">
              <a href={href} {...out} className="group block no-underline" aria-label={p.name}>
                {p.screenshots?.length ? (
                  <KoiShot>
                    <img src={p.screenshots[0].src} alt="" loading="lazy" />
                  </KoiShot>
                ) : (
                <span className="shot-frame block">
                    {/* nothing to show yet: the GitHub mark on a dotted tile, since the source is what there is */}
                    <span className="flex w-full h-full items-center justify-center bg-[radial-gradient(rgb(var(--c-text)/0.18)_1.2px,transparent_1.3px)] [background-size:10px_10px]">
                      <SiGithub className="w-12 h-12 text-text/80" aria-hidden="true" />
                    </span>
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
                    <a href={site} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} website`} className={textLink}>site ↗</a>
                  )}
                  {repo && (
                    <a href={repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className={textLink}>code ↗</a>
                  )}
                </span>
              </div>
              <a
                href={href}
                {...out}
                className="w-fit text-2xl font-medium tracking-tight leading-tight text-text no-underline hover:underline underline-offset-4"
                style={p.slug ? { viewTransitionName: `project-${p.slug}` } : undefined}
              >
                {p.name}
              </a>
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
