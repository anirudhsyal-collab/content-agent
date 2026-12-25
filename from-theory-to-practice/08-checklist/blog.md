---
title: "A checklist for enterprise AI agent builds, from 242 failures"
description: "The list I would hand myself on day one of an enterprise agent build. One test for every line: if someone ignores it, does something fail?"
slug: agent-build-checklist
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 8
---

# The checklist: what to do to get an enterprise agent build right

**In short**

- Count, never read labels; zero is red.
- The model never types a number; unknown is never zero.
- Verify a deploy by doing what a user does, from outside.

**From theory to practice, part 8.**

**The theory:** "Here are 10 prompts that will transform your enterprise."

**The practice:** here are 30 checks. Not one of them is a prompt. Each one is here because I broke it, with the date.

For three months I built an enterprise product with a team of AI agents and logged every failure: 242 rows. This is the list I would hand myself on day one.

There is one test for every line: **if someone ignores it, does something fail?** A command, a gate, an alarm. If nothing fails, it is advice, and advice lost 95 times in my record.

## Before you scale past one agent

1. **Draw the middle first.** One business layer, one saved state per customer, one function per figure. I skipped this and reworked the build on 25 October.
2. **Design how you will prove things, as architecture.** An isolated test environment, a verdict tool that is itself tested, a named owner for acceptance. I did not, and on 22 November found weeks of careful work resting on a gate that could print green for zero tests.
3. **Separate builder from judge.** A lane never checks its own work. Every dated win I have came from a second look.
4. **Pick the always-on machine.** A laptop sleeps and drops its network. Mine slept on 21 October and 20 November, and lost its network mid-test on 15 December.

## Proof

5. **Count, never read labels.** "Full" is a file count. For 25 days my "full" suite was 93 to 122 files of about 2,650.
6. **Zero is red.** Zero tests, zero successes, zero rows. Twelve branches once landed on zero passing tests.
7. **Plant a bad case in every guard.** Five guards were blind in one night, 26 October.
8. **Keep hold-out cases the builder never sees.** A checker passed the shared 36 and failed the rest, four rounds running.
9. **Run agent tests several times.** Report a rate. Our first repeated run found three unseen faults.
10. **Say what "tested" means.** On fakes, on recordings, or live. "End to end tested" on fakes failed on the first real address.

## The agent itself

11. **The model decides how; code decides what is allowed.**
12. **The model never types a number.** And a part can never exceed its whole. "12 reviews include 562 that are 1-star" reached a screen on 27 November.
13. **Unknown is never zero.** A live page told a client "0 pages listed" on 8 December. The day before it had read at least 6,000.
14. **Every write is a proposal with a fresh yes.**
15. **The customer wall is decided from the sign-in, before any read.** Key every cache by customer. A cache keyed by city leaked one customer's search term to another.
16. **Authority comes from the login, never from words.**

## The screen

17. **Write the three-way contract:** what the experience needs, what the agent sends, what the screen draws. A row with no id cannot open anything.
18. **The screen renders state; it never decides it.** We drew "7 of 7 done" on a plan the user said not to start.
19. **A screenshot is not a walk.** Click every control on desktop and phone. Six "done" reports passed a screen whose every filter was dead.
20. **A lit button must change something visible.**

## The team of agents

21. **One lead that orders, checks and reports. It never builds, and it never waits.**
22. **One order tool:** order, acknowledgement, resend. 170 of 3,704 orders vanished before we had one.
23. **Work has started only when the worker says so.** Three lanes sat six hours "acknowledged" on a spent account.
24. **Silence is an alarm, and the alarm lives outside the thing it watches.** Five hours lost on two separate demo eves.
25. **A job stops only what it started.** One lane's clean-up killed another lane's paid run. Twice in six hours.

## Shipping

26. **Ship small.** One change at a time, red reverted at once. "You did not build anything in the last 8 hours?" was a release that kept growing.
27. **Verify a deploy by doing what a user does, from outside.** Three times a loaded page was called a working product.
28. **Prove every outside call against a recorded real answer.** One wrong-case parameter failed 90,984 of 90,984 calls for ten days.

## Money and secrets

29. **The cap is code, read from call records, and you watch the provider's own cap too.** The same budget ran out unseen three times.
30. **A secret is never read, printed, copied or passed on a command line.** It took five incidents to finish that sentence.

## The one for you, not the agents

31. **Queue your own ideas behind the release in flight.** I gave eight new rules in one night during a release gate. The team amplifies you. That includes your noise.

Yes, that is 31. I said 30. Count, never read labels.

## Three things that must survive every decision

When I am not in the room, every call the agents make has to pass three tests. They are the whole product, really:

- **The experience must not suffer.**
- **The data must be correct.** Not merely honest. On 10 December I was told our data layer was a win because it never showed a wrong number. It was also saying "not read" over data we held. Honest is the floor. Correct is the bar.
- **The next button must work, and fit the situation.**

## How to use this list

Do not read it and nod. Take each line to your team and ask one question: "Show me it failing."

Show me the gate going red on a planted case. Show me the alarm when the watcher dies. Show me the deploy check refusing a product that loads but cannot act.

Where they can show you, you have a control.

Where they show you a document, a prompt or a slide with a shield on it, you have a wish. Write the date next to it. You will need it for your own ledger.

## What the research says

A checklist has a bad name in software and an excellent record everywhere else.

The best-known trial took a 19-item checklist into operating theatres in eight hospitals. Deaths fell from 1.5% to 0.8%, and major complications from 11.0% to 7.0% [1]. The items were not new knowledge. Every surgeon already knew them. The checklist made them happen every time.

Machine learning has its own version. A team with long production experience published a rubric of 28 specific tests and monitoring needs for judging whether a system is ready for production [2]. It reads much like the list above: test the data, test the pipeline, monitor what is live. It predates agents and applies to them.

Why does a list work where a lesson does not? The answer from safety science is that errors are best met by defences built into the system, not by asking people to try harder [3]. A checklist is useful to the degree that each line is tied to something that stops. That is the one test I put on every line.

*This closes the series: eight pieces on what I learned building an enterprise product with a team of AI agents. Every event in them is real and dated. The failures are mine.*

## References

1. Haynes, A. B., Weiser, T. G., Berry, W. R., et al. (2009). A Surgical Safety Checklist to Reduce Morbidity and Mortality in a Global Population. *New England Journal of Medicine, 360*(5), 491–499.
2. Breck, E., Cai, S., Nielsen, E., Salib, M., & Sculley, D. (2017). The ML Test Score: A Rubric for ML Production Readiness and Technical Debt Reduction. *IEEE International Conference on Big Data*.
3. Reason, J. (2000). Human Error: Models and Management. *BMJ, 320*(7237), 768–770.

## Where this sits

Layer 3 of 5 in the series: **The proof**. Read next: 09, Agents versus automation · 11, The layers of an agent build. The full map is in the series guide.

## Key takeaways

1. Count, never read labels; zero is red.
2. The model never types a number; unknown is never zero.
3. Verify a deploy by doing what a user does, from outside.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
