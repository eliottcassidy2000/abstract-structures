# The dyadic prime-wall transport has an exact mod-four sign ledger

At the [dyadic wall reads](https://github.com/eliottcassidy2000/math/blob/4896cc91cd2e16f1ca6b045bc34f532838fa1091/research/gilbreath_actual_prime_two_wall_dyadic_signed_cancellation_20261214.md), every coefficient from the marked source row is odd. One extra bit can be retained without enumerating the downstream paths.

Number gate depth from the wall backwards, with an edge beginning at depth t−1 and going into depth t, and let N=2^s−1 be the number of comparisons from the source row. For each directed path from source cell i to the wall, the all-positive edge assignment gives weight 1. Write the true edge signs as 1−2m_e, m_e∈{0,1}. For the frozen actual signed board, its source coefficient is therefore
```
 C_i = binom(N,i) − 2 Σ_e m_e · binom(t−1,j) binom(N−t,i−k)  (mod 4),
```
where edge e goes from (t−1,j) to (t,k) in the backward coordinate chart; k=j or j+1. A binomial with an invalid lower index is zero. The reason is simple: terms involving two negative-edge marks already contain four. The number of paths passing through one fixed edge is the product of its two binomial segment counts. Reduce those counts by Lucas before adding their XORs. This is a named-edge ledger on one actual chart, not a claim about re-running the absolute differences after changing its signs.

For a reference signed comparison board, the same formula holds for the difference to its coefficients: toggle only changed edges and subtract their ledger. If the original sources are even, a contribution known mod 4 times that source is enough for the product mod 8. In particular for the reference mismatch sources e_j=±2 times their gate output, the actual parity of that output determines whether the extra transport bit has any effect modulo 8. This isolates a concrete subset of sites to price at the next precision, rather than treating every odd path coefficient as the same number.

A limitation is already visible at the final backward step. Each gate sign multiplies both of that gate's incoming edge weights in the original direction. If one freely toggles a comparison sign at (N−1,j), it toggles the next-bit correction at source positions j and j+1 **only when** binom(N−1,j) is odd. Here N−1=2^s−2, so that means precisely even j. The accessible changes from this single family are the disjoint pair marks (0,1),(2,3),…,(2^s−2,2^s−1), of rank 2^(s−1). Neither member can be flipped alone by that last layer. This is the two-term XOR pairing of the marked four-vertex chart at a physical transport seam, not a degree count replacing it.

The formula is an exact arithmetic interface for the nominated actual wall and can be evaluated from the actual signs. It does not prove that the remaining modulo-8 quantity equals 1 or give an integer height bound.
