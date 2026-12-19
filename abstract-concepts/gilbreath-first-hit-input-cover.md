# First-hit input covers and bounded-state suffixes

**Carrier.** An ordered list of integer folds, with each hot site an absorbing first-hit test for the outgoing states 0 and 1.

**Mark.** The old position and the maximal input reaching that position as the first hit. The latter is one more than the integer prefix sum there; retain the old parity to resolve low increments. This extends [staircase address versus survival](gilbreath-staircase-address-survival.md) along the *input* axis rather than the time/depth axis.

**Move and composition.** Above the height cap, subtract a prefix sum until entering the bounded interval; below the cap, compose suffix transition tables. This separates the absolute input scale from the state width. Guards that agree on all low inputs concatenate under this decomposition: a repeated height H adds exactly H to the first separating input in the sharp construction.

**Related mechanism.** [Balanced bond charges](https://github.com/eliottcassidy2000/math/blob/7b5b3d0c3ffa482a3757add883de43d226f401d9/research/graphic-charge-bipartite-odd-prime-scalar-and-plateau.md) retain named prefix sums to exclude collisions with another subset-sum menu. There the values are residues and the property is disjointness; here they are ordered right endpoints and the property is first passage. The distinction from a cutoff on the *output depth* is essential.

**Scope.** [Exact compiler, sharp synthetic cutoff and actual local-window replay](https://github.com/eliottcassidy2000/math/blob/8331600fec4d7f4d6a953c087131fa23d0e4173f/research/gilbreath-first-cooling-sharp-half-gap-search.md). The sharp guarded families do not assert occurrence on consecutive primes.
