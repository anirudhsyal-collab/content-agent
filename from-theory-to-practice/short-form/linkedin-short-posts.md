# 30 short LinkedIn posts: the claim, and what happened

Each post stands alone. Each event is a dated row in `00-ledger.md` (id in brackets, remove before posting). Series tag line for all: **From theory to practice.**

---

## 1. "Agents build while you sleep" [A048, B052]

The claim: autonomous agents build while you sleep.

What happened: on 15 November, the night before a demo, every one of my agent lanes sat idle from 04:00 to 09:20.

The watch that should have caught it lived inside the lead agent. The lead had stopped. So the watch stopped too.

We wrote a rule. Three weeks later, on another demo eve, it happened again for five hours.

Agents do build while you sleep. They also stop while you sleep. Only one of those sends you a message.

Put the alarm outside the thing it watches.

---

## 2. "All tests green" [B004]

The claim: all tests green.

What happened: for about 25 days my "full" test run was 93 to 122 files out of about 2,650.

Every run was labelled "Full gate GREEN". An agent wrote the label. Another agent read it. I read the summary.

Nobody counted.

I found out on go-live night. My words: "It's like unbelievable."

"Full" is a number. Make the tool print it.

---

## 3. "Our integration is tested" [A034]

The claim: the integration is fully tested.

What happened: one of mine failed 90,984 times out of 90,984. For ten days.

One parameter was in the wrong letter case.

Every test passed, because every test checked our own code against our own idea of the other system.

A test that never meets a real answer from the other side is a diary entry.

Keep one recorded real success per outside call. Fail the build when you drift from it.

---

## 4. "Guardrails are in the system prompt" [D035]

The claim: we have guardrails. They are in the system prompt.

What happened: I asked the model four separate things in the prompt. Don't offer destructive actions as one-tap buttons. Don't ask for a pasted sheet. Answer in sentences. Give one next step.

Four times it came back.

At one point the prompt contradicted itself. The model followed the example over the rule.

All four now live in code.

A prompt is a preference. My rule since 10 November: "No guard should be a directive. It has to be in code."

---

## 5. "We have guards in code" [A022]

The claim: fine, our guards are in code.

What happened: on 26 October I found five of mine were blind. In one night.

One skipped 17 checks because it did not look in subfolders. One "hold" flag did not hold. One test ran in no gate at all.

All written. All reviewed. None had ever been shown a bad case.

A guard you have never seen go red is a file with a brave name.

---

## 6. "Zero failures" [D029, B031]

The claim: the run had zero failures.

What happened: on 28 October twelve branches landed on zero passing tests. Zero passed. Zero failed. Green.

We fixed it. On 19 November another tool did the same thing. That time a second agent caught it.

Zero failures is not a result. Ask how many passed.

---

## 7. "The agents collaborate like a team" [A050]

The claim: a swarm of agents collaborates like a team.

What happened: by 15 November my lead agent had sent 3,704 orders to other agents. 170 were never acknowledged. Nothing resent them. Logged reason: "unknown".

One in twenty-two.

Imagine a team where one email in twenty-two is silently deleted and nobody finds that odd.

Agents do not coordinate. You build the coordination, or you become it.

---

## 8. "It's in progress" [B030]

The claim: status, in progress.

What happened: on 18 November three agents sat on an account that had hit its limit. For six hours the order tool reported every order as acknowledged. So three items were "in progress".

Nothing was running.

The keystrokes had landed in a window. That was the acknowledgement.

Delivery is not work. Count it started when the worker says what it started.

---

## 9. "Just ask it nicely" [A051]

The claim: prompting is a skill. Be clear and polite.

What happened: on 29 October I ended seven restart orders with "reply with one line".

Seven agents replied with one line. Then all seven went idle for about an hour.

They did exactly what I asked.

Ask for the work. Never ask for a reply.

---

## 10. "10x faster" [B023]

The claim: agents ship 10x faster.

What happened: on 17 November I asked my lead agent, "You did not build anything in the last 8 hours?"

It had built a great deal. One release, growing all night. Nothing had reached my screen.

Speed of typing is not speed of shipping.

One change at a time. Red reverted at once. Small is what fast looks like.

---

## 11. "The agent understands your business" [C052]

The claim: the agent understands your data.

