# Shared core, short petal

**Carrier.** One baseline bit word and alternatives whose difference supports form a sunflower, with once-only physical queries and at most t false reports. Alternative words can have the same desired output.

**Operation.** Ask for a valid decision rather than recover the hidden world. For a more general recourse problem, first form the hypergraph of minimal sets of worlds that eliminate every output. Pair-distance tests suffice exactly when each relevant obstruction is a pair; this is a fact about the failure relation, not Helly for Hamming balls.

**Sharp consequence.** With m disjoint petals, one of length at most t, let c be the size of the shared core truncated at 2t+1. If c plus shortest petal length is at most 2t, the decision is impossible. Otherwise fixed and adaptive costs coincide at c + m(2t+1−c). A short petal forces queries into the core: an adversary spends its first t lies there and replies zero on the petals, forcing residual checks in each petal. Removing a shared flag costs m−1 additional reads until feasibility fails.

**Witness.** The shift-15 six-read bank has t=2, a 4-flag core and petals of lengths 2 and 4. Three of those four shared flags are distinct singleton guards at site 64: equal truth columns are not the same physical contact. Compare Euler's independent bands, where sharing is absent and feedback does save reads. [Proof and application](https://github.com/eliottcassidy2000/math/blob/0e06e202791f33c01b6cfeb3ad5d7b9502f58dca/research/fermat-gilbreath-shared-core-sunflower-flag-budget.md).
