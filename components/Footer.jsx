import { execSync } from 'node:child_process';
import { NoteBox } from './HomeClient';
import { projects, socials } from '@/lib/data';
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

export default function Footer() {
  const sha = buildCommit();
  const built = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

  return (
    <>
    <footer className="hatch-top px-6 sm:px-9 pt-14 pb-10">
      <div className="text-center">
        <p className="font-fancy text-3xl sm:text-[2.1rem] text-text leading-tight max-w-md mx-auto text-balance m-0">
          “You have power over your mind, not outside events.”
        </p>
        <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-mute mt-3">Marcus Aurelius</p>
      </div>

      <div className="mt-12">
        <p className="text-sm text-text mb-2">Away from the keyboard? Leave a note.</p>
        <NoteBox />
      </div>

      <nav aria-label="Pages" className="flex flex-wrap gap-x-5 gap-y-2 mt-10 font-mono text-xs">
        {['projects', 'writing', 'reading'].map((p) => (
          <a key={p} href={`/${p}/`} className="text-text/80 hover:text-signal">{p}</a>
        ))}
        <a href="/recruiter/" className="text-text/80 hover:text-signal">recruiter view</a>
      </nav>
      {/* a small ad for Forme, my component library */}
      <a href={forme.link} target="_blank" rel="noopener noreferrer" className="group mt-8 flex items-center gap-3 rounded-xl border border-line px-2.5 py-2 no-underline hover:bg-raised/70 transition-colors">
        <img src={forme.screenshots[0].src} alt="" loading="lazy" className="w-14 aspect-[16/10] rounded-md border border-line object-cover object-top" />
        <span className="min-w-0 flex-1 text-[13px] leading-snug truncate">
          <span className="font-mono text-[10px] uppercase tracking-wider text-mute mr-2">also by me</span>
          <span className="font-medium text-text">Forme</span>
          <span className="text-mute"> · {forme.tagline}</span>
        </span>
        <span aria-hidden="true" className="shrink-0 pr-1 text-mute transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text">↗</span>
      </a>

      <div className="mt-6 pt-6 border-t border-line/60 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <ul className="list-none p-0 m-0 flex gap-1" aria-label="Elsewhere">
          {socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.label];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-mute hover:text-signal hover:bg-paper transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <p className="font-mono text-xs text-mute m-0 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            built {built}
            {sha && (
              <>
                {' '}from{' '}
                <a href={`${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer" className="text-text/80 hover:text-signal underline decoration-line underline-offset-4">
                  {sha.slice(0, 7)}
                </a>
              </>
            )}
          </span>
          <a href="/feed.xml" className="text-text/80 hover:text-signal">rss feed</a>
          <a href="#top" className="text-text/80 hover:text-signal">back to top ↑</a>
          {/* credit required by Rare UI's licence for the folders (components/RareFolder.jsx) */}
          <a href="https://rareui.com" target="_blank" rel="noopener noreferrer" className="text-text/80 hover:text-signal">folders by Rare UI ↗</a>
        </p>
      </div>
    </footer>
    </>
  );
}
