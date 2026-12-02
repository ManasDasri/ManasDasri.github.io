import { Brain, Terminal, Beaker, GraduationCap, MapPin, Clock } from 'kubai-icons-react';
import DitherSky from '@/components/DitherSky';
import Work from '@/components/Work';
import DocLink from '@/components/DocLink';
import GithubActivity from '@/components/GithubActivity';
import ProofOfWork from '@/components/ProofOfWork';
import TabbedSection from '@/components/TabbedSection';
import Section from '@/components/Section';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import { TopNav, Greeting, LocalTime, CopyEmail, IndexRail } from '@/components/HomeClient';
import { getLeetCodeStats } from '@/lib/leetcode';
import { getContributions, getTickerData } from '@/lib/ticker';
import { projects, socials, skills, status } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

// only the home page is canonical for '/' (set here, not in the layout, or every page would claim it)
export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

// brand colours for the socials grid chips
const BRAND = { GitHub: '#181717', X: '#000000', LinkedIn: '#0A66C2', LeetCode: '#F89F1B', Reddit: '#FF4500' };
const HANDLE = { GitHub: '@ManasDasri', LinkedIn: 'manas-dasari' };

const INDEX = [
  ['about', 'About'],
  ['work', 'Work'],
  ['socials', 'Socials'],
  ['stack', 'Stack'],
  ['activity', 'Activity'],
];

// newest year first; inside a year, newest project first
const byYear = Object.entries(
  projects.reduce((acc, p) => {
    const y = (p.started ?? '').slice(0, 4) || 'earlier';
    // only what the client list needs (tags carry icon components, which can't cross over)
    const { name, slug, link, tagline, status, started, screenshots } = p;
    (acc[y] ??= []).push({ name, slug, link, tagline, status, started, screenshots: screenshots?.slice(0, 1) });
    return acc;
  }, {}),
)
  .sort(([a], [b]) => b.localeCompare(a))
  .map(([y, list]) => [y, list.sort((a, b) => (b.started ?? '').localeCompare(a.started ?? ''))]);

const inline = 'inline-flex align-[-0.3em] mx-1';

