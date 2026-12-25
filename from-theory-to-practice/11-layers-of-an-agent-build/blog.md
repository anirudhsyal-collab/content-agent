---
title: "The seven layers of an AI agent build, and where 242 failures landed"
description: "Model, harness, tools, guards, agency, experience, orchestration. Where the failures in a real enterprise agent build actually fell."
slug: layers-of-an-agent-build
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 11
---

# The seven layers of an agent build, and where mine actually broke

**In short**

- Guards took 56 failures, orchestration 46, proof 46. The model has no class of its own.
- The harness, not the model, decides most of what a demo shows you.
- Write your agency dial as three lists: never, with a yes, free.

**From theory to practice: a side piece.**

**The theory:** "We're building agents." Said by the person choosing a model, the person wiring a workflow tool, the person writing a prompt, and the person designing a chat screen. All in the same meeting. All nodding.

**The practice:** they are working on four different layers and do not know it. So nobody owns the three layers in between.

"Building an agent" is not one job. It is a stack. When people skip the vocabulary, they skip the layers, and the skipped layers are where my failures were.

I logged 242 failures in three months of building an enterprise product with a team of AI agents. Here is the stack as I now draw it, with the number of failures that landed on each layer.

## The stack

**1. The model.** The brain you rent. It reads, reasons and writes. You choose it. You do not build it.

**2. The harness.** The loop around the model. It hands the model its tools, keeps the context, runs each tool call, feeds back the result, enforces time and cost limits, retries, and decides when to stop. If the model is the engine, the harness is the rest of the car.

**3. Tools and data.** What the agent can reach, and in what shape. Typed reads. One door for writes. One function per figure. Adapters to outside systems.

**4. Guards.** What is allowed, held in code. The wall between customers. Spend caps. Secrets. Checks on every answer on the way out.

**5. Agency.** How much it may decide alone. This is a dial, not a switch. In my product there are three settings: never; yes with a fresh approval from the person on a signed card; and free to do, for reads inside the person's scope.

**6. Experience.** What the person sees. What the agent sends, what the screen draws, and how a result becomes a durable object someone can edit.

**7. Orchestration.** More than one agent. Who orders, who builds, who judges, how work is handed over, and one road to ship.

Under all seven sits ordinary **code and operations**: deploys, machines, version control. And across all seven runs **proof**: tests, repeated scoring, walks on the real screen.

## Where 242 failures landed

I sorted every row in my record by layer.

| Layer | Failures |
|---|---|
| The model | no class of its own |
| The harness | 6 |
| Tools and data | 31 |
| Guards | 56 |
| Experience | 7 |
| Orchestration | 46 |
| Proof | 46 |
| Code and operations | 50 |

Look at the top line.

I have rows where the model stopped mid-thought or bound two real numbers into one wrong sentence. I do not have a class called "the model was not smart enough". The thing everybody compares, benchmarks and argues about is the layer that hurt me least.

Now look at where the meeting spends its time. Model choice and the chat screen. Layers 1 and 6. Seven failures between them.

## What each layer looks like when it breaks

**Harness.** On 20 November my agent's own 110-second time limit was killing long turns. Honest, slow work, cut off by its own loop. The same week, a failed tool call was never recorded as made, so the loop fired the same read again. None of this is the model. It is the car, not the engine.

**Tools and data.** One average showed four values on four screens. A page said "0" for a figure nobody had read. An outside call failed 90,984 times out of 90,984 because one parameter was in the wrong letter case.

**Guards.** The biggest pile, for one reason: most of my guards started life as sentences. A spend cap of $32 that was a line in a rule book; real spend $61.70. Five guards in code found blind in one night. One customer's search term on another customer's board, through a cache key.

**Agency.** I count these under guards, but they deserve their own name. A user said "draft only" and the agent called the write anyway. Nothing was posted, because every write is a proposal that waits for a yes. That dial is the difference between an embarrassing log line and an incident.

**Experience.** A plan the user said not to start, drawn as "7 of 7 done" in green. Rows that could not open, because the answer carried no id.

**Orchestration.** 170 of 3,704 orders between agents never acknowledged. Every agent idle for five hours on the night before a demo, twice.

**Proof.** A "full" test run that was 122 files out of 2,650, for 25 days. Twelve branches landed on zero passing tests.

**Code and operations.** A deploy "verified" three times by loading a page while the product was dead. Overnight work on a laptop that went to sleep.

## The word everyone misuses: harness

If you take one term from this piece, take this one.

When a demo impresses you, you are mostly looking at a harness: how it manages context, which tools it offers, how it recovers from a bad step, when it stops. Two products on the same model can behave completely differently because of it.

So "which model do you use?" is the wrong first question. Ask:

- What happens when a tool call fails?
- What is the time and cost limit per turn, and what does the user see when it is hit?
- When the user corrects it mid-turn, does it steer or restart?
- When it does not know, does it say so?

Those are harness questions. They tell you more than the model's name.

## And the word everyone inflates: agency

Agency is not "it feels autonomous". It is a list of what the system may do without asking, written down, held in code.

More agency is not better. The right amount is the least that gets the job done. Mine reads freely inside the person's scope and writes nothing without a yes. That is low agency, on purpose, and it is the reason my worst rows are wrong numbers and not wrong actions.

## What the research says

Others have drawn this picture. The drawings agree on what is small.

The original is from 2015: a diagram of a production machine learning system in which the learning code is a small box in the middle, with the caption that "only a small fraction of real-world ML systems is composed of the ML code" [1]. My table of failures by layer is that diagram, redrawn for agents with a count on each box.

For the layers nearest the model, a 2023 framework describes a language agent as "modular memory components, a structured action space to interact with internal memory and external environments, and a generalized decision-making process to choose actions" [2]. Memory, actions, decisions: that is the harness, the tools and the agency dial, named by researchers.

On the harness mattering: a 2024 study of coding agents showed that the interface built around the model "significantly enhances" what the agent can do [3]. Same model, different harness, different result. So when a demo impresses you, ask what you are looking at.

And on where failures land: the largest published taxonomy of multi-agent failures groups them into system design, inter-agent misalignment and task verification [4]. None of the three is "the model was not clever enough". Neither is any row of mine.

## What to do

1. Draw the seven layers for your build. Put one owner's name on each.
2. Find the layers with no name. Those are your next failures.
3. Ask every vendor which layers they sell. Most sell one or two and imply seven.
4. Spend where the failures are: guards, orchestration, proof, operations. Not on a fourth model bake-off.
5. Write your agency dial down as three lists: never, with a yes, free.
6. Run proof across every layer, on the real screen.

The model is one layer in seven, and it is the one you rent. The other six are the product.

## References

1. Sculley, D., Holt, G., Golovin, D., et al. (2015). Hidden Technical Debt in Machine Learning Systems. *Advances in Neural Information Processing Systems 28*.
2. Sumers, T. R., Yao, S., Narasimhan, K., & Griffiths, T. L. (2023). Cognitive Architectures for Language Agents. arXiv:2309.02427.
3. Yang, J., Jimenez, C. E., Wettig, A., et al. (2024). SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. arXiv:2405.15793.
4. Cemri, M., Pan, M. Z., Yang, S., et al. (2025). Why Do Multi-Agent LLM Systems Fail? arXiv:2503.13657.

## Where this sits

Layer 1 of 5 in the series: **Foundation**. Read next: 02, The architecture · 05, Guards are code. The full map is in the series guide.

## Key takeaways

1. Guards took 56 failures, orchestration 46, proof 46. The model has no class of its own.
2. The harness, not the model, decides most of what a demo shows you.
3. Write your agency dial as three lists: never, with a yes, free.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
