# Post 7 · "Within a metre of each other." They were 61 metres apart. (v2)

**Series:** Enterprise agents are hard (7 of 10)
**Format:** Text + 13s video (videos/mp4-v2/video-6-61-metres.mp4)
**Voice:** blunt where required, technical where technical, sharp otherwise
**Flagship:** YES

---

"Within a metre of each other."

The pins were 61 metres apart.

Our agent was answering a customer-grade question about two store locations. Its words: "the pins are within a metre of each other, so customers are sent to the right door."

Every number it had been handed was correct.

No tool returned that distance. The model wrote it into the gap between the data and the sentence.

This is the most dangerous hallucination class in enterprise agents. Invented precision, wrapped around right facts.

It reads as confidence. It survives review. It's the line a client quotes back to you.

You cannot prompt this away. We tried.

What worked is an exit guard: code that runs on the finished answer, after the model, before the user.

Every quantitative claim must trace to a tool result. A distance, a count, a percentage with no result behind it: the sentence is dropped whole. Never "softened".

Referent binding. A figure about listing A can't ground a sentence about the pair (A, B). Right number, wrong subject is still wrong.

Unit binding. A value converts with its unit or not at all. "61" is not "within a metre" in any unit.

Then the check on the checker. Our first oracle read only the text segments of the answer stream and skipped the value segments. It graded "Shillong has  branches" with the number missing.

The measuring tool is part of the system under test.

Self-review won't save you either. LLMs don't reliably catch their own reasoning errors (Huang et al., 2023). The verification has to live outside the model.

In enterprise, numbers are the product.

Every generated figure is untrusted until a tool result vouches for it. Same sentence, same referent, same unit.

Ref: arxiv.org/abs/2310.01798

#AIAgents #Hallucination #EnterpriseAI
