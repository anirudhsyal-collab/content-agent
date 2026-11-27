# Post 4 · A rule your agent is "told to follow" is not a rule

**Series:** Enterprise agents are hard (4 of 10)
**Format:** Text

---

The most expensive sentence in agent engineering: "The model is instructed not to do that."

We tried running rules as prompt text. Here is what that bought us:

- A tenant-isolation rule held by a prompt broke exactly where the model chose its wording from tool output.
- A guard "enforced" in a skill file was skipped by a diagnostic path that never loaded the skill.
- An allowed-models list was checked on one path — and the gateway's own fallback quietly reached a provider outside the list. 1,332 requests, $29.66, not in the books.

The principle we rebuilt around: **the model decides how, code decides what's allowed.**

- The model picks the approach, the wording, the order of steps. That's its job.
- What it may touch, spend, write, or say to whom — those live at the tool layer, as types, entry checks, import bans, and failing tests. The model can't talk its way past a function signature.

And a guard isn't real until you've proven the gate can catch it:

**Every guard gets a planted failing case.** We once found five gate holes in one night — a comment-stripper hiding banned imports, a non-recursive test list silently skipping 17 guards, a hold flag that didn't hold. Each guard was added in good faith. None had a planted bad case proving the gate actually ran it. A smoke detector you've never held smoke under is a decoration.

**Test the guard from its real caller, with the real body.** A guard tested with a hand-made request guards the hand-made request.

**Fail closed.** When the guard can't decide, the answer is no.

The Berkeley multi-agent failure study found "no or incomplete verification" among the most common failure classes — verification is a design layer, not a review step.

Prompts are UX. Code is policy. Anyone selling you the first as the second is selling you an incident.

Reference: arxiv.org/abs/2503.13657

#AIAgents #AIEngineering #EnterpriseAI
