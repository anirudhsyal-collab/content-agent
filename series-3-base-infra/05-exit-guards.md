# Post 5 · Exit guards: the code between the model and the user

**Series:** Base infra for enterprise agents (5 of 7)
**Format:** Text + 3s video (video-6-61-metres.mp4 reusable)

---

There is a layer most agent architectures don't have, and it's the one that saves you in front of customers: code that runs on the *finished answer*, after the model, before the user.

Not a moderation filter. A correctness guard. Ours enforces, mechanically:

**Grounding.** Every quantitative claim — count, distance, percentage — must trace to a tool result in this turn. No result, no sentence. The whole sentence drops; we never "soften" a fabricated figure, because a softened fabrication is still a fabrication with better manners.

**Referent binding.** A figure about item A cannot ground a sentence about the pair (A, B). The model loves to borrow a true number for a neighboring claim. True number, wrong subject: blocked.

**Unit binding.** Values convert with their units or not at all. The guard that caught "within a metre" on a 61-metre gap is a unit-and-referent check, not a fact checker.

**No figure is ever cut on the way out.** The symmetric guard: formatting may reshape prose, but every number, row, and named item the tools returned must arrive. Truncation is a data defect, held in code.

Why not just prompt the model to be careful? Because self-correction is unreliable at exactly the moments you need it — models largely cannot catch their own reasoning errors without external signal (Huang et al., 2023). And because prompts can be influenced by what the model reads; guards can't.

The mental shift: treat the model's output the way you treat user input — **untrusted until validated.** Every web framework learned this about humans twenty years ago. Agent engineering is re-learning it about models.

Build the guard before you need it. The answer it blocks first will be one you'd have had to apologize for.

Reference: arxiv.org/abs/2310.01798

#AIAgents #AIEngineering #Hallucination
