import { notFound } from 'next/navigation';
import { projects, tints } from '@/lib/data';
import Shell from '@/components/Shell';
import { cardOf, Logo } from '@/components/Folder';
import ReadingPill from '@/components/ReadingPill';
import Section from '@/components/Section';
import Diagram from '@/components/Diagram';
import Surge from '@/components/kit/Surge';
import LiveStatus from '@/components/LiveStatus';
import Gallery from '@/components/Gallery';
import Film from '@/components/Film';
import RepoStats from '@/components/RepoStats';
import SproutTerminal from '@/components/SproutTerminal';
import Study from '@/components/Study';
import { getTickerData, recentCommits } from '@/lib/ticker';

const detailed = projects.filter((p) => p.slug);
const hostOf = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const linkClass = 'btn';

export const dynamicParams = false;

export function generateStaticParams() {
  return detailed.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = detailed.find((p) => p.slug === params.slug);
  const image = { url: `/og/project-${p.slug}.png`, width: 1200, height: 630, alt: `${p.name}: ${p.tagline ?? p.kind}` };
  return {
    title: `${p.name} · Manas Dasari`,
    description: p.tagline ?? p.description,
    openGraph: { title: p.name, description: p.tagline ?? p.description, url: `/projects/${p.slug}/`, images: [image] },
    twitter: { card: 'summary_large_image', images: [image] },
  };
}

