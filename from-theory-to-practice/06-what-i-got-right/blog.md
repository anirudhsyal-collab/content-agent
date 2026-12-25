---
title: "What went right in an AI agent build: the second look"
description: "Of 242 logged failures, 16 were caught before they cost anything. Each was caught by a second, independent check that read evidence."
slug: what-i-got-right
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 6
---

# What I got right

**In short**

- Separate the builder from the judge.
- Make the judge read counts and failure text, never a label.
- Run every agent test several times and report a rate.

**From theory to practice, part 6.**

**The theory:** "Our agents shipped it in a weekend. 10x. Zero issues."

**The practice:** I kept a record of every failure in a three-month agentic build. It has 242 rows. In 16 of them, something caught the problem before it cost anything.

Sixteen.

I am going to write about those sixteen. But first, a word to anyone about to post their own success story.

If your record has no failures in it, you do not have a clean build. You have no record.

My 16 of 242 is not a success rate. The files log failures, not the thousands of things that simply worked. But those sixteen are the only wins I can prove with a date, and they all have the same shape. That shape is worth more than any tool I used.

## The shape: a second check that reads evidence, not a label

Here are the ones that taught me most.

**The zero that was caught.** On 19 November a release gate ran while another job held a lock. The test runner gave up. Zero passed, zero failed. The gate said green. The integrator, a separate agent whose only job is folding work in, read the count and stopped. It built "zero passes is red" into the tool within the hour and audited every earlier fold.

**The fault hiding inside a known fault.** On 29 November a lane compared test results by name and reported "no new faults". A second pass on another machine compared the failure text, not the names. It found four new faults hidden inside tests that were already red. One was a wording regression that would have gone live.

**The wall, found by reading.** Early on, seventeen reads went straight to the database with no check of who was asking. The only gate was one line at the route. Nobody attacked it. No test failed. It was found by a review that read the code and asked "what happens the day a second role gets this assistant?" It was fixed before a second role existed.

**The false alarm, corrected in the hour.** On 21 November a probe reported an outside system was down and posted a blocker. A second check, through the product's own path, showed the system was fine. The probe was wrong, not the system. Corrected the same hour.

**The cache that would have replayed old answers.** On 26 November a review found our answer cache was keyed only by the words of the question. A new build would have replayed an old build's answer, across conversations, with no label. It was caught before the walk it would have poisoned.

**The copy that still held the keys.** On 21 October a copy of production, made for testing, was found to carry a real mailbox's sign-in token. One switch stood between a button press and mail going out in my name. On 27 October a message sender was nearly pointed at a copy holding real phone numbers. Both were stopped before anything was sent. Both became hard rules in code: every copy is scrubbed when it is made, and no sender ever reads a copy.

**The agent that doubted itself.** On 27 September an agent ran a leak probe, got "no brand names found in the page", and then pointed out that the database it had tested held no brands at all. Its own words in the log: absence of a string proves nothing when nothing was there to find.

**The honest refusal.** On 26 November the exit check refused a draft that carried a figure with no read behind it. The user got "couldn't finish". No answer. I count that as a win. The other outcome was a confident wrong number.

Look at who did the catching. An integrator. A second machine. A reviewer. A second probe. Once, the agent's own second thought.

Never the builder's first report.

## What I got right as design

These are not rows in the failure record, because they are the reason some rows never happened. They are decisions, and I would make each one again.

**One lead that never builds.** The agent that orders the work does not write the code, and the agent that writes the code does not judge it. Every proven win above came from that separation.

**The model never types a number.** It names a figure; code fills the value from one function. It did not make wrong numbers impossible. In November figures still appeared with no read behind them, and once a part came out bigger than its whole. But every figure now has a read you can trace, so a wrong one is a bug you can find, not a mystery.

**Writes are proposals.** Every change goes on a card and waits for a fresh yes. On 26 November a user said "draft only" and the agent called the write anyway. Nothing was posted, because a proposal is not an action. The design held when the behaviour did not.

**Run it more than once.** The first time we ran the agent's test set several times per scenario, it scored 81% and showed three faults nobody had seen. A fault that appears one time in five looks fixed on a single run. A single green is an anecdote.

**The approved prototype is the design.** Lift it, do not redraw it. On 8 November an agent redesigned an approved screen and we paid for it twice. My note: "Dont repeat work and waste tokens man."

**Write the failure down the same day, in plain words, with what it cost.** This article exists because of that habit. So does every guard I have.

## What I will not claim

I will not tell you the rules I wrote kept working. 95 of them broke again. That is the next article.

I will not tell you the agents were 10x. Some days fourteen of them ran for hours on the wrong account while a label said otherwise. Some nights they all stopped and nobody noticed.

I will not tell you it was cheap. One four-day stretch cost about $276 in model spend, and $112 of that bought three scorecards showing the same score.

What I will tell you is that a small set of structural choices caught the worst things before a customer saw them. And none of those choices was a model.

## What the research says

The second look is the oldest quality technique in software, and the newest finding about language models.

In 1976 an engineer showed that structured inspection of code by people other than its author found errors early, when they were cheap to fix [1]. Fifty years of practice followed. The principle was never "the author is careless". It was "the author cannot see it".

Models have the same blind spot, measured. A 2024 paper found that a language model used as an evaluator "scores its own outputs higher than others' while human annotators consider them of equal quality", and that the bias grows with the model's ability to recognise its own work [2]. So an agent grading its own build is not a neutral judge. The builder's "done" is a lead.

On running tests more than once: a benchmark built for exactly this introduced a measure of whether an agent succeeds on the same task every time over several trials. The best agents passed under half the tasks, and in one domain passed the same task eight times running less than a quarter of the time [3]. One green run tells you little. My first repeated run scored 81% and found three faults that a single run had hidden.

And a review of agent evaluation found the field itself over-trusting single accuracy numbers [4].

## What to do

1. Separate the builder from the judge. Different agent, different machine if you can.
2. Make the judge read evidence: counts, failure text, the newest row. Never a label, never a summary.
3. Review by reading for "what happens when…", not only by running tests.
4. Scrub every copy of production at the moment it is made.
5. Run every agent test several times. Report a rate.
6. Prefer an honest "couldn't finish" to a confident wrong answer, then fix why it could not finish.
7. Keep the failure record. Count the wins in it. Be suspicious if the number is large.

The best thing I built was not an agent. It was the second look.

## References

1. Fagan, M. E. (1976). Design and Code Inspections to Reduce Errors in Program Development. *IBM Systems Journal, 15*(3), 182–211.
2. Panickssery, A., Bowman, S. R., & Feng, S. (2024). LLM Evaluators Recognize and Favor Their Own Generations. arXiv:2404.13076.
3. Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024). τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains. arXiv:2406.12045.
4. Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N., & Narayanan, A. (2024). AI Agents That Matter. arXiv:2407.01502.

## Where this sits

Layer 3 of 5 in the series: **The proof**. Read next: 07, The failures and the rules · 08, The checklist. The full map is in the series guide.

## Key takeaways

1. Separate the builder from the judge.
2. Make the judge read counts and failure text, never a label.
3. Run every agent test several times and report a rate.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
