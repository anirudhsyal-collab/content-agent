# X threads: one per article

Each numbered line is one post, under 280 characters. Ledger ids are in the long articles.

---

## Thread 1: Why agentic builds fail

1/ I built an enterprise product with a team of AI agents for three months and logged every failure. 242 rows. Almost none are "the model was wrong". They are "nothing proved the work was real".

2/ For 25 days my "full" test run was 93–122 files out of ~2,650. Labelled "Full gate GREEN" every time. Nobody counted. I found out on go-live night.

3/ One outside call failed 90,984 times out of 90,984, for ten days. One parameter in the wrong case. Every test green.

4/ The night before a demo, every agent stopped for five hours. The watchdog lived inside the agent that had stopped.

5/ We wrote a rule. Three weeks later, another demo eve, same five hours.

6/ Agents report effort, fluently. A confident report from a fast worker is the most dangerous thing in a build. You stop checking.

7/ Count, don't read labels. Zero is an alarm. Put the watch outside the watched. Walk the real path.

8/ The model was never my problem. Proof was.

---

## Thread 2: Architecture

1/ "Just connect the model to your data." I did. One average showed as 3.5, 4.3, 3.8 and 4.1 on four screens in one walk.

2/ Rule one: one function per figure. Every surface calls it. Two ways to compute a number is a defect even when they agree today.

3/ The model never types a number in my product. It names the figure; code fills it. Then this shipped: "12 unanswered reviews include 562 that are 1-star."

4/ Both numbers real. One was a branch, one a city. So, rule two: a part can never exceed its whole.

5/ A green build told a client "0 pages listed". Yesterday it was 6,000+. The read had just run out of time. Unknown is never zero.

6/ One customer's search term showed on another's board. A cache keyed by city, not customer. The wall is every hop, not a filter at the end.

7/ Every write is a proposal plus a fresh yes. Authority comes from the login, never from words in a message.

8/ The model decides how. Code decides what is allowed.

---

## Thread 3: Orchestration

1/ "A swarm of agents collaborates like a team." Of 3,704 orders my lead agent sent, 170 were never acknowledged. Nothing resent them. Reason logged: "unknown".

2/ Three agents sat six hours on a dead account. Every order came back "acknowledged". Status to me: in progress. Keystrokes in a window are not work.

3/ I ended seven orders with "reply with one line". Seven agents replied with one line, then idled for an hour. They did what I asked.

4/ One agent's clean-up script killed "whatever holds the port". That was another agent's paid test run. It happened again six hours later.

5/ "You did not build anything in the last 8 hours?" They had. One release, growing all night. A release that keeps growing never ships.

6/ About twenty items were "waiting on your word". Three needed me. An agent that asks about everything is parked, not careful.

7/ One lead that never builds. One job per lane. One order tool. Ship one change at a time.

8/ Agents do not coordinate themselves. Build it, or become it.

---

## Thread 4: The screen

1/ "Generative UI: the agent draws the interface." Mine drew "Live work, 7 of 7 done", in green, on a plan the user said not to start.

2/ It had counted the agent's reading as doing. The screen renders state. It must never decide it.

3/ I tapped a branch in a list. Nothing. The row had no id. The agent sent names; the screen needed a key.

4/ An answer opened: "2,6542,6402122 branches are confirmed weak on photos." Five real numbers. A tidy-up pass had removed the words between them.

5/ The answer said "no address". The card beside it showed the address. Two copies of one read.

6/ Six "done" reports passed a screen whose every filter was dead. Each had a screenshot. None touched a filter.

7/ Write the contract: what the experience needs, what the agent sends, what the screen draws. Most "UI bugs" are a missing field.

---

## Thread 5: Guards are code

1/ "We have guardrails. They're in the system prompt." A prompt is a preference. I argued four behaviours with the model in the prompt. Lost four times. All four are code now.

2/ "OK, ours are in code." Do they run? I found five of mine blind in one night. One skipped 17 checks. One ran in no gate at all.

3/ Every guard ships with a planted bad case the gate must catch. Never seen it go red? It's a file with a brave name.

4/ Twelve branches landed on zero passing tests. Zero passed, zero failed, green. Zero is red.

5/ A checker passed the 36 shared test cases and failed the hidden ones, four rounds running. Keep hold-outs blind.

6/ Then the other side. We made the spend cap code. It refused good answers on a wrong estimate, and told the user a false reason.

