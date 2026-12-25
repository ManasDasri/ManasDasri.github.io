import { execSync } from 'node:child_process';
import Glass from './Glass';
import Hello from './Hello';
import { NoteBox } from './HomeClient';

const EMAIL = 'dasarimanas049@gmail.com';

const CREDITS = [
  ['Icons & art', [
    ['popconui', 'https://github.com/aeivrix/popconui'],
    ['Paintings, made with an AI image model', 'https://openai.com/codex/'],
    ['Jiggicons', 'https://jiggicons.com'],
    ['Kubai icons', 'https://icons.kubai.design'],
    ['Simple Icons', 'https://simpleicons.org'],
    ['react-icons', 'https://react-icons.github.io/react-icons/'],
  ]],
  ['Type', [
    ['Geist Pixel', 'https://vercel.com/font'],
    ['Mona Sans', 'https://github.com/github/mona-sans'],
    ['DM Mono', 'https://fonts.google.com/specimen/DM+Mono'],
    ['Shadows Into Light', 'https://fonts.google.com/specimen/Shadows+Into+Light'],
  ]],
  ['Sound', [
    ['Mechanical keyboard by haratman (CC0)', 'https://freesound.org/people/haratman/sounds/404493/'],
    ['Light switch by ChrisTutorials (CC0)', 'https://freesound.org/people/ChrisTutorials/sounds/440499/'],
  ]],
  ['Data', [
    ['GitHub API', 'https://docs.github.com/en/rest'],
    ['GitHub Contributions API', 'https://github.com/grubersjoe/github-contributions-api'],
    ['Last.fm', 'https://www.last.fm'],
    ['lastfm-last-played by Bianca Rosa', 'https://github.com/biancarosa/lastfm-last-played'],
    ['cal.com', 'https://cal.com'],
    ['Open Library, for book covers', 'https://openlibrary.org'],
  ]],
  ['Built with', [
    ['Next.js', 'https://nextjs.org'],
    ['Tailwind CSS', 'https://tailwindcss.com'],
    ['cmdk', 'https://github.com/pacocoursey/cmdk'],
    ['GSAP', 'https://gsap.com'],
    ['marked', 'https://marked.js.org'],
    ['Fontsource', 'https://fontsource.org'],
  ]],
];
const CREDIT_COUNT = CREDITS.reduce((n, [, l]) => n + l.length, 0);

const REPO = 'https://github.com/ManasDasri/ManasDasri.github.io';

function buildCommit() {
  if (process.env.GITHUB_SHA) return process.env.GITHUB_SHA;
  try {
    return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return null;
  }
}

export default function Footer({ children }) {
  const sha = buildCommit();
  return (
    <footer className="foot">
      <section id="hello" className="hello">
        <div>
          <h2><Glass name="mail" /><Hello /></h2>
          <p>Internships, freelance work, or a bug in something I made: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <NoteBox />
      </section>
      <div className="foot-fire">{children}</div>
      <p className="foot-fire-note">Down by the fire are two AI personas, one of me and one of a friend, talking to each other. Her figure links to her site.</p>
      <details className="credits">
        <summary><span className="credits-plus" aria-hidden="true" />Credits<span className="text-mute"> · {CREDIT_COUNT} things this site is made with</span></summary>
        <div className="credits-body">
          {CREDITS.map(([group, list]) => (
            <div key={group} className="credits-row">
              <p className="credits-group">{group}</p>
              <ul>{list.map(([name, href], i) => <li key={name} style={{ '--i': i }}><a href={href} target="_blank" rel="noopener noreferrer" className="credit-chip">{name}</a></li>)}</ul>
            </div>
          ))}
        </div>
      </details>
      <div className="shore">
        <div className="foot-end">
          <span>© {new Date().getFullYear()} Manas Dasari</span>
          <a href="/recruiter/">Recruiter view</a>
          <a href="/feed.xml">RSS</a>
          <a href="/llms.txt">llms.txt</a>
          <a href={REPO} target="_blank" rel="noopener noreferrer">Source</a>
        {sha && <a href={`${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer">{sha.slice(0, 7)}</a>}
          <a href="#top">Back to top ↑</a>
        </div>
        <i className="shore-marble" aria-hidden="true" /><i className="shore-turtle" aria-hidden="true" /><i className="shore-lighthouse" aria-hidden="true" />
        <i className="find-conch" aria-hidden="true" /><i className="find-shell" aria-hidden="true" /><i className="find-star" aria-hidden="true" /><i className="find-aqua" aria-hidden="true" /><i className="find-pearl" aria-hidden="true" /><i className="bottle" aria-hidden="true" />
      </div>
    </footer>
  );
}
