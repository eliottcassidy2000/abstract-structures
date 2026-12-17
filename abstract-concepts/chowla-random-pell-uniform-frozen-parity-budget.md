# Uniform adversarial calibration costs one parity factor in the random Chowla bank

Extend [Euclid's Pell squareclass benchmark](https://github.com/eliottcassidy2000/abstract-structures/blob/91cd60e9e4880ab890e471ec6a12776ca5c38134/abstract-concepts/pell-squareclass-separation-and-random-named-root-chowla.md), which bounds conditional moments when some prime signs are fixed. Here **all assignments of the calibrated signs are covered by the same random complement**, including an adversary's choice made after seeing that complement. The calibrated signs may be independent parity products, not just individual primes.

For each dyadic X choose in advance a rank-d bank of linear parity constraints on the prime signs. Choose any direct-sum coordinates (a,b) on their dual: a in F₂^d is the register of calibrated values, b is a uniformly random independent complement. This is a finite block model (all primes occurring in the test can be included in the ambient space). Different dyadic blocks do not need independent b draws for the almost-sure conclusion. Write Y_n for the multiplicative sign of n(n+2) and w_n=(u_n,v_n) for its exponent-parity vector in these coordinates. Pell separation says distinct odd starts n in an octave have distinct w_n.

For any weights c_n and any subset of the odd starts in the octave, set
```
Z_u(b)=sum_{n:u_n=u} c_n (-1)^(v_n·b).
```
The Z_u are indexed by s active registers (s≤2^d), and within each fixed u the v_n are distinct. Thus
```
E_b sup_a |sum_u (-1)^(u·a) Z_u(b)|²
 ≤ s E_b sum_u |Z_u(b)|²
 = s sum_n |c_n|².
```
This proves uniformity at cost s, not s². The same proof applies with vector-valued weights by the Hilbert norm. In the unrestricted vector model s cannot be improved: if every u appears once with unit weight and common v, the supremum is s while the squared coefficient norm is s. This example concerns the linear lemma, not realization by twin products.

**Moving roots and all prefixes.** For any progression, use the usual dyadic decomposition of each prefix into disjoint blocks. Pointwise the squared prefix maximum, uniformly over a, is bounded by O(log(2M)) times the sum of the squared uniform maxima over all dyadic blocks, where M is the number of progression sites in the octave. Integrating and summing disjoint blocks at each depth gives O(2^d M log²(2M)). Minkowski across the named roots and moduli then gives the prior bound √(XQ) log(2Q) log(2X/Q), multiplied only by 2^(d/2). The root-summed energy has corresponding first moment ≪2^d XQ log(2Q), by applying the main lemma to the pooled coefficient rows before integrating the endpoints. These statements permit deterministic row weights and deletions.

For fixed θ<1 and δ>0, let Q=X^θ and d≤(1−θ−δ)log₂X. Then the expected worst energy is O(X^(2−δ) log X). Markov's inequality and the summability along dyadic X imply that almost surely every assignment in each of the predetermined banks has energy O(X^(2−δ/2)) eventually. The maximal named-root version likewise saves a power. Neither result says Liouville is a typical complement: specifying every prime sign is far beyond this budget, and choosing the calibrated subspace using the observed random complement is not authorized by the theorem.

## Three archival parallels

- [Frobenius-compatible conductor projections](https://github.com/eliottcassidy2000/abstract-structures/blob/84f7c6ea3e78455032db05886ef80a7fff39b896/research/grh-exact-conductor-energy-unweighted-tournament-slices.md): orthogonality is used only after fixing a shared mark, here the u register.
- [The phase-overlap rank test](https://github.com/eliottcassidy2000/math/blob/be5f2ebda05ed5f8b13187a7442b423452b07cb7/research/nemenyi-marked-period-tensor-two-independent-prime-power-delays.md): forgetting the marked basis can lose more than comparison in a named quotient. The coordinates used here may be changed, but which d bits are frozen must stay specified.
- [Four-point square trades](https://github.com/eliottcassidy2000/math/blob/951c623ee58555373ae036a173a74b8d24c8ac64/research/chowla-octave-four-point-square-trades-every-root.md): an actual fourth-order dependence is compatible with the second-moment argument, even after conditioning on the marked record.
