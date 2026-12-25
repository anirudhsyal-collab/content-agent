---
title: "Location data quality: why every store pin needs a confirm step"
description: "Every store appears in a dozen places online and most disagree. The six-step loop that keeps a location true, and why the store must confirm it."
seo_title: "Store Location Data Quality: Is the Pin True?"
primary_keyword: "store location data quality"
secondary_keywords: "nap consistency, listing accuracy, location verification"
category: "Location Intelligence"
role: spoke
schema: Article, FAQPage, BreadcrumbList
slug: is-the-store-location-pin-true
author: Anirudh Syal
publisher: SingleInterface
canonical: https://blog.singleinterface.com/is-the-store-location-pin-true/
date: 2026-12-25
series: From theory to practice
part: 19
---

# Before you score a single market: is the pin even true?

**In short**

- Every store appears in a dozen places online, and most of them disagree.
- A wrong pin loses the customer, and it makes a good store look quiet to head office.
- Let a model reconcile and propose. Let the store confirm, in two taps. Put a date on every record.

**From theory to practice: the geospatial layer, part five.**

**The theory:** "We ingest location data from dozens of sources into our geospatial platform."

**The practice:** every store lives in a dozen places online. Most of them disagree. Ingesting all of them gives you a dozen answers and no truth.

This is the unglamorous piece of the series, and the one everything else stands on. Every catchment score, every "open here", every closure audit starts with a dot on a map. If the dot is wrong, the rest is careful arithmetic on a mistake.

## How wrong, in practice

Four small cases, each one real.

**Ten stores in the wrong place.** A national study of tyre shops began with about 5,800 store records. Ten had a location that did not match their address and were dropped. Ten is small. It is also ten catchments that would have been scored for stores that were not there.

**1,232 gaps that were not gaps.** In our own product a count of 1,232 "missing services" turned out to be cash machines, which are not meant to have that field. The count was computed correctly from the wrong kind of thing.

**A website that belonged to someone else.** On 8 December a brand was set up with a web address typed from memory. It was another party's site. The first live read showed that site's figures as the brand's own.

**The shop that moved.** A pattern that turns up in almost every network: an outlet that changed address two years ago and still shows the old one online. Customers drive to an empty unit. The network then wonders whether to open a new store nearby.

None of these is an analytics failure. All of them corrupt the analytics.

## A wrong pin does two kinds of damage

**It loses the customer.** The person who cannot find the door, or finds it closed during hours the listing called open, does not complain. They go to the next result.

**It lies to the head office.** This is the one people miss. Demand is read from what customers do: searches, calls, requests for directions. A store that cannot be found generates none of them. So it looks like a store nobody wants. In one network I studied, half the branches in some clusters had no reviews at all, and the same branches looked quiet in the demand figures. A neglected listing does not only cost sales. It makes the case for closing a good store.

## The loop that keeps a pin true

There are six steps, and the order matters.

**1. The open web.** Start from where the store already appears: maps, directories, the brand's own site, social pages, review sites. Accept that they disagree.

**2. Scan.** Read all of them, continuously. A location is not a record you load once. Hours change, a road is renamed, a competitor edits a listing.

**3. Reason.** This is where a model earns its place. It compares the sources, weighs which is more likely right, and settles on one answer with its reasons. A formula cannot do this, because the conflicts are in words: "near the old bus stand", "opposite the temple", two spellings of one street.

**4. Enrich.** Add what no map knows: the landmark people actually navigate by, which side the entrance is on, the real opening hours, the services offered inside.

**5. Confirm.** The step that makes it true. The store's own manager confirms, in two taps on the messaging app they already use. Nobody else knows whether the shutter is on the main road or the lane.

**6. Publish.** Push the confirmed record everywhere a customer looks: search, maps, the brand's store locator, and now the assistants that answer "where can I buy this near me".

Then it repeats.

## Why the confirm step is the one that matters

Take it out and you have a data-cleaning service. Every supplier has one. It guesses well, and it is wrong in exactly the cases that matter: the new store, the moved store, the store with unusual hours.

