---
title: "AI agents vs automation: how to tell them apart, and when automation is enough"
description: "Most “AI agents” are workflows with a chat box. One test to tell them apart, and the cases where automation is the better tool."
slug: agents-vs-automation
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 9
---

# That is not an agent. That is a flowchart with a chat box.

**In short**

- If a person drew the steps, it is automation. If the model picks the next step, it is an agent.
- Never put a model in the path of a lookup, a gate, a cap or a watchdog.
- Test an agent with the second question, not the first.

**From theory to practice: a side piece.**

**The theory:** "We deployed 40 AI agents last quarter."

**The practice:** you deployed 40 scheduled workflows. Three of them call a model to write a sentence. Congratulations on the automation. It is probably the right tool. It is not an agent.

I do not say this to be precious about a word. I say it because the confusion costs money in both directions. People buy an agent when a workflow would do. And people ship a workflow, call it an agent, and then wonder why it cannot handle the second question.

I built an enterprise product with a team of AI agents for three months. I got this wrong in both directions. I have the dates.

## One test

Forget the vendor decks. Ask one question:

**Who decides the next step?**

- If a person drew the steps in advance, and the software follows the arrows, that is **automation**. It does not matter how many boxes say "AI".
- If the model reads the situation, picks the next step from a set of allowed tools, looks at the result, and decides again, that is an **agent**.

That is the whole difference. Trigger, step, step, step, done: automation. Goal, look, act, look again: agent.

Neither is better. They are for different problems.

## Where automation is the right answer

Use a workflow when all four are true:

1. You can list the steps before you start.
2. The inputs arrive in a known shape.
3. The same input should always give the same output.
4. A wrong step is expensive.

Invoices. Nightly syncs. Reminders. Approval chains. Anything a clear-headed person could write as a checklist.

For these, an agent is worse. It is slower. It costs more per run. It can surprise you. And you have to test it many times to trust it once.

## I used an agent where code was enough. Four times.

**The page that thought.** In November, simply opening a page in my product fired a full model turn. Nobody had asked a question. The page was "being helpful". We were paying for thinking that no one requested. The rule now: an agent's page opens on its kept figures, instantly, with no model call.

**The tap that asked permission from a model.** A user taps a city on a list to see its branches. That is not a question. It is a lookup. On 19 November I ruled that every drill-down is deterministic: a tap opens the next level from data already held. No model in the path.

**The release gate that was an agent.** On 13 December my lead agent's own review had become a step every release waited on. About 19 minutes each time. A check you run identically every time is not judgement. It is a script someone has not written yet.

**The watchdog that was an agent.** On 15 November, the night before a demo, every lane went idle for five hours. The thing watching for idleness was itself an agent. It had stopped. A watchdog should be the dumbest, most reliable program you own.

Every one of these is "automation suffices". I reached for the clever tool because it was the tool in my hand.

## And I used rules where an agent was needed.

The opposite mistake is just as real, and it is the one the workflow crowd makes.

**The fallback nobody noticed.** On 21 October a settings mistake meant my chat could not reach its model. It did not fail. It quietly fell back to fixed rules. For an hour, with me waiting, it gave rule-shaped answers to questions that needed reading. A pretend agent is worse than a broken one, because it looks alive.

**The 109 stock lines.** In late October our scoring found that 109 canned stock lines had been counted as good, safe answers. They were safe. A recorded message is always safe. They were also useless to the person who asked.

**The list of intents.** We began, like everyone, with a list: these are the things users ask, route each to its handler. Then a real user asked about one city and got the whole brand, because the city was not on anyone's list. A real question does not arrive pre-sorted. We threw out the intent list. The model now reads the question into typed fields, and asks one narrowing question when it is unsure.

That is the tell. If your "agent" works on the demo question and falls over on the follow-up, there is a flowchart inside it.

## So when do you actually need an agent?

When you cannot draw the flowchart. Specifically:

- The request comes in plain language and could be about anything in scope.
- The next step depends on what the last step found.
- The work crosses several sources and you do not know in advance which.
- The person will correct you midway, and you have to change course without starting again.

That is a narrow band. Inside it, nothing else works. Outside it, you are paying a premium for unpredictability.

## The real answer is both, with a hard line between them

My product's rule is one sentence: **the model decides how; code decides what is allowed.**

The agent chooses which reads to make and how to explain what it found. Everything else is ordinary, boring, deterministic software:

- who is allowed to see what,
- every number (the model never types one),
- every write (a proposal, then a person's yes),
- the spend cap,
- the release gate,
- the watchdog.

So the honest description of a good "agentic" product is: a small agent, standing on a large amount of automation. The agent is the part that talks. The automation is the part you can trust.

If someone shows you a system that is all agent, ask what stops it. If someone shows you a workflow and calls it an agent, ask it a second question.

## What the research says

The definition is thirty years old. The industry has simply stopped using it.

The standard academic account, from 1995, gives an agent four properties: autonomy, social ability, reactivity and pro-activeness [1]. Autonomy comes first. It means the system acts without a person or a script directing each step. A fixed workflow with a chat box has none of it.

Engineers who study automation add a second point: it is not all or nothing. A well-known model separates four stages (gathering information, analysing it, choosing an action, carrying it out) and says each can be automated to a different level [2]. That is the practical question for a business. Not "agent or no agent", but "which stage, how far". Most of my four mistakes were putting model judgement in a stage that needed none.

The modern agent loop, where a model reasons, acts, observes and reasons again, was described in 2022 [3]. It is powerful when the next step truly cannot be known in advance. It is waste when it can.

And cost is part of the answer. A review of agent research found agents that were "needlessly complex and costly" because only accuracy was being measured [4]. If a flowchart does the job, the flowchart wins.

## What to do

1. For each "agent" you own, ask who decides the next step. Rename the ones where the answer is "the diagram". No shame in it.
2. For each real agent, list what it decides. Move everything else into code.
3. Never put a model in the path of a lookup, a gate, a cap or a watchdog.
4. Never let a failed agent fall back silently to canned answers. Fail honestly.
5. Test with the second question, not the first.
6. Buy automation for what you can draw. Buy an agent for what you cannot. Do not pay agent prices for a flowchart.

Most enterprises do not need forty agents. They need thirty-eight workflows, two agents, and someone willing to say which is which.

## References

1. Wooldridge, M., & Jennings, N. R. (1995). Intelligent Agents: Theory and Practice. *The Knowledge Engineering Review, 10*(2), 115–152.
2. Parasuraman, R., Sheridan, T. B., & Wickens, C. D. (2000). A Model for Types and Levels of Human Interaction with Automation. *IEEE Transactions on Systems, Man, and Cybernetics, Part A, 30*(3), 286–297.
3. Yao, S., Zhao, J., Yu, D., et al. (2022). ReAct: Synergizing Reasoning and Acting in Language Models. arXiv:2210.03629.
4. Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N., & Narayanan, A. (2024). AI Agents That Matter. arXiv:2407.01502.

## Where this sits

Layer 4 of 5 in the series: **The vocabulary**. Read next: 10, RAG is not a strategy · 11, The layers of an agent build. The full map is in the series guide.

## Key takeaways

1. If a person drew the steps, it is automation. If the model picks the next step, it is an agent.
2. Never put a model in the path of a lookup, a gate, a cap or a watchdog.
3. Test an agent with the second question, not the first.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