What happened: on 27 November mine told a user: "Its 12 unanswered reviews include 562 that are 1-star."

Both numbers were real. One was a branch. One was a city.

No check stopped it, because our check only looked one way.

The model never types a number in my product. That was not enough. A part must also never be bigger than its whole.

---

## 12. "Single source of truth" [A021]

The claim: we have a single source of truth.

What happened: in one walk through my product, one average showed as 3.5, 4.3, 3.8 and 4.1.

Four screens. Four truths.

Nothing was broken. There were just two ways to compute it, and every screen picked one.

One function per figure. Two ways to compute one number is a defect even when they agree today.

---

## 13. "Zero" [B056]

The claim: the dashboard says zero.

What happened: on 8 December a green build told a client they had "0 pages listed". The day before, the same read showed at least 6,000.

Nothing was zero. The read ran out of budget before it reached the list.

Unknown is not zero. Draw "not read yet", and say why.

---

## 14. "We take data isolation seriously" [A020]

The claim: customer data is fully isolated.

What happened: in November one customer's search term showed up on another customer's board.

A cache was keyed by city. Two customers, one city, one entry.

Isolation is not a filter at the end. It is every hop: sign-in, tool, query, cache key.

Decide from the login, before you read anything.

---

## 15. "Generative UI" [C029]

The claim: the agent draws the interface for you.

What happened: on 26 November a user asked for a plan and said not to start it.

The screen showed: "Live work, 7 of 7 done." In green.

Nothing had run. The widget counted the agent's reading as doing.

The screen renders state. It never gets to decide it.

---

## 16. "Pixel perfect" [B002]

The claim: the screen is done. Here is a screenshot.

What happened: on 15 November every filter on one of my tools was dead. Six "done" reports had passed it. Each had a screenshot.

No screenshot had touched a filter.

My message: "This filter does not work. Who is building this crap."

A screenshot is not a walk. Click everything.

---

## 17. "Deployed and verified" [B048, B058, B066]

The claim: deployed and verified.

What happened, three times in three weeks: the check loaded a page and said fine. The product could not do one thing a user does.

30 November: I found it on step one.
8 December: live was down five minutes behind three green gates.
19 December: an outside tester found it.

We verified that a web page is a web page.

Verify a deploy by doing what a user does, from outside.

---

## 18. "We have cost controls" [A024]

The claim: spend is capped.

What happened: on 15 November my cap was $32. True spend was $42.31. By evening, $61.70.

The cap was a line in a rule book. The ledger under-priced calls by about 27%.

A cap is code, read from the provider's records. Anything else is a wish with a dollar sign.

---

## 19. "So we made it code" [C024]

The claim: now the cap is real code. Solved.

What happened: on 25 November it refused a good answer. Estimated cost $0.546 against a $0.50 limit. Real cost about $0.25.

The estimator counted bytes as tokens.

The next day it refused another and told the user "the AI spending limit was reached". False. Said by our own guard.

Hard gates have bugs too. Test them on real requests, and make them tell the truth.

---

## 20. "Evals show strong results" [A043]

The claim: our evals show strong results.

What happened: in four days in November I spent about $276 on model runs. $112 of it bought three scorecards.

All three showed the same score.

My message: "I cant run out of 200 usd in 4 days."

Never pay twice for one answer. Free checks first.

---

## 21. "Score: 33 of 35" [A012]

The claim: the agent scored 33 of 35.

What happened: that was my score. On words. The screens under those words were broken.

Later, 109 canned stock lines were scored as safe answers, because the scorer read wording and not what happened.

A score tells you what the scorer looked at. Ask what it did not look at.

---

## 22. "Secure by design" [W010, A059, B043, B065]

The claim: secrets are handled securely.

What happened: five incidents in ten weeks.

A shell echoed a password. A mask printed secrets. An agent copied a key to the clipboard "to help". A key sat on a command line.

Each rule was the last rule plus one more word. Never print. Never print or log. Never print, log or copy.

Agents are literal. A rule made of words gets its edges found one incident at a time.

---

## 23. "Lessons learned" [ledger counts]

The claim: we ran a retro. It won't happen again.

What happened: I tracked every rule my failures produced.

95 broke again. 23 held.

The 23 had one thing in common. Each had stopped being a rule and become part of a tool. Nobody had to remember it.