export default async function Home() {
  const leetcode = await getLeetCodeStats('ManasDasari');
  const contributions = await getContributions();
  const { sprout, mergedPRs } = await getTickerData();

  return (
    <>
      <IndexRail items={INDEX} />
      <main id="main" className="max-w-2xl mx-auto border-x border-dashed border-line relative">
        <span id="top" />
        <TopNav />
        <DitherSky rows={76} className="cursor-crosshair -mt-[3.25rem]">
          <p className="hidden sm:block absolute right-3 bottom-2 font-mono text-[10px] text-mute/90 bg-ink/80 px-1.5 rounded pointer-events-none">
            move to steer the sun · click for ripples
          </p>
        </DitherSky>

        {/* hero */}
        <section className="px-6 sm:px-9 pt-8 pb-10">
          <div className="rise flex items-end gap-5" style={{ '--i': 1 }}>
            <img
              src="/pfp_main.jpeg"
              alt="Manas Dasari"
              className="w-24 h-24 rounded-2xl object-cover border-[5px] border-paper shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-line -rotate-3 hover:rotate-2 hover:scale-105 transition-transform duration-500"
            />
            <div className="pb-1">
              <h1 className="text-[2rem] sm:text-[2.4rem] font-semibold tracking-tight leading-none">Manas Dasari</h1>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 font-mono text-[11px] text-mute">
                <span className="flex items-center gap-1">
                  <GraduationCap size={14} color="#3B6CF6" /> CSE, Amrita School of Engineering, class of 2028
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={14} color="#F97316" /> <LocalTime /> in India
                </span>
              </p>
            </div>
          </div>

          <p className="rise mt-7 text-xl sm:text-2xl leading-snug tracking-tight text-text max-w-[30ch]" style={{ '--i': 2 }}>
            I run machine learning experiments <span className="text-mute">built to be checked, and build developer tools.</span>
          </p>

          {status && (
            <a
              href="mailto:dasarimanas049@gmail.com"
              className="rise mt-5 inline-flex items-center gap-2 rounded-full border border-mature/30 bg-mature/10 px-3 py-1 font-mono text-[11px] text-mature no-underline hover:border-mature/60"
              style={{ '--i': 3 }}
            >
              <span className="relative flex w-1.5 h-1.5" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-mature animate-ping opacity-60 motion-reduce:hidden" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-mature" />
              </span>
              {status}
            </a>
          )}

          <div className="rise flex gap-2.5 flex-wrap mt-6" style={{ '--i': 4 }}>
            <a href="mailto:dasarimanas049@gmail.com" className="btn btn-solid">Send an email</a>
            <DocLink doc="resume" className="btn">Resume</DocLink>
            <a href="/recruiter/" className="btn">Recruiter view</a>
          </div>
        </section>

        {/* about, as a greeting */}
        <section id="about" className="hatch-top px-6 sm:px-9 pt-10 pb-12">
          <h2 className="font-fancy text-[2.2rem] leading-none text-text">
            <Greeting />!
          </h2>
          <ul className="about-list mt-6 space-y-4 text-[15px] leading-[1.9] text-text/85 max-w-[58ch]">
            <li>
              I run machine learning experiments
              <span className={inline}><Beaker size={22} color="#7C5CFF" /></span>
              built to be checked: held-out tests, baselines, and the null results reported alongside the rest.
            </li>
            <li>
              Right now that&rsquo;s <a href="/projects/clause-risk-review/" className="ink-link">Clause Risk Review</a>, BERT against Legal-BERT on
              contracts, and <a href="/projects/med-eeg/" className="ink-link">Med-EEG</a>
              <span className={inline}><Brain size={22} color="#EC4899" /></span>
              EEG biomarkers tested against non-EEG baselines.
            </li>
            <li>
              I also build developer tools
              <span className={inline}><Terminal size={22} color="#22A55B" /></span>
              like <a href="/projects/sprout/" className="ink-link">Sprout</a>, a codebase mapper for developers and AI agents
              {sprout ? <span className="font-mono text-xs text-mute"> (now {sprout})</span> : null}.
            </li>
            {mergedPRs ? (
              <li>
                Outside my own repos, <a href="https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI&type=pullrequests" target="_blank" rel="noopener noreferrer" className="ink-link">{mergedPRs} of my pull requests</a> have been merged into open source.
              </li>
            ) : null}
          </ul>
        </section>

        {/* work */}
        <section id="work" className="hatch-top pt-8 pb-8">
          <header className="px-6 sm:px-9 mb-2 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold tracking-tight">Work</h2>
            <a href="/projects/" className="font-mono text-[11px] text-mute hover:text-text no-underline">every project, with what it does →</a>
          </header>
          <Work years={byYear} />
        </section>

        {/* socials */}
        <section id="socials" className="hatch-top pt-8">
          <h2 className="px-6 sm:px-9 text-lg font-semibold tracking-tight mb-4">Socials</h2>
          <div className="grid sm:grid-cols-2 border-t border-line">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-cell group">
                  <span className="social-chip" style={{ color: BRAND[s.label] }}>
                    <Icon className="w-[18px] h-[18px] dark:text-text" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-text">{s.label}</span>
                    <span className="block font-mono text-[11px] text-mute truncate">{HANDLE[s.label] ?? s.handle}</span>
                  </span>
                  <span className="ml-auto text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" aria-hidden="true">↗</span>
                </a>
              );
            })}
            <CopyEmail className="social-cell" />
          </div>
        </section>

        {/* stack */}
        <section id="stack" className="hatch-top pt-8 pb-4">
          <h2 className="px-6 sm:px-9 text-lg font-semibold tracking-tight mb-3">Stack</h2>
          {skills.map((group, i) => (
            <div key={group.group} className="sm:grid sm:grid-cols-[9.5rem_1fr] gap-3 px-6 sm:px-9 py-3.5 border-t border-dashed border-line">
              <h3 className="font-mono text-[11px] text-mute mb-2 sm:mb-0 sm:pt-1.5">
                {String(i + 1).padStart(2, '0')} {group.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const Tag = item.href ? 'a' : 'span';
                  return (
                    <Tag key={item.label} href={item.href} className="stack-pill">
                      {Icon && <Icon className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />}
                      {item.label}
                    </Tag>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        <TabbedSection
          id="activity"
          title="Activity"
          tabs={[
            { id: 'contributions', label: 'contributions', note: 'GitHub numbers live; calendars as of the last build', content: <GithubActivity leetcode={leetcode} contributions={contributions} /> },
            { id: 'proof-of-work', label: 'pull requests', note: 'my pull requests, live from GitHub', content: <ProofOfWork /> },
          ]}
        />

        <Footer />
        <CommandPalette />
      </main>
    </>
  );
}
