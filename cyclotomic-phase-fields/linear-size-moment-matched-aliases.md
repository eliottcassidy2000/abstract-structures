# Match arbitrarily many moments with linearly bounded individual blocks

The [Vandermonde heat alias](https://github.com/eliottcassidy2000/math/blob/d9f33beaebe6fcd2d8cc1b4d5be95d7b1c3a7b4f/05-knowledge/results/exact_nohold_heat_aliases_with_all_finite_moments_20261212.md) optimizes the common filter lcm asymptotically. There is a different price axis: the size of the *largest individual visible block*. For fixed odd conductor d having at least two signed doubling orbits, distinct one-conductor exact heat aliases matching size moments through degree R can be built with largest block O_d(R) and visible mass exp(O_d(R)). The largest-block scale is optimal to a constant depending on d. The filter of this construction is not lcm-optimal.

Use the existing base physical signed difference between two equal-weight signed doubling orbits, as in the linked proof. Let its filter, maximum size and visible mass be fixed constants depending on d. Put t_j=1+2dj for j=0,…,R. All t_j lie in the identity signed orbit. Choose an odd unit t_* between 1 and 2d in a different orbit. Scale the base difference by each t. For x=(t_*−1)/(2d), interpolate evaluation at x from the grid 0,…,R:
```
f(x)=Σ_j λ_j f(j),
λ_j=prod_(i≠j)(x−i)/[(-1)^(R−j) j! (R−j)!],
degree f≤R.
```
This annihilates all desired original-size moments, since f(j)=(1+2dj)^k has degree ≤R for k≤R. The weighted signed heat profile, however, is a nonzero multiple of the difference of the outsider rotation and the identity-orbit rotation: the degree-one interpolation makes the sum of the scaled weights t_j λ_j exactly t_*. It is still an exact no-hold alias, since all the profiles remain constant within signed doubling orbits with total zero.

**Integral cost.** Write x=A/B in lowest terms. For every prime q not dividing B the numerator product has q-valuation at least v_q(R!): in each block of q^a consecutive indices, the ratios x−i run through one zero residue, and the omission of index j can be handled by splitting the two runs of lengths j and R−j. This directly gives at least v_q(j!)+v_q((R−j)!), which is the needed denominator valuation. For q|B each factor contributes valuation −v_q(B). Thus the single integer
```
C=B^R ∏_(q|B) q^v_q(R!)
```
clears all denominators simultaneously and is exp(O_d(R)). Also 0<x<1: for j=0, |λ_0|≤1, and for j≥1 bounding |x−i|≤i for i≥1 gives |λ_j|≤binom(R,j). Hence the sum of the resulting integer multiplicities is at most C(1+2^R). Flip the sign of a whole base packet when its integer coefficient is negative to obtain two positive block banks. The largest original block is O_d(R), and their visible masses are exp(O_d(R)) after including all sizes and multiplicities. One common filter can be the base filter times the lcm of the t's, as in the prior construction.

**Lower bound on individual size.** Any two distinct physical banks matching moments 0,…,R need at least R+2 distinct differing sizes, by a Vandermonde minor. When every visible block has one odd reduced conductor d, every size is an odd multiple of d. Hence some size is at least d(2R+3). This compares largest original block, not filter lcm or the optimal visible mass. The scale tradeoff comes from choosing consecutive interpolation addresses in one residue orbit rather than nearly maximizing the number of divisors under a small lcm.
