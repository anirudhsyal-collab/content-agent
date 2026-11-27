# Post 9 · We released a build that didn't exist (v2)

**Series:** Enterprise agents are hard (9 of 10)
**Format:** Text
**Voice:** blunt where required, technical where technical, sharp otherwise

---

We released a build that didn't exist.

A reviewer released our paid proof run against an exact build ID. By the time the run fired, that build ID was gone. A diagnostic rebuild had quietly overwritten the artifact in place.

Same code. New identity.

The run held fire, correctly. Lesson learned at $0 instead of in production.

Agents make release identity harder. Too many things can silently change what "the build" means: a rebuilt bundle, a flipped flag, a different model version behind the same endpoint, a stale cache.

A release names an exact identity: commit, build ID, content digest. "Latest" is not an identity. Rebuild the artifact and it's a new release, even if the diff is empty.

One build tree per identity. Diagnostics never rebuild in the tree a release points at.

Production is the exact prebuilt artifact that was signed off. Never a rebuild on the way out. A deploy that rebuilds is a deploy of something nobody tested.

Every run states its model, data and target. We once ran a full day of release gates on one model while production answered with another. "0 leaks" on the wrong model proves nothing about the right one. The config the product reads is the config the gate must read.

Settings travel with the release. We once shipped code without its 16 feature switches. Production showed "being built" everywhere, and nothing compared the two. Now the release set is diffed against production and proven by one real call per provider.

None of this is exotic. It's the boring half of agent engineering, the half the "agents are easy" crowd has never had to do.

Demos don't have release identities.

Next, the series close: four paid runs, $1.44, every verdict failed. Best money we spent.

#AIEngineering #DevOps #AIAgents