Put it in and something changes. The record now has a source, a person and a date. It is what I called memory earlier in this series: who said it, when, for what scope, with a date to check it again. And the person closest to the fact is the one keeping it.

It also has to be nearly free for the manager. Two taps, in an app they already have open. Ask for a login and a form and the loop dies in a month.

## Where the agent belongs, and where it does not

It belongs in steps 2 to 4: scanning, reconciling conflicting text, proposing the enriched record. That is judgement over messy language at a scale no team could manage.

It does not belong in step 5. A model may propose. The store confirms. And nothing is published as fact that a person has not agreed to, or that does not carry a read date.

That is the same rule as everywhere else in the SingleInterface product: a write is a proposal that waits for a yes.

## Where I would be careful

**A confirmation can be wrong too.** A manager tapping yes to get rid of a prompt is not verification. Watch for stores that confirm everything in two seconds.

**Truth has a date.** A pin confirmed last year is a claim, not a fact. Every record needs the day it was last confirmed, and a day it must be asked again.

**This is the floor, not the product.** True pins sell nothing by themselves. They make every later number worth reading.

## What the research says

Data quality has been studied for thirty years, and the findings are less obvious than "be accurate".

The standard paper asked the people who use data what quality means to them. Accuracy was only one answer. They also needed data to be timely, complete, believable and fit for the task at hand [1]. A store address that was correct last year fails on timeliness. A listing with no hours fails on completeness. Both are "accurate" by a narrow test and useless to a customer standing outside.

Why should the store confirm, and not a central team? Geography has a name for it. Ordinary people on the ground act as sensors, holding local knowledge that no central source has, and they can be organised to contribute it [2]. The store manager is the best sensor a network has for its own doors. The two-tap confirm is how you plug that sensor in.

And why does this plumbing deserve an article? Because in production systems the model is the small part. The classic paper on the subject lists data collection and verification among the large boxes around a small one [3]. In location work, the pin is that data. Everything clever happens after it, and inherits its errors.

## What to do

1. Before any market analysis, count how many of your store records disagree with each other across the main sources.
2. Report what you dropped and why. Ten of about 5,800 is a fact worth a line.
3. Check listing health before you trust any demand figure read from listings.
4. Let a model reconcile and propose. Let the store confirm.
5. Make confirming a two-tap job in a tool the manager already uses.
6. Put a confirmed-on date on every location record.
7. Publish one record everywhere, including to the assistants.

Every map is an argument. The pins are its premises.

## Frequently asked questions

**Why does a wrong store location matter if the address is roughly right?**

A customer who cannot find the door goes to the next result. And because demand is read from searches, calls and direction requests, a store that cannot be found looks like a store nobody wants.

**Who should confirm a store's location?**

The store's own manager. A model can compare sources and propose a record. Only the person at the store knows which side the entrance is on and when the shutter really opens.

**How often should a location record be checked?**

Every record should carry the date it was last confirmed and a date to ask again. A pin confirmed a year ago is a claim, not a fact.

## References

1. Wang, R. Y., & Strong, D. M. (1996). Beyond Accuracy: What Data Quality Means to Data Consumers. *Journal of Management Information Systems, 12*(4), 5–33.
2. Goodchild, M. F. (2007). Citizens as Sensors: The World of Volunteered Geography. *GeoJournal, 69*(4), 211–221.
3. Sculley, D., Holt, G., Golovin, D., et al. (2015). Hidden Technical Debt in Machine Learning Systems. *Advances in Neural Information Processing Systems 28*.

## Read next

- [Location intelligence beyond the heat map](https://blog.singleinterface.com/geospatial-intelligence/)
- [Where to open the next store](https://blog.singleinterface.com/where-to-open-the-next-store/)
- [Apple Business listings: the guide](https://blog.singleinterface.com/apple-business-listings-guide/)

*Questions on this? [Anirudh Syal is on LinkedIn](https://www.linkedin.com/in/anirudhsyal).*

## Key takeaways

1. Every store appears in a dozen places online, and most of them disagree.
2. A wrong pin loses the customer, and it makes a good store look quiet to head office.
3. Let a model reconcile and propose. Let the store confirm, in two taps. Put a date on every record.
