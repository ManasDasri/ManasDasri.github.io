import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';

const DIR = join(process.cwd(), 'content/posts');

function withHeadingIds(segments) {
  const toc = [], used = new Set();
  const slugify = (t) => t.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  for (const seg of segments) {
    if (!seg.html) continue;
    seg.html = seg.html.replace(/<h([23])>(.*?)<\/h\1>/g, (_, level, inner) => {
      let id = slugify(inner) || 'section', n = 2;
      while (used.has(id)) id = `${slugify(inner)}-${n++}`;
      used.add(id);
      toc.push({ level: +level, id, text: inner.replace(/<[^>]+>/g, '') });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    });
  }
  return toc;
}

function parse(slug) {
  const raw = readFileSync(join(DIR, `${slug}.md`), 'utf8');
  const [, fm, body] = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = parseYaml(fm, { schema: 'core' }) ?? {};
  if (meta.date instanceof Date) meta.date = meta.date.toISOString().slice(0, 10);
  meta.date = String(meta.date ?? '');
  const segments = body
    .split(/^::demo\s+(\S+)\s*$/m)
    .map((part, i) => (i % 2 ? { demo: part } : { html: marked.parse(part) }));
  const toc = withHeadingIds(segments);
  return {
    slug,
    ...meta,
    tags: Array.isArray(meta.tags) ? meta.tags : meta.tags ? String(meta.tags).split(',').map((t) => t.trim()) : [],
    draft: meta.draft === true || meta.draft === 'true',
    readMins: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    segments,
    toc,
  };
}

export function getPosts() {
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => parse(f.replace(/\.md$/, '')))
    .filter((p) => !p.draft || process.env.SHOW_DRAFTS === '1')
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getPost = (slug) => getPosts().find((p) => p.slug === slug);

export const postCards = () => getPosts().map(({ slug, title, summary, tags, date, readMins }) => ({
  slug, title, summary, tags, date, readMins,
  day: new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
}));
