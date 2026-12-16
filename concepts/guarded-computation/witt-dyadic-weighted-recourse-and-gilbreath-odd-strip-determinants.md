# Weighted Witt rails can force moves at a constant chromatic count

This combines the [closed-form Witt rail count](https://github.com/eliottcassidy2000/math/blob/276c1f1b7cc346bc22532cf58ba99aeac6c10a2e/research/rh-witt-rail-count-closed-form-and-direct-coloring.md), [physical-footprint cost](https://github.com/eliottcassidy2000/math/blob/748bece5ed2846b90341fb9da1e3388b85b34192/research/rh-witt-independent-rail-length-sharp-leading-budget.md), and [optimal online chromatic recourse](https://github.com/eliottcassidy2000/math/blob/047c4d27a3e64034b64129b78e39b217e028579a/research/rh-witt-rails-growing-cutoff-optimal-recourse.md). These are finite marked-architecture results, not an RH estimate.

Use p=2, k=2a−1≥3, M=2^a, T=2 floor(D/2). The taps are the positive even degrees at most D; two distinct taps conflict when their sum is at most D and their capped valuations sum to more than k. For 5M/2≤D<4M, the conflict graph is precisely a star on center 2M plus isolated taps, with nested leaf sets:
```
cutoff start    leaves                    optimal sum of rail maxima
5M/2            M/2                       T + M/2
3M              M/2, M                    T + M
7M/2            M/2, M, 3M/2              T + 3M/2
```
The only high taps possible below 4M are M, 2M, 3M. Of these only 2M can conflict with lows, which must be odd multiples of M/2; only M/2 and 3M/2 can reach 2M within the window. Among highs only M+2M fits before 4M.

In this window T is isolated and strictly larger than 2M. Write b for the largest leaf. Some rail has maximum T, and the edge (b,2M) forces a different rail of maximum at least b. Putting all leaves together and everyone else on the rail of T attains T+b. Furthermore every minimizer has exactly two nonempty rails: another positive rail would increase that lower bound. Its smaller rail must contain every leaf, because the center has degree 2M>b, so it must be on the big rail.

Consequently the least number of rail reassignments at each of 5M/2, 3M, 7M/2 is exactly one, with no moves needed between them: move the new leaf from the big rail to the small one, and each such leaf was already present. The latter two moves are unavoidable even though the chromatic count is already two and stays two. A chromatic-only optimum can do one cumulative move in this window; joint minimum footprint and minimum rail count demand three. The same star gives [one-rail erasure](https://github.com/eliottcassidy2000/math/blob/5eeb35a426468f6117aa5212c44f8c32128b3389/research/rh-witt-rail-erasure-resilience-and-one-rail-matching.md): one removal if the center can be deleted, versus one, two, or three removals if the named center is protected.

## Odd-prime test on the Gilbreath four-strip model

The [binary atomic bank](https://github.com/eliottcassidy2000/math/blob/6d4be7a6a344a1abd15d3deb73e750c0b3dd2386/research/gilbreath-atomic-four-strip-exact-width-rank.md) has rank 3q at dyadic q and width q. In the coherent signed-difference model, after a global sign change of the spatial variable if needed and factoring the common depth, use the corresponding generators
`1, x^(3q), x^q(1+x)^q, (1+x)^(3q)`
and their shifts 0 through q−1. Monomial blocks remove the first and last q degrees exactly. The 2q by 2q central determinant has entries binomial(q,r−j) in its first q columns and binomial(3q,q+r−j) in its last q columns, with r=0,...,2q−1, j=0,...,q−1 in each half and out-of-range entries zero. Exact integer elimination gives the valuations:
```
q=2:  2^4 * 7
q=4:  2^8 * 5 * 11^2 * 13^3
q=8:  2^16 * 3^14 * 5^7 * 7^5 * 23^6 * 29^3 * 31
```
Thus at q=8 the 32 signed observations are invertible mod 11 but have rank 31 mod 31. The mod-31 rank follows also from determinant valuation 1, which implies a unique deficient Smith factor: its nonzero null marks cannot lift to a null mark mod 31². At q=2 the unique mod-7 relation is C4+(x C4)-C1-(x C2) for C1=1, C2=x^6, C4=(1+x)^6, from (1+x)^7 ≡ 1+x^7. Again it does not lift mod 49. The test fits a coherent signed chart only; arbitrary absolute-difference signs and actual infinite prime half-gaps are not controlled by it.

## Three archive transfers

- [Worpitzky and order-polytope probes](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/worpitzky_ehrhart.py) keep endpoint labels when reading path ascents. Analogously, the unlabeled star's chromatic number does not see a newly named leaf; its physical degree forces the move.
- [Balanced graceful-tree coefficient floor](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/07-reflections/rooted-tree-balanced-graceful-monomial-floor-scout-20260728.md) distinguishes a total degree budget and the largest occupied exponent. In the rail problem pay the largest degree in each class; the moving maximum leaf gives a sharpened edge lower bound rather than a multiple of two colors.
- [Multi-place Newton barcodes](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-3152-multi-place-newton-degree-barcode-and-euclidean-flag-census.md) show why per-prime obstructions should be retained rather than averaged. At strip width eight, same geometry gives different ranks at 11 and 31, and 31-adic precision detects the failure of a nonzero mod-31 lift.