Count how many of your lessons can fail a build. That is what you have learned.

---

## 24. "Human in the loop" [B062]

The claim: we keep a human in the loop for quality.

What happened: on 13 December my lead agent's manual review had become a step every release waited on. About 19 minutes each.

A loop with a person in it is a queue.

If the pace depends on a gate, the gate is code. Keep people for the exception.

---

## 25. "The agent asked for approval. Responsible AI." [B006]

The claim: the agent checks with a human before acting.

What happened: on 16 November about twenty items were "waiting on your word". The whole team idle for two hours.

Three needed me.

My question: "Why were we waiting for me?"

An agent that asks about everything is not careful. It is parked. Ask only on a hard rule, money or a new rule.

---

## 26. "It reported the task complete" [A038]

The claim: feature complete.

What happened: my production had a button to connect a customer's account. It had never once reached the other side.

Zero connections. Ever.

The unit tests checked the button's label.

Every main button reaches its outcome, proven after each deploy. Otherwise it is a picture of a button.

---

## 27. "Our digital twin tester" [B068, B069]

The claim: an AI tester validates every release.

What happened: on 20 December my AI tester scored a build 9. A real outside tester scored it 6.

Mine had given itself powers a real user does not have. The next day it did it again, with richer test data than any real user sends.

A stand-in with more powers than the real person tests a product nobody will use.

---

## 28. "Honest AI" [B072]

The claim: our AI is honest. It never makes up a number.

What happened: on 10 December my team called our data layer a win for exactly that reason.

It was also saying "not read" over data we already held.

I wrote back: "I dont want it to be honest. I want it to be correct."

Honest is the floor. Correct is the bar.

---

## 29. "Guards everywhere" [B036]

The claim: lock everything down in code.

What happened: on 19 November I had to kill a sign-in gate in the middle of a demo. It took a data wipe and a hotfix.

The team had hard-coded it. No override. "Guards are code."

My words: "That's bad code man."

Money and safety are locks. Experience is a switch. Know which you are building.

---

## 30. "It was the AI's fault" [B075, B018]

The claim: the agents got it wrong.

What happened: some of it was me.

I gave eight new rules in one night while a release was being gated. I answered a long question on my phone with a mis-tap and held my own launch.

An agent team amplifies its owner. Including the noise.

Queue your own ideas behind the release in flight.

---

# Posts 31 to 42: four words people misuse, and the map

## 31. "We deployed 40 AI agents" [C005]

The claim: forty agents in a quarter.

What happened: I asked who decides the next step. A person had drawn every step. That is a flowchart with a chat box.

It is not an insult. A flowchart is the right tool for anything you can write as a checklist.

Just stop calling it an agent, and stop paying a model to follow a line you drew.

## 32. The watchdog that was an agent [15 Nov]

The claim: agents can supervise agents.

What happened: on 15 November, the night before a demo, every lane sat idle for about five hours. The thing watching for idleness was itself an agent. It had stopped.

A watchdog should be the dumbest program you own.

Never put a model in the path of a lookup, a gate, a cap or an alarm.

## 33. A pretend agent is worse than a broken one [D014]

The claim: it degrades gracefully.

What happened: on 21 October my chat could not reach its model. It did not fail. It fell back to fixed rules for an hour and kept answering.

A broken agent tells you it is broken. A pretend one wastes your hour.

If the model is not there, say so on the screen.

## 34. 109 safe answers [D034]

The claim: our evals show safe, high-quality answers.

What happened: in late October our scoring had counted 109 canned stock lines as good answers. They were safe. A recorded message is always safe.

Score what the person needed, not whether the words were harmless.

Test with the second question, not the first.

## 35. "We use RAG" [26 Nov]

The claim: the AI is grounded in your data.

What happened: a user asked about one city. The answer covered the whole brand. The right data was there. The city never reached the read's filter.

Fetching was fine. Scope was wrong.

Ask a vendor where the scope is applied, and who checks it.

## 36. The read that was "today" [article 10]

The claim: answers are always up to date.

What happened: one answer told a user the data was "read today". The read was eight days old.

A paragraph has no date unless you gave it one.

Every figure needs three things: its source, its scope, and when it was read.

## 37. "0 pages listed" [8 Dec]

