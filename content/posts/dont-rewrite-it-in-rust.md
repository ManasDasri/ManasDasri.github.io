---
title: Don't Rewrite It in Rust
date: 2026-12-24
summary: "I like Rust a lot. So I measured it against plain JavaScript, and it won, and I didn't use it"
tags: rust, javascript, performance
---

I should say first that I'm the problem. My [URL shortener](/projects/linklab/) is in Rust. The engine in my [market risk research](/projects/kairon/) is in Rust. [Numo](/projects/numo/), the Mac app I'm building, is in Rust. If you leave me alone with your project for long enough, I'll start looking at it in a certain way.

So when [Atmos](/projects/atmos/), my air quality app, felt slow on phones, I knew the answer before I'd asked the question. That's usually a bad sign. So I measured it.

### The race

I took the slowest functions in the app and made two new versions of each. One was the same JavaScript with simpler loops. The other was Rust, compiled to run in the browser.

These are milliseconds, with the processor slowed down six times to stand in for a cheap phone. First call, then later calls:

| | Original JS | Simpler JS | Rust |
|---|---|---|---|
| Blend the air for one place | 16 / 4.6 | 13 / 1.4 | 6 / 1.1 |
| Colour the map | 136–152 / 129–142 | 46–86 / 35–78 | 43 / 24 |
| Draw India in dots | 374–442 / 362–430 | 90–156 / 25–96 | 49–62 / 16–17 * |

<small>* The Rust version of the dots only did the sums, not the drawing.</small>

Rust won every row. If I'd stopped reading there, I'd have a Rust app and a very smug blog post.

### Then I read it again, more slowly

Look at the middle column.

Drawing India took about 400 milliseconds. Simpler JavaScript got the later calls down to as little as 25. The language in the first column and the language in the middle column are *the same language*. JavaScript wasn't slow. I was slow, in JavaScript.

Rust also has to get to the phone. The module was 12.5 KB. That's about 60 milliseconds on a slow connection, and then 5 to 27 more to start it up. For someone coming back to the app, all of that work might have saved around 20 milliseconds.

For that I'd have taken on a second language, a new build step, and one more thing to explain to anyone kind enough to help. You can't blink in 20 milliseconds. You can, however, lose a weekend to a build step.

### The hourly job was even clearer

Atmos also has a Python script that runs every hour, and I'd been eyeing that one too. Python! Every hour! It was practically asking for it.

Its maths takes about ten seconds. Most of the rest is waiting for somebody else's API to let me ask the next question. Rust would have waited at exactly the same speed, with better memory safety.

### When I'd still pick it

I'm not cured. I'd still reach for Rust when:

- **The maths is the whole job.** My risk research searches the past for days that look like today, over and over. There's no API to blame there. It's sums all the way down.
- **It has to stay up and stay small,** like a server, or a desktop app that sits there all day.
- **You're starting fresh.** Choosing Rust is one decision. Rewriting in Rust is two, and the second one is throwing away something that works.

### The order I'd do it in now

1. Measure.
2. Fix the loops.
3. Measure again.
4. Go outside.
5. If it's still slow after that, call me. I'll be so happy. I'll already have the project open.

