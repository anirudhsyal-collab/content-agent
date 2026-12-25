---
title: "Location intelligence beyond the heat map: scoring demand, presence and opportunity by catchment"
description: "How about 5,800 stores became 1,300 catchments and a short list of 70. Three formulas, their limits, and where an AI agent earns its place."
seo_title: "Location Intelligence Beyond the Heat Map"
primary_keyword: "location intelligence for retail"
secondary_keywords: "geospatial analytics, hexagon catchments, whitespace analysis"
category: "Location Intelligence"
role: spoke
schema: Article, FAQPage, BreadcrumbList
slug: geospatial-intelligence
author: Anirudh Syal
publisher: SingleInterface
canonical: https://blog.singleinterface.com/geospatial-intelligence/
date: 2026-12-24
series: From theory to practice
part: 13
---

# "Location intelligence" is usually a heat map. Here is what it takes to make it a decision.

**In short**

- Opportunity = demand × (1 − presence), scored per hexagon catchment.
- About 60 of the 70 priority clusters were markets the brand had already entered.
- Use a formula for the map and an agent for reading, watching and explaining.

**From theory to practice: the geospatial piece.**

**The theory:** "Our AI-powered location intelligence platform identifies your next high-growth markets in real time."

**The practice:** it is a heat map. It is red where the cities are. You already knew where the cities are.

I have sat through this demo many times. A map of the country, a glow over the metros, a confident voice. Then someone from finance asks, "Which three pin codes, and why those three?" and the glow has no answer.

Here is the version that does have an answer. I have built it for a tyre brand: a national network of tyre shops, a few thousand doors counting rivals'. It is not magic. It is three small formulas and a great deal of cleaning.

## Start with every door, not just yours

The study began with about 5,800 store records: the brand's own stores and its rivals'. Ten had a location that did not match their address and were removed.

That first step is where most "intelligence" quietly dies. If the pins are wrong, everything after is decoration. In another build I once shipped a gap of 1,232 "missing services" that turned out to be cash machines, which are not supposed to have that field at all. The number was computed correctly. It was computed from the wrong kind of thing.

Clean first. Count what you dropped. Say so.

## Cut the country into catchments

A state is not a market. A city is barely one. A person buys within a few kilometres.

So the country was cut into hexagons, the same grid ride-hailing and delivery companies use, and every store was dropped into its cell. About 5,800 stores became about 1,300 clusters across more than 30 states.

More than half of those clusters, hold three or more stores. That matters. With fewer than three you are reading noise, so those cells stay in the data and stay off the action maps.

## Score each cluster with three numbers

**Demand.** How much is happening here? The signal is review volume: a person who reviews a store has visited it. It is public, it is the same for every brand, and nobody can inflate it from inside. It is log-scaled, because a handful of metro clusters would otherwise drown the rest, then set between 0 and 1.

**Presence.** How much of it is ours? Our stores divided by all the stores in the cluster. Zero is whitespace. One is dominance.

**Opportunity.** Demand × (1 − presence).

That last line is the whole idea. High demand where you are absent scores high. High demand where you already dominate scores near zero. Low demand scores low whatever you do. One multiplication, and it cannot be fooled by a busy market you already own or an empty one nobody wants.

## Then let the arithmetic choose the action

Every cluster falls into a track by rule, not by opinion:

- **Expand:** strong demand, and we are not there at all.
- **Cannot miss:** strong demand, we are there, and we hold under 40%.
- **Defend:** strong demand, and we hold over 40%.
- **Ignore for now:** low demand.
- **Monitor:** everything else.

Across the country, the result was this:

| Track | Clusters |
|---|---|
| Cannot miss | about 60 |
| Expand or defend | under 10 |
| Monitor | about 200 |
| Ignore for now | about 1,000 |
| **Total** | **about 1,300** |

Read that table again, because it is the opposite of a heat map.

Seventy clusters deserve money now. One thousand and nineteen can be left alone. And the biggest group that matters is not new markets. It is about 60 places the brand **already entered and under-served**. The growth was not in the whitespace. It was in the gap between demand and share, in markets already proven.

A heat map would have told this brand to open in big cities. The arithmetic told it to fix sixty-two catchments it was already standing in.

## What this does not do, said plainly

I hold my own work to the same standard I hold the vendors to.

