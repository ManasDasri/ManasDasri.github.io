'use client';

import { openDoc } from '@/lib/docs';
import { Command } from 'cmdk';
import { useEffect, useState } from 'react';
import { Folder, Feather, Book, Briefcase, Receipt, Download, Lightbulb, WeatherMoon, ToggleLeft, Mail, Calendar } from 'jiggicons-react';
import { SiGithub } from 'react-icons/si';
import { commands } from '@/lib/data';
import { MARKS } from '@/lib/marks';
import { toggleMotion } from './KoiPond';
import { setTheme } from '@/lib/themes';

const ICONS = { folder: Folder, feather: Feather, book: Book, briefcase: Briefcase, receipt: Receipt, download: Download, bulb: Lightbulb, moon: WeatherMoon, toggle: ToggleLeft, mail: Mail, calendar: Calendar };
const GROUPS = [...new Set(commands.map((c) => c.group))];

// Each row's mark: a project's own line drawing in its colour, a Jiggicon, or a glyph.
function Mark({ cmd }) {
  if (cmd.project) {
    const [color, d] = MARKS[cmd.project] ?? ['currentColor', 'M4 4h16v16H4z'];
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
    );
  }
  if (cmd.icon === 'github') return <SiGithub size={14} aria-hidden="true" />;
  if (cmd.icon === 'hash') return <span className="font-mono text-[13px]">#</span>;
  if (cmd.icon === 'prompt') return <span className="font-mono text-[13px] text-pop">❯</span>;
  const Icon = ICONS[cmd.icon];
  return Icon ? <Icon size={16} aria-hidden="true" /> : null;
}

// ⌘K: every page, section, project and setting in one search. Rows are grouped, each with
// its mark; the chosen row hops its icon like the nav does, and shows ↵.
export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    }
    const openPalette = () => setOpen(true);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-palette', openPalette);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-palette', openPalette);
    };
  }, []);

  function runCommand(cmd) {
    setOpen(false);
    if (cmd.motion) {
      toggleMotion();
    } else if (cmd.theme) {
      setTheme(cmd.theme);
    } else if (cmd.doc) {
      openDoc(cmd.doc);
    } else if (cmd.terminal) {
      // the terminal lives on Sprout's page
      const term = document.getElementById('terminal');
      if (!term) return (location.href = '/projects/sprout/#try');
      term.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.dispatchEvent(new CustomEvent('terminal-run', { detail: cmd.terminal }));
    } else if (cmd.href?.startsWith('/')) {
      window.location.href = cmd.href;
    } else if (cmd.href) {
      window.open(cmd.href, '_blank', 'noopener');
    } else if (cmd.section) {
      // via the hash, so tabbed sections (Log, Pull requests) open the right tab; the
      // sections are on the homepage
      if (location.pathname === '/') window.location.hash = cmd.section;
      else location.href = `/#${cmd.section}`;
    }
  }

  return (
    <Command.Dialog open={open} onOpenChange={setOpen} label="Command palette">
      <div className="cmd-head">
        <span className="cmd-prompt" aria-hidden="true">⌘</span>
        <Command.Input placeholder="Where to?" />
        <kbd className="cmd-key">esc</kbd>
      </div>
      <Command.List>
        <Command.Empty>
          <span className="font-fancy text-2xl text-text block">Nothing here.</span>
          Try a project, a page or “theme”.
        </Command.Empty>
        {GROUPS.map((g) => (
          <Command.Group key={g} heading={g}>
            {commands.filter((c) => c.group === g).map((cmd) => {
              const hint = cmd.hint ?? (cmd.project && MARKS[cmd.project]?.[2]);
              return (
                <Command.Item key={g + cmd.label} value={g + ' ' + cmd.label} keywords={[cmd.label, hint ?? ''].filter(Boolean)} onSelect={() => runCommand(cmd)}>
                  <span className="cmd-ico"><Mark cmd={cmd} /></span>
                  <span className="cmd-label">{cmd.label}</span>
                  {hint && <span className="cmd-hint">{hint}</span>}
                  <kbd className="cmd-enter" aria-hidden="true">↵</kbd>
                </Command.Item>
              );
            })}
          </Command.Group>
        ))}
      </Command.List>
      <div className="cmd-foot" aria-hidden="true">
        <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
        <span><kbd>↵</kbd> open</span>
        <span className="cmd-sign">algorithmicbit</span>
      </div>
    </Command.Dialog>
  );
}
