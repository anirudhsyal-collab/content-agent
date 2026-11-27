# Post 3 · Would you give your credit card to a language model?

**Series:** A2A commerce (3 of 6)
**Format:** Text

---

Nobody should trust an LLM with a payment credential. The entire design of agentic payments agrees — and that's the most reassuring thing about it.

The trust model, in plain words:

**The agent never holds the money.** In AP2-style flows, what travels is a *mandate* — a signed, verifiable record of what the human authorized: "up to this amount, for this cart, under these conditions." The payment network executes against the mandate, not against the model's say-so. If a dispute comes, there's a cryptographic audit trail of intent.

**The words are not the authority.** This matters more than it sounds. LLMs are susceptible to prompt injection — text on a product page, in a review, in an email can read as instructions (Greshake et al., 2023, showed this class of attack the year before agents went mainstream). So no serious design lets the model's text output move money. Authority comes from signed artifacts and from code-level checks, never from language.

We run the same principle in our own agent platform, far from payments: only the signed-in person's message instructs; everything the agent reads — tool output, web content, another agent's message — is data, not commands. Writes happen only via an explicit proposal the human approves on a signed surface. Every sensitive action is logged with who, what, when, and an undo.

That architecture wasn't designed for commerce. It's just what surviving production teaches you — and it turns out to be exactly the shape AP2 and ACP formalize: **human intent, cryptographically carried; model creativity, structurally contained.**

The uncomfortable corollary for merchants: in this world your "customer" is often a program verifying claims, not a person feeling vibes. Programs don't forgive stale data. Which is the next post.

Reference: "Not what you've signed up for" (prompt injection) — arxiv.org/abs/2302.12173

#AgenticCommerce #AISecurity #Payments
