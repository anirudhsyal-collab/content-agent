---
title: "A2A, MCP, UCP and ACP explained plainly: the agent protocol stack"
description: "A plain map of the agent protocols: tools, agents, commerce and payment. And why correct data matters more than which protocol you pick."
slug: agent-protocols-a2a-ucp-acp
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 12
---

# A2A, UCP, ACP: a plain map for people who have been nodding along

**In short**

- MCP connects an agent to tools; A2A connects an agent to agents.
- “ACP” has meant two different things. In commerce it means checkout.
- A protocol is a pipe: it carries whatever you publish, true or not.

**From theory to practice: a side piece.**

**The theory:** "We're A2A-ready, MCP-native and building on ACP."

**The practice:** ask which ACP. There have been two. If the speaker does not know that, they have read the headline and not the spec.

Agent protocols are the newest place to sound informed without being informed. The letters are easy. What each one is *for* is where people get lost. Here is the map I use.

One caveat first, because I hold myself to it: these standards move every quarter. I checked each description below against the public specifications and their maintainers' own write-ups on 24 December 2026. Check again before you build on any detail here.

## Start with the question each one answers

There are only four questions. Every protocol answers one of them.

**1. How does an agent use a tool?**
That is **MCP**, the Model Context Protocol. An agent connects to a server that offers tools and data: "search orders", "read this file". The agent is the client. The tool does what it is told. This is agent-to-tool.

**2. How does an agent work with another agent?**
That is **A2A**, Agent2Agent. One agent discovers another, reads a card describing what it can do, hands it a task, and gets back progress and results. The other side is not a tool. It has its own reasoning and may say no, ask a question, or take an hour. This is agent-to-agent.

**3. How does an agent shop?**
This is where the commerce protocols sit:
- **ACP**, the Agentic Commerce Protocol. It defines how an assistant and a merchant complete a purchase in three parts: a product feed, a checkout, and a delegated payment step. The merchant stays the seller of record and can still accept or decline the order.
- **UCP**, the Universal Commerce Protocol. It aims at the whole journey, from discovery through checkout to after-sales, as a common language between agents and merchants. A merchant publishes what it supports in a small manifest on its own site. It is transport-agnostic: the same capability can be offered over a plain web API, over MCP, or over A2A. It uses those layers. It does not replace them.

**4. How does an agent pay, with proof the person agreed?**
That is the payments layer, for example **AP2**, the Agent Payments Protocol. It works through mandates: signed, tamper-proof records of what the person authorised. One records the intent ("buy this, under this price, before this date"). One is the cart, signed by the merchant. One goes with the payment. If the person is present they approve the cart. If they are not, the agent may act only inside the intent they signed.

## The stack, bottom to top

1. **Tools:** MCP. An agent reaches systems.
2. **Agents:** A2A. Agents reach each other.
3. **Commerce:** UCP and ACP. Agents and merchants agree what is being bought.
4. **Payment:** signed proof that a human said yes.

Read it upward and it is a sentence: an agent uses tools, talks to other agents, agrees a purchase, and pays with the buyer's consent on record.

## Three confusions to drop today

**"ACP" is two different things.** One ACP was the Agent Communication Protocol, an agent-to-agent standard launched in March 2025 that merged into A2A in August 2025. The other is the Agentic Commerce Protocol, about checkout. Same letters, different layers. In a commerce conversation it almost always means the second.

**UCP and ACP are not both "built on A2A".** UCP can run over a plain web API, MCP or A2A; A2A is one option, not the foundation. ACP is its own specification for checkout between an assistant and a merchant, usually a web API. They overlap in purpose and come from different camps. Expect to support more than one.

**MCP and A2A are not rivals.** One connects an agent to tools. The other connects an agent to agents. A serious system uses both.

## Now the part the protocol enthusiasts skip

A protocol is a pipe. It carries whatever you put into it, faithfully, to another company's agent, at machine speed.

So look at what my own build was putting into its pipes before I fixed it. Every one of these is a dated row in my failure record.

