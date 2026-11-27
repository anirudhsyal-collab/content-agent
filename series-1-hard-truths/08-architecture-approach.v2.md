# Post 8 · The architecture that survived: model decides how, code decides what (v2)

**Series:** Enterprise agents are hard (8 of 10)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

We rebuilt our agent architecture three times.

Two versions didn't survive production. One did.

**Attempt 1: deterministic routing.** Intent lists. Fixed answers per intent. Templates. It demos beautifully and dies on the eleventh phrasing of the first question. You end up rebuilding a worse language model out of if-statements.

**Attempt 2: screen-by-screen fixes.** Each surface computed its own figures. One average showed four different values in one walk: 3.5, 4.3, 3.8, 4.1. The whole build had to be reworked.

In an agent product, a number that disagrees with itself is worse than no number. So: one pipeline, one function per figure, every surface reads the same source.

**Attempt 3, the survivor: pure agentic, hard shell.** The model decides how: which tools, what order, what wording. Code decides what's allowed.

→ Tenant isolation at the tool layer. The model physically cannot read another customer's rows, whatever the prompt says.
→ Writes only via proposal plus an explicit user yes.
→ Numbers only from tool results, enforced by an exit guard on the finished answer.
→ Ranking from one ranking function, never re-ranked by the model's mood.
→ A per-turn cost cap, in code.

The field landed in the same place. Anthropic's "Building Effective Agents" makes the same cut: workflows where the path is known, agents where it isn't, and the agent's authority bounded by tools rather than instructions. ReAct (Yao et al., 2022) established the reason, act, observe loop. What it didn't say: in enterprise, the loop needs a cage.

The design question isn't how smart the agent is.

Architecture exists to answer a harder one, so I'll put it to you:

What is the worst sentence your system can emit, and what stops it?

Refs: anthropic.com/engineering/building-effective-agents · ReAct, arxiv.org/abs/2210.03629

#AIArchitecture #AIAgents #EnterpriseAI
