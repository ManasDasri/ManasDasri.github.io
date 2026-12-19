
const USER = 'ManasDasri';
const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const gh = (path) =>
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
const NOT_OSS = ['ManasDasri', 'Sprout-DevLabs', 'FieldLensAI'];
let cached;

export function getTickerData() {
  cached ??= Promise.all([
    settle(gh('repos/Sprout-DevLabs/sprout/releases/latest').then((r) => r.tag_name)),
    settle(gh(`search/issues?q=${encodeURIComponent(`author:${USER} is:pr is:merged ${NOT_OSS.map((o) => `-user:${o}`).join(' ')}`)}&per_page=1`).then((r) => r.total_count)),
    settle(repoStats('Sprout-DevLabs/sprout')),
  ]).then(([sprout, mergedPRs, sproutStats]) => ({ sprout, mergedPRs, sproutStats }));
  return cached;
}

let contributions;
export function getContributions() {
  contributions ??= settle(
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`contributions: ${r.status}`))))
      .then((d) => d.contributions.map(({ date, count, level }) => ({ date, count, level })))
  );
  return contributions;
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

export function getShipped(now = new Date()) {
  const month = async (back) => {
    const from = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back, 1)), to = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - back + 1, 0));
    const iso = (d) => d.toISOString().slice(0, 10);
    const q = encodeURIComponent(`author:${USER} is:pr is:merged is:public merged:${iso(from)}..${iso(to)}`);
    const page = (n) => gh(`search/issues?q=${q}&per_page=100&page=${n}`);
    const first = await page(1), total = Math.min(first.total_count, 1000);
    if (!total && !back) return month(1);
    const rest = await Promise.all(Array.from({ length: Math.max(0, Math.ceil(total / 100) - 1) }, (_, i) => page(i + 2)));
    const items = [first, ...rest].flatMap((r) => r.items);
    const repos = {}, days = Array(back ? to.getUTCDate() : now.getUTCDate()).fill(0);
    items.forEach((p) => {
      const repo = p.repository_url.replace('https://api.github.com/repos/', '');
      repos[repo] = (repos[repo] ?? 0) + 1;
      days[new Date(p.pull_request.merged_at).getUTCDate() - 1]++;
    });
    return {
      total: items.length,
      repos: Object.entries(repos).sort((a, b) => b[1] - a[1]),
      days,
      month: from.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' }),
      printed: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
    };
  };
  return settle(month(0));
}
