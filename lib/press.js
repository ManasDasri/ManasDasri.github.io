import { projects } from './data';
import { EXT, MARKS } from './marks';

const STOCK = {
  sprout: ['#12A35A', '#06170d', '#f7f4e4'],
  atmos: ['#9CCBFF', '#0a1a33', '#ffffff'],
  linklab: ['#FF5B24', '#1d0802', '#ffe9d6'],
  flow: ['#2B4DE0', '#f4f4ef', '#ffc72e'],
  forme: ['#131316', '#f1f0ea', '#8f7bff'],
  nerv: ['#FFC61A', '#1a1403', '#e23a1b'],
  unclaimed: ['#E4E3DC', '#121212', '#2B4DE0'],
  kairon: ['#D9331F', '#fbeee6', '#1c0503'],
  'clause-risk-review': ['#BDAEFF', '#150b38', '#ffffff'],
  velora: ['#0F5C4A', '#eef6ef', '#ffd24a'],
  'gradient-works': ['#FF9A3D', '#241002', '#fff3e0'],
};
const WALL = ['sprout', 'atmos', 'linklab', 'flow', 'forme', 'nerv', 'unclaimed'];

export const keyOf = (p) => p.slug ?? p.name;
export const inksFor = (key) => STOCK[key];

const poster = (p) => {
  const key = keyOf(p);
  const repo = p.repoUrl ?? (p.repo ? `https://github.com/${p.repo}` : p.link);
  return {
    key, name: p.name, inks: STOCK[key], ext: EXT[key], year: p.started?.slice(0, 4), status: p.status,
    line: (MARKS[key]?.[2] ?? p.tagline).replace(/\.$/, ''),
    href: p.slug ? `/projects/${p.slug}/` : p.link ?? repo,
    shot: p.screenshots?.[0]?.src,
  };
};
const all = projects.map(poster);
export const wall = WALL.map((k) => all.find((p) => p.key === k));
export const rest = all.filter((p) => !WALL.includes(p.key));
