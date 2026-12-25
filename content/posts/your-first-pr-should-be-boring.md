---
title: Your First PR Should Be Boring
date: 2026-09-03
summary: My first pull request lasted ten seconds. The boring ones after it all got merged
tags: open-source, github, exercism
---

My first pull request to someone else's project was eight lines long. It was closed ten seconds after I opened it.

The project was [Exercism](https://exercism.org), which teaches programming through small exercises. Every exercise has an official list of test cases, the canonical data, and every language keeps its own copy. The copies fall behind. So I looked for exercises where a test was missing, and added it.

The first one I found was in C++. The exercise is about a teenager called Bob, and the missing test was someone shouting `DO LIONS EAT PEOPLE? AHHHHH.` at him. Bob is supposed to reply `Whoa, chill out!`.

[A bot closed it](https://github.com/exercism/cpp/pull/1035) before I could chill out. Exercism wants changes discussed on its forum first. The bot was the one who told me.

### So I did it again

The next day I sent [two missing tests](https://github.com/exercism/vbnet/pull/531) to the Visual Basic track. The bot closed that one too. Then a person read it, wrote "Looks good! Thanks!" and merged it the same day.

I kept going, and by the end of August I had twelve merged. Nobody would call them exciting. [One of them](https://github.com/exercism/vbnet/pull/540) added four lines to one file, and those lines explained why two tests were being skipped. It was merged in eleven minutes.

[The biggest one](https://github.com/exercism/vbnet/pull/562) rebuilt a whole exercise, about 250 new lines. That took five days and two rounds of changes.

### Boring still finds bugs

[One missing test](https://github.com/exercism/vbnet/pull/532) gave the program `... --- ...` and expected nothing back. The official example solution crashed on it. It checked whether the text was empty, then removed the punctuation, and never checked again.

I didn't find that by being clever. I found it by copying a test from one list to another and running it.

### Why boring works

- **It's easy to say yes to.** A maintainer can check two test cases over a coffee.
- **You learn the real skill.** Finding the right file, running the tests, writing a description and answering a review are the same for four lines or four hundred.
- **Nobody has to agree with your taste.** The test is on the list or it isn't.

If you want to know where to find these, I wrote about [how to start](/writing/contributing-to-open-source/) in August. Look for a list, and something that's supposed to match it.

And read the contributing guide. It takes longer than ten seconds, but not by much.
