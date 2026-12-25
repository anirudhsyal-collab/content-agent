# Outline: eight articles, each carried by real events

Every event below is a row in `00-ledger.md`. The row id is in brackets.

## 1. Why agentic builds fail in enterprises
**The point:** they do not fail on the model. They fail because nothing proves the work is real: not the tests, not the status, not the watch.
- 15 Nov: the full test suite had not run for about 25 days. Every gate ran 93–122 of about 2,650 files and was labelled "Full gate GREEN". [B004]
- 6–15 Nov: an outside read was refused on 90,984 of 90,984 calls for ten days. Every test passed. [A034]
- 15 Nov: every agent lane sat idle about five hours on the night before a demo. The watch lived inside the thing it watched. [A048]

## 2. The right enterprise architecture for an agent
**The point:** the model decides how; code decides what is allowed. One business layer, one function per figure, the tenant wall in code at every hop.
- 25 Oct: feedback had been fixed one screen at a time, so every screen computed its own figures. The build was reworked. [A069]
- Nov: another customer's search term showed on a customer's board, through a cache keyed by city and not by customer. [A020]
- 27 Nov: "12 unanswered reviews include 562 that are 1-star" reached the screen. The check ran one way only. [C052]

## 3. The orchestration layer: one lead, lanes, contracts, one road to ship
**The point:** agents do not coordinate themselves. An order is delivered or it is not; an acknowledgement is not work; a release that keeps growing never ships.
- To 15 Nov: 170 of 3,704 orders were never acknowledged. Nothing resent them. [A050]
- 18 Nov: three lanes sat six hours on a spent account while every order came back "acknowledged". [B030]
- 18 Nov: "You did not build anything in the last 8 hours?" One release kept growing. [B023]

## 4. How the UI is hydrated: what the agent sends, what the screen draws
**The point:** an answer is a contract between three parties: what the experience needs, what the agent sends, what the screen draws. Most "UI bugs" are a missing field in that contract.
- 16 Nov: a branch row and a map pin could not open their record. The rows carried no branch id. A legend showed 53,361 for 231 branches. [B070]
- 26 Nov: a plan the person said not to start was drawn as "7 of 7 done" in green. [C029]
- 26 Nov: a lead sentence lost its words and kept its numbers: "2,6542,6402122 branches". [C044]

## 5. Guards are code: why a rule in a prompt is not built
**The point:** "No guard should be a directive. It has to be in code." A rule that cannot fail a build is a wish.
- Sep–Oct: four behaviours were argued with the model in the prompt. Each needed code in the end. [D035]
- 26–27 Oct: five guards were found blind in one night. None had a planted failing case. [A022]
- 19 Nov, the counter-lesson: a sign-in gate hard-coded "because guards are code" had to be killed mid-demo with a hotfix. Only money caps are code; a UX gate is a switch. [B036]

## 6. What I got right
**The point:** 16 of 242 rows went right, and they share one shape: a second, independent check that reads evidence and not a label.
- 19 Nov: a gate read zero tests as green. The integrator caught it before the fold, and every earlier fold was audited. [B031]
- 29 Nov: a per-fault diff found four new faults hidden inside tests that were already red. One would have shipped. [B047]
- 21 and 27 Oct: copies of production were scrubbed of secrets and kept away from the message sender before anything went out. [D018, D025]

## 7. How I learned not to break it: the failures and the rule each one made
**The point:** writing the lesson down did not stop the repeat. 95 rules broke again. The ones that held were the ones turned into code.
- 15 Nov and 6 Dec: the same five-hour silence, both on a demo eve, three weeks apart. [A048, B052]
- 5 Oct to 14 Dec: five secrets incidents, each with a slightly wider rule. [W010, A059, B043, B065]
- 17 Nov, 21 Nov, 13 Dec: the same budget ran out unseen three times. [B013, C010, B064]

## 8. The checklist: what to do to get this right
**The point:** the 23 rules that held, in the order you need them, and the test for each: if someone ignores it, does a command fail?
- Built from the "held" and "broke again" columns of the ledger, grouped by class.
- Closes on the three non-negotiables: the experience must not suffer, the data must be correct, the next button must work.
