# Two unit scales in the project-11 homogenizer

[Source crosswalk and exact bound](https://github.com/eliottcassidy2000/math/blob/a72087a15855f23066fea1046cf4a4bbd2990c1f/research/absolute_shtuka_project11_homogenizer_two_unit_scales_20261215.md). In the rational abc pointwise transfer, dividing by the Teichmüller lift of the first coefficient of the homogenizer makes the zeroth coordinate 1. The remaining principal unit still has to be inverted in the full truncated Witt ring. The order is prime q, rational lift, prime p, then a representative of one residue point. The original Lean is checked separately from the reading edition.

**Exact test on the integer-cast chart.** For odd p, compare q^(−I a) z with its Teichmüller-only replacement. For z and a nonzero, the first differing digit has index v_p(z)+v_p(q^(p−1)−1)+v_p(I a), counting from zero. Truncation to n digits permits the replacement exactly when n does not exceed this index. At p=5, q=2, I=a=z=1, the values 13 and 18 modulo 25 agree only at the first digit. See the source note for the p=2 form.

**Scope.** This tells exactly when a specific residue-level substitution loses a marked point. It does not say that any particular polynomial can detect the loss, nor produce comparison between different primes.
