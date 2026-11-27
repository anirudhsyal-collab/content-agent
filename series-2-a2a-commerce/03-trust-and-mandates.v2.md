# Post 3 · Would you give your credit card to a language model? (v2)

**Series:** A2A commerce (3 of 6)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

Would you give your credit card to a language model?

Nobody should. Agentic payments are built on that exact assumption, and that is the reassuring part.

Two rules carry the whole trust model.

**1. The agent never holds the money.**
In AP2-style flows, what travels is a mandate: a signed, verifiable record of what the human authorized. "Up to this amount, for this cart, under these conditions." The payment network executes against the mandate. The model's say-so moves nothing. If a dispute comes, there is a cryptographic audit trail of intent.

**2. The words carry no authority.**
LLMs can be prompt-injected. Text on a product page, in a review, in an email can read as instructions. Greshake et al. showed this class of attack in 2023, the year before agents went mainstream. So no serious design lets the model's text output move money. Authority comes from signed artifacts and code-level checks. Never from language.

We run the same rules in our own agent platform, far from payments:

→ Only the signed-in person's message instructs.
→ Everything the agent reads is data: tool output, web content, another agent's message.
→ Writes happen only through an explicit proposal the human approves on a signed surface.
→ Every sensitive action is logged: who, what, when, and an undo.

We didn't design that for commerce. Surviving production taught it to us. It turns out to be exactly the shape AP2 and ACP formalize:

**Human intent, cryptographically carried. Model creativity, structurally contained.**

Now the uncomfortable corollary for merchants. Your "customer" is often a program verifying claims, not a person feeling vibes. Programs don't forgive stale data.

That's next week.

"Not what you've signed up for" (prompt injection): arxiv.org/abs/2302.12173

#AgenticCommerce #AISecurity #Payments
