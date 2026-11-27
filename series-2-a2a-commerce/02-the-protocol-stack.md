# Post 2 · The agentic commerce stack, layer by layer

**Series:** A2A commerce (2 of 6)
**Format:** Text (good candidate for a PDF carousel — highest-engagement LinkedIn format)

---

Everyone's announcing agentic commerce protocols. Here's the map, as an engineer reads it — four layers, each with its own contenders:

**Layer 1 — Tool access: MCP.**
Model Context Protocol (Anthropic, Nov 2024). One standard way for an agent to call tools and read data. This is the layer where a merchant first becomes *legible* to agents at all. If your inventory, locations, and pricing aren't callable, you're not in the game — you're scenery.

**Layer 2 — Agent-to-agent: A2A.**
Agent2Agent (Google, April 2025, since donated to the Linux Foundation). Lets a buyer's agent discover and converse with a merchant's agent across vendors — capability cards, task lifecycles, structured messages. MCP connects an agent to tools; A2A connects it to other agents.

**Layer 3 — Authorization & payment: AP2, plus x402.**
Agent Payments Protocol (Google, Sept 2025, 60+ partners; governance moving to industry bodies). Its core idea is the **mandate**: a cryptographically signed, auditable proof of what the human authorized — intent, cart, limits. When something goes wrong, the mandate chain answers "who approved this?" x402 (Coinbase) covers machine-to-machine micropayments over plain HTTP.

**Layer 4 — Checkout: ACP and UCP.**
Agentic Commerce Protocol (OpenAI + Stripe) powers instant checkout inside the chat; the merchant stays the merchant of record. Universal Commerce Protocol (Google + Shopify, 2026) does the equivalent across Google's surfaces. Realistically, merchants will support more than one — the protocols sit at different doors.

**The layer nobody ships: the catalog itself.** Every protocol assumes the product data, the store data, the availability it transports is correct. None of them makes it correct. That unglamorous layer — verified, fresh, per-location truth — is where purchases actually succeed or fail, and it's where we've spent years.

Next post: why the mandate, not the model, is the trust primitive.

#AgenticCommerce #AIAgents #Fintech
