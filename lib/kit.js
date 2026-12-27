import { readFileSync } from 'fs';

export const KIT = {
  'tide-pool': { title: 'Tide pool', description: 'A year on GitHub as a tide pool: a glass bead for every day, and a sea creature on the special ones.', files: ['kit/TidePool.jsx', 'kit/tide-pool.css', 'kit/creatures.js'] },
  surge: { title: 'Text surge', description: 'Words rise out of a blur one after another, wet with colour, then dry.', files: ['kit/Surge.jsx', 'kit/surge.css'] },
  glass: { title: 'Glass icons', description: 'Glassy metal icons drawn in plain SVG, in four metals.', files: ['Glass.jsx'] },
};

export const sources = (key) => KIT[key].files.map((path) => ({ name: path.split('/').pop(), code: readFileSync(`components/${path}`, 'utf8') }));
