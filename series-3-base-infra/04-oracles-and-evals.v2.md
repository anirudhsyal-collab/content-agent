# Post 4 · Oracles: who grades the agent, and who grades the grader (v2)

**Series:** Base infra for enterprise agents (4 of 7)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

Our grader failed a correct answer.
It had read: "Shillong has  branches."

The oracle read only the text segments of the answer stream and skipped the value segments. The agent was right. The grader was blind.

Second scar: another tool renumbered figures during replay and raised an "impossible count" alarm. A hotfix shipped for a defect that didn't exist.

An agent without an automated grader improves by anecdote. Someone spots a bad answer, someone fixes it, nobody knows what else changed. Whack-a-mole with a billing meter.

The fix is an oracle. For each eval question: a written expectation first, then a grader that scores the stream against it mechanically. Ours asks:

· Does the lead sentence state the total?
· Is every figure grounded in a tool result?
· Did the expected read run, complete, with a result id?
· Is the brand context bound?

What production taught us:

**The grader is part of the system under test.** Check the measuring tool before naming a cause. Every oracle fix is proven red-first against the real saved stream.

**Strict beats charitable.** Ours failed an answer for saying "within a metre". That's how we found the pins were 61 metres apart. A grader that grades vibes passes exactly the answers that hurt you.

**Score the regression.** Every served build replays the stored conversations and must score no worse than the last ship. One green run means little. τ-bench's pass^k result (agents under 25% consistency at k=8 in retail tasks) is the most under-priced finding in agent engineering.

**Keep every stream.** Raw receipts are where defects live, and they make $0 replay possible.

Your eval suite is the only part of the system that compounds. Everything else depreciates.

Reference: τ-bench, arxiv.org/abs/2406.12045

#AIEvals #AIAgents #AIEngineering
