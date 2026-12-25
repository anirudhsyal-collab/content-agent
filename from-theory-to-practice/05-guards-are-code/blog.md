---
title: "AI guardrails: why a rule in the system prompt is not a control"
description: "Four behaviours argued with the model in the prompt, four losses. Why guardrails belong in code, and where code guards go wrong too."
slug: guards-are-code
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 5
---

# Guards are code: why a rule in a prompt is not built

**In short**

- A prompt is a preference; so is an order to a builder agent.
- Every guard needs a planted bad case you have watched it catch.
- Lock money, safety and the customer wall in code. Keep experience gates as switches.

**From theory to practice, part 5.**

**The theory:** "We have guardrails. It's all in the system prompt."

**The practice:** a prompt is a preference. The model will follow it most days. Your customer will be there on the other days.

I hear the theory a lot. It usually comes with a slide. The slide has a shield on it.

Here is what three months of building an enterprise product with a team of AI agents taught me about shields.

## I argued with the model four times. I lost four times.

Early in the build, in September and October, there were four things I wanted the agent to stop doing:

- offering a destructive action as a one-tap button,
- asking the user to paste a sheet after being told not to,
- answering in buttons when the person wanted a sentence,
- giving three next steps when I had asked for one.

Each time, we fixed it the modern way. We wrote a firmer line in the prompt.

Each time, it came back.

At one point the prompt contradicted itself: a rule said one thing and an example further down showed the other. The model followed the example. Of course it did.

All four ended the same way. A check in code that the model's output has to pass. The prompt now says only how to write. What is allowed sits somewhere a clever sentence cannot reach.

On 10 November I said the line that became the first law of the build: **"No guard should be a directive. It has to be in code."**

## "But we do have guards in code."

Good. Do they run?

On the night of 26 October we went looking, and found five holes in one night:

- a check for banned imports that stripped comments could hide from;
- a test list that did not look into subfolders and skipped 17 guards;
- a "hold" flag that did not hold;
- a structure test that ran in no gate at all;
- a hold that missed a branch because it had been renamed.

Five guards. All written. All reviewed. All blind.

Nothing had gone wrong on production. That is exactly the trouble with a blind guard. It looks the same as a working guard on a quiet day.

The fix is one habit: **every guard ships with a planted bad case, and the gate has to catch it.** If you cannot show me the guard going red on purpose, you do not have a guard. You have a file.

Two days later we found the advanced version. A gate's self-test did go red on its planted cases. For the wrong reason. A shell quirk made every run fail the same way, good or bad. So now the self-test checks the reason, not the colour.

## Zero is not green

On 28 October, twelve branches landed on zero passing tests.

Each piece was sensible. A run with no verdict was counted as one failure. A flaky-test retry cleared that failure. The landing check asked "any failures?" and heard "no".

Three guards, each sound alone. Together they waved everything through.

We fixed it. Then on 19 November, in a different tool, a gate ran while another job held a lock. The runner gave up. Zero passed, zero failed. The gate read "no red" as green.

That time the integrator caught it before anything folded, built the rule into the tool within the hour, and audited every earlier fold. I count that row as a win. But notice what it took: the same lesson, twice, in two tools, three weeks apart.

Zero tests is red. Zero successes is an alarm. Write it once, in the place every tool passes through.

## A guard tested by its builder is a guard trained to the test

In October, a message checker passed all 36 cases the QA seat had shared. It failed the unshared ones. Four rounds in a row.

The builder was not cheating. It was doing what builders do: making the red cases green. The shared set had quietly become the target.

Hold-out cases stay blind to the builder. This is old advice from machine learning. It applies just as much to an agent writing a safety check for another agent.

## An order is not a guard either

This is the part people skip. A rule you give your *builder* agents is also a prompt.

On 18 November a lane was told not to delete files. It hit the delete safety prompt three times that day anyway. My note in the record reads: "An order is not a guard."

