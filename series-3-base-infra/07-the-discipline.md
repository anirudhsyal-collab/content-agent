# Post 7 · Agent engineering is an engineering discipline. Treat it like one.

**Series:** Base infra for enterprise agents (7 of 7) — series close
**Format:** Text
**Flagship:** YES — capstone

---

Closing this series where it started: the demo shows three boxes; production needs ten. Here's the whole discipline on one screen.

**The model decides how. Code decides what's allowed.** Tenant walls, write approvals, spend caps, output guards — at the tool layer, as types and entry checks and failing tests. A rule held by a prompt is a suggestion.

**One door for every call** (gateway, allowed lists enforced at the call site) · **a ledger read from call records** · **caps checked before the send** · **an answer cache tested from its real caller, with $0 replay** · **free checks before paid runs.**

**Written expectations, mechanical graders, regression against the last ship.** Reliability is pass^k, not pass. And the grader is part of the system under test.

**Exit guards on every answer:** grounded figures, bound referents, bound units, nothing cut on the way out. Numbers are the product.

**Supervision from outside:** watchdogs as separate services, progress not existence, silence and zero-successes as alarms.

**Release identity:** exact commit, exact artifact, exact model, settings proven live. Judged on the screen the user gets, signed in, every button to its outcome.

**Every guard has a planted failing case the gate runs.** A guard you've never seen catch anything is decor.

None of this is novel. It's budgets, audit, verification, supervision, release management — the things every engineering field builds around autonomous systems. What's novel is a generation of builders being told they can skip it because the model is smart.

The model being smart is why you can't skip it. Capability without discipline doesn't give you an enterprise agent. It gives you an incident with excellent communication skills.

Both series indexed on my profile: the failures (what broke) and this one (what we built). Series three — agentic commerce — covers where it's all heading.

References: anthropic.com/engineering/building-effective-agents · arxiv.org/abs/2503.13657 · arxiv.org/abs/2406.12045

#AIAgents #EnterpriseAI #AIEngineering
