---
title: You Probably Don't Need a Server
date: 2026-12-19
summary: "An air quality app for all of India, with new forecasts every hour, made out of files"
tags: architecture, static-sites, github-actions
---

[Atmos](https://atmos.nyxenn.xyz) tells you the air quality anywhere in India, now and for the next 48 hours. It reads around 550 stations and makes new forecasts every hour. You'd expect a server behind that, and probably a database, and somebody whose phone goes off at night.

It's a folder of files. The folder sleeps fine.

### It used to have a server

The first Atmos had a Python server, because it was an app, and apps have servers. I didn't choose it so much as I didn't notice there was a choice.

When I rebuilt it in December, the [pull request](https://github.com/ManasDasri/Atmos/pull/2) added about 1,300 lines and removed about 12,800. Most of the work was letting go.

### The trick is noticing who's asking

The air in Bengaluru doesn't depend on who's looking at it. A thousand people checking the same city need the same numbers, so there's no point working them out a thousand times.

A server is a cook who makes every order from scratch. That's great if everyone wants something different. If all one thousand customers want the same plate of rice, make one big pot, and go home.

So the work happens once, before anyone asks:

1. Every hour, a GitHub Action collects the latest readings and forecasts every station.
2. It writes the results out as plain files.
3. The files get published, and that's the entire backend.

When you open the app, your phone downloads the stations and the forecast for your part of the map. Then it works out your exact spot by itself, by blending the 30 closest stations. Your phone is a very good computer that mostly shows you other people's holidays. It can do some maths.

### What I got for free

- **A crowd costs nothing extra to compute.** One visitor or fifty thousand, the hourly job does the same work. Only the downloads grow.
- **There's no key to steal.** The browser never talks to the data provider, so there's nothing secret in it. Look all you want.
- **It fails quietly.** If an hourly run dies, you get the last hour's files. That's stale, but it isn't an error page with a sad robot.
- **It works offline,** because after one visit the files are already on your phone.

### What it costs

You can only be as fresh as your last run. For Atmos that's fine, because the readings themselves reach me one to three hours late. The air is live. The paperwork isn't.

So the app never shows an old reading as if it were now. It shows the forecast *for* now, and says so.

Free hourly jobs also have [their own personality](/writing/free-tiers-are-a-personality-test/).

### Files don't make you right

I'd dropped a pin [800 metres from a station](https://github.com/ManasDasri/Atmos/pull/8) that read 19, which is lovely, clean, breathe-all-you-like air. Atmos said 151. The nearby station only measured the small dust. For the bigger dust, my code had gone looking for someone to ask, and had taken the word of stations 77 kilometres away. No architecture saves you from that. You just have to fix your sums.

### When you do need one

[Flow](/projects/flow/), my study room, has a real backend, and it deserves it. People in a room have to see each other's timer move at the same moment. Their tasks have to be saved. Some rooms are private, and something has to stand at the door. No folder of files can do that, however well organised.

So this is the question I ask now: **does the answer change depending on who's asking?**

- If it does, you need a server.
- If it only changes with time, you need a schedule and a folder.
- If it never changes, you need a folder. Congratulations.

The code is [all here](https://github.com/ManasDasri/Atmos). Bring your own folder.
