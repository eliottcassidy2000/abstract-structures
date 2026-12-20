# Finite-separation rates of reciprocal minors and one-site prime switches

The [split-window factorization](https://github.com/eliottcassidy2000/abstract-structures/blob/1c13eaeea0d23558ab35edf4314560a7763b5bf4/abstract-concepts/staircase-separated-reciprocal-minor-factorization.md) tells which coefficients persist at infinite separation. The finite distance gives an exact power for every disappearing coefficient as well.

Take any fixed collection of regions, each with a set of active and inactive offsets. Translate region i by L t_i, with the t_i distinct fixed even integers and L a positive integer. Put d_i = #active minus #inactive in region i; sum d_i = 1. Write V_i for the squared products of differences within each type in region i, divided by the squared product of the cross-type differences in that same region; empty products are 1. If there are s inactive sites in all, the magnitude of the first-order cofactor is

    C^s (product_i V_i) (product_{i<j} |t_i - t_j|^(2 d_i d_j))
       * L^(1 - sum_i d_i²) (1 + O(1/L)),     C = 4/pi².

The leading constant is strictly positive. In the balanced case this gives the known nonzero limit, since integer charges summing to one have squared sum one iff they are one single +1 and otherwise zero. Missing that test need not uniformly mean the same suppression: charge patterns (1,1,-1), (2,-1), and (3,-2) give precisely L^-2, L^-4 and L^-12. All three can occur for 3 active and 2 inactive sites. For (1,1,-1) take local blocks (1A,0I), (2A,1I), (0A,1I); for the other two use (2A,0I)+(1A,2I) and (3A,0I)+(0A,2I).

**Proof.** Use the [squared Cauchy–Vandermonde product](https://github.com/eliottcassidy2000/abstract-structures/blob/e8da5b549451f592b4efa90da128f27dfca8f415/abstract-concepts/gilbreath-four-fixed-staircase-reads-and-equal-span-primes.md). Between regions i and j the numerator contributes twice the number of like-type pairs and the denominator twice the number of unlike-type pairs. The difference is 2 d_i d_j. All interregion distances are L times their center distance up to fixed bounded offsets. Summing the pair exponents gives 1 - sum d_i². This estimates an individual score coefficient under a common-bulk scaling; it is not the integrated far-tail law, an adaptive slope bound, or a prime result.

## Two actual prime windows differing at just one relative site

With rows of absolute differences of half-gaps, the consecutive prime windows

    7307  7309  7321  7331  7333  7349
    22367 22369 22381 22391 22397 22409

both have span 42 and differ at just one relative prime site, 26 versus 30. The other five relative sites, all residues modulo 4, and every comparison sign (including ties) agree. The half-gap vectors (1,6,5,1,8) and (1,6,5,3,6) have sign word 2002022010 in both triangles, using 0/1/2 for down/equal/up. The apices are 1 and 3. Trial division of every integer across each interval independently verifies consecutiveness. The same single-site loss also occurs at depth 5 for starts 221447 and 267587, and at depth 6 for starts 705161 and 3727721. This is an interior-window obstruction, not a failure of Gilbreath's left wall.

Three archive connections: [nested toothpick absorber combs](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/01-canon/theorems/THM-2372-hard-septimal-signed-stalk-and-toothpick-divisibility.md) put a defect on a sparse stalk, suggesting to mark the location of imbalance rather than just its global sum; [Berggren's ternary ray decoder](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/05-knowledge/results/ternary_berggren_20260925.md) cleanly separates address from actual edge, just as equal relative prime sites do not identify the missing site; [Lonely Runner SOS moment matrices](https://github.com/eliottcassidy2000/math/blob/db6055dcf5eda915d2ac00132f7e1a3f7af38162/04-computation/lrc_lasserre_sdp_Mofs_opus_20260701.py) keep quadratic positive semidefinite certificates, suggesting squared minors rather than signed determinant bounds as inputs to a certified score search.
