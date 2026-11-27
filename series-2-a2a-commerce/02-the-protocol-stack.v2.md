# Post 2 · The agentic commerce stack, layer by layer (v2)

**Series:** A2A commerce (2 of 6)
**Format:** PDF carousel (7 slides below, one block per slide) + this text as the caption
**Voice:** blunt where required, technical where technical, sharp otherwise

---

Six protocols. Four layers. And the layer nobody ships.

The map, as an engineer reads it.

**Slide 1 · The map**
Tool access → Agent-to-agent → Payment → Checkout. Each layer has its own contenders. Under all four, a layer none of them covers.

**Slide 2 · Layer 1: tool access. MCP.**
Model Context Protocol (Anthropic, Nov 2024). One standard way for an agent to call tools and read data. Here a merchant first becomes legible to agents. Inventory, locations and pricing that aren't callable aren't in the game. They're scenery.

**Slide 3 · Layer 2: agent-to-agent. A2A.**
Agent2Agent (Google, April 2025, since donated to the Linux Foundation). A buyer's agent discovers and talks to a merchant's agent across vendors: capability cards, task lifecycles, structured messages. MCP connects an agent to tools. A2A connects it to other agents.

**Slide 4 · Layer 3: authorization and payment. AP2, plus x402.**
Agent Payments Protocol (Google, Sept 2025, 60+ partners; governance moving to industry bodies). The core idea is the mandate: a cryptographically signed, auditable proof of what the human authorized. Intent, cart, limits. When it goes wrong, the mandate chain answers "who approved this?" x402 (Coinbase) covers machine-to-machine micropayments over plain HTTP.

**Slide 5 · Layer 4: checkout. ACP and UCP.**
Agentic Commerce Protocol (OpenAI + Stripe): instant checkout inside the chat, and the merchant stays the merchant of record. Universal Commerce Protocol (Google + Shopify, 2026): the equivalent across Google's surfaces. Merchants will support more than one. The protocols sit at different doors.

**Slide 6 · The layer nobody ships: the catalog.**
Every protocol assumes the product, store and availability data it transports is correct. None of them makes it correct. Verified, fresh, per-location truth is where purchases succeed or fail. We've spent years there.

**Slide 7 · Next**
Would you give your credit card to a language model? The trust layer, next post.

modelcontextprotocol.io · a2a-protocol.org · cloud.google.com/blog (AP2) · docs.stripe.com/agentic-commerce/protocols (ACP, UCP)

#AgenticCommerce #AIAgents #Fintech
