# Post 1 · The thesis — automation is not agentic

**Series:** Enterprise agents are hard (1 of 10)
**Format:** Text + 3s video (video-1-automation-vs-agentic.mp4)
**Flagship:** YES — publish first

---

"Building enterprise-grade agents is easy now."

I hear this every week. The people saying it are comparing automation to agency, and the two are not the same animal.

Automation is a script. It does one thing, the same way, every time. When it breaks, it breaks loudly and in one place. You can test it once and trust it for a year.

An agent decides. It reads your data, picks its own path, spends your money per decision, and writes its answer in its own words. Every one of those is a new failure surface that automation never had:

- It can fetch the right data and still say the wrong thing about it.
- It can pass 100 tests and fail the 101st phrasing of the same question.
- It can cost $0.008 to answer on a warm cache and 70x that on a cold one — same question, same answer.
- It can be polite, confident, fluent, and wrong.

We have been building a production agent platform for enterprise retail data — thousands of stores, real money, real customers reading the answers. The gap between "demo that wows" and "system an enterprise can trust" swallowed months.

Berkeley's taxonomy of multi-agent failures (Cemri et al., 2025) found state-of-the-art open-source agent systems failing 41–87% of the time — and most failures were system design, not model quality. That matches what we lived: the model was rarely the problem. The organization around it was.

Over the next weeks I'll write up what actually broke and what we built instead: the testing infra nobody tells you about, the eval runs that quietly burn money, the agent-to-agent communication failures, the guards that must be code.

If you are building agents past the demo stage, follow along. If you think it's easy, especially follow along.

Reference: "Why Do Multi-Agent LLM Systems Fail?" — arxiv.org/abs/2503.13657

#AIAgents #EnterpriseAI #AgenticAI
