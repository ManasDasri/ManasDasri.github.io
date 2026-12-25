---
title: Don't Rewrite It in Rust
date: 2026-12-24
summary: "I like Rust a lot. So I measured it against plain JavaScript, and it won, and I didn't use it"
tags: rust, javascript, performance
---

I should say first that I'm the person who'd normally tell you to rewrite it in Rust. My [URL shortener](/projects/linklab/) is Rust. The engine in my [market risk research](/projects/kairon/) is Rust. [Numo](/projects/numo/), the Mac app I'm building, is Rust.

So when [Atmos](/projects/atmos/) felt slow on phones, I knew the answer before I'd asked the question. That's usually a bad sign, so I measured it.

### The race

I took the slowest functions in the app and made two new versions of each. One was the same JavaScript with simpler loops. The other was Rust, compiled to run in the browser.

These are milliseconds with the processor slowed down six times to stand in for a cheap phone, first call and then later calls:

| | Original JS | Simpler JS | Rust |
|---|---|---|---|
| Blend the air for one place | 16 / 4.6 | 13 / 1.4 | 6 / 1.1 |
| Colour the map | 136–152 / 129–142 | 46–86 / 35–78 | 43 / 24 |
| Draw India in dots | 374–442 / 362–430 | 90–156 / 25–96 | 49–62 / 16–17 * |

<small>* The Rust version of the dots only did the sums, not the drawing.</small>

Rust won every row. If I'd stopped reading there, I'd have a Rust app and a very smug blog post.

### Then I read it again

Look at the middle column. Most of the gain came from writing better JavaScript. The language wasn't the problem. My loops were.

Rust also has to get to the phone. The module was 12.5 KB, about 60 milliseconds on a slow connection, plus 5 to 27 more to start. For someone coming back to the app, all of that might have saved around 20 milliseconds.

For that I'd have a second language in the project, a build step it doesn't have today, and one more thing to explain to anyone who wants to help. For 20 milliseconds. You can't even blink that fast.

### The hourly job was even clearer

Atmos also has a Python script that runs every hour, and I'd been eyeing that too. Its maths takes about ten seconds. Most of the rest is waiting for somebody else's API to let me ask again. Rust would have waited at exactly the same speed.

### When I'd still pick it

- **The maths is the whole job.** My risk research searches the past for days like today, over and over. That's a good place for Rust.
- **It has to stay up and stay small,** like a server or a desktop app.
- **You're starting fresh.** Choosing Rust is one decision. Rewriting in Rust is two, and the second one is throwing away something that works.

So measure first, then fix the loops, then measure again. If it's still slow after that, call me. I'll be so happy.
