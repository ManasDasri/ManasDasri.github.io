import { execSync } from 'node:child_process';
import { NoteBox } from './HomeClient';
import { bookCall, projects, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

const forme = projects.find((p) => p.slug === 'forme');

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
          {[['/projects/', 'Projects'], ['/writing/', 'Writing'], ['/reading/', 'Reading'], ['/recruiter/', 'Recruiter view']].map(([href, label]) => (
            <li key={href}><a href={href} className="foot-link">{label}</a></li>
          ))}
        </FooterCol>
        <FooterCol title="Elsewhere">
          {socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.label];
            return (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="foot-link">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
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

      {/* a small ad for Forme, my component library */}
      <a href={forme.link} target="_blank" rel="noopener noreferrer" className="group mt-10 flex items-center gap-3 rounded-xl border border-line px-2.5 py-2 no-underline hover:bg-raised/70 transition-colors">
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
    </footer>
    </>
  );
}
