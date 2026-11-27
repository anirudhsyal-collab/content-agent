# Post 3 · The ledger and the cache: agent economics as code

**Series:** Base infra for enterprise agents (3 of 7)
**Format:** Text + 3s video (video-2-money-burn.mp4 reusable)

---

Two numbers from our production agent, same question, same answer:

- Cold cache: $0.27–0.58
- Warm cache: $0.008

A 70x spread, decided entirely by infrastructure the user never sees. At enterprise question volumes, your cache architecture *is* your gross margin.

What we hold as code:

**The ledger reads call records, never estimates.** Every provider bill reconciles against it. Ours once under-counted by 27% — it ignored cache reads and writes, which the provider bills. An optimistic ledger is worse than none; it tells you you're fine while you're not.

**Caps are checked before the send.** Per call, per run, per day. The dispatcher computes the worst case — every byte of the request, including the bytes your response-format schema adds (we missed those twice; both misses are now red-first regression tests) — and refuses to fire if the cap could break. "We'll monitor spend" is what people say before the $61 day against the $32 cap. We've had that day.

**Never pay twice for one answer.** One runner, an answer cache keyed exactly as the real caller keys it, and — the part most teams skip — *replay*. When a UI contract breaks, you don't re-run the model to see the answer again; you replay the stored stream at $0. We made this a dispatch gate: a paid run must state in writing why the stored answers can't settle the question, or it refuses to fire.

**Free checks run first.** No paid run may discover what a static check already names. Sounds obvious; cost us about $276 in 4 days to learn.

The deeper point: with agents, cost is not an ops metric bolted on later. Cost is a correctness property — a system that can silently 70x its own unit economics is broken in a way users will never report.

#LLMOps #AIEngineering #AIAgents
