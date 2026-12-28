---
title: I Let AI Write My Code, Then Banned It
date: 2026-11-14
summary: "One project, in Rust, typed by hand. It's slower, it's worse, and I can explain all of it"
tags: rust, ai, learning
---

I use AI to write code, and I'm not about to stop. But there's a gap between "this works" and "I know why this works", and AI is very good at letting you move into that gap and hang up pictures.

So one project gets a rule: no AI. It's called [LinkLab](/projects/linklab/). It's a URL shortener, which the world has several of, and it's in Rust, because apparently I wanted the hard version of the hard version.

### Day one: 51 lines

The [first version](https://github.com/ManasDasri/linklab) had three links, typed straight into the code. You asked for `/rust`, and it sent you to rust-lang.org. That was it. That was the product.

An AI would have given me that with accounts, analytics, a dashboard and a pricing page before I'd finished reading the question.

Then I wanted to add new links while it was running, and one line had to change:

```rust
// before
let shared_links = Arc::new(links);

// after
let shared_links = Arc::new(RwLock::new(links));
```

`Arc` lets every request share the same map. It doesn't let any of them change it. For that you need a lock: many readers at once, or one writer, never both. Think of a whiteboard in a classroom. Everyone can read it together, but if somebody's writing on it, you wait, and you don't get to say "nearly done?".

`Arc<RwLock<...>>` is very easy to paste. Typing it is how I found out what each half was for.

### Day two: "day 2 commit sesh"

That's the real commit message. It's also the title of [the pull request](https://github.com/ManasDasri/linklab/pull/2). An AI would never. That's how you know it's authentic.

The code has other signs of life:

- The first line is a comment that says it's a **read-only** URL shortener. A bit further down is the part that writes.
- Every time anyone follows a link, the server prints `Read Lock Required`. Nobody asked it to. I was making sure.
- It starts, connects to a real database, prints `Connected to Postgresql!`, and then never speaks to the database again. The links still live in memory. Restarting the server is also how you delete everything.

If you handed me this in a code review, I'd have questions. The difference is that I'd also have the answers.

### Small things you only meet by hand

**Some names are taken.** The server has a page at `/health`. If someone makes a short link called `health`, it can never open, because the real page gets there first. So it has to be refused.

**"Already exists" needs its own answer.** Ask for a code that's taken and you get a 409. The easy version quietly replaces somebody else's link with yours. It works perfectly, it passes the demo, and it's a disaster.

None of these are hard. That's what bothers me. An AI would have handled some of them without mentioning it, and I'd have gone on not knowing they were questions.

### Slower is the feature

An AI could finish LinkLab this afternoon. It would have the database, the tests and a much better day two. That's the reason it isn't allowed to.

I'm keeping AI for everything else. It's very good, and I'm busy. But I'd pick one small project that nobody's waiting for, and ban it there. You find out quickly which parts you knew, and which parts you'd only been approving.
