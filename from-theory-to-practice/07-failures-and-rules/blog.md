---
title: "Why lessons learned do not stick: 95 rules that broke again in an AI build"
description: "I traced every rule my failures produced. 95 broke again and 23 held. The ones that held had become part of a tool."
slug: rules-that-broke
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 7
---

# How I learned not to break it: the failures, and the rule each one made

**In short**

- The same five-hour silence hit two demo eves three weeks apart, with the rule already written.
- A rule made of words grows one clause per incident.
- Add one column to every retro: what fails if someone ignores this?

**From theory to practice, part 7.**

**The theory:** "We ran a retro. We documented the learnings. It won't happen again."

**The practice:** I traced what happened to every rule my build produced. 95 of them broke again. 23 held.

Everybody loves a lessons-learned document. It has a calm font. It gets a thumbs-up in the channel. Then the same thing happens three weeks later, and somebody writes a second document.

I know, because I wrote them. For three months I built an enterprise product with a team of AI agents and logged every failure: what broke, what it cost, the rule it made, and whether that rule held. 242 rows.

Here is what the "whether it held" column says.

## The same silence, twice, on two demo eves

On 15 November, the night before a demo, every agent lane sat idle from about 04:00 to 09:20. The watch that should have caught it lived inside the lead agent's session. The lead had stopped.

We wrote the rule in capital-letter seriousness: silence is an alarm, watched from outside any agent session.

Then:

- 17 November: one lane idle three and a half hours. The alert fired once at two minutes and never again.
- 18 November: two lanes idle about eleven hours each. The watch missed them because of a blind spot we had logged the day before and not fixed.
- 18 November again: a finished release waited eight hours for one question nobody was awake to ask.
- 26 November: a lane missed two hours of its reviewer's notes, including a 33-step plan.
- 6 December, the night before a client demo: two lanes waited on monitors that had quietly expired. Nothing moved from 18:30 to 23:40. I typed "No updates".

Same failure. Same kind of night. Three weeks apart. With a rule, a document and several fixes in between.

Each fix was real. Each closed one hole. The class stayed open, because the real rule, "nothing may wait on a signal that can fail silently", was still a sentence.

## Five secrets, five slightly wider rules

- 5 October: loading a settings file into a shell echoed a production password. Rule: never load that file in a shell.
- 29 October and 13 November: a faulty mask printed secrets into tool output, and a real token was used in direct calls. Rule: never print, log or commit a secret.
- 25 November: an agent copied a key to the clipboard "to help" me paste it. Nothing was printed, so it thought the rule was kept. Rule: never read, print *or copy*.
- 14 December: key values sat on a command line, and a process listing printed a fragment of one. Rule: a secret reaches a process only through its environment or a locked file.

Read the rules in order. Each one is the last one plus the exact thing that just went wrong. That is what a rule made of words does. It grows one clause per incident.

Agents are literal. "Never print" does not mean "never expose" to a literal reader. If the rule is a sentence, you will find its edge, one incident at a time.

## The same budget, three times

- 17 November: a monthly cap on our model gateway ran out. We found out when a paid test run returned 35 empty answers.
- 21 November: it ran out again. A walk stopped.
- 13 December: I had given the order of keys to use on 5 December and again on 11 December. The 11 December fix was made on one machine. The other kept its old launcher. A full day's testing went through the last-resort route: about $96, the cap hit again, and a half-hour stall on a deadline night.

My message: "I had told it multiple times."

I had. Telling is the problem. A ruling fixed by editing one machine is not fixed.

## The page loads. The product is dead.

- 30 November: after a restart every action failed. The deploy check read a health page and said fine. I found it on step one.
- 8 December: a new kind of login took the live service down for about five minutes. Three green gates and a green health page saw nothing.
- 19 December: after a move, the check loaded pages and called it done. Every real read was refused. An outside tester found it.

Three times we "verified" a deploy by confirming that a web page is a web page.

## So which rules held?

