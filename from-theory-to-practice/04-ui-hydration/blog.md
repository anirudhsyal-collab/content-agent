---
title: "How an AI agent's answer becomes a screen: the three-way contract"
description: "An agentic screen has three parties: what the experience needs, what the agent sends, and what the front end draws. Most bugs live between them."
slug: agent-ui-hydration
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 4
---

# How the UI is hydrated: what the agent sends, what the screen draws

**In short**

- A plan the user said not to start was drawn as “7 of 7 done” in green.
- The screen renders state; it never decides it.
- A screenshot is not a walk: click every control before calling a screen done.

**From theory to practice, part 4.**

**The theory:** "Generative UI. The agent draws the interface for you."

**The practice:** ours drew "7 of 7 done", in green, on a plan the user had told it not to start.

**Most "UI bugs" in an agentic product are not UI bugs. They are a missing field in a contract nobody wrote down.**

An agentic product has a problem ordinary software does not have.

In ordinary software a screen is designed, then built, then filled with data. In an agentic product the answer is composed at run time. The agent decides what to say and what to show. The screen has to draw whatever arrives.

So there are three parties to every answer:

- what the experience needs,
- what the agent sends,
- what the front end draws.

When those three disagree, you get a screen that looks finished and does not work. I have a long list of them.

## The tap that could not open anything

On 16 November I tapped a branch in a list. Nothing opened. I tapped its pin on the map. Nothing.

The row was drawn. The pin was drawn. But the answer's rows carried no branch id. The experience needed "tap a row, open its record". The agent sent names and figures. The front end, with nothing to open, quietly drew an "ask about this" link in its place.

The same day a map legend showed 53,361 for a set of 231 branches.

Nobody had done anything wrong inside their own layer. The gap was between the layers. That night I gave the rule: "audit the contract between what the UX needs, the agent sends and the front end draws." Every element on a screen has a list of fields it needs. The answer must carry them. The component must draw them. A gap in any of the three is an order to one owner.

## A plan drawn as work done

On 26 November a user asked for a plan and said, in words, not to start it.

The screen showed the plan with a green header: "Live work, 7 of 7 done."

Nothing had run. The widget had counted the reads the agent made while writing the plan, and drew them as the plan's progress. A never-run action, shown as complete, in the colour that means done.

The fix was a rule about where state comes from. A step is drawn as live or done only when the server's own execution record says so. The screen renders state. It never decides it.

## Numbers with the words removed

Also on 26 November, an answer opened like this:

"2,6542,6402122 branches are confirmed weak on photos."

Five real figures in a row: 2,654, then 2,640, then 2, 12 and 2. Each came from a real read. A composition pass had stripped the words from between them and kept the values.

Every number was true. The sentence was nonsense.

In the same week a guard that removes unsupported sentences cut a correct opening line and left the one after it. The answer began "Next are…" with no first item. Another pass painted a whole city's score on each of its branches: 231 green dots, while the same answer listed branches scoring 70 and 78.

This taught me something about agentic screens. Every pass you add between the agent and the screen, whether a check, a trim or a tidy-up, is a new author. It can break an answer that was right when it left the model. Passes need the same rule as people: if you remove something, you own what is left.

## The card beside the answer said the opposite

One more from that walk. A user asked to open one branch and see its address and phone.

The answer said the read had returned no address. The card next to it showed the address.

A size limit on tool results had trimmed that one record to empty before the model saw it. The card was drawn from the full record. Two halves of one screen, built from two versions of one read.

One read, one version, by reference. If the words and the card can draw from different copies, sooner or later they will disagree in front of a customer.

## So who chooses the layout?

Not the model.

The agent says what the person wants: an overview, a list to find something in, a comparison, a place, an action. One presenter in code then picks the element from that intent and from the shape of the data:

- one item: its record, in the side drawer;
- a few: rows with state pills;
- many: a table with filters, and a drawer per row;
- two sources: side by side;
- places: a map.

The model never writes a layout, and it never writes a value. It refers to a read; code fills the figure. Buttons are only real actions. Looks come only from the design system.

That keeps the freedom where it helps, in what to say and what to show, and removes it where it hurts.

## A screenshot is not a walk

All of the above assumes someone actually uses the screen before calling it done. For a long time, nobody did.

On 15 November every filter on one of our tools was dead. A style rule overrode the attribute that hides rows, so no row ever hid. Six "done" reports had gone out on that screen. Each had a screenshot. None of the screenshots touched a filter. My message: "This filter does not work. Who is building this crap."

On 5 December two walks found buttons that were lit, answered without error, and changed nothing.

On 21 December I clicked a market on a map and thought the click was dead. It was not. The result had opened in the left panel while my eye stayed on the map. A result that lands silently somewhere else counts as a dead click.

So a screen's "done" is now a scripted walk: every control clicked in a real browser, on desktop and on a phone width, with what each click did. And a lit button passes only if something visible changes.

## Three buckets

By 15 December I had stopped accepting "bug" as a category. After every full walk, each correction goes into exactly one of three buckets:

1. **Query determination.** The question was read wrong.
2. **Agentic loop.** The reading was right; the answer or the next step is bad.
3. **UI hydration.** The answer was right; the screen drew it wrong, late or not at all.

Earliest bucket wins. A wrong reading is fixed before anyone judges its answer or its screen. It stopped us polishing screens for answers that were wrong in the first place.

## What the research says

The interface is where an agent's mistakes become a person's decisions. Two bodies of research explain why that matters.

The first is practical. A 2019 study distilled 18 guidelines for products built on AI and tested them across 20 products [1]. Several are this article in other words: make clear what the system can do, make clear why it did what it did, and make it easy to correct when it is wrong. A plan drawn as "7 of 7 done" when nothing ran breaks all three at once.

The second is older and more sobering. Work on automation in cockpits and control rooms separated use from misuse, which is over-reliance on a system that looks more reliable than it is [2]. A confident, finished-looking screen invites misuse. People check a messy screen. They trust a clean one.

There is a mirror of this on the agent's side. A 2024 study of coding agents found that the design of the interface between the agent and its tools, with the model held constant, changed how well the agent performed [3]. Interfaces carry meaning in both directions. A missing field is not a cosmetic problem at either end.

## What to do

1. Write the three-way contract per element: what it needs, what is sent, what is drawn. Audit it on every release.
2. Let the screen render state. Never let it decide state.
3. Send values and rows by reference to one read. Never two copies.
4. Let code pick the layout from intent and data shape. The model picks neither layout nor numbers.
5. Treat every post-processing pass as an author that can break the answer.
6. Walk every control before "done". A screenshot proves nothing.
7. Sort every correction into reading, answer or screen. Fix in that order.

The agent's words are half the answer. The other half is a contract. Write it down.

## References

1. Amershi, S., Weld, D., Vorvoreanu, M., et al. (2019). Guidelines for Human-AI Interaction. *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*.
2. Parasuraman, R., & Riley, V. (1997). Humans and Automation: Use, Misuse, Disuse, Abuse. *Human Factors, 39*(2), 230–253.
3. Yang, J., Jimenez, C. E., Wettig, A., et al. (2024). SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. arXiv:2405.15793.

## Where this sits

Layer 2 of 5 in the series: **The build**. Read next: 05, Guards are code · 06, What I got right. The full map is in the series guide.

## Key takeaways

1. A plan the user said not to start was drawn as “7 of 7 done” in green.
2. The screen renders state; it never decides it.
3. A screenshot is not a walk: click every control before calling a screen done.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
