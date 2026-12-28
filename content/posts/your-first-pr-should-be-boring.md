---
title: Your First PR Should Be Boring
date: 2026-09-03
summary: "My first pull request lasted ten seconds. The boring ones after it all got merged"
tags: open-source, github, exercism
---

My first pull request to someone else's project was eight lines long. I opened it at 05:33:07 on a Sunday morning, UTC. It was closed at 05:33:17.

I've had sneezes with more of a career.

### What I'd done

The project was [Exercism](https://exercism.org), which teaches programming through small exercises. Every exercise has an official list of test cases, called the canonical data, and every language keeps its own copy. The copies fall behind. So there's a whole category of work that is just noticing that list A has something list B doesn't, and adding it to list B.

It is the least exciting job in software. I was thrilled.

The first one I found was in C++. The exercise is about a teenager called Bob, who answers everything as briefly as he can. The missing test was somebody shouting this at him:

> DO LIONS EAT PEOPLE? AHHHHH.

Bob is supposed to reply `Whoa, chill out!`. I added that, and I pressed the button, and [a bot closed it](https://github.com/exercism/cpp/pull/1035) before I could do either.

Exercism wants changes talked about on its forum first, so it closes every pull request automatically and tells you why. It was perfectly polite. It also said this didn't mean I'd been rejected, which is a very kind thing to say to someone you've just closed in ten seconds.

### So I did it again

The next day I sent [two missing tests](https://github.com/exercism/vbnet/pull/531) to the Visual Basic track. I'd like to tell you I have deep roots in the Visual Basic community. It had missing tests. That was the attraction.

The bot closed that one too. Then a person turned up, read it, wrote "Looks good! Thanks!" and merged it the same day.

Three words, two exclamation marks. I was hooked.

I kept going. By the end of August I had twelve merged, and nobody would call them exciting:

- [One of them](https://github.com/exercism/vbnet/pull/540) added four lines to one file. The four lines explained why two other tests were being skipped. It was merged in eleven minutes. I had documented an absence.
- [The biggest one](https://github.com/exercism/vbnet/pull/562) rebuilt a whole exercise, about 250 new lines. That took five days and two rounds of changes.

### Boring still finds bugs

[One missing test](https://github.com/exercism/vbnet/pull/532) gave the program `... --- ...` and expected nothing back. The official example solution crashed on it.

It checked whether the text was empty, which it wasn't. Then it removed the punctuation, which was all of it. Then it carried on with great confidence and nothing in its hands. In Morse code, that input is SOS. I couldn't have planned that.

I didn't find that bug by being clever. I found it by copying a test from one list to another and running it. Somebody else had already done the clever part, and it was sitting there, on a list, waiting for anyone bored enough.

### Why boring works

**It's easy to say yes to.** A maintainer can check two test cases before their coffee's cooled down. Nobody can check your new plugin system before their coffee's cooled down. They'll leave it open in a tab, and the tab will outlive us all.

**You learn the real skill.** Finding the right file, running the tests, writing a description, answering a review. It's the same for four lines or four hundred, and with four lines there's nowhere to hide a mistake.

**Nobody has to agree with your taste.** The test is on the list or it isn't. You'll never get a comment that starts "I wonder if we should step back and think about".

### Find your own

Look for a list, and something that's supposed to match it. Translations missing a line. Docs describing last year's options. I wrote about [how to start](/writing/contributing-to-open-source/) in August.

Pick the smallest gap, close it properly, and say what you checked. Then do another one.

And read the contributing guide. It takes longer than ten seconds, but not by much.