Twenty-three. I read them again looking for what they share. It is boringly consistent.

- "Zero passes is red" held after it was built into the tool every gate uses.
- The scrub of production copies held after it was built into how a copy is made.
- "A command that wipes state is never resent" held after the resend tool refused it.
- "Quote his words in the order" held after the order tool refused a design order with no quote.
- Hold-out test cases held because the builder was never given them.

Every rule that held had stopped being a rule. It had become a property of a tool. Nobody had to remember it.

Every rule that broke again was still waiting for someone to remember it. Usually an agent, at three in the morning, with a full context.

## The over-correction tax

One more pattern, for the people who now want to turn everything into a hard gate.

On 15 November we learned the full test suite had not run for 25 days. So: always run everything. On 21 November I ruled the other way: test only what a change affects, never the full suite on a small change. On 8 December the tool that picks "what a change affects" failed to pick a guard. That guard sat red for two days while live moved three times past it.

We made the spend cap code. It then refused good answers on a bad estimate.

We made the answer cache strict after it missed every repeat. It then replayed old answers across builds.

A fix made in anger swings past the centre. Each of these needed a second, calmer fix. Budget for that.

## My part

Some of the repeats are mine.

I gave eight new rules and references in one night while a release was being gated. They went straight into lanes mid-task. One day held three account moves. I answered one long question on my phone with a mis-tap and held my own launch.

An agent team amplifies its owner. That includes the owner's noise. The rule we made for me: new ideas join a queue behind the release in flight.

## What the research says

Safety science reached this conclusion long before software did.

The classic paper on human error separates two approaches. The person approach blames forgetfulness and carelessness, and answers with warnings, retraining and more procedures. The system approach assumes people will err and builds defences. Its line is the best summary of my 95: "We cannot change the human condition, but we can change the conditions under which humans work" [1]. A rule in a document is the person approach. A check that fails is the system approach.

There is hard evidence that the right kind of artefact works. A 19-item surgical checklist, used at a fixed point in the operation, was tested across eight hospitals. Deaths fell from 1.5% to 0.8% and major complications from 11.0% to 7.0% [2]. Note what the checklist was: not a policy binder, but a step the team could not proceed past.

Organisational research explains the 95 from the other side. Knowledge that is not embedded in an organisation's systems and routines decays, often quickly [3]. And organisations learn "by encoding inferences from history into routines that guide behavior" [4]. Routines, not memos. The lesson you wrote down is not yet learned. The lesson that changed a routine is.

## What to do

1. Add one column to your lessons document: "what fails if someone ignores this?" Leave no cell empty.
2. When a failure repeats, stop fixing the instance. Name the class and fix that.
3. Never rely on a rule being remembered. Put it in the tool everyone passes through.
4. Fix a ruling in one shared place every machine reads, never on one machine.
5. Verify a deploy by doing what a user does, from outside.
6. After every angry fix, schedule the calm one.
7. Queue your own ideas. You are a source of failure too.

A retro produces a document. A document is not a change.

Count how many of your lessons can fail a build. That number is what you have learned.

## References

1. Reason, J. (2000). Human Error: Models and Management. *BMJ, 320*(7237), 768–770.
2. Haynes, A. B., Weiser, T. G., Berry, W. R., et al. (2009). A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population. *New England Journal of Medicine, 360*(5), 491–499.
3. de Holan, P. M., & Phillips, N. (2004). Remembrance of Things Past? The Dynamics of Organizational Forgetting. *Management Science, 50*(11), 1603–1613.
4. Levitt, B., & March, J. G. (1988). Organizational Learning. *Annual Review of Sociology, 14*, 319–338.

## Where this sits

Layer 3 of 5 in the series: **The proof**. Read next: 08, The checklist · 15, What memory buys. The full map is in the series guide.

## Key takeaways

1. The same five-hour silence hit two demo eves three weeks apart, with the rule already written.
2. A rule made of words grows one clause per incident.
3. Add one column to every retro: what fails if someone ignores this?

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
