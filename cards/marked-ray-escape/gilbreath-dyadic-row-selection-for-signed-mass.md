# One prescribed dyadic wall read can keep several named source intervals signed modulo 8

Use the [mod-four transport ledger](gilbreath-dyadic-wall-mod-four-marked-signs.md) and [actual wall source decomposition](https://github.com/eliottcassidy2000/math/blob/4896cc91cd2e16f1ca6b045bc34f532838fa1091/research/gilbreath_actual_prime_two_wall_dyadic_signed_cancellation_20261214.md). The earlier mass result intentionally sums absolute sources before cancellation. Here is a finite exact way to retain **the signed contribution from a specified interval of one defect row** without reading all its downstream edges, when only the residue mod 8 is needed.

Fix distance N=2^s−1, write the row's even defect source as e_i=2a_i, and put a_i=0 outside the named interval. In the backward wall chart factor each actual edge sign into its flat sign and a common comparison toggle at its gate; gauge the flat signs into (−1)^(N−i) at the sources. Set w_i=(−1)^(N−i)a_i. For this **one masked source**, its exact contribution is
```
 2 Σ_i binom(N,i) w_i
 −4 Σ_(a,j):j⊆a m_(a,j) · [ XOR_(u⊆N−a) (w_(j+u) mod 2) ]   (mod 8).
```
Here a is a backward gate layer, j its address, m_(a,j) is whether its sign differs from the flat reference, and ⊆ means binary submask. The flat term is already signed. For the correction only the interval's parity word matters. To prove the formula, expand the path signs to first order in −2 as in the ledger. A single marked gate has prefix parity binom(a,j) and suffix polynomial x^j(1+x)^(N−a); Lucas gives exactly the displayed masked subcube. Contributions of paths containing two toggle marks are multiples of eight after multiplication by the even source and disappear.

This gives an exact adaptive read on a single actual frozen board: compute the masked XORs from the named source, then read the comparison signs **only** at their nonzero addresses. For several disjoint source intervals, form their XOR vectors first. One read of a named comparison sign enters every requested interval whose vector is nonzero there. In particular a cancellation between two intervals at this precision must be certified on the same signs, not by choosing independent modular realizations. At the last backward layer these predicates reduce to the adjacent-pair XOR of the marked four-vertex chart. At earlier layers they are higher subcube reads.

This is a signed residue test, not a lower bound on the signed integer mass. A large positive/negative cancellation can have zero masked residue, and the actual comparison signs still need to be supplied. It answers a specific finite wall read rather than proving that an orange cell arrives or never arrives.
