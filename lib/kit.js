import { readFileSync } from 'fs';

export const KIT = {
  signature: { title: 'Your signature', description: 'Sign the card with a mouse or a finger. It writes your signature back, stroke by stroke, at the speed you wrote it.', files: ['kit/Signature.jsx', 'kit/signature.css'] },
  surge: { title: 'Text surge', description: 'Words rise out of a blur one after another, wet with colour, then dry.', files: ['kit/Surge.jsx', 'kit/surge.css'] },
  glass: { title: 'Glass icons', description: 'Glassy metal icons drawn in plain SVG, in four metals.', files: ['Glass.jsx'] },
};

export const sources = (key) => KIT[key].files.map((path) => ({ name: path.split('/').pop(), code: readFileSync(`components/${path}`, 'utf8') }));