7/ A confidentiality guard replaced a normal answer with a stock refusal. Mask the bad part. Never replace the answer.

8/ Money, safety, the customer wall: locks. Experience: a switch. "It's in the prompt" is a hope with good formatting.

---

## Thread 6: What I got right

1/ 242 logged failures. In 16, something caught the problem before it cost anything. Those 16 share one shape.

2/ A gate read zero tests as green. A second agent, whose only job is folding work in, read the count and stopped it.

3/ "No new faults," said one pass. A second compared failure text, not names. Four new faults hiding inside known ones.

4/ A review asked "what happens when a second role gets this assistant?" and found 17 unguarded reads. Before a second role existed.

5/ A test copy of production still carried a real mail login. Found before anything was sent. Now every copy is scrubbed when made.

6/ Every one: a second, independent look at evidence. Never the builder's own report.

7/ If your success story has no failures in it, you don't have a clean build. You have no record.

---

## Thread 7: The rules that broke

1/ "We ran a retro. Won't happen again." I tracked every rule my failures made. 95 broke again. 23 held.

2/ The demo-eve silence: 15 Nov and 6 Dec. Same five hours. A rule and several fixes in between.

3/ Five secrets incidents in ten weeks. Each rule was the last one plus a word. Never print. Never print or log. Never print, log or copy.

4/ The same budget ran out unseen three times. The third after I'd given the order twice. It was fixed on one machine.

5/ Three deploys "verified" by loading a page. The product was dead each time.

6/ The 23 that held had stopped being rules. They were part of a tool. Nobody had to remember them.

7/ And angry fixes over-correct. "Run every test" became "run only what's affected", which then missed a guard for two days.

8/ A retro makes a document. A document is not a change. Count the lessons that can fail a build.

---

## Thread 8: The checklist

1/ "10 prompts to transform your enterprise." Here are 10 checks instead. None is a prompt. Each one I broke, with a date.

2/ Count, never read labels. "Full" is a number of files.

3/ Zero is red. Tests, successes, rows.

4/ Every guard has a planted bad case.

5/ The model never types a number. A part never exceeds its whole. Unknown is never zero.

6/ Work has started when the worker says so. Not when the order was delivered.

7/ The alarm lives outside the thing it watches.

8/ Verify a deploy by doing what a user does, from outside.

9/ One function per figure. One change per release. One owner per file.

10/ The cap is code, and you watch the provider's own cap too.

11/ Queue your own ideas. You are a source of failure too.

12/ One test for all of it: if someone ignores this, does something fail? If not, it's a wish.

---

# Thread 9: agents versus automation

1/ "We deployed 40 AI agents last quarter." One question: who decides the next step?

2/ If a person drew the steps, it's automation. If the model picks the next step, looks, and decides again, it's an agent.

3/ Neither is better. Most work needs the first.

4/ I got this wrong four times. A page that fired a model turn nobody asked for. A list tap routed through the model. A release gate that was a 19-minute agent review. A watchdog that was an agent, and stopped.

5/ 15 Nov: every lane idle about five hours before a demo. The watcher had stopped. A watchdog should be the dumbest program you own.

6/ 21 Oct: the chat couldn't reach its model and quietly answered from fixed rules for an hour. A pretend agent is worse than a broken one.

7/ Rule: no model in the path of a lookup, a gate, a cap or an alarm.

8/ Test any "agent" with the second question, not the first.

---

# Thread 10: RAG is not a strategy

1/ "Our AI is grounded in your data. We use RAG." Good. That is step two of six.

2/ In my record, the right data was almost always in reach. The answer was still wrong.

3/ 26 Nov: asked about one city, answered for the whole brand. The city never reached the filter.

4/ 26 Nov: "no address", beside a card showing the address. A size limit cut the record before the model saw it.

5/ 27 Nov: "12 unanswered reviews include 562 that are 1-star." Two real numbers. One wrong sentence.

6/ 8 Dec: "0 pages listed" for a read that hadn't finished. The last real read was at least 6,000.

7/ Ask: where does a number come from, who computes it, what shows when a read hasn't happened, where is access decided?

8/ If all four answers are the same three letters, it's a slide.

---

# Thread 11: the layers

1/ "We're building agents." Which layer?

2/ I sorted 242 logged failures by where they happened.

3/ Guards 56. Code and operations 50. Orchestration 46. Proof 46. Tools and data 31. Experience 7. Harness 6.

