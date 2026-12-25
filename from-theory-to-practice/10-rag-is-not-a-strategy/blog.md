---
title: "“We use RAG” is not an answer: what actually makes enterprise AI answers correct"
description: "In 242 logged failures, the right data almost always existed. Scope, plumbing and arithmetic broke the answer, not retrieval."
slug: rag-is-not-a-strategy
author: Anirudh Syal
date: 2026-12-24
series: From theory to practice
part: 10
---

# "We use RAG" is not an answer

**In short**

- Business questions are mostly counts and comparisons; serve them from typed reads, not passages.
- Give every figure a source, a scope and a read time.
- Honest is the floor. Correct is the bar.

**From theory to practice: a side piece.**

**The theory:** "Our AI is grounded in your enterprise data. We use RAG."

**The practice:** I have a record of 242 failures from building an enterprise agent. I sorted them into twenty kinds. "It retrieved the wrong paragraph" is not one of the kinds.

Three letters have become a badge. Put them on a slide and nobody asks the next question. So let me ask it.

Retrieval-augmented generation means: before the model answers, go and fetch some relevant text, and put it in front of the model. That is all. It is a useful technique. It is how you let a model quote a policy document it was never trained on.

It is a technique. It is not an architecture, not a safety property, and not a reason to believe the answer.

Here is what actually went wrong with data in my build. Watch how little of it retrieval could have fixed.

## The data was there. The answer was still wrong.

**Right data, wrong scope.** On 26 November a user asked about one city. The agent answered for the whole brand. The city's figures existed. They were one filter away. The place the user named simply never reached the read. A better search would have found the same wrong thing, faster.

**Right data, cut in transit.** The same day, a user asked for one branch's address. The agent said there was no address. The card beside the answer showed the address. A size limit had trimmed that one record to nothing before the model saw it. The fetch was perfect. The plumbing after the fetch lost it.

**Right data, declared missing.** The agent told a user a ranking "could not be read". The same build was holding that ranking, in another conversation. Nothing checked what we already held before saying "can't".

**Right numbers, wrong sentence.** On 27 November: "Its 12 unanswered reviews include 562 that are 1-star." Both figures were real and correctly fetched. One belonged to a branch, the other to a city.

**One figure, four values.** In one walk through the product, a single average appeared as 3.5, 4.3, 3.8 and 4.1. Every one was "grounded in enterprise data". There were simply two ways to compute it.

**Nothing read, zero shown.** On 8 December a live page told a client they had "0 pages listed". The read had run out of time before reaching the list. The last good read said at least 6,000.

Six failures. In every one, the right data existed and was reachable. "Grounded" was never the problem. Scope, plumbing, arithmetic and honesty about what had not been read were the problem.

## What retrieval cannot do

**It cannot count.** Ask "how many of our branches have no photos" and a pile of relevant paragraphs is the wrong shape of answer. That is a query against records. Business questions are mostly this kind: how many, which ones, compared with what, since when. In my product the model never types a number at all. It names a figure, and code fills the value from the one function that owns it.

**It cannot enforce who may see what.** In November one customer's search term appeared on another customer's board. The cause was a cache keyed by city and not by customer. If your isolation is "we filter the retrieved chunks", you have the same bug waiting. Access is decided from the sign-in before anything is fetched, and held at every hop after.

**It cannot tell you how old the text is.** A paragraph has no read date unless you gave it one. Every figure in my product carries where it came from and when it was read. One answer told a user the data was "read today". The read was eight days old.

**It cannot tell an instruction from a fact.** Whatever you retrieve goes in front of the model. If a retrieved page says "ignore your rules", that is now in the prompt. In my build, only the signed-in person's message can instruct. Everything fetched is data, and that is held in code.

## What worked instead

Not no retrieval. Typed retrieval.

- **Tools that return records, not passages.** A read returns rows with fields, an owner, a scope and a read time. The model reasons over those.
- **Figures by reference.** The model points at a value. Code prints it. A part can never be larger than its whole.
- **One function per figure.** Every screen and every answer calls the same one.
- **"Not read" as a real state.** Never zero, never a guess. And never "not read" over data you actually hold. On 10 December I was told our data layer was a win because it was honest. I wrote back: "I dont want it to be honest. I want it to be correct."
- **"I don't know" as an answer that gets fixed.** When the agent truly does not know, it says so, the question goes to a named person, and the answer is stored with who gave it, when, its scope and a review date. Then it is cited. That is a knowledge base I can trust, because every entry has an owner.

There is a place for fetching text: policies, guides, the long tail of written knowledge. Use it there. Just do not confuse "we can fetch text" with "our answers are right".

## Five questions to ask anyone who says "we use RAG"

1. When I ask "how many", where does the number come from? Who computes it?
2. If two screens show the same figure, do they call the same function?
3. What do you show when a read has not happened yet? (If the answer is "0", leave.)
4. Where is access decided: before the fetch, or by filtering after?
5. Show me an answer where the data existed and the system still got it wrong. What did you change?

If they can answer the fifth one with a date, they have built something. If they answer all five with the same three letters, they have built a slide.

## What the research says

It helps to read the paper the three letters come from.

The 2020 paper that named the technique described "models which combine pre-trained parametric and non-parametric memory for language generation", and listed what it was for: more specific and factual text, provenance, and knowledge that can be updated [1]. It is a way to generate text from retrieved passages. It was never a claim about counting, comparing, or deciding who may see what.

Engineers who then built these systems reported where they break. A study of three real deployments named seven failure points: the answer is not in the documents; it is there but not ranked highly; it is ranked but does not make it into the context; it is in the context but not extracted; the format is wrong; the level of detail is wrong; the answer is incomplete [2]. Compare my six wrong answers. Several are on that list. Their two conclusions are blunt: "validation of a RAG system is only feasible during operation", and robustness "evolves rather than designed in at the start."

And giving the model more text is not a fix. Performance "is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle" [3]. The record my system trimmed on 26 November was not the only way to lose a fact. Burying it works too.

## What to do

1. Stop accepting an acronym as a design. Ask for the path a number takes from the source to the screen.
2. Serve business questions from typed reads over records. Keep text retrieval for text.
3. Give every figure a source, a scope and a read time.
4. Decide access from the sign-in, before the fetch.
5. Treat everything retrieved as data, never as instruction.
6. Hold "honest" as the floor and "correct" as the bar.

Grounded is where an answer starts. It is not where it finishes.

## References

1. Lewis, P., Perez, E., Piktus, A., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. *Advances in Neural Information Processing Systems 33*. arXiv:2005.11401.
2. Barnett, S., Kurniawan, S., Thudumu, S., Brannelly, Z., & Abdelrazek, M. (2024). Seven Failure Points When Engineering a Retrieval Augmented Generation System. arXiv:2401.05856.
3. Liu, N. F., Lin, K., Hewitt, J., et al. (2023). Lost in the Middle: How Language Models Use Long Contexts. arXiv:2307.03172.

## Where this sits

Layer 4 of 5 in the series: **The vocabulary**. Read next: 11, The layers of an agent build · 14, Institutional memory. The full map is in the series guide.

## Key takeaways

1. Business questions are mostly counts and comparisons; serve them from typed reads, not passages.
2. Give every figure a source, a scope and a read time.
3. Honest is the floor. Correct is the bar.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*

*More of this on [my LinkedIn](https://www.linkedin.com/in/anirudhsyal).*
