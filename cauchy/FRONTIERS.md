# Active frontiers and their first discriminating tests

These are both live alongside Pollock. The common structure is a partial-observation problem, but the notion of “complete” is different in each track.

## AS-C21 · Generalized Ramanujan for cuspidal GL_n over number fields

**Target.** Every local component of a cuspidal automorphic representation with unitary central character is tempered; at unramified finite places each normalized Satake root has modulus one. No assumption is made that the primes are unramified in the full conjecture. **Current status:** general number-field case open; individual classes, bounds and function-field theorems do not cover the quantified statement.

**Mechanism in the primary proof sources.** [Blomer–Brumley](https://annals.math.princeton.edu/2011/174-1/p18) combine global character averaging, positivity of Rankin–Selberg data and estimates on symmetric-square coefficients. A marked-place [nonvanishing argument](https://arxiv.org/pdf/1104.1067#page=12) keeps the local twist trivial while varying the rest: an excessive localized exponent would give a pole incompatible with global nonvanishing. In [Lafforgue, VI.27](https://www.laurentlafforgue.org/math/fulltext.pdf#page=189), the unramified function-field conclusion instead comes from Hecke–Frobenius and purity of weight-zero cohomology after separating nonessential contributions. Do not substitute a bound <1/2 for zero, or function-field purity for a number-field comparison theorem.

**First exact experiment.** Reconstruct the Satake polynomial from determinant and the first half of its exterior traces, using the reciprocal-conjugate symmetry, then test its Toeplitz inertia. Each distinct off-circle pair contributes one negative direction. A shorter principal Toeplitz read can be positive definite even when full temperedness fails; the rank-four rational control and the sharp uniform read length are [proved in math](https://github.com/eliottcassidy2000/math/blob/945fa61dcb65bf2ce0fd43d170fcc8516a144cb5/05-knowledge/results/cauchy_ramanujan_satake_toeplitz_resolution_20261212.md), citing the classical signature criterion. Suggested next study: identify precisely what global information would force the last missing PSD direction in a named automorphic family. A local polynomial model is not evidence that a non-tempered cuspidal representation exists.

## AS-C22 · Polynomial Hierarchy noncollapse

**Target.** Strict increase at every finite level of Boolean polynomial-time alternation. It includes P≠NP as a necessary consequence. It is not Valiant’s arithmetic hierarchy, a claim about subexponential counting, or a statement relative to some fixed oracle.

**Primary methods.** [Stockmeyer](https://doi.org/10.1016/0304-3975(76)90061-X) provides the verifier/alternation definitions. [Rossman–Servedio–Tan](https://arxiv.org/abs/1504.03398) apply random block projections that simplify the lower-depth competitor while keeping the target nearly balanced under the same induced distribution, then use this in the random-oracle model. A TQBF oracle instead collapses PH to PSPACE; a proof valid unchanged for every oracle will not settle unrelativized PH. [Toda](https://doi.org/10.1137/0220053) gives a counting-oracle containment, not polynomial counting. The OpenAI arithmetic equality-wire/cut method is recorded in [source receipt 6](SOURCE-METHODS.md).

**First exact experiment.** A root with a balanced incoming/outgoing leaf split has one directly readable rooted-triangle bit per crossing edge. It encodes alternating Boolean circuit verifiers on a physical marked tournament cube with the original quantifier blocks, and has the optimal vertex count for that direct readout. [Proof, explicit failure under the unmarked quotient, and bounded-interface elimination test](https://github.com/eliottcassidy2000/math/blob/f0a0f8118d89493ec3f39852acc38b1729a96e16/05-knowledge/results/cauchy_polynomial_hierarchy_marked_tournament_verifier_20261212.md). Next: measure elimination width in the required block order, not just a geometric treewidth that may reorder the adversaries. Completeness of the model is not separation of consecutive levels.

## The shared test plumbing

1. Specify the global claim and its allowed equivalences.
2. Give the actual finite read or local data; recover missing directions only with a proof or a counterexample.
3. Record the price and the order in which operations may be applied. In Ramanujan, exact rank and the sign of the final inertia are different; in PH, low structural width and allowed quantifier order are different.
4. Use [the atlas](ATLAS.md) and [method receipts](SOURCE-METHODS.md) to combine ideas without merging their evidence statuses.
