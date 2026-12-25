#!/usr/bin/env node
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const kit = fileURLToPath(new URL('kit', import.meta.url));
const names = readdirSync(kit);
const [command, ...rest] = process.argv.slice(2);
const force = rest.includes('--force');
const wanted = rest.filter((word) => !word.startsWith('--'));
const unknown = wanted.filter((name) => !names.includes(name));

if (command !== 'add' || !wanted.length || unknown.length) {
  if (unknown.length) console.error(`No component called ${unknown.join(', ')}.`);
  console.log(`Usage: npx nyxenn add <name> [--force]\nComponents: ${names.join(', ')}\nSee them at https://www.nyxenn.xyz/components/`);
  process.exit(command === 'add' ? 1 : 0);
}

const home = existsSync('src') ? join('src', 'components') : 'components';
for (const name of wanted) {
  const to = join(home, name);
  mkdirSync(to, { recursive: true });
  for (const file of readdirSync(join(kit, name))) {
    const path = join(to, file);
    if (existsSync(path) && !force) {
      console.log(`kept   ${path} (already there, use --force to replace it)`);
      continue;
    }
    copyFileSync(join(kit, name, file), path);
    console.log(`added  ${path}`);
  }
}
