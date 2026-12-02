import { SITE, projects, socials, status, oss, certificates } from '@/lib/data';
import { getPosts } from '@/lib/posts';

// The site as plain markdown, for AI agents and crawlers (the llms.txt convention), built
// once at export time. The nav's AI mode shows this same text.
export const dynamic = 'force-static';

const repoOf = (p) => p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link?.includes('github.com') ? p.link : null);

export function GET() {
  const lines = [
    '# Manas Dasari',
    '',
    '> CS undergrad at Amrita School of Engineering (class of 2028) who runs reproducible machine learning experiments and builds developer tools. Based in India.',
    '',
    `Status: ${status}.`,
    `Contact: dasarimanas049@gmail.com · Résumé and recruiter view: ${SITE}/recruiter/`,
    '',
    '## Projects',
    '',
    ...projects.map((p) => {
      const links = [p.slug && `[case study](${SITE}/projects/${p.slug}/)`, p.link && !p.link.includes('github.com') && `[site](${p.link})`, repoOf(p) && `[code](${repoOf(p)})`].filter(Boolean).join(' · ');
      return `- **${p.name}** (${p.status}, started ${p.started}): ${p.tagline}${p.proof ? ` Evidence: ${p.proof}.` : ''} ${links}`;
    }),
    '',
    '## Notable open source contributions',
    '',
    ...oss.map((o) => `- [${o.repo}](${o.href})${o.stars ? ` (${o.stars} stars)` : ''}: ${o.about}`),
    '',
    '## Certificates',
    '',
    ...certificates.map((c) => `- [${c.title}](${c.href}), ${c.issuer}, issued ${c.issued}${c.expires ? `, expires ${c.expires}` : ''}`),
    '',
    '## Writing',
    '',
    ...getPosts().map((w) => `- [${w.title}](${SITE}/writing/${w.slug}/) (${w.date}): ${w.summary}`),
    '',
    '## Elsewhere',
    '',
    ...socials.map((s) => `- ${s.label}: ${s.href}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
