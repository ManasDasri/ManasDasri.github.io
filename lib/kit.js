import { readFileSync } from 'fs';

export const KIT = {
  branch: { title: 'Growing branch', description: 'A blossom branch that grows across the page and opens its flowers one petal at a time. Every seed grows a different one.', files: ['kit/Branch.jsx'] },
  surge: { title: 'Text surge', description: 'Words rise out of a blur one after another, wet with colour, then dry.', files: ['kit/Surge.jsx', 'kit/surge.css'] },
  glass: { title: 'Glass icons', description: 'Glassy metal icons drawn in plain SVG, in four metals.', files: ['Glass.jsx'] },
};

export const sources = (key) => KIT[key].files.map((path) => ({ name: path.split('/').pop(), code: readFileSync(`components/${path}`, 'utf8') }));
