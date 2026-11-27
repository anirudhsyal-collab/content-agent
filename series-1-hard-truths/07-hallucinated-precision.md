# Post 7 · "Within a metre of each other." They were 61 metres apart.

**Series:** Enterprise agents are hard (7 of 10)
**Format:** Text + 3s video (video-6-61-metres.mp4)
**Flagship:** YES

---

Our agent answered a customer-grade question about two store locations: "the pins are within a metre of each other, so customers are sent to the right door."

The pins were 61 metres apart.

Every number the agent had been handed was correct. The distance claim appeared in the gap between the data and the sentence — the model added a precise-sounding figure that no tool had returned. This is the most dangerous hallucination class in enterprise agents: not wrong facts, but **invented precision wrapped around right facts.** It reads as confidence. It survives review. It's the kind of line a client quotes back to you.

You cannot prompt this away. We tried. What worked is an exit guard — code that runs on the finished answer, after the model, before the user:

- **Every quantitative claim must trace to a tool result.** A distance, a count, a percentage with no result behind it: the sentence is dropped whole, not "softened".
- **Referent binding.** A figure about listing A can't ground a sentence about the pair (A, B). Right number, wrong subject is still wrong.
- **Unit binding.** A value converts with its unit or not at all. "61" is not "within a metre" in any unit.

And the check on the checker: our first oracle read only the text segments of the answer stream and skipped the value segments — it literally graded "Shillong has  branches" with the number missing. The measuring tool is part of the system under test.

Related reading: LLMs don't reliably catch their own reasoning errors (Huang et al., 2023), so self-review is not a guard — the verification has to live outside the model.

In enterprise, numbers are the product. Treat every generated figure as untrusted until a tool result vouches for it, in the same sentence, with the same referent and unit.

Reference: arxiv.org/abs/2310.01798

#AIAgents #Hallucination #EnterpriseAI
