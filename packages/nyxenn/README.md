# nyxenn

Small React components from [nyxenn.xyz](https://www.nyxenn.xyz/components/). They need React 18 or newer and nothing else.

## Copy the code into your project

```sh
npx nyxenn add tide-pool
npx nyxenn add surge
npx nyxenn add glass
```

## Or install it

```sh
npm i nyxenn
```

```jsx
import { Glass, Surge, TidePool } from 'nyxenn';

<TidePool user="your-github-username" />
<h1><Surge>Every word arrives a moment after the last.</Surge></h1>
<Glass name="moon" size={44} tone="gold" />
```

**TidePool** draws a year as glass beads, one per day, with a sea creature on the special ones. Give it a GitHub `user`, or your own `days` as `[{ date: '2026-12-27', count: 4 }]` for anything you count daily. With `user`, the numbers come from the free service github-contributions-api.jogruber.de. By default it marks the busiest day, the longest streak and the best day of each month; pass `finds={{ '2026-03-01': 'Launched my app' }}` to mark your own days instead. Dark colours apply inside `.dark` or `[data-theme='dark']`.

**Surge** takes its look from three CSS variables: `--surge` (colour), `--surge-step` (gap between words) and `--surge-time` (length of each word).

**Glass** has 24 icons and four metals: `blue`, `steel`, `gold` and `sea`. `names` lists every icon.

The GitHub, X, LinkedIn, LeetCode and Reddit marks belong to those companies.
