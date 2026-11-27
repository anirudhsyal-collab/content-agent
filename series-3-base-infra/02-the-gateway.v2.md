# Post 2 · One door for every model call (v2)

**Series:** Base infra for enterprise agents (2 of 7)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

1,332 real customer turns ran on a model we never approved.

The allowed list was checked. On one path. The gateway's own fallback feature took another and quietly reached a provider outside the list.

The first piece of agent infrastructure worth building isn't a vector database. It's a door. Every model call passes through exactly one gateway, and the gateway is the only place four questions get answered.

**Which models are allowed?**
Enforced at the call site. A config the call site might not read doesn't count. An allowed list that isn't enforced where the request leaves the building is a wish.

**Which key?**
One named map per machine. Never in code, never printed, never searched for. Probe each key before a run. A key that died mid-run once gave us 15 minutes of failing turns before anyone named the cause.

**What does it cost?**
Per-call and per-run caps live here, checked before the request is sent, against the worst case. A cap checked after the spend is a report.

**What happened?**
Every call logged: model, tokens in and out, cache hits, latency, and the run that owns it. That log is your ledger's source of truth and your incident team's first stop.

The property that pays for all of it: one door is one choke point for policy.

New compliance rule: one place.
Model deprecation: one place.
Vendor incident: one switch.

Teams skip the gateway because direct SDK calls are faster to write. That speed is borrowed against the first incident. At interest.

#AIEngineering #LLMOps #PlatformEngineering
