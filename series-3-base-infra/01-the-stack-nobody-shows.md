# Post 1 · The agent stack nobody puts in the demo

**Series:** Base infra for enterprise agents (1 of 7)
**Format:** Text + 3s video (video-1 reusable) — series opener
**Flagship:** YES

---

Every agent demo shows the same three boxes: model, tools, UI.

Every agent *production system* I've seen survive has seven more boxes nobody demos, because they're invisible when they work:

1. **One gateway.** Every model call goes through one door — allowed models, allowed providers, enforced where the call is made. We learned this after a gateway fallback silently routed 1,332 requests to a provider off our allowed list. $29.66, not in the books.

2. **A spend ledger read from call records.** Not a hand tally. Ours under-priced by 27% until it counted cache reads and writes.

3. **An answer cache tested from its real caller.** Never pay twice for one answer. Replay stored streams at $0 when only the UI changed.

4. **Oracles — automated graders for answers.** And tests for the oracles, because ours once skipped every number in the stream it graded.

5. **Exit guards on the answer.** Code between the model and the user that drops ungrounded claims whole.

6. **Watchdogs outside the system.** A watcher inside the thing it watches dies with it. Ours did — five hours of silence before a demo.

7. **Release identity.** Exact commit, exact artifact, exact model. A gate run on the wrong model proves nothing.

Notice what this list is: it's the boring, load-bearing infrastructure every serious industry builds around autonomous anything — budgets, audit, verification, supervision. Agents don't exempt you from engineering. They are a tax on exactly the engineering the demo hides.

This series walks the seven boxes, one per post, with the production scars that taught each one.

Reference for the framing: Anthropic's "Building Effective Agents" — anthropic.com/engineering/building-effective-agents

#AIAgents #PlatformEngineering #AIEngineering
