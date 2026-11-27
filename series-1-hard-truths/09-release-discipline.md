# Post 9 · We released a build that didn't exist

**Series:** Enterprise agents are hard (9 of 10)
**Format:** Text

---

A reviewer released our paid proof run naming an exact build ID. By the time the run fired, that build ID no longer existed — a diagnostic rebuild had quietly overwritten the artifact in place. Same code, new identity. The run held fire, correctly, and we learned the lesson at $0 instead of in production.

Agent systems make release identity harder, not easier, because so many things can silently change what "the build" means: a rebuilt bundle, a flipped flag, a different model version behind the same endpoint, a stale cache.

What we hold now:

**A release names an exact identity** — commit, build ID, content digest. "Latest" is not an identity. If the artifact is rebuilt, it's a new release, even if the diff is empty.

**One build tree per identity.** Diagnostics never rebuild in the tree that a release points at.

**Production is the exact prebuilt artifact that was signed off — never a rebuild on the way out.** A deploy that rebuilds is a deploy of something nobody tested.

**Every run states its model, data, and target.** We once ran a full day of release gates on one model while production answered with another. "0 leaks" on the wrong model proves nothing about the right one. The config the product reads is the config the gate must read.

**Settings travel with the release.** We shipped code without its 16 feature switches once; production showed "being built" everywhere and nothing compared the two. Now the release set is diffed against production and proven by one real call per provider.

None of this is exotic. It's the boring half of agent engineering — and it's exactly the half the "agents are easy" crowd has never had to do, because demos don't have release identities.

#AIEngineering #DevOps #AIAgents
