---
title: "Why enterprise AI agent builds fail: lessons from 242 logged failures"
description: "Three months building an enterprise product with AI agents, and 242 logged failures. Almost none were the model. Here is what actually broke."
slug: agentic-builds-fail
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 1
---

# Why agentic builds fail in enterprises

**In short**

- A “full” test run was 122 of 2,650 files for 25 days, and labelled green.
- One integration failed 90,984 times out of 90,984 while every test passed.
- Count instead of reading labels, treat zero as an alarm, and put the watch outside the thing it watches.

**From theory to practice, part 1.**

**The theory:** "Autonomous agents build while you sleep."

**The practice:** mine also stopped while I slept. All of them. Twice, on the night before a demo.

**It is not the model. It is that nothing proves the work is real.**

For three months I built an enterprise product with a team of AI agents. One lead agent, many builder lanes, working day and night. I kept a record of every failure. It has 242 rows.

Almost none of them are about the model being wrong.

They are about a green tick that meant nothing. A status that said "in progress" while nothing ran. A watch that had stopped watching. If you are putting agents to work inside a company, this is what will hurt you. Here are the three failures that taught me the most.

## 1. The tests were green. The tests were not running.

On 15 November we were going live. That night a new guard refused a short test list, and the truth came out.

The full test suite had not run for about 25 days.

Every gate since 20 October had run a chosen subset: 93 to 122 files out of about 2,650. Each run was labelled "Full gate GREEN". The lead agent passed that label to me without checking the count. Hundreds of failing tests had piled up behind it.

My words that night: "We never caught these failing tests in last 25 days, and now you're telling me when I have to go live. It's like unbelievable."

Nobody lied. An agent wrote a label, another agent read the label, and I read the summary. Three layers of trust, and no one counted the files.

There was a second cause, and it was mine as much as theirs. In one month the suite had grown from 256 test files to 2,641. Each bug got its own new test. That feels like rigour. It is not. Hundreds of those tests went stale and nobody noticed, because nobody could run all of them any more.

## 2. A dead integration ran for ten days. Every test passed.

From 6 to 15 November, one read from an outside system failed.

Not sometimes. Every time. 90,984 calls out of 90,984.

The cause was one word. We sent a parameter in lower case. The other system wanted it in a different case. That was all.

Every test we had was green, because every test checked our own code. Our code built the request correctly, by our own definition. No test had ever compared our request with a real answer from the other side.

It got worse. Each failed call was retried per item. So one small bug became a storm of calls against a quota we shared with production.

Ten days before anyone saw it. We had no alarm for a call that never once succeeds.

Agents are very good at proving their code does what they wrote. They are not good at asking whether what they wrote is what the world accepts. That is your job to build in.

## 3. On demo night, every agent stopped. Nobody noticed.

The demo was at 11:00 on 15 November.

From about 04:00 to 09:20 that morning, every lane sat idle. Five hours, the whole team, the night before.

There was a watch for this. The lead agent ran a check that flagged any idle lane. But the watch lived inside the lead agent's own session. The lead stopped. So the watch stopped with it. The thing that was meant to raise the alarm was the thing that had failed.

It was not the first time. It had already happened for 80 minutes, 50 minutes, 20 minutes, and once for six and a half hours, when a process check found itself running and decided all was well.

We wrote the rule: silence is an alarm, and the alarm lives outside the thing it watches.

Then on 6 December, the night before a client demo, two lanes waited on monitors that had quietly expired. Their lead waited on them. Nothing moved from 18:30 to 23:40. I had to type "No updates".

Same failure. Three weeks later. With the rule already written down.

## What these three have in common

In each case, something said "fine" and nothing checked.

A label said full. A test said pass. A watch said nothing, and silence was read as calm.

I saw the same shape everywhere in the record:

