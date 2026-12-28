---
title: "Rock-Solid, for 19 Hours and 59 Minutes"
date: 2026-12-28
summary: "I read my own commit messages from July. It was like finding a diary, if the diary kept saying it had fixed WebRTC"
tags: webrtc, git, flow
---

On 2 July I committed this to [Flow](/projects/flow/), my study room app:

> fix: replace flaky vanilla WebRTC with rock-solid PeerJS implementation

On 3 July I committed this:

> feat: replace PeerJS with Vanilla WebRTC over Supabase

[The first one](https://github.com/ManasDasri/Flow./commit/bdfd5b2) landed at 13:21. [The second](https://github.com/ManasDasri/Flow./commit/c70bc31) landed at 09:20 the next morning. Rock-solid lasted nineteen hours and fifty-nine minutes. Milk does better.

### What I was fighting

WebRTC is how two browsers send video straight to each other, through routers that would rather they didn't. Here's that afternoon, in my own commit messages, shortened a little:

| Time (UTC) | What I said I'd done |
|---|---|
| 12:38 | add free TURN servers for reliable WebRTC connection |
| 12:40 | resolve WebRTC signaling collision |
| 12:46 | batch WebRTC ICE candidates |
| 12:51 | WebRTC state race condition |
| 12:58 | force WebRTC to request video |
| 13:12 | WebRTC stale connection teardown and auto-reconnect |
| 13:21 | rock-solid PeerJS |

Seven fixes in forty-three minutes. If you fix something seven times in forty-three minutes, you haven't fixed it. You've been introduced to it.

### The fix for the fix

PeerJS wraps the hard parts of WebRTC so you don't have to look at them. I hadn't looked at them, so now I had two things I didn't understand, one inside the other.

At 09:15 the next morning I committed this:

> fix: inject dummy stream to guarantee PeerJS stability when cameras are denied

*Guarantee*. Five minutes later I deleted PeerJS.

### Meanwhile, the wallpaper

In the middle of all this, between 12:23 and 12:32, the same repo went through four backgrounds:

1. a "soothing mountain lake"
2. a "blurred cherry blossom"
3. a "dark soothing background"
4. a thunderstorm

Nine minutes. I'd gone looking for something soothing, and I settled on weather that kills people. It stayed in the repo [until November](https://github.com/ManasDasri/Flow./pull/72).

### "Bulletproof"

This one is my favourite. At 11:30 that day I updated the database script and called it "[bulletproof for MVP](https://github.com/ManasDasri/Flow./commit/d4dc42c)". The bulletproof version switched row level security off. That's the thing that decides who can read what. I'd even left a comment to explain: `Fixes the insert error popup!`

And it did. You can't get a permission error if there are no permissions.

[Seven minutes later](https://github.com/ManasDasri/Flow./commit/7cb084c) I improved it. Security went back on, with one policy, and the policy was called "Allow all". I had fitted a lock and taped the key to the door.

Real rules started going in the next day. By November every table [refuses by default](https://github.com/ManasDasri/Flow./pull/97), and you have to argue your way in.

### The part where it gets better

It didn't get better the next day. In September the calls were flickering, and people kept "leaving" and "rejoining" while sitting perfectly still. The cause was mine. I'd written a self-healing check that rebuilt the whole connection every 45 seconds, just in case. It was healing people who weren't ill.

No library was going to fix that one. It came from slowly learning what the connection was doing, which is exactly the part I'd been trying to skip in July.

### What I'd tell July me

- **An adjective in a commit message is a warning.** "Rock-solid", "bulletproof" and "guarantee" were all gone within a day. The commits that lasted say dull things, like "batch ICE candidates".
- **Don't swap a tool you don't understand for one that hides it.** You'll be back, and it'll be morning, and you'll be annoyed.
- **If you can't fix the calls, don't change the wallpaper.** I know it feels like progress. It's a thunderstorm.

Go and read your own from six months ago. Find the word "final". I'll wait.
