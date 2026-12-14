# Two harmonic poles in signed divisor packets

**Source:** [Exact mass and arbitrary growing windows](https://github.com/eliottcassidy2000/math/blob/201264c587b3f4a566c15c6ecf9c958aa90074aa/research/ramanujan_erdos_straus_exact_totient_mass_and_arbitrary_window_20261214.md); compare [the concurrent totient product](https://github.com/eliottcassidy2000/math/commit/6d20002f8fc63117ebe69c5f2d31ffc6c7a651e3) and [the March tournament independence polynomial](https://github.com/eliottcassidy2000/math/blob/131e9a0312c90813a75e809c5ce2a4c423047fac/05-knowledge/results/deep_connections_89b.out).

**Typed bridge.** An occupied site has two choices in both the odd-cycle packing polynomial and the signed packet. For a packet those choices are numerator and denominator, with the footprint paying the product ab; this is not the tournament's vertex-disjointness cost. The arithmetic retained after forgetting which witnesses hit a row is different from the number of witnesses or their classwise masses.

**Proof move.** Freeze only divisibility of small factors. Use a,b coprime, retain the reduced fraction until the row residual separates all fractions, and divide the two-variable local series by the two harmonic poles. The totient-weighted local factor at each odd prime becomes 1−ℓ⁻³; the binary factor is 3/4. Dyadic summation transfers this to arbitrary diverging window widths.

**Boundary and next test.** Each fixed prime may still avoid the bank. Compare the frozen-cell mass with the actual distribution of distinct hits by a bounded-moment argument with collision control; the Euler product alone does not give a row count or an all-prime result.
