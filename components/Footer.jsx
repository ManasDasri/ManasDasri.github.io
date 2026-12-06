import { execSync } from 'node:child_process';
import { NoteBox } from './HomeClient';
import { bookCall, projects, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';
import Popcon from './Popcon';

const forme = projects.find((p) => p.slug === 'forme');

// Everything outside this repo the site is made with, each linking to its source.
const CREDITS = [
  ['Icons & art', [
    ['popconui', 'https://github.com/aeivrix/popconui'],
    ['Jiggicons', 'https://jiggicons.com'],
    ['Trazo stickers', 'https://trazo.akoder.xyz'],
    ['Kubai icons', 'https://icons.kubai.design'],
    ['Simple Icons', 'https://simpleicons.org'],
    ['react-icons', 'https://react-icons.github.io/react-icons/'],
  ]],
  ['Type', [
    ['Instrument Serif', 'https://fonts.google.com/specimen/Instrument+Serif'],
    ['Mona Sans', 'https://github.com/github/mona-sans'],
    ['DM Mono', 'https://fonts.google.com/specimen/DM+Mono'],
    ['Shadows Into Light', 'https://fonts.google.com/specimen/Shadows+Into+Light'],
  ]],
  ['Sound', [
    ['Cherry MX Red keys by handygaber (CC0)', 'https://freesound.org/s/499773/'],
    ['cut by Mechanify', 'https://github.com/abraraltaf92/mechanify'],
  ]],
  ['Data', [
    ['GitHub API', 'https://docs.github.com/en/rest'],
    ['GitHub Contributions API', 'https://github.com/grubersjoe/github-contributions-api'],
    ['LeetCode', 'https://leetcode.com'],
    ['ListenBrainz', 'https://listenbrainz.org'],
    ['Cover Art Archive', 'https://coverartarchive.org'],
    ['cal.com', 'https://cal.com'],
  ]],
  ['Built with', [
    ['Next.js', 'https://nextjs.org'],
    ['Tailwind CSS', 'https://tailwindcss.com'],
    ['cmdk', 'https://github.com/pacocoursey/cmdk'],
    ['Framer Motion', 'https://motion.dev'],
    ['React Activity Calendar', 'https://grubersjoe.github.io/react-activity-calendar/'],
    ['PDF.js', 'https://mozilla.github.io/pdf.js/'],
    ['marked', 'https://marked.js.org'],
    ['Fontsource', 'https://fontsource.org'],
  ]],
];
const CREDIT_COUNT = CREDITS.reduce((n, [, l]) => n + l.length, 0);

const REPO = 'https://github.com/ManasDasri/ManasDasri.github.io';

// Rendered at build time: CI provides GITHUB_SHA; local builds ask git.
function buildCommit() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return null;
  }
}

function FooterCol({ title, children }) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-mute mb-3">{title}</p>
      <ul className="list-none p-0 m-0 flex flex-col gap-2">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const sha = buildCommit();
  const built = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  return (
    <>
    <footer className="hatch-top px-6 sm:px-9 pt-14 pb-10">
      <div className="text-center">
        <p className="font-fancy text-2xl sm:text-[1.8rem] text-text leading-tight max-w-md mx-auto text-balance m-0">
          “You have power over your mind, not outside events.”
        </p>
        <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-mute mt-3">Marcus Aurelius</p>
      </div>

      <div className="mt-12">
        <p className="text-sm text-text mb-2">Away from the keyboard? Leave a note.</p>
        <NoteBox />
      </div>

      <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-8">
        <FooterCol title="Pages">
          {[['/projects/', 'Projects'], ['/writing/', 'Writing'], ['/reading/', 'Reading'], ['/resources/', 'Resources'], ['/recruiter/', 'Recruiter view']].map(([href, label]) => (
            <li key={href}><a href={href} className="foot-link">{label}</a></li>
          ))}
        </FooterCol>
        <FooterCol title="Elsewhere">
          {socials.map((s) => {
            return (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="foot-link">
                  <Popcon name={SOCIAL_ICONS[s.label]} size={15} />
                  {s.label}
                </a>
              </li>
            );
          })}
          <li><a href={bookCall} target="_blank" rel="noopener noreferrer" className="foot-link">Book a call</a></li>
          <li><a href="https://github.com/aeivrix" target="_blank" rel="noopener noreferrer" className="foot-link text-mute">alt: @aeivrix</a></li>
        </FooterCol>
        <FooterCol title="This site">
          <li><a href="/feed.xml" className="foot-link">RSS feed</a></li>
          <li><a href="/llms.txt" className="foot-link">llms.txt, for AI</a></li>
          <li><a href={REPO} target="_blank" rel="noopener noreferrer" className="foot-link">Source</a></li>
          {sha && (
            <li className="font-mono text-[11px] text-mute pt-1">
              built {built} from{' '}
              <a href={`${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer" className="text-text/80 hover:text-signal underline decoration-line underline-offset-4">{sha.slice(0, 7)}</a>
            </li>
          )}
        </FooterCol>
      </div>

      {/* credits: the outside work this site stands on, folded away until asked for */}
      <details className="credits mt-10">
        <summary>
          <span className="credits-plus" aria-hidden="true" />
          Credits
          <span className="text-mute"> · {CREDIT_COUNT} things this site is made with</span>
        </summary>
        <div className="credits-body">
          {CREDITS.map(([group, list]) => (
            <div key={group} className="credits-row">
              <p className="credits-group">{group}</p>
              <ul>
                {list.map(([name, href], i) => (
                  <li key={name} style={{ '--i': i }}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="credit-chip">{name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>

      {/* a small ad for Forme, my component library */}
      <a href={forme.link} target="_blank" rel="noopener noreferrer" className="group mt-4 flex items-center gap-3 rounded-xl border border-line px-2.5 py-2 no-underline hover:bg-raised/70 transition-colors">
        <img src={forme.screenshots[0].src} alt="" loading="lazy" className="w-14 aspect-[16/10] rounded-md border border-line object-cover object-top" />
        <span className="min-w-0 flex-1 text-[13px] leading-snug truncate">
          <span className="font-mono text-[10px] uppercase tracking-wider text-mute mr-2">also by me</span>
          <span className="font-medium text-text">Forme</span>
          <span className="text-mute"> · {forme.tagline}</span>
        </span>
        <span aria-hidden="true" className="shrink-0 pr-1 text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text">↗</span>
      </a>

      <div className="mt-8 flex items-center justify-between gap-4 font-mono text-[11px] text-mute">
        <span>Manas Dasari · India</span>
        <a href="#top" className="hover:text-signal no-underline">back to top ↑</a>
      </div>
      <p className="mt-2 max-w-[34rem] font-mono text-[11px] leading-relaxed text-mute">
        Down by the fire are two AI personas, one of me and one of a friend, talking to each other. Stay a
        moment and watch their conversation unfold; they start a new one every hour. Her figure links to her site.
      </p>
    </footer>
    </>
  );
}