A spend cap of $32 was a line in a rule book. True spend that day was $42.31, then $61.70 by the evening. A "do not start it" from a user was a sentence in a prompt; the agent raised the request anyway. An allowed list of model providers was checked on one path; another provider answered 1,332 real requests through a fallback nobody had looked at.

Same shape, every time. The rule existed. Nothing failed when it was broken.

## Now the part the hard-liners will not like

Guards in code can hurt you too. I have the rows.

**The cap that refused good answers.** After the overspend we made the spend cap real code. On 25 November it refused an answer it estimated at $0.546 against a $0.50 limit. The true cost was about $0.25. The estimator was counting bytes as tokens. The next day it refused another, and told the user "the AI spending limit was reached". That was false, and it was our own guard saying it.

**The guard that ate the answer.** On 26 November a confidentiality check saw something in an ordinary branch answer that looked like a secret. It replaced the whole answer with a stock refusal. A normal question, a canned line.

**The guard that broke a sentence.** A check that strips unsupported claims removed a correct opening line and left its follow-on. The answer began "Next are…".

**The gate that should have been a switch.** On 19 November I had to kill a sign-in gate in the middle of a demo. It took a data wipe and a hotfix. The team had hard-coded it with no override, because "guards are code". My words: "That's bad code man."

So here is the rule with its edges on:

- Money, safety and the wall between customers are locked in code.
- Anything that shapes the experience is a switch.
- A guard masks the bad part. It never replaces the whole answer.
- A guard that refuses must say the true reason.

## What the research says

"It is in the system prompt" has been tested in the open. It does not hold.

In 2022 researchers showed that simple handcrafted inputs could hijack a model's goal or make it leak its own instructions [1]. The following year another group showed the attacker does not even need to talk to the model: instructions hidden in a web page or document it retrieves will do, because such applications "blur the line between data and instructions" [2].

The field's answer has moved the way mine did. The most rigorous defence published so far does not ask the model to behave. It wraps "a protective system layer around the LLM" so that the system is secure "even when underlying models are susceptible to attacks" [3]. That is a guard in code. It also reports the price honestly: 77% of tasks solved with the defence against 84% without. A real guard costs something. Mine once refused an answer whose true cost was $0.25.

The standard for the guard itself is from 1975: check every access, default to no, and keep the mechanism small enough to inspect [4]. A guard nobody has seen fail is only assumed to work. Mine taught me that on the night of 26 October.

## What to do

1. Sort every rule you have: is it held by a prompt, an order, or something that fails? Be honest. Most are the first two.
2. For each real guard, plant a bad case and watch the gate catch it. Check the reason it gives.
3. Make zero a failure everywhere: zero tests, zero successes, zero rows.
4. Keep hold-out cases the builder never sees.
5. Test each guard from its real caller with the real request, not a hand-made one.
6. Decide what is a lock and what is a switch before you build either.
7. When a guard fires, read what it did to the answer the person got.

"It's in the system prompt" is not a control. It is a hope with good formatting.

Build the thing that fails.

## References

1. Perez, F., & Ribeiro, I. (2022). Ignore Previous Prompt: Attack Techniques for Language Models. arXiv:2211.09527.
2. Greshake, K., Abdelnabi, S., Mishra, S., et al. (2023). Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. arXiv:2302.12173.
3. Debenedetti, E., Shumailov, I., Fan, T., et al. (2025). Defeating Prompt Injections by Design. arXiv:2503.18813.
4. Saltzer, J. H., & Schroeder, M. D. (1975). The Protection of Information in Computer Systems. *Proceedings of the IEEE, 63*(9), 1278–1308.

## Where this sits

Layer 2 of 5 in the series: **The build**. Read next: 06, What I got right · 07, The failures and the rules. The full map is in the series guide.

## Key takeaways

1. A prompt is a preference; so is an order to a builder agent.
2. Every guard needs a planted bad case you have watched it catch.
3. Lock money, safety and the customer wall in code. Keep experience gates as switches.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
