import { Scale, Brain, Sprout } from 'kubai-icons-react';
import Shell from '@/components/Shell';
import Work from '@/components/Work';
import DocLink from '@/components/DocLink';
import GithubActivity from '@/components/GithubActivity';
import ProofOfWork from '@/components/ProofOfWork';
import TabbedSection from '@/components/TabbedSection';
import Section from '@/components/Section';
import { Greeting, CopyEmail } from '@/components/HomeClient';
import { getLeetCodeStats } from '@/lib/leetcode';
import { getContributions, getTickerData, prDetails } from '@/lib/ticker';
import OssPeek from '@/components/OssPeek';
import NowPlaying from '@/components/NowPlaying';
import { InlineSticker } from '@/components/Sticker';
import { SiCoursera, SiDatacamp } from 'react-icons/si';
import { projects, socials, skills, status, oss, certificates, bookCall } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

// only the home page is canonical for '/' (set here, not in the layout, or every page would claim it)
export const metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Manas Dasari · Writing' }] } },
};

// brand colours, used only on the logos; GitHub and X follow the ink so they flip with the theme
const BRAND = { LinkedIn: '#0A66C2', LeetCode: '#FFA116', Reddit: '#FF4500' };
const STACK_COLOUR = {
  Python: '#3776AB', Go: '#00ADD8', TypeScript: '#3178C6', JavaScript: '#E8C21A', 'VB.NET': '#512BD4', Java: '#E76F00', C: '#5C6BC0',
  PyTorch: '#EE4C2C', Transformers: '#FFB000', 'scikit-learn': '#F7931E', NumPy: '#4D77CF', Pandas: '#7A62D3',
  React: '#149ECA', 'Express.js': null, FastAPI: '#009688', Supabase: '#3ECF8E', PostgreSQL: '#4169E1',
  Git: '#F05032', Linux: '#E8A317', Docker: '#2496ED',
};
const HANDLE = { GitHub: '@ManasDasri', LinkedIn: 'manas-dasari' };

// a project name in a sentence: a small pill with its icon
function Chip({ href, icon: Icon, color, children }) {
  return (
    <a href={href} data-kubai-trigger className="chip-link">
      <Icon size={15} color={color} trigger="parent" />
      {children}
    </a>
  );
}

const CERT_LOGOS = {
  Coursera: <SiCoursera className="w-[18px] h-[18px] text-[#0056D2]" aria-hidden="true" />,
  DataCamp: <SiDatacamp className="w-[18px] h-[18px] text-[#03EF62]" aria-hidden="true" />,
  IBM: <span className="font-mono text-[11px] font-medium tracking-tight text-[#0F62FE]" aria-hidden="true">IBM</span>,
};
const CERT_BRAND = { Coursera: '#0056D2', DataCamp: '#03EF62', IBM: '#0F62FE' };
// the corner arrow of a socials or certificates cell: on hover it flies out and a twin flies in
const CellArrow = () => (
  <span className="cell-arrow ml-auto" aria-hidden="true"><span>↗</span><span>↗</span></span>
);
const MERGED_PRS = 'https://github.com/search?q=author%3AManasDasri+is%3Apr+is%3Amerged+-user%3AManasDasri+-user%3ASprout-DevLabs+-user%3AFieldLensAI&type=pullrequests';

const INDEX = [
  ['about', 'About'],
  ['work', 'Work'],
  ['open-source', 'Contributions'],
  ['socials', 'Socials'],
  ['certificates', 'Certificates'],
  ['stack', 'Stack'],
  ['activity', 'Activity'],
  ['footer', 'Footer'],
];

// newest year first; inside a year, newest project first
const byYear = Object.entries(
  projects.reduce((acc, p) => {
    const y = (p.started ?? '').slice(0, 4) || 'earlier';
    // only what the client list needs (tags carry icon components, which can't cross over)
    const { name, slug, link, tagline, status, started, screenshots } = p;
    const site = link && !link.includes('github.com') ? link : null;
    const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : link?.includes('github.com') ? link : null);
    (acc[y] ??= []).push({ name, slug, site, repo, tagline, status, started, screenshots: screenshots?.slice(0, 1) });
    return acc;
  }, {}),
)
  .sort(([a], [b]) => b.localeCompare(a))
  .map(([y, list]) => [y, list.sort((a, b) => (b.started ?? '').localeCompare(a.started ?? ''))]);


