import { KIT, sources } from '@/lib/kit';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(KIT).map((key) => ({ item: `${key}.json` }));

export function GET(_, { params }) {
  const key = params.item.replace('.json', ''), { title, description } = KIT[key];
  return Response.json({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: key,
    type: 'registry:component',
    title,
    description,
    author: 'Manas Dasari <https://www.nyxenn.xyz>',
    files: sources(key).map(({ name, code }) => ({ path: `components/${key}/${name}`, content: code, type: 'registry:file', target: `components/${key}/${name}` })),
  });
}
