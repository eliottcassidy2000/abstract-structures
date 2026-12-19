# Conditional affinity over marked fork gaps

**Aliases:** untouched Markov interval; adaptive transcript affinity; projective odds-width budget.

**Carrier:** two latent root hypotheses in a positive binary Markov tree; a decision tree of named leaf reads.

**Operation:** given a transcript prefix and next unread leaf, retain only depths where earlier reads branch off its path. Collapse each interval between marked depths to its true ordered kernel product. Positive evidence scalings act only at marks and preserve projective width there.

**Readout:** if e is the product of the interval projective contractions, the conditional affinity of the next-answer laws is at least sqrt(1-e²). Across adaptive reads, the full two-hypothesis affinity is at least the minimum over complete transcripts of the product of their conditional lower bounds. No independence assumption is needed.

**What a coarse view forgets:** a single fork at depth n−1 gives shared prefix n−1 but leaves an unobserved interval of length n−1. For an asymmetric homogeneous kernel the bound for that next read has base |λ|, not its larger per-edge tilt envelope. A histogram of observed answer bits misses the named fork locations entirely.

**Scope:** upper bound on distinguishability, not a means of realizing favorable conditional tilts. The fixed hard-budget symmetric formula is sharp at one read, without a claim of sharpness at larger budgets. See the [proof and finite replay](https://github.com/eliottcassidy2000/math/blob/de60d094c5169957acafa36ad9595a3f0cb9f13c/research/heraclitus-adaptive-tree-untilted-suffix-odds-affinity.md) and [variance-frame companion](https://github.com/eliottcassidy2000/abstract-structures/blob/ac91f771c2529727018eeb05db00370fc872338f/concepts/exact-vs-noisy-traces/tree-broadcast-adaptive-variance-prefix-budget.md).
