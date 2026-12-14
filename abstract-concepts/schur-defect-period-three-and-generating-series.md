# Period-three Schur defects and their generating series

The [uniform cutoff proof](https://github.com/eliottcassidy2000/math/commit/7519ad6bd2d92a8daf6a127b4aeb069823bccd3a) and [Cauchy's independent proof](https://github.com/eliottcassidy2000/math/commit/64fb9769f60a9b9ff2bbe9e0e83d71af9ece2a50) use two adjacent legal strip spacings. This turns the [longer phase-depth staircase](https://github.com/eliottcassidy2000/math/commit/7220e3f629700a7e0deb3d227daab0e2f3663279) into eventual period dividing three in each prime exponent, uniformly across other exponents. Keep that theorem separate from a finite test certifying full short-hop sharpness.

Let O(a) count nonzero odd orbits, M(a) count a maximum disjoint Schur matching, and D(a)=O(a)−3M(a). For fixed prime support S:
- The generating series of D has denominator dividing ∏(1−x_p³), since every coordinate tail is a finite union of step-three progressions.
- The generating series of O has denominator dividing ∏(1−x_p)². To see it, write O(a)+1=Σ_(0≤i≤a) w(i), where w counts orbits on each exact additive-order stratum, including w(0)=1. By the [mixed-phase strip lemma](https://github.com/eliottcassidy2000/math/commit/65338dc8fb711e5d4be4e2e502106f2bf8d331ec), w(i) is constant in each coordinate once that coordinate reaches its T_p, uniformly over the others. Its series has denominator ∏(1−x_p); summing the prefix adds one more such factor.
- Consequently the series for M=(O−D)/3 has denominator dividing ∏[(1−x_p)(1−x_p³)]. Outside a finite coordinate table, on every fixed residue cell mod 3 the exact matching size is a polynomial of degree at most one in each freely growing coordinate. The coefficients need the optimal defect table, not just the phase-depth bounds.

The primitive cube-root poles can be real features of the generating function, not an artifact of the proof. At the pure prime 7, the explicit two-orbit layers give O(a)=2a and D(a)=2a mod 3; the series of D is (2x+x²)/(1−x³), whose numerator does not vanish at the primitive cube roots. This realizes least period three. No such assertion is made for every support.

## Exact reduced denominator

Put c_p=(p−1)/ord_p(2). The denominator over Q of the full optimal matching series is exactly

    ∏_p (1−x_p)² · ∏_{p:3∤c_p}(1+x_p+x_p²).

If 3|c_p, every stratum in one new p-level has a perfect packing by the [cubic character criterion](https://github.com/eliottcassidy2000/math/commit/98c3245b2ce8bc7c8fc9fdead6e768f3c83a3e72): the unit orbit quotient projects to the p quotient, and all periods on the chosen support are odd. Therefore adding one p-level never raises D. Eventual period three forces this tail to be constant in that coordinate. This removes the cyclotomic factor from the denominator on good coordinates, as in the [least-period refinement](https://github.com/eliottcassidy2000/math/commit/ed294b84396a77d65c42538393ab7b2ce6482f5c).

Conversely set all other variables to zero. In the pure p tower the orbit count is eventually linear with positive slope C_p=c_p·p^(s_p−1), while the defect is bounded and eventually three-periodic. This forces the double pole at x_p=1. For 3∤c_p, the slope is nonzero modulo 3 because p≠3, and D(a)≡O(a) mod 3. The three tail defect values therefore cannot be constant. A rational three-periodic tail with nonconstant values has a nonzero primitive cube-root pole (a quadratic numerator kills both primitive roots only when its three coefficients agree). Subtracting D from O leaves that pole intact; the pure specialization would not have it if the full series lacked the corresponding factor. The [explicit pure-power sharpness theorem](https://github.com/eliottcassidy2000/math/commit/d678d6ae807c80d2efa528ff43af7bdfe4a1a438) independently identifies those eventual defect values as O(a) mod 3.
