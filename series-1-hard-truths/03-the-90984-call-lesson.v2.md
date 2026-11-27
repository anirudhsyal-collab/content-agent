# Post 3 · One lowercase letter, 90,984 dead calls (v2)

**Series:** Enterprise agents are hard (3 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-3-dead-reads.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES

---

A vendor API refused 90,984 of 90,984 calls.

Ten days. One parameter was lower-case where the vendor wanted camelCase.

Every test passed the whole time. Every test checked our own code.

Then it got worse. The failed read retried per item. That hammered the shared quota with rate-limit errors, so the broken integration dragged the healthy ones down too.

Nobody noticed for ten days. Success was assumed. Nobody measured it.

Automation fails loudly. Agents fail politely.

An agent calls many tools, and it will happily narrate around a dead one. It fills the silence with fluent text. Your monitoring has to be louder than your model is polite.

Three rules we now hold as code:

1. **Outside calls are proven against the vendor's real answer.** A recorded real success is the fixture. Your mock agrees with your assumptions. Only the vendor's actual response agrees with the vendor.
2. **Zero successes is an alarm.** An alarm that wakes someone. A log line doesn't count. A read that returns nothing for every caller is a dead read, whatever the tests say.
3. **Retry once per run, never per item.** A systematic failure retried per item is a self-inflicted outage.

And a fourth, learned separately: slow is not failed. A vendor taking 17–49 seconds against our 20-second timer got labelled "broken" on a first demo. The integration was fine. The timer was the defect.

No real-response fixtures? No zero-success alarm?

Then you don't have an agent platform. You have a demo with a countdown timer you can't see.

#AIAgents #PlatformEngineering #AIEngineering
