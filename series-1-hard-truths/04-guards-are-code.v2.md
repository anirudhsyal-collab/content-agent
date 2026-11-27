# Post 4 · A rule your agent is "told to follow" is not a rule (v2)

**Series:** Enterprise agents are hard (4 of 10)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

The most expensive sentence in agent engineering:

"The model is instructed not to do that."

We tried rules as prompt text. It bought us this.

A tenant-isolation rule held by a prompt broke exactly where the model chose its wording from tool output.

A guard "enforced" in a skill file was skipped by a diagnostic path that never loaded the skill.

An allowed-models list was checked on one path. The gateway's own fallback quietly reached a provider outside the list. 1,332 requests. $29.66. Not in the books.

So we rebuilt around one line: the model decides how, code decides what's allowed.

The model picks the approach, the wording, the order of steps. That's its job. What it may touch, spend, write, or say to whom lives at the tool layer: types, entry checks, import bans, failing tests. The model can't talk its way past a function signature.

A guard isn't real until you've proven the gate can catch it.

One night we found five gate holes. A comment-stripper hiding banned imports. A non-recursive test list silently skipping 17 guards. A hold flag that didn't hold. Each guard was added in good faith. None had a planted bad case proving the gate actually ran it.

A smoke detector you've never held smoke under is a decoration.

So every guard gets a planted failing case. Every guard is tested from its real caller, with the real body: a guard tested with a hand-made request guards the hand-made request. And every guard fails closed. Can't decide? No.

Berkeley's multi-agent failure study found "no or incomplete verification" among the most common failure classes. Verification is a design layer, not a review step.

Prompts are UX. Code is policy. Anyone selling you the first as the second is selling you an incident.

Ref: arxiv.org/abs/2503.13657

#AIAgents #AIEngineering #EnterpriseAI