export default async function Home() {
  const leetcode = await getLeetCodeStats('ManasDasari');
  const contributions = await getContributions();
  const prs = await prDetails(oss);
  const { sprout, mergedPRs } = await getTickerData();

  return (
    <Shell tall index={INDEX}>
        {/* hero */}
        <section className="px-6 sm:px-9 pt-8 pb-10">
          <div className="rise flex items-end gap-5" style={{ '--i': 1 }}>
            <img
              src="/pfp_main.jpeg"
              alt="Manas Dasari"
              className="w-[4.5rem] h-[4.5rem] rounded-xl object-cover border-[5px] border-paper shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] ring-1 ring-line"
            />
            <div className="pb-1 min-w-0">
              <h1 className="text-[1.7rem] sm:text-[1.9rem] font-medium tracking-tight leading-none">Manas Dasari</h1>
              <p className="mt-2 text-[14px] leading-snug text-text/80">
                <a href="#open-source" className="text-text no-underline hover:underline underline-offset-4">Open source contributor</a>
                <span className="text-mute"> · </span>shipping AI and developer tools
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 font-mono text-[11px] text-mute">
                <span>CSE, Amrita School of Engineering, class of 2028</span>
              </p>
              <NowPlaying />
            </div>
          </div>

          <p className="rise mt-6 text-base sm:text-[1.1rem] leading-snug tracking-tight text-text max-w-[42ch]" style={{ '--i': 2 }}>
            I run machine learning experiments <span className="text-mute">built to be checked, and build developer tools.</span>
          </p>

          {status && (
            <a
              href="mailto:dasarimanas049@gmail.com"
              className="rise mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-raised/60 px-3 py-1 font-mono text-[11px] text-text no-underline hover:border-text/40"
              style={{ '--i': 3 }}
            >
              <span className="relative flex w-1.5 h-1.5" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-text animate-ping opacity-60 motion-reduce:hidden" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-text" />
              </span>
              {status}
            </a>
          )}

          <div className="rise flex gap-2.5 flex-wrap mt-6" style={{ '--i': 4 }}>
            <a href="mailto:dasarimanas049@gmail.com" className="btn btn-solid">Send an email</a>
            <a href={bookCall} target="_blank" rel="noopener noreferrer" className="btn">Book a call ↗</a>
            <DocLink doc="resume" className="btn">Resume</DocLink>
            <a href="/recruiter/" className="btn">Recruiter view</a>
          </div>
        </section>

        {/* about, as a greeting */}
        <section id="about" className="hatch-top px-6 sm:px-9 pt-10 pb-12">
          <h2 className="sec-title">
            <Greeting />!
          </h2>
          <ul className="about-list mt-5 space-y-3 text-[14.5px] leading-[1.8] text-text/85 max-w-[58ch]">
            <li>
              I run <strong className="font-medium text-text">machine learning experiments built to be checked</strong> <InlineSticker name="Checkmark" rotate={-8} /> held-out tests, baselines, and the null results reported alongside the rest.
            </li>
            <li>
              Right now that&rsquo;s <Chip href="/projects/clause-risk-review/" icon={Scale} color="#7C5CFF">Clause Risk Review</Chip>, BERT against Legal-BERT on
              contracts, and <Chip href="/projects/med-eeg/" icon={Brain} color="#EC4899">Med-EEG</Chip>, EEG biomarkers tested against non-EEG baselines.
            </li>
            <li>
              I also build <strong className="font-medium text-text">developer tools</strong> <InlineSticker name="CraftScissors" rotate={10} /> like <Chip href="/projects/sprout/" icon={Sprout} color="#16A34A">Sprout</Chip>, a codebase mapper for developers and AI agents
              {sprout ? <span className="font-mono text-xs text-mute"> (now {sprout})</span> : null}.
            </li>
            {mergedPRs ? (
              <li>
                Outside my own repos, <a href={MERGED_PRS} target="_blank" rel="noopener noreferrer" className="ink-link">{mergedPRs} of my pull requests</a> have been merged into open source <InlineSticker name="PaperPlane" rotate={-12} />
              </li>
            ) : null}
          </ul>
        </section>

        {/* work */}
        <section id="work" className="hatch-top pt-8 pb-8">
          <header className="px-6 sm:px-9 mb-2 flex items-baseline justify-between">
            <h2 className="sec-title">Work</h2>
            <a href="/projects/" className="sec-note hover:text-text no-underline">every project, with what it does →</a>
          </header>
          <Work years={byYear} />
        </section>

        {/* notable contributions to other people's projects */}
        <section id="open-source" className="hatch-top pt-8 pb-6">
          <div className="px-6 sm:px-9 flex items-baseline justify-between gap-4 mb-3">
            <h2 className="sec-title">Open source</h2>
            <a href={MERGED_PRS} target="_blank" rel="noopener noreferrer" className="sec-note hover:text-text no-underline">every merged PR ↗</a>
          </div>
          <ul className="list-none m-0 px-6 sm:px-9">
            {oss.map((o) => {
              const [owner] = o.repo.split('/');
              return (
                <li key={o.repo + o.pr}>
                  <OssPeek o={o} pr={prs[o.repo + o.pr]} href={o.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-1.5 no-underline">
                    <img src={`https://github.com/${owner}.png?size=40`} alt="" loading="lazy" className="shrink-0 w-5 h-5 rounded-[5px]" />
                    <span className="text-[13.5px] text-text border-b border-dashed border-text/35 group-hover:border-text transition-colors">{o.name}</span>
                    {o.stars && <span className="font-mono text-[10px] text-mute">★ {o.stars}</span>}
                    <span className="ml-auto font-mono text-[12px] text-mute whitespace-nowrap group-hover:text-text transition-colors">
                      {o.pr} · <span className="text-[#8957E5]">Merged</span>
                    </span>
                  </OssPeek>
                </li>
              );
            })}
          </ul>
        </section>

        {/* socials */}
        <section id="socials" className="hatch-top pt-8">
          <h2 className="sec-title px-6 sm:px-9 mb-4">Socials</h2>
          <div className="grid sm:grid-cols-2 border-t border-line">
            {socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label];
              return (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-cell" style={BRAND[s.label] ? { '--brand': BRAND[s.label] } : undefined}>
                  <span className="social-chip" style={{ color: BRAND[s.label] }}>
                    <Icon className="w-[17px] h-[17px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="cell-title block text-sm text-text">{s.label}</span>
                    <span className="cell-roll font-mono text-[11px] text-mute">
                      <span>{HANDLE[s.label] ?? s.handle}</span>
                      <span>{s.href.replace(/^https?:\/\/(www\.)?/, '')}</span>
                    </span>
                  </span>
                  <CellArrow />
                </a>
              );
            })}
            <CopyEmail className="social-cell" />
          </div>
        </section>

        {/* certificates, each linking to where it can be checked */}
        <section id="certificates" className="hatch-top pt-8">
          <h2 className="sec-title px-6 sm:px-9 mb-4">Certificates</h2>
          <div className="grid sm:grid-cols-2 border-t border-line">
            {certificates.map((c) => {
              const Logo = CERT_LOGOS[c.issuer];
              return (
                <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className="social-cell" style={{ '--brand': CERT_BRAND[c.issuer] }}>
                  <span className="social-chip">{Logo}</span>
                  <span className="min-w-0">
                    <span className="cell-title block text-[14px] text-text leading-snug truncate">{c.title}</span>
                    <span className="cell-roll font-mono text-[11px] text-mute mt-1">
                      <span>{c.domain} · {c.issued}</span>
                      <span>{c.expires ? `valid until ${c.expires}` : c.id ? `credential ${c.id}` : 'verify on ' + c.domain}</span>
                    </span>
                  </span>
                  <CellArrow />
                </a>
              );
            })}
          </div>
        </section>


        {/* stack */}
        <section id="stack" className="hatch-top pt-8 pb-4">
          <h2 className="sec-title px-6 sm:px-9 mb-3">Stack</h2>
          {skills.map((group, i) => (
            <div key={group.group} className="sm:grid sm:grid-cols-[9.5rem_1fr] gap-3 px-6 sm:px-9 py-3.5 border-t border-dashed border-line">
              <h3 className="text-[18px] text-mute mb-2 sm:mb-0 sm:pt-1.5">
                {String(i + 1).padStart(2, '0')} {group.group}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const Tag = item.href ? 'a' : 'span';
                  return (
                    <Tag key={item.label} href={item.href} className="stack-pill">
                      {Icon && <Icon className="w-3.5 h-3.5" style={{ color: STACK_COLOUR[item.label] ?? undefined }} aria-hidden="true" />}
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

    </Shell>
  );
}
