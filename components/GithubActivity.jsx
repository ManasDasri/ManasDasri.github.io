'use client';

import { cloneElement, useEffect, useState } from 'react';
import { cssColor } from '@/lib/themes';
import dynamic from 'next/dynamic';
import Section from './Section';
import GithubStats from './GithubStats';

const loading = () => <p className="font-display text-xs text-mute">loading activity…</p>;
const ActivityCalendar = dynamic(() => import('react-activity-calendar').then((m) => m.ActivityCalendar), { ssr: false, loading });
const Tooltip = dynamic(() => import('react-tooltip').then((mod) => mod.Tooltip), { ssr: false });

const MONTHS_TO_SHOW = 8;

// Both grids share the look of the cells up top.
const CALENDAR = {
  fontSize: 12,
  blockSize: 11,
  blockMargin: 4,
  labels: { legend: { less: 'Less active', more: 'More active' } },
};

const withTooltip = (noun) => (block, activity) =>
  cloneElement(block, {
    'data-tooltip-id': 'activity-tooltip',
    'data-tooltip-content': `${activity.count} ${noun}${activity.count === 1 ? '' : 's'} on ${activity.date}`,
  });

function filterToRecentMonths(contributions) {
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - MONTHS_TO_SHOW);
  return contributions.filter((day) => new Date(day.date) >= cutoff);
}

const LEVELS = [
  ['easy', 'bg-signal'],
  ['medium', 'bg-sky'],
  ['hard', 'bg-text'],
];

function Stat({ n, label, href }) {
  const body = (
    <>
      <span className="font-serif text-4xl leading-none text-text">{n}</span>
      <span className="block font-mono text-xs text-mute mt-0.5">{label}</span>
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

const panel = 'rounded-xl border border-line bg-ink/60 p-5 sm:p-6';
const grid = 'flex justify-center overflow-x-auto mt-6';

function LeetCodePanel({ stats }) {
  const theme = useCalendarTheme(); // before any early return (rules of hooks)
  if (!stats?.all && stats?.all !== 0) return null;
  return (
    <div className={`${panel} mt-5`}>
      <div className="flex flex-wrap items-end gap-x-10 gap-y-4">
        <h3 className="sr-only">LeetCode</h3>
        <Stat n={stats.all} label="LeetCode problems solved" href="https://leetcode.com/u/ManasDasari/" />
        <Stat n={stats.activeDays} label="days with submissions" />
        <div className="flex-1 min-w-[200px]">
          <div className="flex h-2 rounded-full overflow-hidden bg-line/50" aria-hidden="true">
            {LEVELS.map(([k, bg]) => (
              <span key={k} className={bg} style={{ width: `${(100 * stats[k]) / Math.max(stats.all, 1)}%` }} />
            ))}
          </div>
          <div className="flex gap-4 mt-2 font-mono text-xs text-mute">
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
            theme={theme ? { light: theme.ramp, dark: theme.ramp } : undefined}
              colorScheme={theme?.scheme ?? 'light'}
          data={stats.days}
          labels={{ ...CALENDAR.labels, totalCount: '{{count}} submissions in the last 8 months' }}
          renderBlock={withTooltip('submission')}
        />
      </div>
    </div>
  );
}

// the calendar library needs real colour values, read once mounted
function useCalendarTheme() {
  const [theme, setTheme] = useState(null);
  useEffect(() => {
    // a blue ramp, like the dithered sky; the library picks light or dark by colorScheme
    const read = () => {
      const ramp = [cssColor('raised'), cssColor('sky', 0.3), cssColor('sky', 0.55), cssColor('sky', 0.8), cssColor('sky')];
      setTheme({ ramp, scheme: document.documentElement.classList.contains('dark') ? 'dark' : 'light' });
    };
    read();
    window.addEventListener('theme-change', read);
    return () => window.removeEventListener('theme-change', read);
  }, []);
  return theme;
}

export default function GithubActivity({ leetcode, contributions }) {
  const theme = useCalendarTheme();
  return (
    <Section id="activity" title="Activity" note="GitHub numbers live; calendars as of the last build">
      <div className={panel}>
        <h3 className="sr-only">GitHub</h3>
        <GithubStats />
        <div className={grid}>
          {contributions?.length ? (
            <ActivityCalendar
              {...CALENDAR}
              theme={theme ? { light: theme.ramp, dark: theme.ramp } : undefined}
              colorScheme={theme?.scheme ?? 'light'}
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
          fontSize: '12px',
          padding: '6px 10px',
        }}
      />
    </Section>
  );
}
