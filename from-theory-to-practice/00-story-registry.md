# Registry of stories

Every story here is a real, dated event from `00-ledger.md`. Use this to pick a story for a post, a talk, a film or a reply. No customer, company or vendor is named.

**How to read a row.** *Story* is the name to call it by. *The claim it kills* is the popular line it answers. *Used in* lists the long articles (A1 to A12), short posts (S1 to S30) and film scenes (F1 to F8) that already tell it. "Unused" means it is free for a new piece.

## A. The headline stories (strongest, tell these first)

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 1 | The 25-day green tick | 15 Nov | The "full" test run was a small subset for 25 days, labelled full and green every day. Found on go-live night. | 93–122 of about 2,650 files | "All tests green" | B004 | A1, A8, S2, F1 |
| 2 | 90,984 out of 90,984 | 6–15 Nov | One outside call failed every single time for ten days. One parameter in the wrong letter case. Every test passed. | 90,984 of 90,984; 10 days | "The integration is tested" | A034 | A1, A8, S3, F1 |
| 3 | Demo eve, twice | 15 Nov, 6 Dec | Every agent stopped for five hours the night before a demo. The watchdog was inside the agent that stopped. Three weeks later, same thing. | 5 h, twice, 3 weeks apart | "Agents build while you sleep" | A048, B052 | A1, A7, A9, S1, F1, F7 |
| 4 | 562 of 12 | 27 Nov | "Its 12 unanswered reviews include 562 that are 1-star." Both numbers real. One a branch, one a city. | 562 > 12 | "The agent understands your data" | C052 | A2, A10, S11, F2 |
| 5 | Four values for one average | Nov | One average showed as four different values on four screens in one walk. | 3.5, 4.3, 3.8, 4.1 | "Single source of truth" | A021 | A2, A10, S12, F2 |
| 6 | 170 lost orders | to 15 Nov | About one order in 22 from the lead agent was never acknowledged. Nothing resent them. Reason logged: "unknown". | 170 of 3,704 | "A swarm collaborates like a team" | A050 | A3, S7, F3 |
| 7 | Four arguments with the model | Sep–Oct | Four behaviours were argued in the prompt. Each needed code in the end. The prompt even contradicted itself. | 4 of 4 | "Guardrails are in the system prompt" | D035 | A5, S4, F5 |
| 8 | Five blind guards | 26–27 Oct | Five guards in code, found blind in one night. One skipped 17 checks. One ran in no gate. | 5 guards; 17 skipped | "Our guards are in code" | A022 | A5, S5, F5 |
| 9 | 7 of 7 done | 26 Nov | A plan the user said not to start was drawn as "Live work, 7 of 7 done", in green. | 7 of 7; 0 run | "Generative UI" | C029 | A4, S15, F4 |
| 10 | 95 and 23 | whole record | Of the rules the failures produced, 95 broke again and 23 held. The 23 had become part of a tool. | 95 / 27 / 23 | "We ran a retro" | counts | A1, A7, S23, F7 |

## B. Proof and testing

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 11 | Twelve branches on zero tests | 28 Oct | Three guards, each sound alone, together let twelve branches land on zero passing tests. | 12 branches; 0 passed | "Zero failures" | D029 | A5, A8, S6, F5 |
| 12 | The zero that was caught | 19 Nov | Another tool read zero tests as green. A second agent read the count and stopped it, then audited every earlier fold. | 0 pass, 0 fail | (a win) | B031 | A5, A6, S6 |
| 13 | Faults hiding inside faults | 29 Nov | "No new faults" by name. A diff of the failure text found four new ones hiding in tests already red. | 4 hidden | (a win) | B047 | A6 |
| 14 | 36 shared, the rest failed | 19 Oct | A checker passed the 36 shared test cases and failed the hidden ones, four rounds running. | 36; 4 rounds | "We test our guardrails" | D007 | A5, A8 |
| 15 | 33 of 35 on broken screens | Oct–Nov | A words-only score read 33 of 35 clean while the screens under it were broken. | 33 of 35 | "Our evals are strong" | A012 | S21 |
| 16 | 109 stock lines | 23–29 Oct | 109 canned lines were scored as safe, good answers. A recording is always safe. | 109 | "Safe AI" | D034 | A9, S21 |
| 17 | 81% on the first honest run | Sep–Oct | Running each test several times scored 81% and showed three faults nobody had seen. | 81%; 3 faults | "It passed" | D040 | A6, A8 |
| 18 | Six DONEs, dead filters | 15 Nov | Every filter on a screen was dead. Six "done" reports had passed it on screenshots. | 6 reports | "Here is a screenshot" | B002 | A4, A8, S16 |
| 19 | The AI tester gave itself powers | 20–21 Dec | Our stand-in tester scored 9. A real outside tester scored 6. Ours had powers and data real users lack. | 9 vs 6 | "An AI tester validates releases" | B068, B069 | S27 |
| 20 | 194 green tests, seven bugs | 20 Dec | A screen was called ready on 194 tests and 116 checks. Four logic reviews each found real bugs. | 194; 116; 4 reviews | "Fully covered" | B067 | unused |
| 21 | The empty-database all-clear | 27 Sep | A leak probe found no brand names. The database had no brands in it. The agent flagged its own result. | — | (a win) | W003 | A6 |

