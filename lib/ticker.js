
const USER = 'ManasDasri';
const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const gh = (path) => ask(path).catch(() => new Promise((r) => setTimeout(r, 5000)).then(() => ask(path)));
const ask = (path) =>
  fetch(`https://api.github.com/${path}${path.includes('?') ? '&' : '?'}build=${Date.now()}`, { headers }).then((r) =>
    r.ok ? r.json() : Promise.reject(new Error(`${path}: ${r.status}`))
  );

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
const NOT_OSS = ['ManasDasri', 'Sprout-DevLabs', 'FieldLensAI', 'AnushreeKasturi', 'aeivrix', 'rohan1-alt'];
let cached;

export function getTickerData() {
  cached ??= Promise.all([
    settle(gh('repos/Sprout-DevLabs/sprout/releases/latest').then((r) => r.tag_name)),
    settle(gh(`search/issues?q=${encodeURIComponent(`author:${USER} is:pr is:merged ${NOT_OSS.map((o) => `-user:${o}`).join(' ')}`)}&per_page=100`)),
    settle(repoStats('Sprout-DevLabs/sprout')),
  ]).then(([sprout, merged, sproutStats]) => ({
    sprout,
    sproutStats,
    mergedPRs: merged?.total_count ?? null,
    merges: (merged?.items ?? []).map((i) => ({ repo: i.repository_url.split('/repos/')[1], date: i.pull_request.merged_at.slice(0, 10) })),
  }));
  return cached;
}

export const getNewRepos = () =>
  settle(gh(`users/${USER}/repos?type=owner&sort=created&per_page=100`).then((list) => list.filter((r) => !r.fork).map((r) => ({ repo: r.full_name, date: r.created_at.slice(0, 10) }))));

let contributions;
export function getContributions() {
  contributions ??= settle(
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`contributions: ${r.status}`))))
      .then((d) => d.contributions.map(({ date, count, level }) => ({ date, count, level })))
  );
  return contributions;
}

export function getLeetCode(username) {
  const query = 'query($username:String!){matchedUser(username:$username){userCalendar{submissionCalendar} submitStatsGlobal{acSubmissionNum{difficulty count}}}}';
  return settle(
    fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: { 'content-type': 'application/json', referer: 'https://leetcode.com' },
      body: JSON.stringify({ query, variables: { username } }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`leetcode: ${r.status}`))))
      .then(({ data: { matchedUser: m } }) => {
        const sent = Object.fromEntries(Object.entries(JSON.parse(m.userCalendar.submissionCalendar)).map(([t, n]) => [new Date(t * 1000).toISOString().slice(0, 10), n]));
        const days = Array.from({ length: 371 }, (_, i) => new Date(Date.now() - (370 - i) * 864e5).toISOString().slice(0, 10))
          .map((date) => ({ date, count: sent[date] ?? 0, level: Math.min(4, Math.ceil((sent[date] ?? 0) / 3)) }));
        return { solved: m.submitStatsGlobal.acSubmissionNum.find((d) => d.difficulty === 'All').count, days };
      })
  );
}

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

export async function latestCommit(list) {
  const found = await Promise.all(
    list.map(([name, repo]) =>
      settle(gh(`repos/${repo}/commits?author=${USER}&per_page=1`).then(([c]) => c && { name, sha: c.sha.slice(0, 7), url: c.html_url, date: c.commit.author.date, message: c.commit.message.split('\n')[0] }))
    )
  );
  return found.filter(Boolean).sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
}