- **Review volume is a proxy for demand, not sales.** It favours older stores and denser cities. Until it is tested against a quarter of real sales, it is a strong signal, not a measurement.
- **It is a snapshot.** It was true on the day the data was read.
- **It counts reviews. It does not read them.**
- **Every store counts as one door**, flagship or kiosk.
- **The thresholds are judgement.** Sensible, and still chosen.

If your location-intelligence supplier cannot give you their version of this list, they have not looked.

## Where AI actually earns its place

Not in drawing the map. A formula draws the map, and a formula is cheaper, faster and the same every time. If automation is enough, use automation.

The agent earns its place in what a formula cannot do:

1. **Reading what people wrote.** Not how many reviews, but what they asked for and did not find.
2. **Watching.** Re-reading each priority catchment every week and saying what changed: a rival opened, a rating slid, a listing lost its hours.
3. **Checking our own doors.** Is each store findable, in the right category, with the right pin?
4. **Answering the follow-up.** "Why those three?" in plain words, with the rows behind it, and one proposed action that waits for a yes.

That is scanning. It sits on top of the scoring. It does not replace it, and it should never be allowed to invent a number the scoring did not produce.

## What the research says

The scoring here has a long academic line behind it, and the research also marks its limits.

Catchment thinking goes back to 1964, to the model that treats a trading area as a matter of probability: the chance a shopper uses a place rises with what it offers and falls with the travel time to reach it [1]. That is why I plan by hexagon and not by city. A city boundary is an administrative fact. A catchment is a behavioural one.

Using reviews as a demand signal is supported, with a warning attached. Economists showed that data from a review platform can track local business activity ahead of official statistics, and that it works better in denser, wealthier and more educated areas [2]. So the signal is real and it is uneven. It is the caveat I listed: review volume favours dense cities.

A second warning. A study of restaurant revenue found that a one-star rise in rating went with a 5 to 9 percent rise in revenue, but only for independent businesses. For chains it found no such effect [3]. Reviews do not mean the same thing for every kind of business. A model built for one sector should not be carried to another unchanged.

That is why the last step on my list is a test against real sales.

## What to do

1. Put every store on the map: yours and theirs. Count what you had to throw away.
2. Plan by catchment, not by city.
3. Score demand, presence and opportunity separately. Multiply only at the end.
4. Let a written rule assign the action. Publish the rule.
5. Look hardest at where you already are. That is usually where the money is.
6. Tag every figure: measured, derived or estimated.
7. Add the agent for reading, watching and explaining. Keep it away from the arithmetic.
8. Test the demand signal against real sales before you call it predictive.

Location intelligence is not a colour on a map. It is a short list, a reason for each line, and the nerve to say which thousand places you are going to ignore.

## Frequently asked questions

**What is the difference between a heat map and location intelligence?**

A heat map shows where activity is high, which is where the cities are. Location intelligence scores each small catchment on demand and on your share of it, and gives a short list with an action for each.

**How is opportunity calculated?**

Opportunity is demand multiplied by one minus presence. Demand is how much is happening in a catchment. Presence is your stores as a share of all stores there.

**Is review volume a reliable measure of demand?**

It is a useful public signal and a proxy. It favours older stores and denser cities. Test it against a quarter of real sales before relying on it.

## References

1. Huff, D. L. (1964). Defining and Estimating a Trading Area. *Journal of Marketing, 28*(3), 34–38.
2. Glaeser, E. L., Kim, H., & Luca, M. (2017). Nowcasting the Local Economy: Using Yelp Data to Measure Economic Activity. NBER Working Paper 24010.
3. Luca, M. (2011). Reviews, Reputation, and Revenue: The Case of Yelp.com. Harvard Business School Working Paper 12-016.

## Read next

- [Where to open the next store](https://blog.singleinterface.com/where-to-open-the-next-store/)
- [Is the pin true?](https://blog.singleinterface.com/is-the-store-location-pin-true/)
- [Apple Business listings: the guide](https://blog.singleinterface.com/apple-business-listings-guide/)

*Questions on this? [Anirudh Syal is on LinkedIn](https://www.linkedin.com/in/anirudhsyal).*

## Key takeaways

1. Opportunity = demand × (1 − presence), scored per hexagon catchment.
2. About 60 of the 70 priority clusters were markets the brand had already entered.
3. Use a formula for the map and an agent for reading, watching and explaining.

*Part of the series “From theory to practice”: what I learned building an enterprise product with a team of AI agents. Every event is real and dated.*
