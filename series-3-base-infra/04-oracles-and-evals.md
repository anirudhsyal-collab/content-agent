# Post 4 · Oracles: who grades the agent, and who grades the grader

**Series:** Base infra for enterprise agents (4 of 7)
**Format:** Text

---

An agent without an automated grader improves by anecdote. Someone notices a bad answer, someone fixes it, nobody knows what else changed. That's not engineering; that's whack-a-mole with a billing meter.

The infrastructure answer is an **oracle**: for each eval question, a written expectation first, then a grader that scores the agent's stream against it mechanically. Ours checks things like: does the lead sentence state the total; is every figure grounded in a tool result; did the expected read actually run, complete, with a result id; is the brand context bound.

What production taught us about oracles:

**The grader is part of the system under test.** Our oracle once read only the text segments of the answer stream and skipped the value segments — it literally graded "Shillong has  branches", number missing, and failed a correct answer. Another tool renumbered figures during replay and produced an "impossible count" alarm for a non-bug; a hotfix shipped for a defect that didn't exist. Rule since: check the measuring tool before naming a cause. Every oracle fix is proven red-first against the real saved stream.

**Strict oracles beat charitable ones.** Ours failed an answer for saying "within a metre" — which is how we discovered the pins were 61 metres apart. A grader that grades vibes passes exactly the answers that hurt you.

**Score the regression, not the run.** Every served build replays the stored conversations and must score no worse than the last ship. One green run means little — τ-bench's pass^k result (agents under 25% consistency at k=8 in retail tasks) is the single most under-priced finding in agent engineering.

**Keep every stream.** The raw receipts are where defects live, and they're what makes $0 replay possible.

Your eval suite is the only part of the system that compounds. Everything else depreciates.

Reference: τ-bench — arxiv.org/abs/2406.12045

#AIEvals #AIAgents #AIEngineering
