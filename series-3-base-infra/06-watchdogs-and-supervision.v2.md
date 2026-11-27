# Post 6 · Watchdogs: agents need supervision that lives outside them (v2)

**Series:** Base infra for enterprise agents (6 of 7)
**Format:** Text + 13s video (videos/mp4-v2/video-4-silence-is-an-alarm.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise

---

Agents are employees who never complain.
Ours sat idle for five hours the night before a demo.

Nothing crashed. Nothing errored. The orchestrator meant to notice had stopped too, and the watch lived inside it.

The general form: a supervisor inside the thing it supervises dies with it. So supervision is its own infrastructure. Five rules, each paid for:

1. **The watchdog is a separate process.** On a supervised service under the OS service manager, with its own heartbeat. When it goes quiet, that's an alarm too. We still got burned once: the laptop it ran on went to sleep and took every watcher with it. Anything the product promises runs as a service with an alert. Never on a laptop lid.

2. **Watch for progress.** "Is something running?" is the wrong question. A process check once matched itself and reported health for 6.5 hours of nothing. Ask "has anything moved?": newest output row, last event timestamp, work completed.

3. **Silence is an alarm.** From outside, a stuck agent looks exactly like a thinking agent. N minutes without an event is an incident.

4. **Zero successes is an alarm.** A tool that returns nothing for everyone is down, whatever its status code says. Ours was down ten days. Every test was green. The tests checked our code.

5. **Alerts get end-to-end tests.** Our sender-machine alert never fired: the alert address was set under one name and read under another. A dead alert is worse than none. It buys false confidence.

Supervision has to be built for workers who fail silently and smile.

What watches your watcher?

#AIAgents #SRE #PlatformEngineering
