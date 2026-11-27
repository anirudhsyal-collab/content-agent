# Post 10 · What $1.44 of paid agent runs bought us

**Series:** Enterprise agents are hard (10 of 10) — series close
**Format:** Text
**Flagship:** YES — series capstone

---

Four paid production-proof runs. $1.44 total. Every single one failed its verdict. It was the best $1.44 we ever spent.

Because each failure, read properly, was a structural defect we would otherwise have met in front of a customer:

**Run 1 refused to fire** — our cost estimator miscounted the worst case and tripped its own cap. Fix: the estimator now accounts for every byte the request shape adds, proven red-first against the real request bodies.

**Run 2 refused the same way for a different byte.** Fix: same discipline, second blind spot closed. (An estimate is an estimate. We withdrew the claim that it was a proven bound — honesty in internal claims is a guard too.)

**Run 3 answered — and invented a precision.** "Within a metre" on pins 61 metres apart. Fix: exit guards that drop any quantitative sentence no tool result vouches for — referent, unit, and pair identity all bound.

**Run 4 answered cleanly** — and the remaining failures were in the grader itself, which skipped the value segments of the stream. The measuring tool joined the system under test.

The meta-lessons:

1. A failed run you convert into a structural fix is cheaper than a passed run you learned nothing from.
2. Never retry a paid run to "see if it passes this time." Same inputs, same system — a retry only buys variance. Fix, then re-release deliberately.
3. Keep every receipt: request, stream, spend, identity. The raw files are where the real defects live.
4. Cold cache vs warm cache was a 70x cost difference on identical questions. Economics is architecture.

Ten posts ago I said building enterprise-grade agents is not easy. This series was the evidence. The next series goes constructive: the base infrastructure that makes agents an engineering discipline — gateway, ledger, cache, oracles, guards, watchdogs.

If one post in this series saved you one incident, say which one. I'm collecting the failure modes nobody writes down.

#AIAgents #EnterpriseAI #AIEngineering
