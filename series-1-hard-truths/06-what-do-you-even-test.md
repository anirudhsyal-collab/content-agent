# Post 6 · Testing agents: what do you even test?

**Series:** Enterprise agents are hard (6 of 10)
**Format:** Text + 3s video (video-5-a-shot-is-not-a-walk.mp4)

---

Our full test suite didn't run for 25 days, and we found out on go-live night.

Every gate had been running a chosen subset — 93 to 122 files out of ~2,650 — each labelled "Full gate GREEN". Hundreds of reds piled up unseen until the night we had to ship. The fix wasn't discipline; it was code: a gate's "full" is now checked by count against the full list, and a release is refused when no full run exists on its exact commit.

Testing an agent product needs layers that normal software doesn't:

**1. The brain.** Replay stored conversations against the new build and score them — never worse than the last ship. One green run means nothing: τ-bench showed agents passing once and failing 6 of 8 retries on the same task. Reliability is pass^k, not pass.

**2. The contract.** Three parties must agree: what the UX needs, what the agent sends, what the front end draws. We test the three-way contract itself — most "agent bugs" we chased were actually one side of this triangle drifting.

**3. The screen.** A screenshot is not a test. We shipped a viewer where every filter was dead — the filter set `hidden` on each row, a CSS `display:grid` overrode it, and six DONEs passed on screenshots that never clicked a filter. Now: a script walks every control in a real browser at desktop and phone widths and checks what each click actually did.

**4. The outcome.** Unit tests told us a connect button worked. Production had zero successful connections, ever — the button led to another page. After every deploy, a signed-in walk now proves each primary button reaches its outcome.

The theme: agents are judged end to end, from the user's chair. Everything short of that is a proxy, and proxies are what passed while our product was broken.

Reference: τ-bench — arxiv.org/abs/2406.12045

#AIAgents #SoftwareTesting #AIEngineering
