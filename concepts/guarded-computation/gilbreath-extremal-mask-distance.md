# The extremal masks have an exact distance table

The [sharp punctured tensor theorem](https://github.com/eliottcassidy2000/math/commit/7a471c85fe690329fae43a9849ec86219cf9b23f) reduces the maximizing masks to trace waves on a three-clock with a binary wall removed. Their pairwise distances can now be computed from just the number of differing signs and the phase labels.

Normalize e=1 in F4, and label the three nonzero values by exponents x_i∈F3. A full maximizing word is 1 except where ε·x=α, with ε_i∈{1,−1}; fix ε_m=1 to remove the simultaneous sign redundancy. On the wall, x_i∈{1,−1}. Put
```
 f_j(u)=(2^j+(-1)^j(3·1_{u=0}−1))/3.
```
This counts sequences of j signs summing to u modulo three, by the two nonconstant characters. The punctured maximizers have α=0 for even m and α=±1 for odd m.

For two distinct profiles ε,η differing in l positions, with phases α,β, the full zero planes are independent: their symmetric difference has size 4·3^(m−2). On the wall each zero plane contains z=f_m(α)=f_m(β) points. A point lies on both iff the sums over matching and differing positions are respectively (α+β)/2 and (α−β)/2 in F3. The wall intersection therefore has size f_(m−l)((α+β)/2) f_l((α−β)/2). Thus the exact bulk distance is
```
 4·3^(m−2) − 2z + 2 f_(m−l)((α+β)/2) f_l((α−β)/2).
```
For an identical profile and different phases, the planes are disjoint and the bulk distance is 2·3^(m−1)−2z.

In particular for m≥4, minimizing over distinct optimal waves gives sharp minimum distance 4·3^(m−2)−2z: with even m one can simplify further using α=β=0, as follows. For m even, if n=m−l is odd and l odd the product is (2^n−2)(2^l−2)/9, minimized at l=1, where it vanishes. So the stated minimum holds. For m odd choose unequal phases with l=m−1, so the matching block has length one and test residue zero; again the product vanishes. The identical-profile distance, when present, is strictly greater. The extremal masks are consequently much further apart than the 2^(m−1) minimum distance of arbitrary bulk masks. This is a comparison-mask fact, not a statistic or a bound for the signed prime apex.
