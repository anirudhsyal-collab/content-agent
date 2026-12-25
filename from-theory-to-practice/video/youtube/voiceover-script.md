# YouTube voice-over script

**Video:** `youtube/from-theory-to-practice-youtube.mp4`. 1920×1080, 15 min 12 s. It carries a soft music bed. `from-theory-to-practice-youtube-no-music.mp4` is the same picture with no sound, for the voice edit.

**How to use it.** Each block has the time it starts on the video and the lines to say. The lines are sized to fit: about 70 words for a 30-second scene. Read at a calm pace. In each of the 30-second lesson scenes the picture draws first, then the proof sheet opens at about second 17. The line marked ▸ is the one to say as the proof appears.

**Suggested title:** I logged 242 failures building with AI agents. Here is what actually breaks.

**Suggested description (first two lines):** Three months, one enterprise product, a team of AI agents, and a record of every failure. Eight lessons, each set against the claim people usually make.

---

## Part 1 · The eight lessons

### 0:00 · Cover (12 s)

For three months I built an enterprise product with a team of AI agents. I wrote down every failure. Two hundred and forty-two of them. This is what they taught me.

### 0:12 · 1 · Why agentic builds fail (30 s)

They say agents build while you sleep. Mine also stopped while I slept. All of them, for five hours, the night before a demo. It was almost never the model. My full test run was a hundred and twenty-two files out of two thousand six hundred and fifty, for twenty-five days.

▸ And one integration failed ninety thousand times in a row while every test stayed green. Nothing proved the work was real.

### 0:42 · 2 · The architecture (30 s)

They say, just connect the model to your data. I did. One average came out as four different values on four screens. And this sentence reached a customer: twelve reviews, of which five hundred and sixty-two are one-star.

▸ So the rule is simple. The model decides how. Code decides what is allowed. One function per figure. Unknown is never shown as zero. Every write waits for a yes.

### 1:12 · 3 · The orchestration layer (30 s)

They say a swarm of agents works like a team. My lead agent sent three thousand seven hundred orders. A hundred and seventy never arrived, and nothing resent them. Three agents reported "acknowledged" for six hours on an account that had run out.

▸ Agents do not coordinate themselves. One lead that never builds. One job each. Work has started only when the worker says so. Build the coordination, or you become it.

### 1:42 · 4 · How the screen is filled (30 s)

They say the agent draws the interface for you. Mine drew "seven of seven done", in green, on a plan the user had told it not to start. Nothing had run.

▸ Every answer has three parties: what the experience needs, what the agent sends, and what the screen draws. Most so-called UI bugs are a missing field between them. And a screenshot is not a walk. Click everything.

### 2:12 · 5 · Guards are code (30 s)

They say, we have guardrails, it is all in the system prompt. I argued four behaviours with the model in the prompt. I lost four times. All four are code now. Then I checked the guards we had in code. Five were blind.

▸ Every guard needs a planted bad case you have watched it catch. Lock money, safety and the wall between customers. Everything else is a switch. A prompt is a hope with good formatting.

### 2:42 · 6 · What I got right (30 s)

They say, shipped in a weekend, zero issues. Of my two hundred and forty-two failures, sixteen were caught before they cost anything. Sixteen. That is not a success rate. It is a pattern.

▸ Every one was caught by a second, independent look at the evidence. A second agent that read the count. A reviewer who asked "what happens when". Never the builder's own report. The best thing I built was the second look.

### 3:12 · 7 · The rules that broke (30 s)

They say, we ran a retro, it will not happen again. I traced every rule my failures produced. Ninety-five broke again. Twenty-three held. The same five-hour silence happened on two demo eves, three weeks apart, with the rule already written.

▸ The twenty-three that held had stopped being rules. They had become part of a tool. Nobody had to remember them. A retro makes a document. A document is not a change.

### 3:42 · 8 · The checklist (30 s)

They say, ten prompts that will transform your enterprise. Here are ten checks. Not one is a prompt. Count, never read labels. Zero is red. The model never types a number. The alarm lives outside the thing it watches.

▸ And one test for all of them. If someone ignores this, does something fail? If something fails, you have a control. If nothing fails, you have a wish.

---

## Part 2 · Four words people misuse

### 4:13 · Title card (12 s)

