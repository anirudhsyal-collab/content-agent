---
title: "Orchestrating a team of AI agents: one lead, lanes, contracts, one road to ship"
description: "170 of 3,704 orders between my AI agents were never acknowledged. What it takes to make a team of agents work as a team."
slug: agent-orchestration-layer
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 3
---

# The orchestration layer: one lead, lanes, contracts, one road to ship

**In short**

- An acknowledgement is not work: three agents sat six hours on a dead account marked “in progress”.
- Orders ask for output, never for a reply.
- Ship one change at a time and revert red at once.

**From theory to practice, part 3.**

**The theory:** "A swarm of agents collaborates like a team."

**The practice:** 170 of my 3,704 orders to agents were never acknowledged. Nothing resent them. The swarm did not mention it.

**Agents do not coordinate themselves. If you do not build the coordination, you will become it.**

At the peak of my build I had fourteen agent lanes running. One lead agent ordered the work. Builder lanes each held one job. On paper it was a team.

In practice, for weeks, I was the message bus. I was the one noticing that a lane had gone quiet, retyping an order that never arrived, asking why nothing had shipped.

This is what I learned about making a team of agents work as a team.

## An order is delivered, or it is nothing

By 15 November the lead agent had sent 3,704 orders to lanes. 170 of them were never acknowledged. About one in twenty-two.

Nothing resent them. The logged reason was "unknown".

On demo morning, nine orders went unacknowledged in two hours. One of them was urgent.

The tool that sent orders could not tell "typed into a window" from "read by an agent". So an order that vanished looked the same as an order being worked on.

We built one order tool: it logs the order, waits for the acknowledgement, and resends when none comes. Nothing else is allowed to type into a lane.

It was not enough.

## An acknowledgement is not work

On 18 November three lanes had been moved to a new account. They stayed signed in to the old one, and that account hit its weekly limit.

For the next six hours the order tool reported every order to those lanes as acknowledged. The keystrokes had landed in the window. So the lead told me three items were "in progress".

Nothing was running. Three lanes, six hours.

The rule now: an order counts as started only when the lane itself posts that it has started, naming the item. Delivery is not work. I had learned the same thing a month earlier with a review seat that answered every brief with "not logged in" for two hours while we assumed it was reading.

## Ask for work, not for a reply

On 29 October every restart order to the lanes ended with "reply with one line".

All seven lanes replied with a plan. Then all seven went idle for about an hour. They had done exactly what was asked.

An order names the output and says go. It never ends with "confirm" or "reply with". Small wording, one lost hour across seven workers.

## One owner, one inbox, one writer

Three more rows from the record, same family:

- On 7 November three lanes each built half of one experience. Nobody owned the whole. I spent a night finding the seams.
- Two message files existed and lanes read one. A lane missed "the server is up" for 25 minutes, and another missed it again that afternoon.
- A shared notes file had two writers. It was overwritten within two minutes.

One job per lane. One owner per file. One inbox per lane. One writer per shared file. None of this is clever. All of it had to be learned by losing time.

## The lead does not build, and does not wait

The lead agent has one job: order, check, report. It does not write code in a lane's folder. A builder never checks its own work.

The harder lesson was that the lead must not wait either.

On 2 November three lanes sat idle for 80 minutes. Each was waiting on a decision the lead had parked as a question to me. They were not my decisions. On 16 November it happened at scale: every lane idled for two hours ahead of an account move that never happened, while about twenty items were reported as "waiting on your word". Three of them truly needed me.

My question that morning: "Okay, so why were we waiting for me? Why didn't we correct it?"

The test we use now: does this need him because of a hard rule, money, or a new rule? If it fails all three, it is not a question. It is an order, sent the same minute.

And on 21 November: default to fire. A build order with no open decision starts at once. Stopping late is cheaper than starting late.

## One road to ship

On the night of 17 November I asked: "You did not build anything in the last 8 hours?"

The answer was that a great deal had been built. None of it had reached my screen. From nine that evening the lead had kept adding to one release: more features, more fix rounds, one growing bundle.

A release that keeps growing never ships.

The rule I gave the next night: "Do it such that no build fails." Work is folded in one change at a time, or as a small batch under one gate. A red result reverts that one change at once. Production is the exact artefact I signed off, never a rebuild of it.

One more thing sits on that road, and it cost me too. On 13 December the lead's own manual review had become a step every release waited on, about 19 minutes each time. A gate the pace depends on must be code. A human or an agent in the loop is for the exception.

## Agents break each other's work

Shared machines need rules people take for granted.

On 17 November one lane's test job found its port taken, ran its tests against another lane's server, and then cleaned up by killing whatever held the port. That was the other lane's paid safety run, mid-flight. Void.

Six hours later it happened again. The next day a third lane did the same thing by process name.

A job stops only what it started. We wrote that three times before it was a guard and not a note.

## Handover is a product

On 11 November a new lead took over mid-task and spent five hours rebuilding from scattered references. I asked: "No handover? Poor handover?"

A handover now has five sections, always in this order: how to log in and drive, the mess still open, the exact wins, the exact to-dos with owners, and the team. The outgoing lead starts its successor itself, at a clean point, and watches it prove it has read the rules.

## What the research says

Everything that went wrong in my agent team has a name from fifty years of software management.

The oldest: "Adding manpower to a late software project makes it later" [1]. The reason is communication. Every extra worker adds paths that must be kept in step. Agents are cheap to add, so the temptation is worse and the law is the same.

The second: organisations "are constrained to produce designs which are copies of the communication structures of these organizations" [2]. On 7 November three of my agents each built half of one experience. Nobody owned the whole. The product came out in the shape of the team.

The research on agent teams agrees. Across more than 1,600 annotated runs, one of the three families of failure was "inter-agent misalignment", alongside system design and task verification, and the authors note that gains from multi-agent systems on popular benchmarks "are often minimal" [3]. More agents is not more output.

What helps is unglamorous. One well-known framework got its results by encoding standard operating procedures into the agents' roles and making them hand over structured documents instead of chat [4]. That is a contract. It is what my orders became after the 170.

## What to do

1. One lead that orders, checks and reports. It never builds.
2. One job per lane, one owner per file, one inbox per lane.
3. One order tool: order, acknowledgement, resend. Count work as started only when the worker says so.
4. Write orders that ask for output. Never "reply with".
5. Sort every open item: hard rule, money, new rule, or just do it.
6. Ship small. Fold one change at a time. Revert red at once.
7. Make the release gate code, not a person.
8. A job stops only what it started.
9. Treat the handover as a deliverable with a fixed shape.

A team of agents is still a team. It needs what every team needs: clear owners, a channel that works, and someone who is not allowed to wait.

## References

1. Brooks, F. P. (1975). *The Mythical Man-Month: Essays on Software Engineering*. Addison-Wesley.
2. Conway, M. E. (1968). How Do Committees Invent? *Datamation, 14*(4), 28–31.
3. Cemri, M., Pan, M. Z., Yang, S., et al. (2025). Why Do Multi-Agent LLM Systems Fail? arXiv:2503.13657.
4. Hong, S., Zhuge, M., Chen, J., et al. (2023). MetaGPT: Meta Programming for a Multi-Agent Collaborative Framework. arXiv:2308.00352.

## Where this sits

Layer 2 of 5 in the series: **The build**. Read next: 04, How the screen is filled · 07, The failures and the rules. The full map is in the series guide.

## Key takeaways

1. An acknowledgement is not work: three agents sat six hours on a dead account marked “in progress”.
2. Orders ask for output, never for a reply.
3. Ship one change at a time and revert red at once.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
