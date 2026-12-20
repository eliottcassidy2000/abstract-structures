# The cutoff gives an exact broken lower wall for CRT tail comparison

The [curved continuation card](https://github.com/eliottcassidy2000/abstract-structures/blob/b99a8b78c6badda7a17e2521ae8ad69e6aa75bfa/abstract-concepts/gilbreath-crt-curved-common-tail-dominance.md) bounded the normalized suffix reads R=G(2)/G(1) and H=G(4)/G(1) by 3R−2≤H≤R³, where G(j)=∏(1−jx). The linear lower wall is sharp if the largest atom is unrestricted. At a named CRT cutoff we know a bound x≤e<1/4 on **every** atom. Put B=(1−2e)/(1−e) and C=3B−2. Then the exact sharp lower wall at fixed R in the real-weight relaxation is

    H ≥ C^k (3R/B^k − 2),     B^(k+1) ≤ R ≤ B^k.

No prime search is needed. Allowing repeated real weights is a relaxation, not an assertion that any extremizer comes from distinct primes.

## Proof

Write b_i=(1−2x_i)/(1−x_i) in [B,1]. Each corresponding fourth-channel factor is 3b_i−2, and the product of the b_i is R. For two factors with fixed product, their fourth-channel product is 9b_i b_j−6(b_i+b_j)+4. It is minimized by increasing their sum, which is maximized at an endpoint on the fixed-product arc in [B,1]². At least one entry then equals B or 1. Iterating, all but one non-unit entry equal B. This gives exactly k copies of B and one of R/B^k. For a summable infinite tail pass from the finite truncations by continuity of the wall at its knots. Equal fractional subdivision of log R still approaches the upper wall R³ under the same per-atom cap.

The independent rational replay tested 50,336 triples: for each integer p from 10 through 20, take each x_i among 0,1/p²,…,1/p, find k by exact comparisons with ((p−2)/(p−1))^k, and check the displayed inequality by cross multiplication.

## The optimizer wall needs at most three evaluations

[One continuation per prefix](https://github.com/eliottcassidy2000/math/blob/7ad54580b4fbc74096518fce51e1bb491226f129/research/gauss-gilbreath-crt-roster-no-entrance-branching.md) gives the common cutoff Q, with x≤e=1/Q and total tail mass <2e for any optimizer. Then R≥B²: the function log((1−2x)/(1−x)) is decreasing and concave, so under a bound of 2e on the total, concentrating the mass into two size-e atoms minimizes its sum. Finite pair compression and continuity prove the same for infinite tails. The only interior knot for this budget is B. Therefore for a prefix score difference a+bR+cH, if c≥0 it suffices to test the rational endpoints B²,1 and the knot B, or the endpoints and knots of a tighter certified interval. If c<0, a+bR+cR³ is concave and the two interval endpoints still suffice. For a toy strict gain, e=1/10 and R∈[64/81,4/5] give H≥4/9, so H−2/5 is certified positive even though the old line cannot certify it. This is a coefficient-space illustration, not a found roster pair.

## Three archived connections

- [Pinned-star Kraft budgets](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/research/moonshine-pinned-star-huffman-exact-depth.md): compress to least representatives before charging, but keep the leftover capacity; here that residue is the single partial log atom.
- [Winding tournament Jensen experiment](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/04-computation/lrc_jensen_score_variance_kps.py): convex comparison needs a specified observable; concentration minimizes the fourth-channel product here, without claiming it orders arbitrary score combinations.
- [Lonely Runner reciprocal split](https://github.com/eliottcassidy2000/math/blob/5d7cdd0bf9aa059c263fa3110a78106ae55d8c1e/07-reflections/lrc-egyptian-q-bridge-s397.md): a continuous split is not a discrete representation. Equality on this wall does not give primes, just as a reciprocal quota and an exact endpoint protector are different claims.

The new comparison is a stronger rational pruning rule. It does not decide arbitrary ties or ordinary consecutive-prime adjacency.
