# Post 6 · Watchdogs: agents need supervision that lives outside them

**Series:** Base infra for enterprise agents (6 of 7)
**Format:** Text + 3s video (video-4-silence-is-an-alarm.mp4 reusable)

---

The night before a demo, every agent in our build sat idle for five hours. Nothing crashed. Nothing errored. The orchestrator that was supposed to notice had itself stopped — and the watch lived inside it.

That failure has a general form, and every agent platform hits it: **a supervisor inside the thing it supervises dies with it.** So the supervision layer is its own infrastructure:

**The watchdog is a separate process, on a supervised service, with its own heartbeat.** Not a loop inside your agent. Ours runs under the OS service manager; when *it* goes quiet, that's an alarm too. (We still got burned once: the laptop it ran on went to sleep and took every watcher with it. Anything the product promises runs as a service with an alert — never on a laptop lid.)

**Watch for progress, not existence.** Our early checks asked "is something running?" — and a process check once matched *itself* and reported health for 6.5 hours of nothing. The right question is "has anything moved?": newest output row, last event timestamp, work completed.

**Silence is an alarm.** Agents fail quietly by nature — a stuck agent looks exactly like a thinking agent from outside. We treat N minutes without an event as an incident, not a curiosity.

**Zero successes is an alarm** — the positive-space twin. A tool that returns nothing for everyone is down, whatever its status code says. Ours was down ten days once; every test was green. The tests checked our code.

**Alerts get end-to-end tests too.** Our sender-machine alert never fired because the alert address was set under one name and read under another. A dead alert is worse than none — it buys false confidence.

Agents are employees who never complain. Supervision has to be built for workers who fail silently and smile.

#AIAgents #SRE #PlatformEngineering
