'use client';

import { cloneElement, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Section from './Section';
import GithubStats from './GithubStats';

const loading = () => <p className="font-display text-xs text-mute">loading activity…</p>;
const ActivityCalendar = dynamic(() => import('react-activity-calendar').then((m) => m.ActivityCalendar), { ssr: false, loading });
const Tooltip = dynamic(() => import('react-tooltip').then((mod) => mod.Tooltip), { ssr: false });

const MONTHS_TO_SHOW = 8;

// Both grids share the look of the cells up top.
const CALENDAR = {
  fontSize: 10.5,
  blockSize: 10.5,
  blockMargin: 3,
  labels: { legend: { less: 'Less active', more: 'More active' } },
};

// GitHub's own greens, for contributions and LeetCode submissions alike
const GREENS = { light: ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'], dark: ['#1c1c1b', '#0e4429', '#006d32', '#26a641', '#39d353'] };

const withTooltip = (noun) => (block, activity) =>
  cloneElement(block, {
    'data-tooltip-id': 'activity-tooltip',
    'data-tooltip-content': `${activity.count} ${noun}${activity.count === 1 ? '' : 's'} on ${activity.date}`,
  });

// Counted back from the last day in the data, not from today, so the page renders the same
// text on the build server and in the browser (a mismatch makes React redraw the whole page).
function filterToRecentMonths(contributions) {
  const last = contributions.at(-1)?.date;
  const cutoff = last ? new Date(last) : new Date();
  cutoff.setMonth(cutoff.getMonth() - MONTHS_TO_SHOW);
  return contributions.filter((day) => new Date(day.date) >= cutoff);
}

const LEVELS = [
  ['easy', 'bg-[#00B8A3]'],
  ['medium', 'bg-[#FFC01E]'],
  ['hard', 'bg-[#EF4743]'],
];

function Stat({ n, label, href }) {
  const body = (
    <>
      <span className="font-serif text-2xl font-medium leading-none text-text">{n}</span>
      <span className="block font-mono text-[10.5px] text-mute mt-1">{label}</span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="no-underline">
      {body}
    </a>
  ) : (
    <div>{body}</div>
  );
}

const panel = 'rounded-lg border border-line/70 bg-ink/40 p-4';
const grid = 'flex justify-center overflow-x-auto mt-6';

function LeetCodePanel({ stats }) {
  const scheme = useScheme(); // before any early return (rules of hooks)
  if (!stats?.all && stats?.all !== 0) return null;
  return (
    <div className={`${panel} mt-5`}>
      <div className="flex flex-wrap items-end gap-x-8 gap-y-3">
        <h3 className="sr-only">LeetCode</h3>
        <Stat n={stats.all} label="LeetCode problems solved" href="https://leetcode.com/u/ManasDasari/" />
        <Stat n={stats.activeDays} label="days with submissions" />
        <div className="flex-1 min-w-[200px]">
          <div className="flex h-2 rounded-full overflow-hidden bg-line/50" aria-hidden="true">
            {LEVELS.map(([k, bg]) => (
              <span key={k} className={bg} style={{ width: `${(100 * stats[k]) / Math.max(stats.all, 1)}%` }} />
            ))}
          </div>
          <div className="flex gap-4 mt-2 font-mono text-[10.5px] text-mute">
            {LEVELS.map(([k, bg]) => (
              <span key={k} className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-[1px] ${bg}`} aria-hidden="true" />
                {stats[k]} {k}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className={grid}>
        <ActivityCalendar
          {...CALENDAR}
            theme={GREENS}
            colorScheme={scheme}
          data={stats.days}
          labels={{ ...CALENDAR.labels, totalCount: '{{count}} submissions in the last 8 months' }}
          renderBlock={withTooltip('submission')}
        />
      </div>
    </div>
  );
}

// the calendar library picks its light or dark ramp by colorScheme; follow the site's theme
function useScheme() {
  const [scheme, setScheme] = useState('light');
  useEffect(() => {
    const read = () => setScheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    read();
    window.addEventListener('theme-change', read);
    return () => window.removeEventListener('theme-change', read);
  }, []);
  return scheme;
}

export default function GithubActivity({ leetcode, contributions }) {
  const scheme = useScheme();
  return (
    <Section id="activity" title="Activity" note="GitHub numbers live; calendars as of the last build">
      <div className={panel}>
        <h3 className="sr-only">GitHub</h3>
        <GithubStats />
        <div className={grid}>
          {contributions?.length ? (
            <ActivityCalendar
              {...CALENDAR}
              theme={GREENS}
              colorScheme={scheme}
              data={filterToRecentMonths(contributions)}
              labels={{ ...CALENDAR.labels, totalCount: '{{count}} contributions in the last 8 months' }}
              renderBlock={withTooltip('contribution')}
            />
          ) : null}
        </div>
      </div>
      <LeetCodePanel stats={leetcode} />
      <Tooltip
        id="activity-tooltip"
        style={{
          backgroundColor: 'rgb(var(--c-paper))',
          color: 'rgb(var(--c-text))',
          border: '1px solid rgb(var(--c-line))',
          borderRadius: '8px',
          fontSize: '11px',
          padding: '6px 10px',
        }}
      />
    </Section>
  );
}
