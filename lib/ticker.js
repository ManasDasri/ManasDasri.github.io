// Data for the hero's highlights and Sprout's stats, fetched at build time (the site rebuilds
// hourly). Doing this in every visitor's browser would burn their 60/hour
// anonymous GitHub quota, which the rest of the page already uses. In CI the
// workflow's GITHUB_TOKEN is used; it never reaches the browser.

const USER = 'ManasDasri'; // GitHub
const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const gh = (path) =>
  fetch(`https://api.github.com/${path}${path.includes('?') ? '&' : '?'}build=${Date.now()}`, { headers }).then((r) =>
    r.ok ? r.json() : Promise.reject(new Error(`${path}: ${r.status}`))
  );

// Stars, total release downloads and commit count for a repo. The commit count is
// the page number of the last page when listing one commit per page.
export async function repoStats(repo) {
  const [info, releases, commits] = await Promise.all([
    gh(`repos/${repo}`),
    gh(`repos/${repo}/releases?per_page=100`),
    fetch(`https://api.github.com/repos/${repo}/commits?per_page=1`, { headers }),
  ]);
  const last = commits.headers.get('link')?.match(/[?&]page=(\d+)>; rel="last"/)?.[1];
  return {
    stars: info.stargazers_count,
    downloads: releases.reduce((n, r) => n + r.assets.reduce((m, a) => m + a.download_count, 0), 0),
    commits: last ? Number(last) : null,
  };
}

const settle = (p) => p.catch(() => null);
// PRs merged into other people's projects: my own accounts and orgs are left out so the
// count isn't inflated by my own repos
const NOT_OSS = ['ManasDasri', 'Sprout-DevLabs', 'FieldLensAI'];
let cached; // one fetch per build, however many pages ask

export function getTickerData() {
  cached ??= Promise.all([
    settle(gh('repos/Sprout-DevLabs/sprout/releases/latest').then((r) => r.tag_name)),
    settle(gh(`search/issues?q=${encodeURIComponent(`author:${USER} is:pr is:merged ${NOT_OSS.map((o) => `-user:${o}`).join(' ')}`)}&per_page=1`).then((r) => r.total_count)),
    settle(repoStats('Sprout-DevLabs/sprout')),
  ]).then(([sprout, mergedPRs, sproutStats]) => ({ sprout, mergedPRs, sproutStats }));
  return cached;
}

// My GitHub contributions, one entry per day for the last year, for the Activity calendar.
// From the public contributions API the calendar library used in the browser, but read once at
// build, so a slow or failing API can't show visitors an error.
let contributions;
export function getContributions() {
  contributions ??= settle(
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`contributions: ${r.status}`))))
      .then((d) => d.contributions.map(({ date, count, level }) => ({ date, count, level })))
  );
  return contributions;
}

// A repo's latest commits for a project page's activity log (first line of each message).
// null if GitHub can't be reached, so the page builds without it.
export function recentCommits(repo, n = 10) {
  return settle(
    gh(`repos/${repo}/commits?per_page=${n}`).then((list) =>
      list.map((c) => ({
        sha: c.sha.slice(0, 7),
        url: c.html_url,
        date: c.commit.author?.date ?? c.commit.committer?.date,
        message: c.commit.message.split('\n')[0],
      }))
    )
  );
}

// The pull request behind each notable contribution: title and size of the change, for the
// hover card on the home page. Entries without a single PR number are skipped.
export async function prDetails(list) {
  const rows = await Promise.all(
    list.map((o) =>
      o.pr?.startsWith('#')
        ? settle(gh(`repos/${o.repo}/pulls/${o.pr.slice(1)}`).then((p) => [o.repo + o.pr, { title: p.title, additions: p.additions, deletions: p.deletions, files: p.changed_files, mergedAt: p.merged_at }]))
        : null
    )
  );
  return Object.fromEntries(rows.filter(Boolean));
}
