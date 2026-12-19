# Paley midpoint batches: the first two moments miss exact extinction

Use the square set R including zero in F_p. A witness u in R passes nonzero mark s iff u−s is in R. As in the [weighted one-mark law](https://github.com/eliottcassidy2000/math/blob/9938f963b222481534304f89161d3b24b3eb30a2/research/weil-gilbreath-paley-weighted-midpoint-without-replacement.md), put weight w_u on each live witness. Here choose a uniform k-subset of nonzero marks, and let Z be the surviving weight after every mark must pass. This is a finite residue experiment, not a prime-gap probability model.

## Exact sampling law

For any nonempty set U of witnesses let c(U) count the nonzero marks passing all witnesses in U. The exact probability that all of U survive is B(c(U)), where B(j)=binomial(j,k)/binomial(p−1,k) (zero if j<k). This is subset counting, not an independence approximation. Let p=4n−1 be prime. Every singleton has c=2n−1 and every distinct pair has c=n−1 by the one-mark character calculation. Writing W=sum w and V=sum w² gives
```
E Z   = W B(2n−1)
E Z²  = V B(2n−1) + (W²−V) B(n−1).
```
The first two moments are universal at *all* sampling depths, but the extinction probability uses higher intersections.

## Infinite-family obstruction and smallest fixture in that family

Take three witnesses of unit weight and one random mark. If c is their common pass count, inclusion-exclusion gives exactly n−2−c marks that extinguish the whole triple. Averaging c over triples of all 2n square witnesses gives
```
(p−1) binomial(n,3) / binomial(2n,3) = (n−2)/2.
```
Indeed for each nonzero s the live set in R has size n: this is the full-set first-mark count on the tournament side. If n is odd and n≥3 (p≡3 mod 8, p≥11), the average is a half-integer. Thus there exist two triples with extinction probabilities differing by at least 1/(p−1), while both moments coincide at every sampling depth. Also the exact extinction probability for a uniform random triple and uniform mark is (n−2)/(2(p−1)); that average does not control a named triple.

At p=11, U={0,1,3} has survivor-count histogram (1,3,6,0) at counts 0,1,2,3. V={0,1,5} has (0,6,3,1). Enumerating the ten marks, s=4 alone kills the first triple, and no mark kills the second (s=7 passes all of the second). Mean 3/2 and variance 9/20 agree. For two distinct marks, both extinction probabilities equal 18/45: the triple term disappears because their c values are 0 and 1. More generally inclusion-exclusion on three witnesses gives 1−3B(2n−1)+3B(n−1)−B(c), exactly locating when the triple statistic is hidden by the batch size.

## Atlas transfer and scope

The [matched prime-tuple comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/5b17ff671309b523789bd0b278202ea80bf62000/concepts/local-update-global-read/prime-adjacency-linear-crt-cost.md) already separates joint residue marks from actual adjacency. The present obstruction is internal to the residue model: even there, a moment closure can lose extinction information. [Odd-cycle deletion](https://github.com/eliottcassidy2000/math/blob/2d5275d02c30f4b0935fcd74b8debab4a01490c2/01-canon/theorems/THM-311-lemma-a-d2.md) keeps track of a named pair-partner not visible in independence degree alone. [The invariant-graph certificate](https://github.com/eliottcassidy2000/math/blob/d9d4d58c4a3777c4132d62c3939e60e9fb810948/05-knowledge/results/jc3_invariant_graph_low_degree_search_20260818.out) uses a simultaneous coefficient ideal instead of isolated tests (analogy; no degree extrapolation). [The mobile-triangle audit](https://github.com/eliottcassidy2000/math/blob/9f9bac37c83c839cb5fd3fe2220991232a87b2b2/05-knowledge/results/session228_recursive_constructions_20261108/mobile_audit/AUDIT.md) gives concrete different outputs at a common sidecar. None of these identifications models the actual deterministic succession of primes or settles Gilbreath.
