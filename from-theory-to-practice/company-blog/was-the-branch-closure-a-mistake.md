---
title: "Auditing branch closures with geospatial data: eight dimensions against three"
description: "A network closed branches on three variables. Scored on eight, most of a sample sat in catchments with live demand. How to audit a closure honestly."
seo_title: "Was Closing That Branch a Mistake? How to Audit It"
primary_keyword: "branch closure analysis"
secondary_keywords: "network rationalisation, closure audit, branch network"
category: "Location Intelligence"
role: spoke
schema: Article, FAQPage, BreadcrumbList
slug: was-the-branch-closure-a-mistake
author: Anirudh Syal
publisher: SingleInterface
canonical: https://blog.singleinterface.com/was-the-branch-closure-a-mistake/
date: 2026-12-25
series: From theory to practice
part: 16
---

# You closed the branch. Was it a mistake?

**In short**

- A network chose its closures on three variables. Scored on eight, 83 of a sample of 100 sat in catchments with live demand.
- Rivals who stay are evidence of demand. A neglected listing can make a good branch look quiet enough to close.
- The sample was not random, and every closure failed something. Score the branches you kept before you believe the table.

**From theory to practice: the geospatial layer, part two.**

**The theory:** "We rationalised the network using data."

**The practice:** the data was three columns. Latitude, longitude, and how long the branch had been open.

Closing a branch is the most confident decision a network makes. It is rarely revisited, because the evidence that it was wrong belongs to someone else: the rival who stayed. Here is what it looks like when you go back and check.

## The audit

*Network figures are rounded so the network cannot be identified. The pattern is exact; the counts are approximate.*

A stock-broking firm had closed several thousand partner locations. Its model for choosing them used three variables: where the branch was, and its tenure.

We took a sample of 100 closed locations across more than 20 cities and a dozen states and scored each one on eight things the original decision had not seen:

1. **Catchment demand.** Are people nearby searching, calling and asking for directions for this service?
2. **Affluence.** Can the people here afford it?
3. **Road network.** Can they actually reach the branch?
4. **Long-run prosperity.** Has this area been well-off for years, or only recently?
5. **Associated buying.** Are people here buying the neighbouring products?
6. **Footfall.** How many people pass the commercial streets around it?
7. **Competitor density.** How many rivals are within 2.5 km?
8. **Establishment density.** How much business is there at all?

Each is scored from 0 to 1 against the whole country, with a line above which closing looks questionable.

## What came back

Out of the 100:

| Dimension | Closures above the line |
|---|---|
| Catchment demand | 83 |
| Affluence | 68 |
| Road network | 59 |
| Long-run prosperity | 55 |
| Associated buying | 54 |
| Footfall | 51 |
| Competitor density | 46 |
| Establishment density | 37 |

Thirty closures were above the line on six or more of the eight. Fifty-eight on three to five. Twelve on two.

One location scored between 0.71 and 0.99 on every dimension. Seventeen rival outlets sat within 2.5 km of it. They stayed. The network left.

## The idea that turns the usual logic over

Most closure models treat rivals as a reason to go. Crowded market, thin share, leave.

This audit reads rivals the other way. Seventeen competitors paying rent on the same streets is seventeen independent votes that the demand is real. They have done your market research and published the result as a shopfront.

And the opposite case is not a reason to leave either. One closed location had almost no rivals near it, with affluence at 0.88 and demand at 0.82. No competition in a rich, searching catchment is not an empty market. It is an unclaimed one.

## The part nobody expects: a bad listing can close a good branch

This is the finding I would put on the first slide.

Demand in this model is read partly from calls and direction requests on each branch's public listing. Those only happen when someone finds the listing. A branch with no reviews ranks lower, is found less, and so generates fewer calls.

In some clusters, half the network's branches had no reviews at all. Rivals in one cluster were collecting about 20 reviews per branch per year against the network's 12.

Follow the chain. A neglected listing makes a branch look quiet. A quiet-looking branch goes on the closure list. The closure "confirms" the model. Nobody ever learns that the demand was there and simply could not find the door.

That is why hygiene work and strategy work are the same work. If your listings are wrong, your network decisions are being made on a distorted picture of your own demand.

## Now the honest part

I have shown you a striking table. Here is how I would attack it if a supplier showed it to me. I hold my own work to this.

