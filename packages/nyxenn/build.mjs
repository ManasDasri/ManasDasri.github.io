import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { transform } from 'sucrase';

process.chdir(new URL('../..', import.meta.url).pathname);
const { KIT, sources } = await import('../../lib/kit.js');
const at = 'packages/nyxenn';
['dist', 'kit'].forEach((dir) => rmSync(`${at}/${dir}`, { recursive: true, force: true }));
mkdirSync(`${at}/dist`, { recursive: true });
for (const key of Object.keys(KIT)) {
  mkdirSync(`${at}/kit/${key}`, { recursive: true });
  for (const { name, code } of sources(key)) {
    writeFileSync(`${at}/kit/${key}/${name}`, code);
    const js = name.endsWith('.jsx');
    writeFileSync(`${at}/dist/${name.replace('.jsx', '.js')}`, js ? transform(code, { transforms: ['jsx'], jsxRuntime: 'automatic', production: true }).code : code);
  }
}
writeFileSync(`${at}/dist/index.js`, "export { default as Surge } from './Surge.js';\nexport { default as Glass, names } from './Glass.js';\n");
