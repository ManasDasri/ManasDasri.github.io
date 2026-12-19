import { projects } from '@/lib/data';
import LiveStatus from './LiveStatus';
import PrinterBot from './PrinterBot';

const OWN = ['ManasDasri', 'Sprout-DevLabs', 'aeivrix', 'FieldLensAI', 'gradient-works-ai'];
const NAMES = { 'ManasDasri/ManasDasri.github.io': 'This website', 'ManasDasri/Flow.': 'Flow', 'ManasDasri/NNDL': 'Clause Risk Review', 'ManasDasri/kairon': 'Kairon', 'Sprout-DevLabs/sprout': 'Sprout', 'zed-industries/zed': 'Zed', 'gleam-lang/gleam': 'Gleam', 'scipy/scipy': 'SciPy', 'heygen-com/hyperframes': 'HyperFrames' };
const open = projects.filter((p) => p.status === 'live' && p.link);

function Lines({ title, rows }) {
  if (!rows.length) return null;
  return (
    <>
      <p className="receipt-group">{title}</p>
      <ul>
        {rows.map(([repo, n]) => (
          <li key={repo}>
            <a href={`https://github.com/${repo}/pulls?q=${encodeURIComponent('is:pr is:merged author:ManasDasri')}`} target="_blank" rel="noopener noreferrer">
              <span>{NAMES[repo] ?? repo.split('/')[1]}</span><i aria-hidden="true" /><span>{n}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Receipt({ shipped }) {
  const { total, repos, days, month, printed } = shipped;
  const mine = ([repo]) => OWN.includes(repo.split('/')[0]);
  return (
    <div className="receipt-feed">
      <PrinterBot />
      <span className="receipt-slot" aria-hidden="true" />
      <div className="receipt-window">
        <div className="receipt">
          <p className="receipt-shop">nyxenn</p>
          <p className="receipt-small">pull requests merged in {month}</p>
          <Lines title="My projects" rows={repos.filter(mine)} />
          <Lines title="Other people’s projects" rows={repos.filter((r) => !mine(r))} />
          <p className="receipt-total"><span>Total merged</span><span>{total}</span></p>
          <div className="receipt-bars" role="img" aria-label={`Merged pull requests for each day of ${month}`}>
            {days.map((n, i) => <i key={i} style={{ '--n': n }} />)}
          </div>
          <p className="receipt-small">one bar a day, wider when more got merged</p>
          <p className="receipt-small">printed {printed}, straight from GitHub</p>
        </div>
      </div>
    </div>
  );
}

export function OpenNow() {
  return (
    <div className="open-now">
      <p className="open-sign">open, come on in</p>
      <ul>
        {open.map((p) => (
          <li key={p.name}>
            <a href={p.link} target="_blank" rel="noopener noreferrer">
              <span className="open-name">{p.name} <span aria-hidden="true">↗</span></span>
              <span className="open-what">{p.tagline ?? p.kind}</span>
              <LiveStatus url={p.link} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