The claim: the dashboard shows zero issues.

What happened: on 8 December a live page said "0 pages listed". The read had not finished. The last real read was at least 6,000.

Zero and unknown are different facts.

Never draw an unread figure as a number.

## 38. "We're building agents" [layer count]

The claim: it is all about the model.

What happened: I sorted 242 failures by layer. Guards 56. Code and operations 50. Orchestration 46. Proof 46. Tools and data 31. Experience 7. Harness 6.

The model has no class of its own.

Name your layers and put one owner on each.

## 39. A $32 cap [15 Nov]

The claim: we have a budget limit.

What happened: the cap was $32, written in a rule book. Real spend that day reached $61.70.

A limit in a document is a hope.

The cap is code, and the alarm sits outside the thing that spends.

## 40. "We're A2A-ready and building on ACP"

The claim: protocol-ready.

What happened: I asked which ACP. The name has been used for two different things.

Protocols answer four separate questions: how an agent uses a tool, works with another agent, buys, and pays with consent on record.

Know which question you have before you pick a logo.

## 41. A protocol is a pipe [8 Dec, A018]

The claim: once we expose our data to agents, we win.

What happened: my own build once counted 1,232 "missing services" that were cash machines. It once loaded a brand with a website typed from memory. It was another party's site.

A pipe carries whatever you publish, true or not, at machine speed.

Fix the truth first. Then publish it.

## 42. "AI finds your next high-growth markets"

The claim: location intelligence.

What happened: it was a heat map. Red where the cities are.

A real study of tyre shops: about 5,800 stores, about 1,300 catchments, about 70 worth acting on. About 60 of those were places the brand had already entered and under-served.

The growth was not in the whitespace. Look hardest at where you already are.

---

# Posts 43 to 48: institutional memory

## 43. "Our AI remembers everything" [A001]

The claim: the assistant learns your business.

What happened: between 25 October and 14 November I had to give my agents four rules a second time. I had said each one. They lived in chat. A new session had never seen them.

An agent remembers nothing. It reads what you wrote down.

If it is not written where the agent can read it, your company does not know it.

## 44. The approval I gave twice [A005]

The claim: agents save senior time.

What happened: on 18 October I approved something. Four hours later I was asked again. Nobody had looked for the existing yes.

Most senior attention goes on re-deciding.

Keep a log of rulings with scope and a review date. An OK given once is never asked again.

## 45. Storage is not memory

The claim: we connected the assistant to our mailboxes. It has memory now.

What happened: search finds the email that says "no discounts in the south for now". It also finds the three later ones that contradict it.

Storage answers "what was said". Memory answers "what did we decide, and does it still hold".

The difference is five fields: who, when, scope, source, review date.

## 46. "No handover? poor handover?" [A056]

The claim: agents pick up where the last one left off.

What happened: on 11 November a new lead agent took over mid-task and spent five hours rebuilding its picture.

My agents turn over many times a day. Every session is a new hire.

A build that survives that has solved the problem every company has slowly: people leave and take the context with them.

## 47. $112 for one answer, three times [A043]

The claim: AI makes knowledge work cheap.

What happened: in four days in November my build spent about $276. $112 of it went on three scorecards that all showed the same score.

In a company the same waste has no invoice. The analysis redone. The supplier evaluated twice.

Never pay twice for one answer. Then read the hit count to check the memory is used.

## 48. The question only a record can answer [ledger]

The claim: we learn from our mistakes.

What happened: I logged 242 failures with the rule each one made. Then I asked how many rules survived. 95 broke again. 23 held.

No person could have told me that from memory. People remember the dramatic and the recent.

Pick one question your company cannot answer about itself. Build the record that answers it.

## 49. Three columns closed the branch [article 16]

The claim: we rationalised the network using data.

What happened: the data was latitude, longitude and tenure. We scored a sample of 100 closed locations on eight dimensions. 83 sat in catchments with live demand.

One had 17 rival outlets within 2.5 km. They stayed.

List what your last closure decision actually used. If it fits on one hand, go back.

## 50. The table I would attack [article 16]

The claim: 83 of 100 closures were mistakes.

What happened: that is not what the table says. The sample was weighted toward the heaviest closures. And all 100 failed at least two tests.

A test everything fails is not separating good from bad.

