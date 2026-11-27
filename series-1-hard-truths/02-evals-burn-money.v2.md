# Post 2 · How evals quietly burn money (v2)

**Series:** Enterprise agents are hard (2 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-2-money-burn.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES

---

We burned $276 in 4 days on agent evals.

$112 of it bought three scorecards that all returned the same score.

Nobody was careless.

The code was still moving, so every fix fired a full paid re-run. The model re-read the same context every time.

We built an answer cache to stop paying twice, and tested it with a hand-made request. The real caller sent one extra field, so the cache never matched. After a night of repeat questions it held 3 entries. One test even asserted the silent pass-through as correct.

The spend ledger under-priced calls by 27%. It didn't count cache reads and writes. Our $32 daily cap was a sentence in a document. True spend: $42, then $61 the same evening.

A cap that lives in a doc is not a cap. A cache never tested from its real caller is not a cache.

What runs now:

→ Per-call, per-run and total budget caps, enforced in code before the request is sent. If the worst case breaches the cap, the run refuses to fire.
→ Spend read from the provider's call records. Never a hand tally.
→ Free checks first. No paid run may discover what a free static check already names.
→ Cache-first dispatch. A paid run must state in writing why the stored answers can't settle the question. UI broke? Replay the stored stream at $0. Pay again only when the brain itself must change.

Our last four production-grade proof runs cost $1.44 total. Each one turned a failure into a structural fix.

And one green run proves almost nothing. τ-bench (Yao et al., 2024) showed top agents passing a task once and failing pass^8: under 25% consistency on retail tasks.

Next week: 90,984 of 90,984 calls refused. One lowercase letter.

Ref: τ-bench, arxiv.org/abs/2406.12045

#AIAgents #LLMOps #AIEngineering
