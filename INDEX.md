# LinkedIn content pack — enterprise agents, A2A commerce, base infra

Built 25 Nov 2026. **Drafts only — Anirudh publishes himself.** Every war story is real, from our own build; all client/brand names, internal codenames, key material and SI-confidential strategy are removed or generalized. Figures are exact where they were ours to share ($1.44, 61 metres, 90,984 calls, $276/4 days, 1-in-22 orders, 25 days, 70x cache spread).

## The three series

| Series | Folder | Posts | Arc |
|---|---|---|---|
| 1 · Enterprise agents are hard | `series-1-hard-truths/` | 10 | The anti-hype case, one war story per post: automation vs agency → money burn → dead integrations → guards as code → A2A comms → testing → hallucinated precision → architecture → release identity → capstone ($1.44) |
| 2 · A2A commerce | `series-2-a2a-commerce/` | 6 | What it is → the protocol stack (MCP/A2A/AP2/ACP/UCP/x402) → trust & mandates → agents don't forgive stale data → merchant roadmap → where it goes. Thesis: protocols move data, they don't make it true; verified ground truth is our seat |
| 3 · Base infra for enterprise agents | `series-3-base-infra/` | 7 | Constructive twin of series 1: the stack nobody demos → gateway → ledger & cache → oracles → exit guards → watchdogs → the discipline (capstone) |

## Publish first (top 3)

1. **S1-01 Automation is not agentic** (+ video 1) — the thesis; everything else hangs off it.
2. **S1-07 "Within a metre." They were 61 metres apart.** (+ video 6) — the single most shareable story.
3. **S2-01 Agentic commerce explainer** (+ video 7 optional) — plants the commerce flag early; the series can then interleave.

## Publishing calendar (3 posts/week — within LinkedIn's 2026 "3–5/week, not daily" guidance)

Interleave the series (Mon = S1, Wed = S3, Fri = S2) so each builds its own thread while the week stays varied:

| Week | Mon (S1) | Wed (S3) | Fri (S2) |
|---|---|---|---|
| 1 | S1-01 thesis + video 1 | S3-01 the stack + video reuse | S2-01 explainer |
| 2 | S1-02 money burn + video 2 | S3-02 gateway | S2-02 protocol stack (as PDF carousel) |
| 3 | S1-03 90,984 calls + video 3 | S3-03 ledger & cache | S2-03 trust & mandates |
| 4 | S1-05 A2A comms + video 4 | S3-04 oracles | S2-04 stale data + video 6 reuse |
| 5 | S1-06 testing + video 5 | S3-05 exit guards | S2-05 merchant roadmap (carousel) |
| 6 | S1-07 61 metres + video 6 | S3-06 watchdogs | S2-06 where this goes |
| 7 | S1-04 guards are code | S1-08 architecture | — |
| 8 | S1-09 release identity | S3-07 discipline capstone | S1-10 $1.44 capstone |