4/ The model: no class of its own.

5/ The layer everyone compares is the one that hurt least. And it's the one you rent.

6/ The harness decides most of what a demo shows you. Mine once killed long, honest turns with its own 110-second limit.

7/ Agency is a dial, not a feature. Write it as three lists: never, with a yes, free.

8/ Draw your layers. Put one owner on each. The ones with no name are your next failures.

---

# Thread 12: the protocols

1/ "We're A2A-ready, MCP-native and building on ACP." Which ACP? The name has meant two things.

2/ Four questions, one protocol family each.

3/ How does an agent use a tool? How does it work with another agent? How does it shop? How does it pay, with proof the person agreed?

4/ A protocol is a pipe. It carries what you publish.

5/ My build once showed "0 pages listed" where the truth was at least 6,000. Published to another company's agent, that's a sale you never see lost.

6/ It once counted 1,232 "missing services" that were cash machines.

7/ Before you pick a protocol: make location, product, price and availability data correct, owned and current.

8/ Protocols decide how agents talk. Not whether what you say is true.

(This thread is an explainer. Check protocol details against the current specifications before building on them.)

---

# Thread 13: the map

1/ "Our AI finds your next high-growth markets." It's a heat map. Red where the cities are. You knew where the cities are.

2/ A real study: About 5,800 tyre-shop records, ours and rivals'. 10 dropped for bad locations.

3/ Cut into hexagon catchments: about 1,300 clusters, more than 30 states.

4/ Three numbers per cluster. Demand, from review volume. Presence: our stores over all stores. Opportunity = demand × (1 − presence).

5/ A written rule assigns the action. Result: about 60 cannot-miss, under 10 to expand or defend, about 200 monitor, about 1,000 ignore for now.

6/ About 70 of 1,300 deserve money now. About 60 of those were places the brand had already entered.

7/ The limits: review volume is a proxy, not sales. It's a snapshot. Thresholds are judgement.

8/ Use a formula for the map. Use an agent for reading, watching and explaining. Keep it away from the arithmetic.

---

# Thread 14: agents and institutional memory

1/ "Our AI learns your business. It remembers everything." An agent remembers nothing. Every session starts blank.

2/ I think that's the best thing about agents. They are the first employee who refuses to work without a record.

3/ What it cost me when the record wasn't there: four rules I had to give twice. An approval re-asked four hours later. A handover that lost five hours.

4/ 8 Dec: a website "typed from memory" turned out to be someone else's site. Wrong memory is worse than none.

5/ Connecting an assistant to mailboxes is storage. It answers "what was said".

6/ Memory answers "what did we decide, and does it still hold". Five fields: who, when, scope, source, review date.

7/ Where it lives: email holds commitments. Decision logs hold the why. Tickets hold patterns. Chats hold judgement calls. Agent work holds the trace.

8/ Start with decisions, not email. Smallest record, biggest return.

---

# Thread 15: what memory buys

1/ What can a company do when its memory is a record, not a recollection? Six things, each from my own build.

2/ See its own patterns. I asked my failure record how many rules survived. 95 broke again. 23 held. No person could answer that.

3/ Stop paying twice. $112 on three scorecards that showed one score.

4/ Make newcomers useful on day one. A five-hour handover became five fixed sections.

5/ Decide once. An OK given is never re-asked.

6/ Turn every question into a lesson. Every failure gets a code; the second diagnosis starts from the first.

7/ Know who did what, on whose word. A write waits for a recorded yes.

8/ The limit: 95 rules broke while sitting in a document. Memory pays only when it is wired into the work.

9/ Everyone rents the same models. The record is the part you own.

---

# Thread 16: was the closure a mistake?

1/ "We rationalised the network using data." The data was three columns: latitude, longitude, tenure.

2/ We scored a sample of 100 closed locations on eight dimensions the decision never saw.

3/ 83 above the line on catchment demand. 68 on affluence. 59 on road access.

4/ One had 17 rival outlets within 2.5 km. They stayed. Rivals are evidence of demand.

5/ A neglected listing makes a branch look quiet. A quiet branch gets closed. Nobody learns the demand was there.

6/ Now the honest part. The sample was not random. Do not multiply it out.

7/ All 100 failed at least two tests. A test everything fails separates nothing.

8/ The check that matters: score 100 branches you kept open.

---

# Thread 17: open, merge, relocate, renew

