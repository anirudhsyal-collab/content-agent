# Post 3 · One lowercase letter, 90,984 dead calls

**Series:** Enterprise agents are hard (3 of 10)
**Format:** Text + 3s video (video-3-dead-reads.mp4)
**Flagship:** YES

---

A vendor API refused 90,984 of 90,984 calls over ten days. The cause: one parameter was lower-case where the vendor wanted camelCase.

Every test passed the whole time. Because every test checked our own code.

It gets worse. The failed read retried per item, which hammered the shared quota with rate-limit errors — so the broken integration also degraded the healthy ones.

Nobody noticed for ten days because success was assumed, not measured.

Three rules we now hold as code, not as advice:

1. **Outside calls are proven against the vendor's real answer.** A recorded real success is the fixture. Your mock agrees with your assumptions; only the vendor's actual response agrees with the vendor.
2. **Zero successes is an alarm.** Not a log line — an alarm that wakes someone. A read that returns nothing for every caller is a dead read, whatever the tests say.
3. **Retry once per run, never per item.** A systematic failure retried per item is a self-inflicted outage.

And one more, learned separately: slow is not failed. A vendor taking 17–49 seconds against our 20-second timer got labelled "broken" on a first demo. The integration was fine; the timer was the defect.

Agents multiply this problem. An agent calls many tools, and the agent will happily narrate around a dead tool — it fills the silence with fluent text. Automation fails loudly; agents fail politely. Your monitoring has to be louder than your model is polite.

If your agent's tools aren't proven against real vendor responses, with zero-success alarms, you don't have an agent platform. You have a demo with a countdown timer you can't see.

#AIAgents #PlatformEngineering #AIEngineering
