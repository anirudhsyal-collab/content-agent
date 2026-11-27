# Post 3 · The ledger and the cache: agent economics as code (v2)

**Series:** Base infra for enterprise agents (3 of 7)
**Format:** Text + 13s video (videos/mp4-v2/video-2-money-burn.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise

---

A $61 day. Against a $32 cap.

"We'll monitor spend" is what people say right before that day. We've had it.

Same question, same answer, two prices from our production agent:

Cold cache: $0.27–0.58
Warm cache: $0.008

A 70x spread, decided entirely by infrastructure the user never sees. At enterprise question volumes, your cache architecture is your gross margin.

What we now hold as code:

**1. The ledger reads call records.** No estimates. Every provider bill reconciles against it. Ours once under-counted by 27%: it ignored cache reads and writes, which the provider bills. An optimistic ledger is worse than none. It tells you you're fine while you're not.

**2. Caps are checked before the send.** Per call, per run, per day. The dispatcher computes the worst case: every byte of the request, including the bytes your response-format schema adds. We missed those twice. Both misses are now red-first regression tests. If the cap could break, it refuses to fire.

**3. Never pay twice for one answer.** One runner. An answer cache keyed exactly as the real caller keys it. And replay, the part most teams skip: when a UI contract breaks, replay the stored stream at $0 instead of re-running the model. It's a dispatch gate. A paid run must state in writing why the stored answers can't settle the question, or it refuses to fire.

**4. Free checks run first.** No paid run may discover what a static check already names. Obvious. It cost us about $276 in 4 days to learn.

With agents, cost is a correctness property. A system that can silently 70x its own unit economics is broken in a way users will never report.

#LLMOps #AIEngineering #AIAgents
