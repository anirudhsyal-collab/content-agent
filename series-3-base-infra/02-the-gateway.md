# Post 2 · One door for every model call

**Series:** Base infra for enterprise agents (2 of 7)
**Format:** Text

---

The first piece of agent infrastructure worth building isn't a vector database. It's a door.

Every model call in your system should pass through exactly one gateway, and that gateway should be the place — the only place — where these questions are answered:

**Which models are allowed?** Enforced at the call site, not in a config the call site might not read. Our expensive lesson: the allowed-list was checked on one path, and the gateway's own *fallback* feature quietly reached a provider outside the list. 1,332 real customer turns ran on a model we never approved. The rule since: an allowed list that isn't enforced where the request leaves the building is a wish.

**Which key?** Keys live in one named map per machine, never in code, never printed, never searched for. Probe each key before a run — a key that died mid-run once gave us 15 minutes of failing turns before anyone named the cause.

**What does it cost?** The gateway is where per-call and per-run caps live, checked *before* the request is sent, against the worst case. A cap checked after the spend is a report, not a cap.

**What happened?** Every call logged with its model, tokens in and out, cache hits, latency, and the run that owns it. This log is your ledger's source of truth and your incident team's first stop.

One more property that pays for everything: **one door means one choke point for policy.** New compliance rule? One place. Model deprecation? One place. Vendor incident? One switch.

Teams resist the gateway because direct SDK calls are faster to write. That speed is borrowed against the first incident, at interest.

#AIEngineering #LLMOps #PlatformEngineering