(S1-04 and S1-08 are moved later deliberately: they're denser; by week 7 the audience is warmed. Both capstones land in week 8 within days of each other — they cross-reference.)

## Virality & algorithm notes (researched Nov 2026)

- **Hashtags: 0–3 niche tags per post**, never generic (#Leadership-class tags now hurt). >3 tags measured 71% worse than none in Q1 2026 data. Each post ships with exactly 3 niche tags — cut to fit.
- **Saves and meaningful comments outrank likes** (saves ≈ 5x a like for reach). The checklist/stack posts (S2-02, S2-05, S3-07) are built to be saved; consider also posting S2-02 and S2-05 as **PDF document carousels** — the highest-engagement format (≈6.6%).
- **Native video ≈5.6% engagement**; upload the MP4s natively, never as links. External links are fine when genuinely useful, but the post must stand without them.
- **No engagement bait** ("comment YES…") — detected and suppressed. S1-10's closing ask ("say which one saved you an incident") is a genuine question, keep it.
- **Topic authority**: staying on 2–3 adjacent topics (agents / agent infra / agentic commerce) is itself a ranking input in 2026. Resist off-topic posts while the series runs.
- Hooks: first 2 lines decide the fold. Every post here opens with the number or the claim, never with context.

## Videos (`videos/`)

Six ~3.4s seamless loops, 1080×1350 (LinkedIn portrait), Samsung-methodology: presenter-stage dark canvas, one accent word, big light numbers, the data itself is the visual and transforms in place, honest states (measured solid / inferred dashed), moving dots on flows, fonts system/offline, reduced-motion-safe (static poster frame at t=0).

| File | Pairs with | Scene |
|---|---|---|
| video-1-automation-vs-agentic | S1-01, S3-01 | One straight line becomes a branching decision tree; "automation" vs "agency" |
| video-2-money-burn | S1-02, S3-03 | A spend counter runs away to $276, a code cap slams, settles at $1.44 |
| video-3-dead-reads | S1-03 | 90,984 dots stream at a wall, all bounce; one lowercase letter glows as the cause |
| video-4-silence-is-an-alarm | S1-05, S3-06 | A heartbeat line flatlines mid-pulse; the alarm ring comes from outside the box |
| video-5-a-shot-is-not-a-walk | S1-06 | A camera-flash freeze vs a cursor walking controls, checks lighting up green |
| video-6-61-metres | S1-07, S2-04, S3-05 | Two map pins, the claim "within a metre", a measured line counts up to 61 m, the guard strikes the sentence |

Each `.html` is the master (self-contained, deterministic by `?t=` seconds). `render.sh` renders frames via headless Chrome and assembles MP4s via ffmpeg into `videos/mp4/`. Re-render any edit with `bash videos/render.sh [n]`.

## Fact base (citations verified 25 Nov 2026)

- Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (MAST) — arxiv.org/abs/2503.13657 — 14 failure modes, 41–86.7% failure rates on SOTA open-source MAS
- Yao et al., τ-bench — arxiv.org/abs/2406.12045 — pass^k; <50% single-pass, pass^8 <25% (retail)
- Yao et al., ReAct — arxiv.org/abs/2210.03629
- Huang et al., "Large Language Models Cannot Self-Correct Reasoning Yet" — arxiv.org/abs/2310.01798
- Greshake et al., indirect prompt injection — arxiv.org/abs/2302.12173
- Anthropic, "Building Effective Agents" — anthropic.com/engineering/building-effective-agents
- MCP — modelcontextprotocol.io (Anthropic, Nov 2024)
- A2A — a2a-protocol.org (Google, Apr 2025; Linux Foundation)
- AP2 — cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol (Sep 2025, 60+ partners)
- ACP — docs.stripe.com/agentic-commerce/protocols/acp (OpenAI + Stripe)
- UCP — Google + Shopify, 2026 (docs.stripe.com/agentic-commerce/protocols/ucp)

## Privacy rules applied

- No client or brand names (the bank story is "a customer-grade question about two store locations"; internal names, cities kept only where generic).
- No key fingerprints, no internal codenames (orchestrator/reviewer/lane named by role), no vendor-contract terms, no SI pricing or strategy.
- Only figures from our own ledgers and ledgers' own words; nothing estimated presented as measured.

## v2 (26 Nov 2026): stronger videos and voice

- **Posts:** every post has a `.v2.md` next to the original. Voice: blunt where it's needed, technical where the subject is technical, sharp otherwise. Hook under 12 words, the story told as a moment, no em-dashes, figures unchanged. Publish the v2 files.
- **Videos:** `videos/v2/*.html` are the masters: 13s story cuts in four beats (claim, mechanism, cost, lesson plus a signed end card). They use the Samsung deck's type system, embedded from `videos/fonts.css`. MP4s and custom cover PNGs are in `videos/mp4-v2/`. Upload the `-cover.png` as the LinkedIn thumbnail.
- **Re-render:** `node videos/render-v2.mjs [n]` (one headless Chrome, about 90s per video; `--stills` renders four beat frames only).