export default async function ProjectPage({ params }) {
  const i = detailed.findIndex((p) => p.slug === params.slug);
  if (i < 0) notFound();
  const p = detailed[i];
  const next = detailed[(i + 1) % detailed.length];
  const prev = detailed[(i - 1 + detailed.length) % detailed.length];
  const card = p.film ? null : cardOf(p);
  const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link?.includes('github.com') ? p.link : null);
  const stats = p.repo === 'Sprout-DevLabs/sprout' ? (await getTickerData()).sproutStats : null;
  const repoName = repo?.match(/github\.com\/([^/]+\/[^/#?]+)/)?.[1];
  const commits = repoName && p.features ? await recentCommits(repoName) : null;

  return (
    <Shell art={['ray', 'turtle-left']} pill={<ReadingPill />}>
        <header className="page-head">
          <nav aria-label="Projects" className="rise flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-mute">
            <a href="/projects/" className="hover:text-text">
              ← all projects
            </a>
            <span className="ml-auto flex gap-4">
              <a href={`/projects/${prev.slug}/`} className="hover:text-text">‹ {prev.name}</a>
              <a href={`/projects/${next.slug}/`} className="hover:text-text">{next.name} ›</a>
            </span>
          </nav>
          <div className="rise morph flex items-center gap-5 mt-10 mb-3" style={{ '--i': 1 }}>
            {p.statusUrl ? (
              <LiveStatus url={p.statusUrl} label={p.status} />
            ) : (
              <span className="text-[13px] text-mute">{p.status}{p.building && <span className="beta">{p.badge}</span>}</span>
            )}
          </div>
          <h1
            className="rise morph page-title flex items-center gap-4"
            data-vt="title"
            style={{ '--i': 2 }}
          >
            <Logo id={p.slug} />{p.name}
          </h1>
          {p.tagline && <p className="rise text-[17px] font-medium text-text mt-4" style={{ '--i': 3 }}>{p.tagline}</p>}
          {p.coCreator && (
            <p className="rise text-sm text-mute mt-2" style={{ '--i': 3 }}>
              Created by Manas Dasari and <a href={p.coCreator.href} target="_blank" rel="noopener noreferrer" className="ink-link">{p.coCreator.name}</a>
            </p>
          )}
          <p className="post-lede"><Surge>{p.description}</Surge></p>
          <div className="rise flex flex-wrap gap-x-6 gap-y-2 mt-6" style={{ '--i': 5 }}>
            {p.slug === 'numo' && <a href="/projects/numo/beta/" className="btn btn-solid">Apply for the beta</a>}
            {p.link && !p.link.includes('github.com') && (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {p.linkLabel ?? hostOf(p.link)}
              </a>
            )}
            {repo && (
              <a href={repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
                source on GitHub
              </a>
            )}
          </div>
          {stats && (
            <div className="rise mt-6" style={{ '--i': 6 }}>
              <RepoStats repo={p.repo} stats={stats} />
            </div>
          )}
          {p.film && <Film slug={p.slug} name={p.name} seconds={p.film} />}
          {card && <img src={card} alt={`${p.name}’s social preview card`} width="800" height="420" data-vt="cover" className="rise morph cover" style={{ '--i': 6 }} />}
        </header>

        {p.problem && (
          <dl className="grid gap-5 sm:grid-cols-2 m-0 mb-14">
            {[
              ['The problem', p.problem],
              [p.coCreator ? 'What we built' : 'What I built', p.built],
            ].map(([k, v]) => (
              <div key={k} className="card">
                <dt className="font-semibold text-[15px] leading-none text-text first-letter:uppercase">{k}</dt>
                <dd className="m-0 mt-3 text-sm leading-relaxed text-text/85">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        {p.screenshots && (
          <div className="part">
            <Gallery shots={p.screenshots} cover={!p.film && !card} />
          </div>
        )}

        {p.slug === 'sprout' && (
          <Section id="try" title="Try Sprout right here" note="real sprout output on this site’s own repo; type help, or tap a command">
            <SproutTerminal />
          </Section>
        )}

        {p.study && <Study study={p.study} />}

        {p.features && <Section id="features" title={p.study ? 'The pipeline' : `What ${p.name} does`}>
          <ul className="list-none p-0 m-0 flex flex-col gap-3 max-w-[68ch]">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed text-text/90">
                <span className="mt-[7px] w-[7px] h-[7px] rounded-[1px] bg-pop flex-shrink-0" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Section>}

        {p.layers && <Section id="architecture" title={`How ${p.name} is built`} note="each layer feeds the one below">
          <Diagram layers={p.layers} />
          <div className="flex flex-wrap gap-2 mt-8">
            {p.tags.map((t) => {
              const Icon = t.icon;
              return (
                <span key={t.label} className="stack-pill">
                  {Icon && <Icon className="w-3.5 h-3.5" style={{ color: tints[t.label] }} aria-hidden="true" />}
                  {t.label}
                </span>
              );
            })}
          </div>
        </Section>}

        {commits?.length > 0 && (
          <section className="part" aria-labelledby="activity">
            <h2 id="activity" className="sec-title mb-4">Latest commits</h2>
            <ol className="list-none m-0 p-0">
              {commits.map((c) => (
                <li key={c.sha}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[4rem_1rem_1fr_auto] items-center gap-x-3 py-1 no-underline">
                    <span className="font-mono text-[12px] text-mute">{new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}</span>
                    <svg viewBox="0 0 16 16" className="w-4 h-4 text-mute" aria-hidden="true"><path d="M0 8h4.5M11.5 8H16" stroke="currentColor" strokeWidth="1.3" /><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                    <span className="text-[13px] text-text/80 truncate group-hover:text-text">{c.message}</span>
                    <span className="font-mono text-[12px] text-mute group-hover:text-text">{c.sha}</span>
                  </a>
                </li>
              ))}
            </ol>
            <a href={`${repo}/commits`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 text-sm text-text/80 hover:text-text no-underline">
              <svg viewBox="0 0 16 16" className="w-4 h-4" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
              All activity for {p.name} on GitHub <span aria-hidden="true">↗</span>
            </a>
          </section>
        )}

        <a
          href={`/projects/${next.slug}/`}
          className="next-project group no-underline"
        >
          <span className="text-[13px] text-mute">Next project</span>
          <span
            className="flex items-center gap-3 w-fit mt-2 page-title"
            data-vt="title"
          >
            <Logo id={next.slug} />{next.name}
          </span>
        </a>

    </Shell>
  );
}