Now four words that get said in meetings as if they were answers. Agent. RAG. Layers. Protocols. Here is what each one means in a real build.

### 4:25 · 9 · Agents versus automation (30 s)

They say, we deployed forty AI agents last quarter. I ask one question. Who decides the next step? If a person drew the steps, it is automation. If the model picks the next step, looks, and decides again, it is an agent. Neither is better. Most work needs the first.

▸ I got this wrong four times. My idle watchdog was itself an agent, and it stopped. A watchdog should be the dumbest program you own.

### 4:55 · 10 · RAG is not a strategy (30 s)

They say, our AI is grounded in your data, we use RAG. Good. That is one step of six. In my record the right data was almost always in reach, and the answer was still wrong.

▸ Asked about one city, it answered for the whole brand. It said "zero pages listed" for a read that had not finished. Grounded is where an answer starts. It is not where it finishes.

### 5:25 · 11 · The layers (30 s)

They say, we're building agents. Which layer? I sorted all two hundred and forty-two failures by where they happened. Guards, fifty-six. Orchestration, forty-six. Proof, forty-six. The model has no class of its own.

▸ The layer everyone compares is the one that hurt least, and it is the one you rent. Draw your layers. Put one owner on each. The ones with no name are your next failures.

### 5:55 · 12 · The protocols (30 s)

They say, we're A2A-ready and building on ACP. Which ACP? There have been two. Four questions, one protocol family each: how an agent uses a tool, works with another agent, shops, and pays with consent on record.

▸ A protocol is a pipe. It carries whatever you publish, true or not, at machine speed. So make your data correct before you choose how to publish it.

---

## Part 3 · Tools, MCP and skills

### 6:26 · Title card (12 s)

Three more words that get used as one. Tools, MCP and skills. A hand, a plug and a manual. And here is the part nobody says: none of the three is a guard.

### 6:38 · 21 · A tool (30 s)

They say the AI runs our tools. It does not. A tool is a function you describe to the model: a name, a description, its inputs. The model writes a request. Your code decides whether anything happens. So keep the list short.

▸ The model asks. Your code acts. Every lock you own belongs at that one point.

### 7:08 · 21 · MCP (30 s)

They say: we built an MCP, so now our agent has skills. No. You built a server. It delivers. It does not think. A team wraps its system once, and any agent product that speaks the protocol can plug in. Use it when more than one agent needs the tool.

▸ And treat whatever a server returns as data. Never as an instruction.

### 7:38 · 21 · A skill (30 s)

They say a skill is just another tool. A tool does. A skill advises. It is a folder of instructions for one job. The agent sees one line of it until a task matches. Then it opens the rest and follows it.

▸ So review a skill like policy. Because it will be followed.

### 8:08 · 21 · One task, all three (30 s)

They say: we put the rule in the skill. Then it is a suggestion. Take one task: find why a branch's listing is wrong and draft the fix. The skill gives the method. The tool gives the reach. MCP delivers it.

▸ The lock is none of the three. Every must-never goes in code, where tools are dispatched.

---

## Part 4 · Institutional memory

### 8:39 · Title card (12 s)

One more idea, and it is the one I would keep if I could keep only one. An agent is the first employee who refuses to work without a record.

### 8:51 · 14 · Agents and memory (30 s)

They say, our AI learns your business, it remembers everything. An agent remembers nothing. Every session starts blank. So I had to repeat four rules. An approval I gave was asked for again four hours later. A handover lost five hours.

▸ Connecting a mailbox is storage. Memory says what we decided, and whether it still holds. Five fields: who, when, scope, source, review date.

### 9:21 · 15 · What memory buys (30 s)

So what can a company do when its memory is a record? Six things. See its own patterns. Stop paying twice. Make newcomers useful on day one. Decide once. Turn every question into a lesson. Know who did what, on whose word.

▸ I asked my own record how many rules survived. Ninety-five broke. Twenty-three held. No person could have told me that. Everyone rents the same models. The record is the part you own.

---

## Part 5 · The failure map

### 9:52 · The map (27 s)

Here is every one of those failures, placed on the layer where it happened. Open a layer, open a dot, and you get the day, what it cost, the rule it made, and whether that rule held. This one is the demo-eve silence. Its rule broke again on five more dates.

