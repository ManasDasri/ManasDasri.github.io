---
title: Free Tiers Are a Personality Test
date: 2026-12-13
summary: "Most of what I run sits on somebody's free plan. Each one has found a different flaw in me"
tags: hosting, side-projects, supabase
---

I'm a student, so my hosting budget is a rounding error. Between them, my projects use free plans for the database, the hosting and the hourly jobs. I pay for the domain name, and that's where the spending stops. The domain is the only part of my infrastructure that would notice if I stopped existing.

Free plans are generous. They're also very good at finding out what kind of person you are, because they put a small wall somewhere and then watch what you do when you reach it.

Here are my results so far.

### Question one: are you an optimist?

Supabase's free plan allows [200 live connections](https://supabase.com/docs/guides/realtime/limits). I read that as "200 per project", because I wanted it to be. It's 200 across everything you own.

I found out by [flooding my own app](/writing/i-ddosed-myself/) with fake people, from a separate project that I'd set up specifically so nothing could go wrong.

**Result:** I read documentation the way people read horoscopes. I find the part that agrees with me and I close the tab.

### Question two: do you finish things?

Supabase also [pauses free projects](https://supabase.com/pricing) after a week without activity. It's a fair rule and a slightly personal one. Every side project you've quietly abandoned gets put to sleep by someone who noticed before you'd admitted it.

I'd been telling myself it was on hold. It turns out there's an official status for that, and it comes with a button.

**Result:** let's move on.

### Question three: can you let go of control?

[Atmos](/projects/atmos/), my air quality app, needs a job to run every hour. GitHub will run scheduled jobs for free, and it never promises to be on time. You'd think that means a few minutes late.

Mine were running about twelve hours apart. For a page that tells you about the air *right now*, that's more of a history lesson.

A sensible person rents a small server at this point. What I have instead is [a second job](https://github.com/ManasDasri/Atmos/blob/main/.github/workflows/hourly.yml) whose only purpose is to be woken up. It waits 55 minutes, starts the real job, and then queues itself again. It's an alarm clock that sets itself, forever, inside somebody else's computer. The waiting doesn't even use a machine. The note I left at the top of the file ends with instructions for how to stop it, which I think is what you'd want from a thing like that.

**Result:** I'll do a surprising amount of work to avoid a small bill. I'm told this is called engineering.

### What they've actually taught me

Limits make you design. With money, I'd have rented a server and forgotten about it, and the server would have quietly gone on existing, like a gym membership. Without money, I had to ask what really needs to be running all the time. Usually it's less than I thought. Often it's nothing.

Before I lean on a free plan now, I check three things:

- **What's shared?** A limit might cover the project, the account or the whole organisation. Find the exact word. Don't read it hopefully.
- **What happens when I cross it?** Some slow you down, some send a bill, some switch you off.
- **Can I leave?** Postgres is Postgres anywhere, and a folder of files can live anywhere. Those are the free plans I trust, because they'd let me go.

### Your score

If you got here from an email that starts "Your project has exceeded", welcome. There are snacks. They're rate limited.

And if your project has outgrown its free plan because actual people keep turning up, congratulations. That's the nicest problem on this page, and I'd like to have it.
