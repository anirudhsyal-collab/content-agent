# Post 6 · Testing agents: what do you even test? (v2)

**Series:** Enterprise agents are hard (6 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-5-a-shot-is-not-a-walk.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise

---

Our full test suite didn't run for 25 days.

We found out on go-live night.

Every gate had run a chosen subset: 93 to 122 files out of ~2,650. Each was labelled "Full gate GREEN". Hundreds of reds piled up unseen until the night we had to ship.

Discipline didn't fix it. Code did. A gate's "full" is now checked by count against the full list, and a release is refused when no full run exists on its exact commit.

That was the plumbing. An agent product needs layers of testing that normal software doesn't.

**The brain.** Replay stored conversations against the new build and score them. Never worse than the last ship. One green run means nothing: τ-bench showed agents passing once and failing 6 of 8 retries on the same task. Reliability is pass^k, not pass.

**The contract.** Three parties must agree: what the UX needs, what the agent sends, what the front end draws. We test the three-way contract itself. Most "agent bugs" we chased were one side of that triangle drifting.

**The screen.** A screenshot is not a test. We shipped a viewer where every filter was dead. The filter set `hidden` on each row, a CSS `display:grid` overrode it, and six DONEs passed on screenshots that never clicked a filter. Now a script walks every control in a real browser at desktop and phone widths and checks what each click actually did.

**The outcome.** Unit tests said a connect button worked. Production had zero successful connections, ever. The button led to another page. After every deploy, a signed-in walk now proves each primary button reaches its outcome.

Agents are judged end to end, from the user's chair. Everything short of that is a proxy.

And proxies are what passed while our product was broken.

Ref: τ-bench, arxiv.org/abs/2406.12045

#AIAgents #SoftwareTesting #AIEngineering