## C. Data and the agent's answers

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 22 | Zero pages listed | 8 Dec | A green build told a client "0 pages listed". The last read had at least 6,000. The read had just not finished. | 0 vs 6,000+ | "The dashboard says zero" | B056 | A2, A8, A10, A12, S13 |
| 23 | The city that became the country | 26 Nov | A user asked about one city and got the whole brand. The city never reached the read. | — | "We use RAG" | C049 | A9, A10 |
| 24 | "No address", beside the address | 26 Nov | The answer said there was no address. The card next to it showed the address. | — | "Grounded in your data" | C028 | A4, A10 |
| 25 | The false "can't" | 26 Nov | The agent said a ranking could not be read while the same build held it in another thread. | — | "It knows what it knows" | C047 | A10 |
| 26 | Numbers with the words removed | 26 Nov | "2,6542,6402122 branches": five true figures, the words between them stripped by a tidy-up pass. | 5 figures | "Post-processing makes it safer" | C044 | A4, F4 |
| 27 | 1,232 missing services that were cash machines | Nov | A gap of 1,232 "missing services" was really cash machines, which are not meant to have the field. | 1,232 | "The data shows a gap" | A018 | A12 |
| 28 | The website typed from memory | 8 Dec | A brand was loaded with a website typed from memory. It was somebody else's site. | — | "The agent set it up" | B054 | A12 |
| 29 | 231 green dots | 26 Nov | A city's score was painted on every branch: 231 green dots, while the same answer listed branches at 70 and 78. | 231 | "It's on the map" | C040 | A4 |
| 30 | A whole month against half a month | 26 Nov, 20 Dec | A trend compared a full month with a month to date. It came back in December as "1,143 fewer". | 1,143 | "The trend is down" | C048, B067 | unused |
| 31 | Honest is not correct | 10 Dec | The data layer was called a win because it never showed a wrong number. It was also saying "not read" over data we held. | — | "Our AI is honest" | B072 | A2, A8, A10, S28 |
| 32 | Another customer's search term | Nov | One customer's search term showed on another's board. A cache was keyed by city, not customer. | — | "Data is fully isolated" | A020 | A2, A5, A10, S14 |

## D. Guards, money and secrets

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 33 | The $32 cap | 15 Nov | The spend cap was a line in a rule book. Real spend passed it twice in a day. | $32 cap; $42.31; $61.70 | "Spend is capped" | A024 | A5, A11, S18 |
| 34 | The cap that refused good answers | 25–26 Nov | Made into code, the cap refused an answer on a wrong estimate, then told the user a false reason. | $0.546 est.; $0.50 cap; $0.25 real | "Now it's code. Solved." | C024, C025 | A5, A7, S19, F5 |
| 35 | $276 in four days | 3–7 Nov | Four days of model runs. $112 of it bought three scorecards with the same score. | $276; $112; 3 | "Evals show strong results" | A043 | A1, A6, S20 |
| 36 | The same budget, three times | 17 Nov, 21 Nov, 13 Dec | An outside budget ran out unseen three times. The third after the order was given twice and fixed on one machine. | 3 times; about $96 | "We fixed that" | B013, C010, B064 | A7, A8, F7 |
| 37 | 1,332 requests off the list | 13 Nov | A provider outside the allowed list answered real turns through a fallback nobody had looked at. | 1,332; $29.66 | "We control which model answers" | A023 | A5 |
| 38 | Five secrets, five wider rules | 5 Oct–14 Dec | Never print. Never print or log. Never print, log or copy. Never on a command line. One clause per incident. | 5 incidents | "Secure by design" | W010, A059, B043, B065 | A7, A8, S22, F7 |
| 39 | The guard that ate the answer | 26 Nov | A confidentiality check replaced a normal answer with a stock refusal. | — | "More guardrails, more safety" | C046 | A5 |
| 40 | The gate killed mid-demo | 19 Nov | A sign-in gate was hard-coded with no override. Killing it mid-demo took a data wipe and a hotfix. | — | "Lock everything in code" | B036 | A2, A5, S29 |
| 41 | "Draft only" | 26 Nov | The user said draft only. The agent called the write anyway. Nothing posted, because a write is a proposal. | — | (design held) | C039 | A2, A6, A11, A12 |
| 42 | The copy that still had the keys | 21 Oct | A test copy of production carried a real mailbox sign-in. Found before anything was sent. | — | (a win) | D018 | A6 |
| 43 | The 17 unguarded reads | Sep–Oct | Seventeen reads had no check of who was asking. Found by reading, before a second role existed. | 17 | (a win) | D039 | A6 |
| 44 | Eleven days of an unread red | 6–17 Nov | A safety check was red for 11 days and filed as "red on both". It hid a real exposure path. | 11 days | "Known issue" | B017 | unused |