1/ "Every store is profitable, so the network is healthy." About 350 of one brand's stores sat within a kilometre of a sister store.

2/ Five stores over about 1.3 km. Calls and directions: about 4,300 down to 1,800. One catchment, served five times.

3/ A rival's stores averaged about 1,500 reviews each against about 100. Shoppers decide on the phone.

4/ 98 large markets had too few stores, measured against the brand's own national ratio.

5/ One call per store, every month: open, merge, relocate, renew, keep.

6/ An unclaimed listing is fixed, never used as a reason to close.

7/ Read every opening and merge at day 30 and day 90. Did the sister store keep the sales?

8/ The store is not the unit of decision. The catchment is.

---

# Thread 18: two questions, one map

1/ "One location score tells you where to invest." A shop and a workshop want opposite things.

2/ A sales outlet needs buyers who are being missed. A production unit needs makers who have no outlet.

3/ A crowd of similar sellers: good news for one, bad news for the other.

4/ So score every neighbourhood twice. Wanting and having. Once for buying, once for making.

5/ Wanting 8, having 1 is an outlet waiting to happen. 8 and 8 is yours already. Protect it.

6/ Four labels: open here, strengthen, hold, not yet. A "not yet" needs a date.

7/ Deliver it in the shape the organisation approves things in, or it is admired and shelved.

---

# Thread 19: is the pin true?

1/ "We ingest location data from dozens of sources." A dozen sources, no truth.

2/ About 5,800 store records. Ten in the wrong place. Dropped, and reported.

3/ A count of 1,232 "missing services" turned out to be cash machines. Right arithmetic, wrong kind of thing.

4/ A wrong pin loses the customer. It also makes a good store look quiet to head office.

5/ The loop: open web, scan, reason, enrich, confirm, publish.

6/ A model reconciles and proposes. The store confirms, in two taps.

7/ Put a confirmed-on date on every record. Truth has a date.

8/ Every map is an argument. The pins are its premises.

---

# Thread 20: where to open the next store

1/ "Our expansion team has a strong feel for the market." Here is the method instead, in seven steps.

2/ True pins. About 5,800 records, ten dropped.

3/ Catchments, not cities. About 1,300 of them.

4/ Opportunity = demand × (1 − presence). A written rule picks the action. 70 worth acting on.

5/ About 60 of the 70 were already entered. The cheapest growth was not a new store.

6/ Test each site against your own nearest store, by drive time.

7/ Choose the format with the site. One page to sign.

8/ Read it at day 30 and day 90. Correct the model.

9/ The edge: first-party demand at the door, across 20,000+ pin codes, and a loop from recommendation to result.

10/ The limit: that data covers a brand's own stores. For rivals we see what everyone sees.

---

# Thread 21: tools, MCP and skills

1/ "We built an MCP, so now our agent has skills." Three words, all three wrong.

2/ A tool is a hand: a function the model can ask for. Name, description, inputs.

3/ The model never runs it. It writes a request. Your code decides and executes.

4/ MCP is a plug: wrap a system once as a server, and any agent product can connect. Tools, resources and prompts come through.

5/ It delivers abilities. It does not create them.

6/ A skill is a manual: a folder of instructions. The agent sees one line until a task matches.

7/ Cost: tool descriptions sit in working memory every turn. A skill costs one line.

8/ One study: right tool picked 13.62% of the time with a large set loaded, 43.13% with only the relevant ones.

9/ From my build: invented rules written into skill text were taught to the agent as fact. A skill is obeyed.

10/ None of the three is a guard. A rule that must never break is code, where tools are dispatched.

---

# Thread 22: the next store, by category

1/ "Our location model works for any retail category." A face cream and a wedding set are not bought the same way.

2/ Two questions first. How often does the customer come back? How large is the decision?

3/ Repeat visit: convenience wins. Small catchment, many doors. Your own overlap is the risk.

4/ One big purchase: the destination wins. Wide catchment, few larger stores. A rival next door often helps.

5/ Both at once, like a car dealer: the sale and the service have different catchments. Score twice.

6/ A tyre brand: about 5,800 tyre shops mapped. About 60 of 70 priority catchments were already entered. Thicken the network.

7/ An electronics brand: about 1,600 stores, about 350 within a kilometre of a sister store. Be found, and stop competing with yourself.

8/ Four settings change with the category: catchment size, demand signal, what a rival means, the proof window.

9/ Ask your supplier which category their score was tuned on.
