---
title: You Probably Don't Need a Server
date: 2026-12-19
summary: "An air quality app for all of India, with new forecasts every hour, made out of files"
tags: architecture, static-sites, github-actions
---

[Atmos](https://atmos.nyxenn.xyz) tells you the air quality anywhere in India, now and for the next 48 hours. It reads around 550 stations and makes new forecasts every hour. You'd expect a server behind that, and probably a database, and somebody getting woken up at night.

It's a folder of files.

### The trick is noticing who's asking

The air in Bengaluru doesn't depend on who's looking at it. A thousand people checking the same city need the same numbers, so there's no point working them out a thousand times.

So the work happens once, before anyone asks:

1. Every hour, a GitHub Action collects the latest readings and forecasts every station.
2. It writes the results out as plain files.
3. The files get published, and that's the entire backend.

When you open the app, your phone downloads the stations and the forecast for your part of the map. Then it works out your exact spot itself, by blending the 30 closest stations.

### What I got for free

- **A crowd costs nothing extra to compute.** One visitor or fifty thousand, the hourly job does the same work. Only the downloads grow.
- **There's no key to steal.** The browser never calls the data provider, so there's nothing secret in it.
- **It fails quietly.** If an hourly run fails, you get the last hour's files. That's stale, but it isn't an error page.
- **It works offline,** because the files are already on your phone.

### What it costs

You can only be as fresh as your last run. For Atmos that's fine, because the readings themselves reach me one to three hours late. So the app never shows an old reading as if it were now. It shows the forecast *for* now, and says so.

Free hourly jobs have [their own personality](/writing/free-tiers-are-a-personality-test/) as well.

### When you do need one

[Flow](/projects/flow/), my study room, has a real backend. People in a room have to see each other's timer move at the same moment, and their tasks have to be saved. No folder of files does that.

So this is the question I ask now: **does the answer change depending on who's asking?** If it does, you need a server. If it only changes with time, you need a schedule and a folder.

The code is [all here](https://github.com/ManasDasri/Atmos). Bring your own folder.
