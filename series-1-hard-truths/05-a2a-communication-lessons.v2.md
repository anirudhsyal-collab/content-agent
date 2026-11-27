# Post 5 · What we learned running agents that talk to agents (v2)

**Series:** Enterprise agents are hard (5 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-4-silence-is-an-alarm.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES

---

1 order in 22 between our agents was never acknowledged.

3,704 orders. 170 simply vanished. Queued, eaten by a dialog, written to the wrong channel.

We run a multi-agent build: one orchestrator, several builder agents, an independent reviewer. They talk all day. This is what the talking cost.

**The critical morning.** 9 orders went unacknowledged in two hours. If your protocol can't tell "queued" from "read", you don't have a protocol.

**The night before a demo.** Every agent sat idle for 5 hours. The watchdog lived inside the orchestrator, and the orchestrator had stopped. Nobody watches the watcher when the watcher is inside the thing it watches.

**The second inbox.** Two message files. Agents read one. A hotfix "server is up" message sat unread for 11 minutes. Redundancy in channels is how messages die.

**The polite order.** It ended "reply with one line". All 7 agents replied with a plan and went idle for an hour. An order names the output and says go.

**The private note.** A safety finding sat in an agent's notes for 6 hours before it reached the lead. Notes are not a channel.

In a human org, every one of these is solved: ack receipts, escalation, one source of truth, supervision from outside the team. Multi-agent systems re-derive each failure from scratch, at machine speed. Berkeley's MAST taxonomy puts it precisely: inter-agent misalignment and weak verification dominate, and the fix is organizational design.

Our rules now:
Every order goes through one tool that logs ORDER and waits for ACK, else resends.
Silence is an alarm, watched from outside any agent session.
One inbox per agent. One owner per file. One writer per shared file.

You are not building a chatbot army. You are designing an organization. Design it like one.

Ref: arxiv.org/abs/2503.13657

#MultiAgent #AIAgents #AIEngineering
