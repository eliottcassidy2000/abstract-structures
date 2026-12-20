# A sharp hard cap for local A4 Euler-score observations

The [zero-first adaptive read](https://github.com/eliottcassidy2000/math/blob/32c3813b2cf130741c26986a5b1e07bd2e636ce2/research/gauss-a4-euler-characteristic-adaptive-sufficient-read.md) minimizes limiting expected exact-recovery cost at known orientability. The [identity-bit stopped walk](https://github.com/eliottcassidy2000/math/blob/db7789e138d15482d55b9102a8e3645232a59ad9/research/erdos-gilbreath-a4-adaptive-identity-read-budget.md) prices another expected-budget objective. Here the budget is a deterministic per-tape ceiling, and arbitrary adaptive local Boolean queries are allowed.

## The exact curve

For the independent/nonorientable reference take independent fixed counts Z=0,1,4 with probabilities 1/4, 2/3, 1/12. The centered Euler score, up to deterministic normalization, is W=product of j(Z), with j=(-1,0,3). Its squared norm is 1. The fraction retained by transcript T is E[(E[W|T])²]; equivalently this is the fraction of reference Fisher information in the affine family with score W.

Below F queries the optimum is zero. At F+k queries (0≤k≤F) the exact optimum is

    E[(3/11)^max(0,B-k)],   B ~ Binomial(F,1/4).

First ask every face whether it fixes all four colors. Refine up to k negative answers by asking whether the face fixes exactly one. This attains the optimum; there is no need to adapt the initial questions. This optimizes neither expected query cost nor finite testing TV away from the reference.

## Proof

Fix any private random seed. Every transcript leaf is a Cartesian product of surviving symbol sets S_i, even when the next coordinate and query depend on the answers. Tilt the reference by W²; it remains independent with probabilities 1/4 for 0 and 3/4 for 4 (no 1). On any leaf of positive tilted mass, its information contribution divided by that mass is the product of local factors

    (E[j|S_i])² / E[j²|S_i].

An unqueried face contributes zero, and a known face contributes one. For a face left with a two-element set the possible factors are 3/11 on {0,1}, 1/9 on {1,4}, and zero on {0,4}. Leaves of zero tilted mass contribute zero by Cauchy–Schwarz.

Under the tilted law, the first query at each new face leaves ambiguity with conditional probability at least 1/4, whatever the past: it partitions three symbols into a singleton and a pair. Pad histories that stop early with arbitrary first queries on untouched faces (their true payoff is zero). The total A of initial ambiguities therefore stochastically dominates Binomial(F,1/4), by coupling each conditional probability with a fresh uniform. Refined or repeated queries cannot undo an ambiguity without using at least one extra query. Thus the leaf factor is at most (3/11)^max(0,A-k), and stochastic domination proves the bound. Identity-first realizes ambiguity with probability exactly 1/4 at every face and every unrefined ambiguous factor is 3/11, giving equality. Conditioning on private coins also bounds randomized protocols.

At k=0 the formula gives (9/11)^F. If k=F/4+c sqrt(3F)/4+o(sqrt(F)), the fraction tends to the normal CDF at c: the geometric tail above k contributes O(F^-1/2) using the maximum binomial point mass. Thus the transition for constant fractional information occurs at 5F/4 total queries, with a square-root window, despite exact likelihood recovery costing only 3/2+o(1) queries on average with no hard cap.

## Independent check and structural connections

Bellman recursion over tuples of surviving bitmasks maximizes the sum of two child values for every split of every local mask, or stops at the product of local squared weighted sums divided by cell masses. It agrees in all 44 tested (F,k) pairs for F=1,…,8, across 55,970 memoized states. This is a finite palette model, not a bound on prime gaps or a proof of Gilbreath.

- [Cake and bagel Pascal rows](https://github.com/eliottcassidy2000/math/blob/da33b432601ab1a7124b9aed7d5217d2df13ad5b/07-reflections/cake-bagel-and-fibonacci-are-one-pascal-triangle-boxeph-S207.md): fixed geometric depth discards higher binomial layers; here k preserves the first k layers exactly but the higher layers have a geometric weight instead of being discarded.
- [Petersen seven-port support containment](https://github.com/eliottcassidy2000/math/blob/7d21b9fdcfaa30e723b92a51ebe02d35ff57b250/05-knowledge/results/black_descent_20261020c/snarks.md): fixed port order makes gluing safe under containment. Here Cartesian transcript support is likewise the object to preserve, but support alone cannot give the coefficient: two ambiguous ports with equal cardinality can differ by 3/11 versus 1/9.
- [Odd-leg Moore multipliers](https://github.com/eliottcassidy2000/math/blob/f683f0bceaf7543a37fa9303f4515390eec36e5f/05-knowledge/results/odd_leg_fifteen_chanpak_20261203/MOORE.md): an individually attainable multiplier does not imply simultaneous attainment. Here a cheaply decidable single question does not imply a cheap tape; the product tilt prices the joint survival explicitly. The elliptic-curve reduction in that source is not used in the proof.
