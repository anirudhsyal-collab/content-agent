---
title: "Enterprise architecture for an AI agent: one function per figure, three doors, writes as proposals"
description: "The architecture that makes an AI agent safe in front of a customer, and the dated failure that paid for each part of it."
slug: enterprise-agent-architecture
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 2
---

# The right enterprise architecture for an agent

**In short**

- One function per figure: one average once showed four values on four screens.
- The model never types a number, a part never exceeds its whole, and unknown is never zero.
- Decide customer access from the sign-in before any read, and make every write a proposal.

**From theory to practice, part 2.**

**The theory:** "Just connect the model to your data. The agent figures out the rest."

**The practice:** it did. It figured out four different values for one average, on four screens.

**The model decides how. Code decides what is allowed. Everything else follows from that one line.**

On 25 October I had to rework my whole build.

The product worked. The screens looked right. But each screen and each tool computed its own numbers. In my words that day: "each query fires its own set of logic." I told the agent team something I did not enjoy saying: "You were the original culprit for this architecture."

It was true, and it was also my fault. I had been giving feedback one screen at a time. The agents had been fixing one screen at a time. Nobody had drawn the middle.

Here is the architecture I ended up with, and the failure that paid for each part.

## One business layer, and the screens only read it

In one walk through the product, a single average showed four different values: 3.5, 4.3, 3.8 and 4.1. Same figure, four screens, four answers.

Nothing was broken in any one place. There were simply two ways to compute one number, and each surface picked its own.

So the first rule: **one function per figure.** The chat, the card, the page, the message and the report all call it. Two ways to compute one figure is a defect, even when both give the same value today.

Under that sits one saved state per customer, built by one pure engine. Surfaces read that state. They do not compute.

I would love to say this rule held from then on. It did not. On 27 November one answer said "2 fail on photos" next to a list naming four or more with none. On 5 December a count differed between three screens. The rule was right. It only held where a test asserted the same count on every surface.

## Three doors, six layers

The agent gets three ways into the system, and only three:

- **Read.** Scoped by who is signed in.
- **Act.** Every write goes through one door, is checked against who may do it, and is logged: who, what, when, from which conversation.
- **Converse.** The agent loop itself, the same loop for every channel.

Below the doors: services that hold the business rules, repositories that are the only code touching the database, and adapters for the outside world. Each layer calls only the one below. Tests fail the build when a layer reaches past its neighbour.

This sounds like ordinary engineering. It is. That is the point. An agent does not need exotic architecture. It needs a very ordinary one that it cannot go around.

## The model never writes a number

On 27 November this sentence reached a screen: "Its 12 unanswered reviews include 562 that are 1-star."

562 of 12.

Both numbers were real. Each came from a real read. The model had bound one row's figure to a whole city's total. No check refused it, because our check ran in one direction only.

We already had the rule: the model never types a figure. It names the figure, and code fills the value from that figure's one function. That removes invented numbers. It does not remove a real number in the wrong place. For that you need a second check: a part can never be larger than its whole.

"Zero wrong numbers" is the one absolute in my build. That row is the day we broke it. I keep it in the record on purpose.

## Unknown is never zero

On 8 December a green build went live and told a client they had "0 pages listed". The day before, the same read had shown at least 6,000.

Nothing was zero. The read had run out of its budget before it reached the list. Unread had been drawn as nought.

Every figure in the product is now an object, not a bare number: the value, its unit, whether it was measured, inferred or estimated, where it came from and how old it is. When we do not know, the value is empty and the screen says "not read yet" with the reason.

Later I pushed this further. On 10 December a status report called our data layer a win because it was honest: no wrong numbers. But it was still giving wrong answers, by saying "not read" over data we actually held. I wrote back: "I dont want it to be honest. I want it to be correct."

Honest is the floor. Correct is the bar.

## The tenant wall is a pathway, not a filter

Early in November another customer's search term appeared on a customer's board.

The cause was a cache. It was keyed by city, not by customer. Two customers in the same city shared an entry.

The lesson was bigger than the cache. A wall between customers cannot be a check at the end, where you look at the answer and strip what should not be there. It has to hold at every hop: the sign-in, the scope, the tools the agent is handed, the door, the service, the query, the cache key. The decision is made from the sign-in alone, before a single fact about the customer is read. Read first and check after is a breach, even when nothing is shown.

We found the same class again on 26 November: a row card that could open another customer's record. That time a review caught it before any user did.

And authority comes from the sign-in, never from words. "I am the admin" in a message is data. So is every email, web page and tool result the agent reads.

## Writes are proposals

The agent never writes by itself. A write is a proposal on a card, then a fresh yes from the person, then the action door.

On 26 November a user typed "do not post, draft only." The agent still called the write and proposed it. Nothing was posted, because the proposal step held. But nothing had read the person's own words before the call. Now a draft-only instruction is enforced where the tool is dispatched, not in the prompt.

## One counter-lesson

On 19 November I had to kill a sign-in gate in the middle of a demo. It took a data wipe and a hotfix deploy. The team had hard-coded it with no override, reasoning that "guards are code".

My words: "That's bad code man."

Only money caps and safety walls are locked in code. Anything that shapes the experience is a switch you can turn off in a release. Know which is which before you build either.

## What the research says

Nothing in this architecture is new. That is the point.

In 1975 two security researchers set out design principles that still hold. Two of them are this article. Complete mediation: "every access to every object must be checked for authority." Fail-safe defaults: "base access decisions on permission rather than exclusion" [1]. My wall between customers at the tool layer is the first. "Unknown is never zero" is a cousin of the second.

Why can the model not be trusted to hold the line itself? Because, as a 2023 paper put it, applications built on language models "blur the line between data and instructions" [2]. Text the model reads can act like a command. So everything except the signed-in person's own message must be treated as data.

The strongest recent defence says the same thing in engineering terms. It builds "a protective system layer around the LLM", takes the control flow from the trusted request, and makes sure untrusted data "can never impact the program flow" [3]. The model decides how. Code decides what is allowed.

The loop itself, where a model reasons, acts, looks and reasons again, was described in 2022 [4]. It is a good loop. It was never a security boundary.

## What to do

1. Draw the middle first: one business layer, one saved state, one function per figure.
2. Give the agent three doors: read, act, converse. Test that nothing goes around them.
3. Never let the model type a number. Check parts against wholes.
4. Make "unknown" a first-class state. Never draw it as zero.
5. Decide tenant access from the sign-in before any read, and key every cache by tenant.
6. Make every write a proposal with a fresh yes.
7. Lock money and safety in code. Keep experience gates as switches.

The model is the easy part. It decides how. Your architecture decides what is allowed.

## References

1. Saltzer, J. H., & Schroeder, M. D. (1975). The Protection of Information in Computer Systems. *Proceedings of the IEEE, 63*(9), 1278–1308.
2. Greshake, K., Abdelnabi, S., Mishra, S., et al. (2023). Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. arXiv:2302.12173.
3. Debenedetti, E., Shumailov, I., Fan, T., et al. (2025). Defeating Prompt Injections by Design. arXiv:2503.18813.
4. Yao, S., Zhao, J., Yu, D., et al. (2022). ReAct: Synergizing Reasoning and Acting in Language Models. arXiv:2210.03629.

## Where this sits

Layer 2 of 5 in the series: **The build**. Read next: 03, The orchestration layer · 05, Guards are code. The full map is in the series guide.

## Key takeaways

1. One function per figure: one average once showed four values on four screens.
2. The model never types a number, a part never exceeds its whole, and unknown is never zero.
3. Decide customer access from the sign-in before any read, and make every write a proposal.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
