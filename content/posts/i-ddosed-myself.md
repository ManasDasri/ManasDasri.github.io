---
title: I DDoSed Myself
date: 2026-11-29
summary: I load-tested my own app, very responsibly, and still broke the one rule I hadn't read
tags: load-testing, supabase, realtime
---

My study app, [Flow](/projects/flow/), puts you and your friends in one room. I wanted to know how many people could use it at once, so I wrote a script that pretends to be a crowd.

Each fake person signed in, joined a room and kept a live connection open, five to a room with the timers running. I was careful about it, too. The crowd ran against a separate copy of the project, and the script refuses to start if you point it at the real one.

It all came from one laptop, so technically it's a DoS. The extra D is for drama.

### It went really well

| People at once | Got into their room | Connections refused |
|---|---|---|
| 50 | 50 | 0 |
| 100 | 100 | 0 |
| 150 | 150 | 0 |
| 200 | 200 | 0 |
| 250 | 249 | 47 |
| 300 | 277 | 78 |

With 200 people in rooms, not one message failed, and 95% of them arrived within 125 milliseconds. Then I went to 250 and the door shut.

That wasn't a bug. Supabase's free plan allows [200 live connections](https://supabase.com/docs/guides/realtime/limits) at a time. I knew about that limit, and I walked past it on purpose to see what would happen.

### What happened

The limit isn't per project. It belongs to the whole organisation, so my careful separate copy was sharing it with the real app all along. I'd built a wall between them and then plugged both into the same socket.

We peaked at 228 connections, and Supabase started a grace period on my account. It runs until 15 December. After that, going over can get the projects restricted, including the one real people use.

### What I changed

The script now stops at 150 people. To go higher you have to type `OVER_QUOTA=yes`, which is hard to do by accident and embarrassing to do on purpose. The [results and the warning](https://github.com/ManasDasri/Flow-study/tree/main/scripts/load) sit next to it in the repo.

Two things I'd tell anyone about to do this:

1. **Look up who shares your limit** before you test it. "Separate project" and "separate quota" are different things.
2. **Put the limit in the code.** I can forget a rule. The script can't.

On the bright side, I know exactly how many people Flow can hold. It's 200, and for a few minutes all of them were me.
