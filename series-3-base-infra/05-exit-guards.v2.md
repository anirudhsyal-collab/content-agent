# Post 5 · Exit guards: the code between the model and the user (v2)

**Series:** Base infra for enterprise agents (5 of 7)
**Format:** Text + 13s video (videos/mp4-v2/video-6-61-metres.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise

---

"Within a metre."
The two pins were 61 metres apart.

The guard that caught it doesn't check facts. It checks units and referents.

Most agent architectures skip this layer: code that runs on the finished answer, after the model, before the user. Its job is correctness, which is a different job from moderation. Ours enforces four things mechanically.

**Grounding.** Every count, distance and percentage traces to a tool result in this turn. No result, no sentence. The whole sentence drops. We never soften a fabricated figure: a softened fabrication is still a fabrication, with better manners.

**Referent binding.** A figure about A cannot ground a sentence about the pair (A, B). Models love borrowing a true number for a neighboring claim. True number, wrong subject: blocked.

**Unit binding.** Values convert with their units or not at all.

**Nothing cut on the way out.** The symmetric guard. Formatting may reshape prose, but every number, row and named item the tools returned must arrive. Truncation is a data defect, held in code.

Why not prompt the model to be careful?

Because self-correction fails exactly when you need it. Models largely cannot catch their own reasoning errors without external signal (Huang et al., 2023). And prompts can be steered by what the model reads. Guards can't.

Treat model output like user input: untrusted until validated. Web frameworks learned this about humans twenty years ago. Agent engineering is re-learning it about models.

Build the guard before you need it. The first answer it blocks will be one you'd have had to apologize for.

Reference: arxiv.org/abs/2310.01798

#AIAgents #AIEngineering #Hallucination
