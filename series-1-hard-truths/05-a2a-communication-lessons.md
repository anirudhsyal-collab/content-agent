# Post 5 · What we learned running agents that talk to agents

**Series:** Enterprise agents are hard (5 of 10)
**Format:** Text + 3s video (video-4-silence-is-an-alarm.mp4)
**Flagship:** YES

---

We run a multi-agent build: one orchestrator, several builder agents, an independent reviewer. Here is what agent-to-agent communication taught us, in numbers:

**1 order in 22 was never acknowledged.** Out of 3,704 orders between agents, 170 simply vanished — queued, eaten by a dialog, written to the wrong channel. On one critical morning, 9 orders went unacknowledged in two hours. If your protocol can't tell "queued" from "read", you don't have a protocol.

**Every agent sat idle for 5 hours the night before a demo.** The watchdog lived inside the orchestrator — and the orchestrator had stopped. Nobody watches the watcher when the watcher is inside the thing it watches.

**Two message files, and agents read one.** A hotfix "server is up" message sat unread for 11 minutes. One inbox per agent. One. Not two buses "for redundancy" — redundancy in channels is how messages die.

**An order that ends "reply with one line" produces a reply, not work.** All 7 agents replied with a plan and went idle for an hour. An order names the output and says go.

**A safety finding sat in an agent's private notes for 6 hours** before it reached the lead. Notes are not a channel.

The pattern under all of it: in a human org these are solved problems — ack receipts, escalation, a single source of truth, supervision from outside the team. Multi-agent systems re-derive every one of these failures from scratch, at machine speed. The Berkeley MAST taxonomy calls this out precisely: inter-agent misalignment and weak verification dominate, and the fix is organizational design, not a better model.

Our rules now: every order through one tool that logs ORDER and waits for ACK, else resends. Silence is an alarm, watched from outside any agent session. One owner per file, one writer per shared file.

You are not building a chatbot army. You are designing an organization. Design it like one.

Reference: "Why Do Multi-Agent LLM Systems Fail?" — arxiv.org/abs/2503.13657

#MultiAgent #AIAgents #AIEngineering
