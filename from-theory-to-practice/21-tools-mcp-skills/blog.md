---
title: "Tools vs MCP vs skills: what each one is and when to use it"
description: "Tools, MCP and skills are three different things. A plain guide: what each is, what it costs, how each fails, and why none of them is a guard."
slug: tools-vs-mcp-vs-skills
author: Anirudh Syal
date: 2026-12-25
series: From theory to practice
part: 21
---

# Tools, MCP and skills: three words for three different things

**In short**

- A tool is what the agent can do. MCP is how tools reach it. A skill is how it knows to do a job well.
- Tool descriptions sit in the model's working memory every turn. A skill costs one line until it is used.
- None of the three is a guard. A rule that must never break is code, at the point where tools are dispatched.

**From theory to practice: the vocabulary, part five.**

**The theory:** "We built an MCP, so now our agent has skills."

**The practice:** that sentence uses three words and gets all three wrong. A tool is a hand. MCP is a plug. A skill is a manual. None of them is a guard.

I hear these three used as one word in almost every meeting. It matters, because each one answers a different question, fails in a different way and costs something different. If you mix them up you build the wrong thing, and you will not know why your agent got worse when you gave it more.

## 1. A tool: the hand

A model, alone, can only produce text. It cannot read your order system or send a message.

A tool changes that. A tool is a function you describe to the model with three things: a **name**, a **description** in plain words, and the **inputs** it takes. "Look up a store by its code. Input: the store code."

Here is the part most people have backwards. **The model never runs the tool.** The model reads the descriptions, and when it decides one is needed, it writes a request: "call look-up-store with code 4471". Your own code receives that request, decides whether to allow it, runs the function, and hands the result back as text. Then the model carries on.

So a tool is a contract with two sides. The model chooses. Your code executes. Every check that matters lives on your side of that line.

What a tool costs: its description sits in the model's working memory on every turn, whether it is used or not.

## 2. MCP: the plug

Now suppose you have forty tools, built by five teams, and three different agent products that should all use them. Without a standard, each product needs its own wiring for each tool. Fifteen integrations for five teams.

**MCP, the Model Context Protocol, is the standard plug.** A team wraps its system once as a *server*. Any agent product that speaks the protocol, the *host*, can connect and ask: what do you offer? The server answers with a list.

Three kinds of thing can come through the plug, and the specification is careful about who controls each:

| Comes through the plug | What it is | Who decides to use it |
|---|---|---|
| **Tools** | Actions the agent may take | The model |
| **Resources** | Data to read: files, records | The application |
| **Prompts** | Ready-made requests | The person |

Read that table twice. MCP does not give an agent abilities. **It delivers them.** "We built an MCP" almost always means "we wrapped our existing API as a server". That is useful plumbing. It is not intelligence, and it is not a product.

And a tool that arrives through MCP is still just a tool. Same contract. Same cost in working memory. Same need for a check on your side.

## 3. A skill: the manual

Give a capable new hire every system login on day one. They can do everything and know how to do nothing. What they lack is the house method: how we write a client report here, which checks we run before a release, what a good answer looks like.

**A skill is that method, written down and packaged.** In its open format it is a folder. At its centre is one instruction file with a **name** and a **one-line description of when to use it**. Around it, optionally: longer reference notes, templates, and small scripts.

The clever part is how it loads. At the start, the agent sees only each skill's name and one-line description. When a task matches, it opens the full instructions. If those point to a reference file, it opens that only when needed. Three stages. The name for this is progressive disclosure, and it is the whole point: **a hundred skills cost almost nothing until one is used.**

Compare that with tools, whose full descriptions are always present.

A skill does not add an ability. It adds judgement about using the abilities already there. It often says which tools to use, in what order, and what to check after.

## Side by side

| | Tool | MCP | Skill |
|---|---|---|---|
| What it is | A function the agent can ask for | A standard connection | Packaged instructions |
| It answers | What can it do? | How do tools get here? | How is this job done well? |
| Made of | Name, description, inputs, code | A server and a client | A folder: instruction file, notes, scripts |
| Who writes it | An engineer | An engineer, once per system | Whoever knows the job |
| Cost when idle | Its description, every turn | Every tool it brings, every turn | One line |
| Fails by | Wrong call, or a bad result | Too many tools, or an untrusted server | Stale or wrong advice, obeyed |
| Is it a guard? | No | No | No |

## One task through all three

"Check why this branch's listing is wrong and draft the fix."

1. The agent sees one line: *a skill for auditing a listing*. The task matches. It opens the instructions.
2. The skill says: read the listing, read the brand's own record, compare six fields, and never propose a change without the source and its date.
3. To read, it asks for a **tool**: fetch the listing.
4. That tool lives in another team's system. It arrived through an **MCP** server.
5. Your code checks the request is for this brand only, runs it, and returns the result.
6. The agent compares, drafts the fix, and stops. The write waits for a person's yes.