---

## Part 6 · The same discipline on a real map

### 10:19 · The country (20 s)

The same thinking applies to a map. A tyre brand's national network: close to six thousand tyre shops, ours and the rivals'. Cut into about thirteen hundred hexagon catchments. Only about seventy deserve money now.

### 10:39 · One state (20 s)

Zoom into one state. About twenty-five catchments. Each scored twice: how much demand, and how much of it is ours. A handful are cannot-miss: places we already entered, and under-served.

### 10:59 · One cluster (20 s)

Zoom again. Twelve stores, three are ours. Demand is high, we hold a quarter of the doors. Demand times the share we do not have. Arithmetic you can check by eye.

### 11:19 · The scan (20 s)

This is where an agent earns its place. Not drawing the map. A formula does that. Reading what people wrote, watching what rivals do each week, and explaining why.

### 11:39 · The plan (20 s)

So: score with code, scan with an agent, tag every number, and test the signal against real sales. That is one map. Next, six decisions a map should make.

---

## Part 7 · Six decisions a map should make

### 12:00 · Title card (12 s)

A heat map is not a decision. It is a picture. Here are six decisions a map should make, one scene each, from real studies of national networks. No brand named.

### 12:12 · 19 · Is the pin true (30 s)

They say: we ingest location data from dozens of sources. A dozen sources, and no truth. Every store lives in a dozen places online, and most disagree. A wrong pin loses the customer. Worse, it makes a good store look quiet to head office.

▸ Let a model reconcile and propose. Let the store confirm. Put a date on every record.

### 12:42 · 20 · Where to open the next store (30 s)

They say the expansion team has a strong feel for the market. I would rather have a list, a reason, and a date you find out. Seven steps, from true pins to proof at ninety days.

▸ The surprise in one national study: most of the priority catchments were places the brand had already entered. The cheapest growth was not a new store.

### 13:12 · 17 · Open, merge, relocate, renew (30 s)

They say every store is profitable on its own sheet, so the network is healthy. Put every store on one grid and you see something else. Your stores are competing with each other. One brand had about three hundred and fifty stores within a kilometre of a sister store.

▸ Give every store one call: open, merge, relocate, renew or keep. And fix the listing before you judge the store.

### 13:42 · 16 · Was the closure a mistake (30 s)

They say: we rationalised the network using data. The data was three columns. Scored on eight dimensions, most of a sample of a hundred closed branches sat in catchments with live demand.

▸ Now the honest part. Without a matching set of branches you kept, you cannot tell a mistake from a city. That check had not been run. Run it first.

### 14:12 · 18 · Two questions, one map (30 s)

They say one location score tells you where to invest. Not when the map has two goals. A shop needs buyers who are being missed. A workshop needs makers who have no outlet. Opposite things. So score every neighbourhood twice.

▸ Write down every question the decision answers. Two questions, two scores.

### 14:42 · 22 · By category (30 s)

They say the location model works for any retail category. A tyre shop and a jeweller ask different questions. One is bought often and nearby. The other rarely, after a long search. Catchment, demand signal and proof window all change.

▸ Score with code. Scan with an agent. Test it against real sales. From theory to practice. Thank you for watching.

---

## Notes for the edit

- Use the no-music file for the voice edit. Lay your voice over it, then add `music/tech-bed.wav` under the voice, about 18 dB below it. The main file already carries the bed at a soft level and can be posted as it is.
- If a line runs long, cut the sentence before the ▸ line, not the ▸ line.
- Chapter marks for YouTube: 0:00 Intro · 0:12 Why builds fail · 0:42 Architecture · 1:12 Orchestration · 1:42 The screen · 2:12 Guards · 2:42 What went right · 3:12 Rules that broke · 3:42 Checklist · 4:13 Four words · 4:25 Agents vs automation · 4:55 RAG · 5:25 The layers · 5:55 Protocols · 6:26 Tools, MCP and skills · 8:39 Institutional memory · 9:21 What memory buys · 9:52 The failure map · 10:19 Geospatial · 12:00 Six map decisions · 12:12 Is the pin true · 12:42 Where to open · 13:12 Merge or move · 13:42 Closure audit · 14:12 Two goals · 14:42 By category.
