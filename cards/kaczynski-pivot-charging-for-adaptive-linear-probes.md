# Pivot charging for adaptive global probes

**Status:** exact finite lemma, not an unrelativized separation. [Proof](https://github.com/eliottcassidy2000/math/commit/d713b1fb99d4d1a55d80926f686684ea7a86455f).

**Object.** Independent fair bits in blocks, with a target depending on whether a whole block attains a prescribed value. A query can use all blocks at once, but must be linear over the same finite field (the proved instance uses F₂).

**Move.** Condition some whole blocks to be prescribed. Up to the first query span with a nonzero functional supported entirely on those blocks, the conditioned and unconditioned transcripts couple exactly. Select injective pivot coordinates for the final span of the unconditioned transcript, rather than trying to assign each dense query to one touched block. Any supported functional forces one of those pivot coordinates into a conditioned block. This witnesses a rank budget even though no single query is local.

**Decoder limit.** For the balanced existential–universal table this gives the same query order as bounded-error local observation. It does not obstruct a query computing a fresh nonlinear row predicate. Indeed [the degree-B row-conjunction probe](https://github.com/eliottcassidy2000/abstract-structures/commit/d300012c0d6cf7d4e5c7a2f9d0bcc3256c148b6e) creates a different model: random parities of completed predicates have one-sided error and require only a constant number of probes. An information-processing structure therefore must mark the operation, not only its reach.

**Use elsewhere.** In arithmetic comparisons the analogous question is which actual supported direction lies in the common marked observation span. Matching marginal distributions should not be interpreted as matching the common orbit. Compare [A01 and B02 of the observation atlas](kaczynski-observation-gluing-atlas.md).
