# Post 1 · The thesis — automation is not agentic (v2)

**Series:** Enterprise agents are hard (1 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-1-automation-vs-agentic.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES — publish first

---

"Building enterprise agents is easy now."

It isn't. That sentence mistakes automation for agency.

Automation repeats. One path, tested once, trusted for a year. When it breaks, it breaks loudly and in one place.

An agent decides. On every turn it reads your data, picks its own path, spends money per decision and writes the answer in its own words.

Each of those is a way to fail that automation never had:

→ Right data, wrong words. It fetched the true figure and described it wrongly.
→ It passes 100 tests and fails the 101st phrasing of the same question.
→ $0.008 on a warm cache. 70× that on a cold one. Same question, same answer.
→ Fluent, confident, wrong. Sounding sure is not the same as being right.

We run an agent platform on retail data for thousands of stores. Real money, and real customers reading the answers. Getting from "the demo wows" to "an enterprise can trust it" took months.

The model was rarely the problem. The system around it was.

Berkeley's study of multi-agent systems found the same: failure rates of 41–87% on leading open-source systems, mostly from system design rather than the model (Cemri et al., 2025).

So here is the series. Every week: one thing that broke in production, what it cost, and the code we wrote so it can't happen again.

Next week: $276 burned in 4 days on evals. $112 of it bought three scorecards that all gave the same score.

Paper: arxiv.org/abs/2503.13657

#AIAgents #EnterpriseAI #AgenticAI