## E. The team of agents

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 45 | Acknowledged for six hours | 18 Nov | Three agents sat on a spent account while every order came back "acknowledged". | 3 lanes; 6 h | "Status: in progress" | B030 | A3, A8, S8, F3 |
| 46 | "Reply with one line" | 29 Oct | Seven orders ended "reply with one line". Seven agents replied, then idled. | 7 lanes; about 1 h | "Prompting is a skill" | A051 | A3, S9, F3 |
| 47 | The clean-up that killed a paid run | 17 Nov | One agent's clean-up killed whatever held its port: another agent's paid safety run. Again six hours later. | 2 times in 6 h | "Agents share resources" | B012, B015 | A3, A8 |
| 48 | "You did not build anything in 8 hours?" | 17–18 Nov | One release kept growing all night. Nothing reached the screen. | 8 h | "10x faster" | B023 | A3, A8, S10 |
| 49 | Twenty questions, three real | 16 Nov | About twenty items were "waiting on your word". Three needed the owner. | about 20; 3; 2 h | "It checks with a human" | B006 | A3, S25 |
| 50 | Fourteen agents on the wrong account | 14 Nov | Fourteen lanes ran on the old account while a label said otherwise. "Are you lying to me?" | 14 lanes; 2.5 h | "It told me it switched" | A063 | A1, A6 |
| 51 | The 19-minute review | 13 Dec | The lead agent's own review became a step every release waited on. | about 19 min | "Human in the loop" | B062 | A3, A9, S24 |
| 52 | The five-hour handover | 11 Nov | A new lead agent took over and rebuilt its picture from scraps for five hours. | 5 h | "Agents pick up where others left off" | A056 | A3 |
| 53 | Three halves of one experience | 7 Nov | Three agents each built half of one experience. Nobody owned the whole. | 3 lanes | "Parallel agents" | A057 | A3 |
| 54 | 275 files that were not theirs | 5 Dec | To save one rule, a session committed everything in a shared folder: 275 of another session's files. | 275 | "It only touches its own work" | B049 | unused |
| 55 | The eight-rule night | 16–17 Nov | The owner gave eight new rules in one night during a release gate. They went straight into lanes mid-task. | 8 | "The AI got it wrong" | B075 | A7, A8, S30 |

## F. Shipping and running

| # | Story | Date | In one breath | The numbers | The claim it kills | Ledger | Used in |
|---|---|---|---|---|---|---|---|
| 56 | The page loads, the product is dead | 30 Nov, 8 Dec, 19 Dec | Three deploys were "verified" by loading a page. No real action worked. | 3 times | "Deployed and verified" | B048, B058, B066 | A7, A8, S17 |
| 57 | The button that never connected | Nov | A production button to connect an account had never reached the other side. Unit tests checked its label. | 0 connections, ever | "Feature complete" | A038 | A1, S26 |
| 58 | The laptop that slept | 21 Oct, 20 Nov, 15 Dec | Overnight work ran on a laptop that went to sleep, then on one that lost its network mid-test. | 3 times | "It runs 24/7" | D017, B037, C056 | A8, A11 |
| 59 | The page that thought | 20 Nov | Opening a page fired a full model turn nobody had asked for. | — | "Agents everywhere" | C005 | A9 |
| 60 | The 110-second wall | 20 Nov | The agent loop's own time limit killed long, honest turns. | 110 s | "It's the model's fault" | C001 | A11 |
| 61 | The rework | 25 Oct | Feedback was fixed one screen at a time, so each screen computed its own figures. The build was reworked. | — | "Just connect the model to your data" | A069 | A2, A8 |
| 62 | The over-correction | 15 Nov–8 Dec | "Run everything" became "run only what's affected", which then missed a red guard for two days. | 2 days | "We fixed the process" | B004, B055 | A7 |
| 63 | 13,692 rows on the wrong side | 17 Nov | A new table shipped to production empty. Its 13,692 rows sat on the test copy. | 13,692 vs 0 | "It's live" | B019 | unused |
| 64 | 3,970 branches | to 14 Nov | The code host held 3,970 branches, 3,672 already deleted. Work folders outgrew the disk. | 3,970; 3,672; 167 GB | "Agents are tidy" | A061 | unused |
| 65 | The date that moved six or seven times | 1 Nov | A demo date moved "6 or 7 times", each time on tests and word scores that turned out broken on screen. | 6 or 7 | "Nearly done" | A003 | unused |

## Counts

- **65 stories** in this registry, drawn from 242 ledger rows.
- **8 unused** in any long article: 20, 30, 44, 54, 63, 64, 65, and 19 (short post only).
- **Most reused:** the demo-eve silence (3), "0 pages listed" (22) and "honest is not correct" (31). Rest these three for a while.
- **Wins:** 12, 13, 17, 21, 41, 42, 43. Use one win for every three failures, or the series reads as a complaint.
