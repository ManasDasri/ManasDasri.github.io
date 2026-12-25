---
title: I Let AI Write My Code, Then Banned It
date: 2026-11-14
summary: One project, in Rust, typed by hand. It's slower, it's smaller, and I can explain all of it
tags: rust, ai, learning
---

I use AI to write code, and I'm not about to stop. But there's a gap between "this works" and "I know why this works", and AI is very good at letting you live in it.

So one project gets a rule: no AI. It's called [LinkLab](/projects/linklab/), it's a URL shortener, and it's in Rust, because apparently I wanted the hard version of the hard version.

### Day one: 51 lines

The [first version](https://github.com/ManasDasri/linklab) had three links typed straight into the code. You asked for `/rust`, it sent you to rust-lang.org. An AI would have given me that with accounts, analytics and a dashboard before I'd finished reading the question.

Then I wanted to add new links while it was running, and one line had to change:

```rust
// before
let shared_links = Arc::new(links);

// after
let shared_links = Arc::new(RwLock::new(links));
```

`Arc` lets every request share the same map. It doesn't let any of them change it. For that you need a lock: many readers at once, or one writer, never both. `Arc<RwLock<...>>` is easy to paste. Typing it is how I learned what each half is for.

### Small things you only meet by hand

- **Some names are taken.** The server has a page at `/health`. If someone makes a short link called `health`, it can never open, so it has to be refused.
- **A redirect is a promise.** I send a 307, which means "go here for now". A permanent one can be remembered by the browser, and then you can't change your mind.
- **"Already exists" needs its own answer.** Asking for a code that's taken returns a 409. Quietly replacing somebody's link would be much worse.

### Where it is now

On day two I connected it to a real database. It starts, prints `Connected to Postgresql!` and then never speaks to the database again. The links still live in memory, so restarting the server is also how you delete everything.

An AI could finish it this afternoon. That's the reason it isn't allowed to.

I'm keeping AI for everything else. But I'd pick one small project and ban it there. You find out quickly which parts you knew, and which parts you'd only been approving.
