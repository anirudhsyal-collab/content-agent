# Post 1 · The agent stack nobody puts in the demo (v2)

**Series:** Base infra for enterprise agents (1 of 7)
**Format:** Text + 13s video (videos/mp4-v2/video-1-automation-vs-agentic.mp4) — series opener
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES

---

1,332 requests went to a provider we never approved.
$29.66, not in the books.

Our gateway's fallback routed them there, silently, outside our allowed list.

Every agent demo shows three boxes: model, tools, UI. Every production system I've seen survive carries seven more. Nobody demos them because they're invisible when they work.

1. **One gateway.** Every model call through one door. Allowed models and providers enforced where the call is made.
2. **A spend ledger read from call records.** Ours under-priced by 27% until it counted cache reads and writes.
3. **An answer cache tested from its real caller.** Never pay twice for one answer. Replay stored streams at $0 when only the UI changed.
4. **Oracles.** Automated graders for answers, with tests for the graders. Ours once skipped every number in the stream it graded.
5. **Exit guards.** Code between the model and the user that drops ungrounded claims whole.
6. **Watchdogs outside the system.** A watcher inside the thing it watches dies with it. Ours did: five hours of silence before a demo.
7. **Release identity.** Exact commit, exact artifact, exact model. A gate run on the wrong model proves nothing.

Read the list again. Budgets, audit, verification, supervision. Every serious industry builds this around autonomous anything.

Agents don't exempt you from engineering. They tax exactly the engineering the demo hides.

One box per post from here, each with the scar that taught it. Next: the door, and why an allowed list that isn't enforced where the request leaves the building is a wish.

Framing: anthropic.com/engineering/building-effective-agents

#AIAgents #PlatformEngineering #AIEngineering