The skill supplied the method. The tool supplied the reach. MCP supplied the delivery. And step 5, the only thing standing between the agent and another brand's data, was none of the three. It was code.

## What my own build taught me

**Instructions are not guards.** My failure record has a row for exactly this: rules the model was told to obey with no code behind them. One was a wall between tenants that broke where the model chose its wording from a tool's output. In the same row, invented vendor rules had been written into skill text in three places and taught to the agent as fact. A skill is obeyed. So a wrong skill is a confident, repeatable error.

**A person's "no" has to be read by code.** On 26 November someone said "do not post, draft only". A write was called anyway and proposed. Nothing was posted, but nothing had read their words before the call. The fix was a gate where tools are dispatched, not a firmer sentence in the instructions.

**A tool's result can be destroyed on the way back.** The same week, a one-record read was trimmed to nothing by a blunt size limit before the model saw it. The answer said "no address" while the card beside it showed one. The tool worked. The plumbing between tool and model did not.

**A tool is not finished when it runs.** A read tool shipped with no way to display its result, and a test stayed red for days. The rule now: each new tool lands with its view in the same change.

**Test with the tools the real person has.** On 20 December our own tester scored a build 9. An outside tester scored it 6. Ours had used an ability the real user does not have.

**Documents alone do not hold.** Of the rules in my record, 95 broke again after being written down. A skill is a better document: it is loaded at the right moment. It is still a document.

## The five mistakes I hear most

1. **"We built an MCP."** You built a server. What tools does it offer, and who checked them?
2. **"MCP makes it secure."** It is a transport. Anything a server returns is outside text, and should be treated as data, never as instruction.
3. **"More tools, more capable."** The opposite, past a point. Every description competes for attention.
4. **"A skill is a kind of tool."** A tool does. A skill advises. One is code, the other is text.
5. **"We put the rule in the skill."** Then it is a suggestion. A rule that must never break is code.

## What the research says

**Tools.** Interleaving reasoning with actions on the outside world, and reading the result before continuing, was set out in 2022 [1]. A year later a model was shown learning when to call a tool and how to use what comes back [2]. Every tool call is still that loop.

**MCP.** A 2025 study calls it "an emerging open standard" for communication and dynamic discovery between models and external tools, and lists sixteen threat scenarios across a server's life [3]. A standard plug is also a standard way in.

**Too many tools.** With a large set of tool descriptions loaded, a model picked the right tool 13.62% of the time. Shown only the relevant ones, 43.13%, with over half the prompt removed [4]. That is mistake 3, with a number.

**Skills.** An agent that stored what it learned as named, reusable routines and retrieved them later kept improving and carried its abilities to new tasks [5].

**The warning.** Text arriving through a tool or a document can carry instructions the model may follow [6]. Everything a tool returns is data, whatever plug it came through.

## What to do

1. For each thing you want the agent to do, ask which it is: reach, delivery or method.
2. Write a tool when the agent needs to act on a system. Keep the list short.
3. Use MCP when a tool must serve more than one agent or come from another team. Not before.
4. Write a skill when you find yourself explaining the same method twice.
5. Give every skill a one-line "when to use this" a stranger would understand.
6. Review skills like policy. They will be followed.
7. Put every must-never in code, at the point where tools are dispatched.
8. Test with exactly the tools the real user has.

Hands, plug, manual. And a lock that is none of the three.

## References

1. Yao, S., Zhao, J., Yu, D., et al. (2022). ReAct: Synergizing Reasoning and Acting in Language Models. arXiv:2210.03629.
2. Schick, T., Dwivedi-Yu, J., Dessì, R., et al. (2023). Toolformer: Language Models Can Teach Themselves to Use Tools. arXiv:2302.04761.
3. Hou, X., Zhao, Y., Wang, S., & Wang, H. (2025). Model Context Protocol (MCP): Landscape, Security Threats, and Future Research Directions. arXiv:2503.23278.
4. Gan, T., & Sun, Q. (2025). RAG-MCP: Mitigating Prompt Bloat in LLM Tool Selection via Retrieval-Augmented Generation. arXiv:2505.03275.
5. Wang, G., Xie, Y., Jiang, Y., et al. (2023). Voyager: An Open-Ended Embodied Agent with Large Language Models. arXiv:2305.16291.
6. Greshake, K., Abdelnabi, S., Mishra, S., et al. (2023). Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. arXiv:2302.12173.
7. The Model Context Protocol specification (server primitives: prompts, resources, tools) and the Agent Skills open format (released December 2025). Checked against public sources on 25 December 2026.

## Where this sits

Layer 4 of 5 in the series: **The vocabulary**. Read next: 12, Agent protocols · 11, The layers of an agent build. The full map is in the series guide.

## Key takeaways

1. A tool is what the agent can do. MCP is how tools reach it. A skill is how it knows to do a job well.
2. Tool descriptions sit in the model's working memory every turn. A skill costs one line until it is used.
3. None of the three is a guard. A rule that must never break is code, at the point where tools are dispatched.

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
