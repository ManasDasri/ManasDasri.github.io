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

      {/* a small ad for Forme, my component library; the tab switcher and the counting numbers
          here (components/SegmentedSwitch.jsx, NumberTicker.jsx) are ported from it. On hover it
          turns into Forme's own homepage: stars come out, a planet's glowing horizon rises behind
          the card, and its three screenshots fan out like a hand of cards (app/globals.css) */}
      <a href={forme.link} target="_blank" rel="noopener noreferrer" className="forme-ad group mt-8 flex items-center pl-5 pr-40 no-underline">
        <span className="forme-ad-sky" aria-hidden="true" />
        <span className="forme-ad-horizon" aria-hidden="true" />
        <span className="forme-ad-deck" aria-hidden="true">
          {forme.screenshots.slice(0, 3).map((shot, k) => (
            <img key={shot.src} src={shot.src} alt="" loading="lazy" style={{ '--k': k }} />
          ))}
        </span>
        <span className="relative min-w-0">
          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#a5b4ff]/80">also by me ↗</span>
          <span className="forme-ad-name block font-fancy text-[1.9rem] leading-none mt-1">Forme</span>
          <span className="block text-[12.5px] text-[#eef1ff]/65 mt-1 truncate">{forme.tagline}</span>
        </span>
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
        </p>
      </div>
    </footer>
    </>
  );
}
