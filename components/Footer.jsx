import { execSync } from 'node:child_process';
import { NoteBox } from './HomeClient';
import DocLink from './DocLink';
import { bookCall, socials } from '@/lib/data';
import { SOCIAL_ICONS } from '@/lib/socialIcons';
import Popcon from './Popcon';

const EMAIL = 'dasarimanas049@gmail.com';

const CREDITS = [
  ['Icons & art', [
    ['popconui', 'https://github.com/aeivrix/popconui'],
    ['Jiggicons', 'https://jiggicons.com'],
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
    ['Mechanical keyboard by haratman (CC0)', 'https://freesound.org/people/haratman/sounds/404493/'],
    ['Light switch by ChrisTutorials (CC0)', 'https://freesound.org/people/ChrisTutorials/sounds/440499/'],
  ]],
  ['Data', [
    ['GitHub API', 'https://docs.github.com/en/rest'],
    ['GitHub Contributions API', 'https://github.com/grubersjoe/github-contributions-api'],
    ['cal.com', 'https://cal.com'],
    ['Open Library, for book covers', 'https://openlibrary.org'],
  ]],
  ['Built with', [
    ['Next.js', 'https://nextjs.org'],
    ['Tailwind CSS', 'https://tailwindcss.com'],
    ['cmdk', 'https://github.com/pacocoursey/cmdk'],
    ['GSAP', 'https://gsap.com'],
    ['PDF.js', 'https://mozilla.github.io/pdf.js/'],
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
          <h2>Say hello</h2>
          <a href={`mailto:${EMAIL}`} className="hello-mail">{EMAIL}</a>
          <ul className="hello-links">
            <li><a href={bookCall} target="_blank" rel="noopener noreferrer">Book a call</a></li>
            <li><DocLink doc="resume">Resume</DocLink></li>
            <li><a href="/recruiter/">Recruiter view</a></li>
            {socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer"><Popcon name={SOCIAL_ICONS[s.label]} size={15} />{s.label}</a></li>)}
          </ul>
        </div>
        <NoteBox />
      </section>
      <div className="foot-fire">{children}</div>
      <p className="foot-fire-note">Down by the fire are two AI personas, one of me and one of a friend, talking to each other. Her figure links to her site.</p>
      <div className="foot-end">
        <span>Manas Dasari, India</span>
        <a href="/feed.xml">RSS</a>
        <a href="/llms.txt">llms.txt</a>
        <a href={REPO} target="_blank" rel="noopener noreferrer">Source</a>
        {sha && <a href={`${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer">{sha.slice(0, 7)}</a>}
        <a href="#top">Back to top</a>
      </div>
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
    </footer>
  );
}
