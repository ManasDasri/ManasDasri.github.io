export const BLURBS = {
  unclaimed: 'Open source issues nobody has claimed',
  sprout: 'Codebase maps for you and your AI agent',
  linklab: 'A URL shortener in Rust, by hand',
  kairon: 'Market risk from historical analogues',
  'clause-risk-review': 'Does legal pretraining spot risky clauses?',
  nerv: 'Can your brain tell you it’s drifting?',
  atmos: 'Air quality across India, now and next',
};

export const GRAINS = {
  numo: ['#2f52ff', '#9db8ff', '#10209c'],
  sprout: ['#17a35c', '#c4e96f', '#0a5237'],
  atmos: ['#a9cf37', '#eef59b', '#53751a'],
  flow: ['#ffb340', '#ffe09a', '#1d7a56'],
  forme: ['#8a86f2', '#f6e39c', '#221f5c'],
  'clause-risk-review': ['#dd9f52', '#f6e0ad', '#93472a'],
  nerv: ['#1f9d8f', '#b5e8d8', '#0c4b52'],
  unclaimed: ['#5b7cff', '#ffc4a6', '#2443d8'],
  linklab: ['#e05a2e', '#ffc09a', '#83260f'],
  'gradient-works': ['#8457d8', '#f09cc0', '#2d1c60'],
  kairon: ['#4f8ada', '#d2e6fa', '#1f427f'],
  velora: ['#6b6df2', '#f3a5bd', '#3532a8'],
};
export const grain = ([a, b, c], x = 0) => ({ '--a': a, '--b': b, '--c': c, '--x': `${x}%` });
