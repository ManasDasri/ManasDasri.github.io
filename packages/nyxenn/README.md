# nyxenn

Small React components from [nyxenn.xyz](https://www.nyxenn.xyz/components/). They need React 18 or newer and nothing else.

## Copy the code into your project

```sh
npx nyxenn add branch
npx nyxenn add surge
npx nyxenn add glass
```

## Or install it

```sh
npm i nyxenn
```

```jsx
import { Branch, Glass, Surge } from 'nyxenn';

<Branch seed={7} tone="plum" />
<h1><Surge>Every word arrives a moment after the last.</Surge></h1>
<Glass name="moon" size={44} tone="gold" />
```

**Branch** grows when it scrolls into view and fills the width you give it (3:2 unless you set another height). Every `seed` grows a different branch. `tone` is `indigo`, `plum`, `ink` or `gold`, `time` is how many seconds it takes, and `flip` grows it from the right. People who prefer reduced motion see it fully grown.

**Surge** takes its look from three CSS variables: `--surge` (colour), `--surge-step` (gap between words) and `--surge-time` (length of each word).

**Glass** has 24 icons and four metals: `blue`, `steel`, `gold` and `sea`. `names` lists every icon.

The GitHub, X, LinkedIn, LeetCode and Reddit marks belong to those companies.
