# Post 2 · How evals quietly burn money

**Series:** Enterprise agents are hard (2 of 10)
**Format:** Text + 3s video (video-2-money-burn.mp4)
**Flagship:** YES

---

We burned $276 in 4 days on agent evals. $112 of it went on three scorecards that all returned the same score.

Here is how it happens to careful people:

1. You run paid evals while the code is still moving. Every fix triggers a full re-run. The model re-reads the same context every time.
2. You build an answer cache to stop paying twice for the same question. You test it with a hand-made request. The real caller sends one extra field, so the cache never matches. After a night of repeat questions it holds 3 entries. A test even asserted the silent pass-through as correct.
3. Your spend ledger under-prices calls by 27% because it doesn't count cache reads and writes. Your $32 daily cap is a sentence in a document. True spend: $42, then $61 the same evening.

A cap that lives in a doc is not a cap. A cache that was never tested from its real caller is not a cache.

What we run now:

- Per-call, per-run, and total budget caps enforced in code, checked before the request is sent — the run refuses to fire if the worst case breaches the cap.
- Spend read from the provider's call records, never a hand tally.
- Free checks first: no paid run is allowed to discover what a free static check already names.
- Cache-first dispatch: a paid run must state, in writing, why the stored answers can't settle the question. If the UI broke, replay the stored stream at $0. Pay again only when the brain itself must change.

Result: our last four production-grade proof runs cost $1.44 total. Each one converted a failure into a structural fix. That is what an eval dollar should buy.

And measure reliability, not luck: τ-bench (Yao et al., 2024) showed top agents passing a task once but failing pass^8 — under 25% consistency in retail tasks. One green run proves almost nothing.

Reference: τ-bench — arxiv.org/abs/2406.12045

#AIAgents #LLMOps #AIEngineering
