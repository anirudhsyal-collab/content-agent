# Post 8 · The architecture that survived: model decides how, code decides what

**Series:** Enterprise agents are hard (8 of 10)
**Format:** Text

---

We rebuilt our agent architecture three times. Here is the version that survived production, and the two that didn't.

**Attempt 1: deterministic routing.** Intent lists, fixed answers per intent, templates. It demos beautifully and dies on the eleventh phrasing of the first question. You end up rebuilding a worse language model out of if-statements.

**Attempt 2: screen-by-screen fixes.** Each surface computed its own figures. One average showed four different values in one walk: 3.5, 4.3, 3.8, 4.1. The whole build had to be reworked. Lesson: one pipeline, one function per figure, every surface reads the same source. In an agent product, a number that disagrees with itself is worse than no number.

**Attempt 3 (survived): pure agentic, hard shell.** The model decides how — which tools, what order, what wording. Code decides what's allowed:

- Tenant isolation at the tool layer: the model physically cannot read another customer's rows, whatever the prompt says.
- Writes only via proposal + explicit user yes.
- Numbers only from tool results, enforced by an exit guard on the finished answer.
- Ranking from one ranking function, never re-ranked by the model's mood.
- A per-turn cost cap, in code.

This matches where the field landed. Anthropic's "Building Effective Agents" makes the same cut: use workflows where the path is known, agents where it isn't — and keep the agent's authority bounded by tools, not by instructions. ReAct (Yao et al., 2022) established the reason–act–observe loop; what it didn't say is that in enterprise, the loop needs a cage.

The design question is not "how smart is the agent." It's "what is the worst sentence this system can emit, and what stops it." Architecture is the answer to the second question.

References:
- anthropic.com/engineering/building-effective-agents
- ReAct — arxiv.org/abs/2210.03629

#AIArchitecture #AIAgents #EnterpriseAI
