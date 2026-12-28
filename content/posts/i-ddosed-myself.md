---
title: I DDoSed Myself
date: 2026-11-29
summary: "I hired 300 people to break my app. All of them were me, and one of us hadn't read the rules"
tags: load-testing, supabase, realtime
---

My study app, [Flow](/projects/flow/), puts you and your friends in one room with a timer. I wanted to know how many people could use it at once. The honest way to find out is to get popular. I didn't have time for that, so I wrote a crowd.

The crowd is a script. It has 400 accounts, from `load0001@example.test` onwards. Each fake person signs in, looks at the home page, joins a room of five, and sits there with the timer running, sending the same small messages a real browser tab sends. They never leave to make tea. They're the most focused students in India, and none of them exist.

It all came from one laptop, so technically it's a DoS. The extra D is for drama.

### I was so careful

I want this on the record, because of what happens next.

- The crowd ran against **a separate copy** of the project. Same region, same plan, different database.
- The script **refuses to start** if you point it at the real one.
- It climbed slowly. Fifty people, then a hundred, and up from there, holding for three minutes each time.

### It went really well

| People at once | Got into their room | Connections refused |
|---|---|---|
| 50 | 50 | 0 |
| 100 | 100 | 0 |
| 150 | 150 | 0 |
| 200 | 200 | 0 |
| 250 | 249 | 47 |
| 300 | 277 | 78 |

With 200 people in rooms, 6,169 messages went out and not one failed. 95% of them arrived within 125 milliseconds.

Then I went to 250 and the door shut. `websocket: bad handshake`. Forty-seven connections turned away at the entrance, like a club, except the club is a study room and everyone in the queue is me.

This wasn't a bug. Supabase's free plan allows [200 live connections](https://supabase.com/docs/guides/realtime/limits) at a time. I knew the number. I walked past it on purpose to see what would happen.

### What happened

What happened is that the limit isn't per project. It belongs to the whole organisation.

My careful separate copy had been sharing its 200 with the real app all along. I'd built a wall between two rooms and plugged both into the same socket. The script that refuses to touch production was, in a very real sense, touching production.

We peaked at 228. Supabase started a grace period on my account, which is a lovely phrase for "we saw that". It runs until 15 December. After that, going over can get the projects restricted, including the one with real people in it.

So the most dangerous thing that has ever happened to Flow was me checking whether Flow was safe.

### What I changed

The script now stops at 150 people. To go higher you have to type `OVER_QUOTA=yes`, which is hard to do by accident and embarrassing to do on purpose. The [results and the warning](https://github.com/ManasDasri/Flow./tree/main/scripts/load) sit next to it in the repo, so anyone can enjoy them.

If you're about to do this to yourself:

1. **Look up who shares your limit** before you test it. "Separate project" and "separate quota" are different sentences.
2. **Put the limit in the code.** I can forget a rule. The script can't.

On the bright side, I know exactly how many people Flow can hold. It's 200, and for three minutes all of them were me. Nobody spoke. We got a lot done.