**The sample was not random.** It was weighted toward the cities where closures were heaviest. So "83 of 100" describes this sample. It does not describe the thousands not examined, and nobody should multiply it out.

**Every one of the 100 was above the line on at least two dimensions.** A test that everything fails is not yet separating good closures from bad ones. The check that matters: score 100 branches the network kept open. If most of those look the same, the model is describing cities, not mistakes.

**Seven of the eight lines sit at 0.70.** That is a starting value, not a fitted one.

**The eight overlap.** Affluence, prosperity, establishment density and associated buying tend to rise together. "Above the line on four" may be one fact counted four times.

**Above the line is not the same as wrong.** A branch can sit in a rich, busy catchment and still lose money because of its rent, its manager or its floor. The audit shows which closures to re-examine. It does not prove any single one was a mistake. Only an outcome does that: what happened to demand in that catchment in the year after, and who captured it.

None of this weakens the method. It is what turns a strong slide into a result a finance head will sign.

## What the research says

Three old results and one recent one sit behind this piece.

Why read rivals as a signal? Because sellers cluster for a reason. A 1929 paper showed that competing sellers are drawn toward the same location, and it has shaped location theory since [1]. Seventeen rivals on your street are not an accident. They are where the customers are.

Why do I insist the sample cannot be multiplied out? Because a result estimated from a sample that was not chosen at random is biased in a way that has a name and a Nobel prize attached: sample selection bias [2]. A sample weighted toward the heaviest closures tells you about the heaviest closures.

Why is "above the line" not "wrong"? A useful distinction from economics: some decisions need a prediction and some need a cause [3]. "Is there demand in this catchment?" is a prediction, and the audit answers it. "Did closing this branch lose us money?" is a causal question. Only an outcome, or a comparison with branches that stayed open, answers that.

And on the demand signal: review-platform data does track local business activity, but more reliably in dense, well-off areas [4]. Which is where most of this sample sat. Another reason to test it elsewhere.

## What to do

1. List what your last closure decision actually used. If it fits on one hand, go back.
2. Score closed locations on demand, wealth, access and rivals, not on tenure.
3. Read rival density as evidence of demand before reading it as a threat.
4. Check listing health before you trust any demand figure taken from listings.
5. Score a matching set of branches you kept. Without it you cannot tell a mistake from a city.
6. Follow one closed catchment for a year. Who got the customers?
7. Put a gate on the next closure: no branch closes without this check.

The cheapest branch to open is the one you should not have closed.

## Frequently asked questions

**How can you tell if closing a branch was a mistake?**

Score the closed location on what the decision did not see: catchment demand, affluence, access and rivals. Then compare with a matching set of branches that stayed open.

**Does a high score prove the closure was wrong?**

No. It shows which closures to re-examine. Only an outcome proves a mistake: who captured that catchment's customers in the year after.

**Why would a bad listing lead to a closure?**

Demand is read partly from calls and direction requests. A neglected listing is found less, so the branch looks quiet, and quiet branches get closed.

## References

1. Hotelling, H. (1929). Stability in Competition. *The Economic Journal, 39*(153), 41–57.
2. Heckman, J. J. (1979). Sample Selection Bias as a Specification Error. *Econometrica, 47*(1), 153–161.
3. Kleinberg, J., Ludwig, J., Mullainathan, S., & Obermeyer, Z. (2015). Prediction Policy Problems. *American Economic Review, 105*(5), 491–495.
4. Glaeser, E. L., Kim, H., & Luca, M. (2017). Nowcasting the Local Economy: Using Yelp Data to Measure Economic Activity. NBER Working Paper 24010.

## Read next

- [Open, merge, relocate, renew](https://blog.singleinterface.com/open-merge-relocate-renew-store-network/)
- [Where to open the next store](https://blog.singleinterface.com/where-to-open-the-next-store/)
- [Apple Business listings: the guide](https://blog.singleinterface.com/apple-business-listings-guide/)

*Questions on this? [Anirudh Syal is on LinkedIn](https://www.linkedin.com/in/anirudhsyal).*

## Key takeaways

1. A network chose its closures on three variables. Scored on eight, 83 of a sample of 100 sat in catchments with live demand.
2. Rivals who stay are evidence of demand. A neglected listing can make a good branch look quiet enough to close.
3. The sample was not random, and every closure failed something. Score the branches you kept before you believe the table.
