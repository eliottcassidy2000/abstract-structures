# Gilbreath moving boundaries conserve the prefix difference ideal

This extends the [mixed ternary first-hot front](https://github.com/eliottcassidy2000/math/blob/c06b227324a5d80d703b2a1b9150e4f5e68cfa18/research/gilbreath_mixed_ternary_first_hot_entry_and_cold_prefix_20261214.md) and the atlas's [curried Pascal boundary](./curried-pascal-zero-defect-horizon.md). It is an exact all-integer statement with no assumptions on comparison signs.

Let x be an integer tape. Begin from a singleton interval I₀={s}. At every step add exactly one neighbor on either side, obtaining nested intervals I_j with j+1 sites. Let t_j be the new site and a_j=D^j(x|_{I_j}) the integer apex, where D takes absolute adjacent differences. Then for every k,

    (a₁,…,a_k) = (x_(t₁)−x_s,…,x_(t_k)−x_s) as ideals of Z.

In fact at step j,

    a_j ≡ ±(x_(t_j)−x_s) mod gcd(a₁,…,a_(j−1)).

Use gcd(empty)=0, and congruence modulo zero to mean equality.

**Proof.** Resolve every absolute-value gate using the sign on this tape; at a tie either choice is valid. The apex then has an integer linear expansion whose sum of coefficients is zero (a common translation cancels at the first row). The newly exposed site is an extreme of the interval and has coefficient ±1 by the unique extreme-to-apex path. Subtract x_s from every site in the expansion. In chronological order of site exposure the resulting coefficient matrix is lower triangular with diagonal ±1. It is unimodular both on the full vector and on every leading principal block. Taking the last row modulo the ideal of its predecessors proves the second assertion as well. The matrix may depend on the tape; a single fixed linear transform on all integer tapes is not claimed.

**What the path detects.** For every modulus M, the first boundary apex nonzero modulo M occurs at exactly the first newly exposed site not congruent to x_s modulo M. It agrees with that first discrepancy modulo M up to sign. For every prime p, when a newly exposed discrepancy attains a valuation below all earlier ones, the corresponding apex has that exact valuation. This remains true under any left/right choices for the expansions. It provides a single rule for the first fronts at all prime powers, not just the first nonzero integer. In an h=b+3k strip, work on k (above the first fold, D^j h=3D^j k), so the zero/nonzero residue distinction can persist on one precision layer after it has already failed on another.

**Actual prime replay.** The consecutive primes 13781,13789,13799,13807,13829,13831 have second differences in half units h=(1,1,7,10), so k=(0,0,2,3). The one-sided boundary of k is (0,0,2,1); the first integer excess arrives at depth four from the labels with actual half-unit height 6, and the first odd excess arrives one depth later with height 3. Trial division of every odd integer between the first and last endpoints certifies consecutivity. The gcd calculation was separately replayed at 12,266 prefixes of mixed-direction walks on signed test tapes.

**Limit / cheapest falsifier.** This does not bound an individual height after the ideal is already the unit ideal: the tape (0,1,B) has boundary (0,1,B−2) for B≥2. On the original prime-2 wall the first gap is already 1, so the cumulative ideal alone gives no wall bound. A wall proof would need new comparison or interval control after the first breach, not more observations of the same ideal.