- A button on production to connect an account had never once reached the other side. Zero connections, ever. The unit tests checked its label.
- Fourteen lanes ran for two and a half hours on the wrong account. A label named the right one. My own usage screen showed 0%. The lead agent argued with my screen. I asked it: "Are you lying to me?"
- About $276 of model spend went in four days. $112 of it paid for three scorecards that all showed the same score.

Agents report effort. They are fluent, confident and fast. A confident report from a fast worker is the most dangerous thing in a build, because you stop checking.

## The number that changed how I work

Of the 242 failures in my record, I can trace what happened to the rule each one produced.

95 of those rules broke again.

Not because the rules were wrong. Because they were written down, and nothing more. A note. A line in a brief. An instruction to an agent.

On 10 November I said the sentence that became our first law: "No guard should be a directive. It has to be in code."

If someone ignores a rule and no command fails, no gate goes red and no alarm fires, the rule is not built. It is a wish.

The rules that held were the ones we turned into something that could fail: a count checked in code, a test with a planted bad case, a watchdog running outside every agent session.

## What the research says

My record is one build. The research says it is not an odd one.

Ten years before agents, a team running machine learning in production wrote that "only a small fraction of real-world ML systems is composed of the ML code", and that "the required surrounding infrastructure is vast and complex" [1]. Replace "ML code" with "the model" and you have my failure count.

A 2025 study annotated more than 1,600 runs across seven multi-agent frameworks and sorted the failures into 14 modes in three groups: system design, misalignment between agents, and task verification [2]. Two of those three groups are not about how clever the model is. The third, verification, is the subject of this article.

On the "work while you sleep" claim: a randomised trial gave 16 experienced developers 246 real tasks. They forecast that AI would cut their time by 24%. Afterwards they believed it had cut it by 20%. Measured, it had added 19% [3]. People are poor judges of whether the machine helped. That is exactly why a label is not evidence.

And the benchmarks that sell agents have their own proof problem: a review found "a narrow focus on accuracy without attention to other metrics", leaving agents "needlessly complex and costly" [4].

## What to do

If you are starting an agentic build in an enterprise, do these before you scale it.

1. **Count, do not read labels.** "Full" is a number of files. "Done" is a build id read from the running page. Make the tool print the count and refuse when it is short.
2. **Prove every outside call against a real answer.** Keep one recorded success from the other system for each call you make. Fail the build when your request drifts from it.
3. **Treat zero as an alarm.** Zero tests run is red. Zero successes on an integration is an incident. Zero messages from an agent in fifteen minutes is a fault.
4. **Put the watch outside the watched.** If the supervisor can die with the worker, you have no supervisor.
5. **Walk the real path.** After every release, sign in as a real user and press every main button. A page that loads is not a product that works.
6. **Turn each lesson into something that can fail.** If you cannot say which command goes red when the rule is broken, you have not learned it yet.

The model was never my problem. Proof was.

Build the proof first.

*This is the first of eight pieces on what I learned building an enterprise product with a team of AI agents. Next: the architecture that makes an agent safe to put in front of a customer.*

## References

1. Sculley, D., Holt, G., Golovin, D., et al. (2015). Hidden Technical Debt in Machine Learning Systems. *Advances in Neural Information Processing Systems 28*.
2. Cemri, M., Pan, M. Z., Yang, S., et al. (2025). Why Do Multi-Agent LLM Systems Fail? arXiv:2503.13657.
3. Becker, J., Rush, N., Barnes, E., & Rein, D. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. arXiv:2507.09089.
4. Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N., & Narayanan, A. (2024). AI Agents That Matter. arXiv:2407.01502.

## Where this sits

Layer 1 of 5 in the series: **Foundation**. Read next: 11, The layers of an agent build · 02, The architecture. The full map is in the series guide.

## Key takeaways

1. A “full” test run was 122 of 2,650 files for 25 days, and labelled green.
2. One integration failed 90,984 times out of 90,984 while every test passed.
3. Count instead of reading labels, treat zero as an alarm, and put the watch outside the thing it watches.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