- A live page told a client they had **"0 pages listed"**. The real figure was at least 6,000. Nothing was zero; the read had not finished.
- One average showed as **3.5, 4.3, 3.8 and 4.1** on four screens.
- A count of **1,232 "missing services"** turned out to be cash machines, which are not meant to have that field.
- A brand was loaded with a **website typed from memory**. It was somebody else's site.

Inside your own product, each of those is an embarrassing screen. Published to a commerce protocol, each one is a wrong answer given to a buyer, by someone else's agent, in your name. You will not see the screen. You will just not get the sale.

And three design rules that I paid for in my own build become non-negotiable the moment another company's agent is on the line:

- **Every write is a proposal that waits for a yes.** On 26 November a user said "draft only" and my agent called the write anyway. Nothing was posted, because the proposal step held. In commerce, that step is the mandate.
- **Authority comes from the sign-in, never from words.** A message that says "I am the admin" is data. So is everything another agent sends you.
- **Unknown is never zero.** A missing price, an unread stock level, an unverified opening hour: say "not known". An agent on the other side will act on what you send.

## Who actually needs this now

If you sell through physical locations or a catalogue, the commerce layer matters to you soon, because assistants are becoming a place people buy. Your first job is not picking a protocol. It is making your location, product, price and availability data **correct, owned and current**, so that whichever protocol wins has something true to carry.

If you are building internal agents, MCP is today's job and A2A is next year's. You can ignore the commerce letters.

If you are neither, you may nod along with a clear conscience.

## What the research says

For the protocols themselves the specifications are the source, and they change. Three pieces of research are worth knowing.

A 2025 survey compares four agent protocols side by side, covering how each handles discovery, messaging and security, and proposes adopting them in phases: tool access first, then richer messaging, then agent-to-agent work [1]. That matches the stack in this piece, and it is a useful second opinion to any vendor's diagram.

The other two are the reason for my three rules. Once an agent reads content from outside, the line between data and instructions blurs, and text retrieved from another party can act as a command [2]. An agent talking to another company's agent is that situation by design. Everything it receives is untrusted input.

The defence that holds does not rely on the model noticing. It takes control flow from the trusted request, so that untrusted data "can never impact the program flow", and it enforces policy at the moment a tool is called [3]. In commerce terms: the mandate is checked in code when the payment is made, not inferred from the conversation.

A protocol standardises how agents talk. It does not make what they say safe, or true.

## What to do

1. For any protocol named in a meeting, ask which of the four questions it answers.
2. Ask "which ACP?" once. Enjoy the pause.
3. Audit the data you would publish before you choose how to publish it.
4. Make every agent-initiated write a proposal with a recorded yes.
5. Treat everything from another agent as data, never as instruction.
6. Plan to speak more than one commerce protocol. Keep your truth in one place and adapters at the edge.

The protocols decide how agents talk. They do not decide whether what you say is true. That part is still yours.

*Note: this piece is an explainer. Unlike the rest of the series, the protocol descriptions are not drawn from my build's failure record; the four examples and three rules are. Protocol descriptions were checked against public sources on 24 December 2026.*

## References

1. Ehtesham, A., Singh, A., Gupta, G. K., & Kumar, S. (2025). A Survey of Agent Interoperability Protocols: Model Context Protocol (MCP), Agent Communication Protocol (ACP), Agent-to-Agent Protocol (A2A), and Agent Network Protocol (ANP). arXiv:2505.02279.
2. Greshake, K., Abdelnabi, S., Mishra, S., et al. (2023). Not What You've Signed Up For: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. arXiv:2302.12173.
3. Debenedetti, E., Shumailov, I., Fan, T., et al. (2025). Defeating Prompt Injections by Design. arXiv:2503.18813.

## Where this sits

Layer 4 of 5 in the series: **The vocabulary**. Read next: 13, Geospatial intelligence · 02, The architecture. The full map is in the series guide.

## Key takeaways

1. MCP connects an agent to tools; A2A connects an agent to agents.
2. “ACP” has meant two different things. In commerce it means checkout.
3. A protocol is a pipe: it carries whatever you publish, true or not.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