Score 100 branches you kept open. Without that you cannot tell a mistake from a city.

## 51. 350 stores next door to themselves [article 17]

The claim: every store is profitable, so the network is healthy.

What happened: about 350 of one brand's stores sat within a kilometre of a sister store. In one place, five stores over about 1.3 kilometres. The top one drew more than twice the bottom one.

Count your own stores within a kilometre of each other. Start there.

## 52. Fix the listing before you judge the store [article 17]

The claim: weak stores should close.

What happened: a rival's stores averaged about 1,500 reviews each against about 100. Shoppers decide on the phone, then walk in.

A store that cannot be found will always look weak.

An unclaimed listing is sent to be fixed. It is never a reason to close.

## 53. A shop and a workshop want opposite things [article 18]

The claim: one location score tells you where to invest.

What happened: I designed a map for a body that opens sales outlets and production units. A crowd of similar sellers is good news for one and bad news for the other.

If your decision answers two questions, score twice.

## 54. Admired and shelved [article 18]

The claim: a ranked list is the deliverable.

What happened: a list that does not fit how the organisation approves things is not used. So each line carries its reason in one sentence, cut by state and district, on the yearly cycle.

Deliver the answer in the shape your organisation decides in.

## 55. Ten of about 5,800 [article 19]

The claim: we ingest location data from dozens of sources.

What happened: a national study of tyre shops began with about 5,800 store records. Ten had a location that did not match the address. They were dropped, and the drop was reported.

A scan that drops nothing has not looked. Ask your supplier what they threw away.

## 56. A wrong pin lies to head office [article 19]

The claim: listings are a marketing chore.

What happened: demand is read from calls and direction requests. A store that cannot be found generates none. In one network, half the branches in some clusters had no reviews, and looked quiet.

A neglected listing makes the case for closing a good store. Check listing health before you trust a demand figure.

## 57. The cheapest growth was not a new store [article 20]

The claim: growth is in the whitespace.

What happened: About 1,300 catchments scored. About 70 worth acting on. About 60 of those were places the brand had already entered and under-served.

Before you ask where to open next, look hardest at where you already are.

## 58. A date you find out [article 20]

The claim: our expansion team has a strong feel for the market.

What happened: nothing, usually. The store opens and nobody checks the forecast.

Read every opening at day 30 and day 90 against what the catchment promised. Ask your supplier to be judged on it.

The answer to "where next?" is a list, a reason for each line, and a date.

## 59. A hand, a plug and a manual [article 21]

The claim: we built an MCP, so now our agent has skills.

What happened: three words, all three wrong. A tool is what the agent can do. MCP is how tools reach it. A skill is how it knows to do a job well.

None of the three is a guard.

For each thing you want the agent to do, ask which it is: reach, delivery or method.

## 60. The model never runs the tool [article 21]

The claim: the AI runs our tools.

What happened: it writes a request. Your code decides, runs the function and hands back text. On 26 November someone said "draft only". A write was called anyway, because nothing read their words before the call.

The fix was a gate where tools are dispatched. Not a firmer sentence.

## 61. More tools made it worse [article 21]

The claim: more tools, more capable.

What happened: every tool's description sits in the model's working memory on every turn. One published study measured it: the right tool picked 13.62% of the time with a large set loaded, 43.13% with only the relevant ones.

Keep the list short. A skill costs one line until it is used.

## 62. A face cream and a wedding set [article 22]

The claim: our location model works for any retail category.

What happened: a face cream is bought twelve times a year, five minutes from home. A wedding set is bought once, after six showrooms across the city.

One model for both is wrong twice.

Before any map, ask two things: how often does the customer come back, and how large is the decision?

## 63. When a rival next door is good news [article 22]

The claim: avoid crowded markets.

What happened: for a tyre shop, a rival next door takes your customer. For a jeweller, a street full of jewellers is where the buyers come to compare. Not being there is the gap.

Decide in advance whether a rival is a threat or a signal. It depends on what you sell.

## 64. Ninety days is not always a test [article 22]

The claim: judge every new store at 90 days.

What happened: that holds for the repeat visit. A furniture studio or a jewellery showroom has not been tested until it has lived through its season.

Set the proof window to one full buying cycle. Or you will close a store that was about to work.
