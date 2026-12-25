---
title: Free Tiers Are a Personality Test
date: 2026-12-13
summary: Most of what I run sits on somebody's free plan. Each one has found a different flaw in me
tags: hosting, side-projects, supabase
---

I'm a student, so my hosting budget is a rounding error. Between them, my projects use free plans for the database, the hosting and the hourly jobs. I pay for the domain name, and that's where the spending stops.

Free plans are generous. They're also very good at finding out what kind of person you are.

### Are you an optimist?

Supabase's free plan allows [200 live connections](https://supabase.com/docs/guides/realtime/limits). I read that as "200 per project", because I wanted it to be. It's 200 across everything you own. I found out by [flooding my own app](/writing/i-ddosed-myself/).

### Do you finish things?

Supabase also [pauses free projects](https://supabase.com/pricing) after a week without activity. It's a fair rule, and a slightly personal one. Every side project you've quietly abandoned gets put to sleep by someone who noticed before you admitted it.

### Can you let go of control?

[Atmos](/projects/atmos/) needs a job to run every hour. GitHub will run scheduled jobs for free, and it never promises to be on time. Mine were running about twelve hours apart. For a page about the air *right now*, that's more of a history lesson.

I could have paid for a server. Instead, [a tiny second job](https://github.com/ManasDasri/Atmos/blob/main/.github/workflows/hourly.yml) waits 55 minutes, starts the real one, and then queues itself again. It's an alarm clock that sets itself.

### What they've taught me

Limits make you design. With money, I'd have rented a server and forgotten about it. Without it, I had to ask what really needs to be running all the time. Usually it's less than I thought.

Before I lean on a free plan now, I check three things:

- **What's shared?** A limit might cover the project, the account or the whole organisation.
- **What happens when I cross it?** Some slow you down, some send a bill, some switch you off.
- **Can I leave?** Postgres is Postgres anywhere, and a folder of files can live anywhere. Those are the free plans I trust.

If your project outgrows a free plan, congratulations. That's the nicest problem on this page, and I'd like to have it.
