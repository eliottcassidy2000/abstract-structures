# Exact heat aliases: the sharp cost in growing sites per round

Fix an odd conductor d with at least two signed doubling orbits. Require distinct one-reduced-conductor exact aliases agreeing on all original-size moments of degrees 0 through R. Charge a growing size once per replication round. Let W_R be the least total growing size per round in this model. Then
```
W_R ~ (log R)^2 log log R / (2 (log 2)^2).
```
The same leading lower bound holds even if the single conductor varies with R; the upper bound can use d=17. This is a different objective from minimizing the lcm itself or the largest visible block.

For an odd filter G=∏q^a, the least physical growing cost is W(G)=Σ q^a. Indeed each full prime power must divide at least one growing size. Assign each power to a size that contains it. The sum of the assigned powers is no larger than their product when there are at least two, and their product divides that growing size. Adding the full prime powers separately attains the lower bound. This is the [physical filter split](https://github.com/eliottcassidy2000/math/commit/6699c2a7798b53f86db07d5610032984109de820).

Distinct signatures with equal moments through R force at least R+2 occupied divisor slots of G by the [Vandermonde argument](https://github.com/eliottcassidy2000/math/blob/d9f33beaebe6fcd2d8cc1b4d5be95d7b1c3a7b4f/05-knowledge/results/exact_nohold_heat_aliases_with_all_finite_moments_20261212.md). Let s be the number of distinct prime factors and W=W(G). The number of those factors with a≥2 is O(W^(1/3)): if there are b, their squared distinct prime bases sum to at least the sum of the first b integer squares. Each exponent is O(log W). Thus
```
log τ(G) ≤ s log 2 + O(W^(1/3) log log W).
```
The sum of the smallest s primes is (1/2+o(1))s² log s, by partial summation of the prime number theorem. Since W is at least that sum, s≤(2+o(1)) sqrt(W/log W). The error above is smaller than sqrt(W/log W). Therefore log R≤(2 log 2+o(1))sqrt(W/log W), giving the stated lower asymptotic by inversion.

For the upper bound use the same [primorial interpolation bank](https://github.com/eliottcassidy2000/math/blob/d9f33beaebe6fcd2d8cc1b4d5be95d7b1c3a7b4f/05-knowledge/results/exact_nohold_heat_aliases_with_all_finite_moments_20261212.md). It uses s=log₂ R+O_d(1) smallest admissible odd primes in the primorial, multiplied by a fixed factor depending only on d for the base and outsider marks. The fixed multiplier increases the cost by O_d(1), since it affects only a fixed finite set of prime powers. The physical cost is then (1/2+o(1))s² log s, matching the lower bound. No estimate for the best visible fixed mass follows from this argument.
