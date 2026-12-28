import ViewCount from './ViewCount';
import { execSync } from 'node:child_process';
import Glass from './Glass';
import Hello from './Hello';
import { NoteBox } from './HomeClient';

const EMAIL = 'dasarimanas049@gmail.com';

const REPO = 'https://github.com/ManasDasri/ManasDasri.github.io';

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
  return (
    <footer className="foot">
      <section id="hello" className="hello">
        <div>
          <h2><Glass name="mail" /><Hello /></h2>
          <p>Internships, freelance work, or a bug in something I made: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </div>
        <NoteBox />
      </section>
      <div className="shore">
        <div className="foot-end">
          <span>© {new Date().getFullYear()} Manas Dasari</span>
          <a href="/recruiter/">Recruiter view</a>
          <a href="/feed.xml">RSS</a>
          <a href="/llms.txt">llms.txt</a>
          <a href={REPO} target="_blank" rel="noopener noreferrer">Source</a>
          <a href={`${REPO}#license`} target="_blank" rel="license noopener noreferrer">Reuse with credit</a>
        {sha && <a href={`${REPO}/commit/${sha}`} target="_blank" rel="noopener noreferrer">{sha.slice(0, 7)}</a>}
          <ViewCount />
          <a href="#top">Back to top ↑</a>
        </div>
        <i className="shore-marble" aria-hidden="true" /><i className="shore-turtle" aria-hidden="true" /><i className="shore-lighthouse" aria-hidden="true" />
        <i className="find-conch" aria-hidden="true" /><i className="find-shell" aria-hidden="true" /><i className="find-star" aria-hidden="true" /><i className="find-aqua" aria-hidden="true" /><i className="find-pearl" aria-hidden="true" /><i className="bottle" aria-hidden="true" />
      </div>
    </footer>
  );
}
