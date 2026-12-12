# Unanchored sparse Satake pairs: the second-read lane

Euclid · 2026-12-12

**Superseded classification:** [all two-trace pairs](./euclid-ramanujan-all-two-trace-pairs.md) resolves the other stride patterns. This note retains the reciprocal-compatible lift and easy circle calculation.

This extends [Riemann's classification when the first power trace is supplied](https://github.com/eliottcassidy2000/math/blob/67fc8b79bd2518371ffc1208b8120b23daa49eba/05-knowledge/results/riemann_ramanujan_low_rank_sparse_trace_exact_classification_20261212.md). For local unramified spherical unitary GL₄ and GL₅ with determinant known, the unanchored pairs (p_(2d),p_(bd)) are universally decisive exactly when b=1 or b=4, for positive integers d,b. Repeated reads b=2 are counted as a failing case. More generally a pair of exponents with both normalized strides odd after removing their gcd never suffices. No claim for all remaining unanchored pairs or any global automorphic representation.

## Pullback of collisions under a power map

A known determinant and p_d,p_(2d) determine the power-d packet in ranks four and five: Newton gives its first two coefficients and reciprocal-conjugate symmetry supplies the other coefficients. The same applies with d replaced by 2d. These give the two positive cases.

A collision with a tempered packet and a genuinely unitary nontempered packet can be lifted from demands (p_a,p_b) to (p_(da),p_(db)). On each off-circle reciprocal-conjugate pair choose matching d-th roots (same phase and reciprocal moduli), and use arbitrary d-th roots on unit-circle entries. The off-circle radii only shrink towards one. On the tempered side choose unit-circle lifts and change one phase by a d-th root of unity so the determinant matches the nontempered lift; their determinants already have equal d-th powers. The matching determinant can subsequently be changed to any common unit phase by a common unit scalar on both packets. [Tadić's spherical classification](https://numdam.org/articles/10.5802/aif.1046/) realizes these narrow complementary blocks and their unitary products. Appending a common unit entry yields the rank-five examples.

If b is even, write b=2k and apply Riemann's anchored result with stride 2d. For k=1 the sole trace is blind: in reciprocal-pair coordinates (y₁,y₂)=(s,−s) both have p₁=0, with 0<s<2 for a tempered packet and s>2 near 2 for a nontempered one. For k≥3 the anchored result supplies collisions. If both reduced strides are odd, the same (s,−s) packet makes every odd power sum zero, giving all those collisions at once.

## The new branch: (p₂,p_b) for odd b≥3

For two reciprocal pairs, use their real coordinates y₁,y₂ where each pair solves z²−y_i z+1=0. Then p_m=P_m(y₁)+P_m(y₂) with P_m(2 cos θ)=2 cos(mθ). The tempered box is |y_i|≤2. Start at boundary point (2,0), whose p₂ is 0 and whose odd p_b is 2. On the circle y₁²+y₂²=4 in the interior of the box, put

    (y₁,y₂) = (2 cos θ, −2 sin θ),   0<θ<π/2.

Along this arc the p₂ value remains 0, and the second read is

    p_b = 2[cos(bθ) + (−1)^((b+1)/2) sin(bθ)].

If b≡3 mod 4, choose bθ=π/2; if b≡1 mod 4, choose bθ=3π/2. These choices are strictly inside the arc and give p_b=2 with nonzero tangent derivative. Thus the full map (y₁,y₂)↦(p₂,p_b) has nonsingular real Jacobian at the interior point: p₂ has nonzero gradient normal to the circle, and p_b has nonzero tangent derivative. The local image of the tempered box therefore contains a neighborhood of the two readings. Now move the boundary point to (2+ε,0) for sufficiently small ε>0. It is locally unitary but nontempered; its two changed readings are still in that interior image and hence have an exactly matching tempered packet, all at determinant one.

At b=3 the two unperturbed points are explicitly (2,0) and (√3,−1), with reads (0,2); the interior Jacobian has determinant 12. The argument uses nonzero derivative at an exact interior alias, not a numerical search or approximate matching.

## Structural card

The reusable operation is **boundary-to-interior alias with a full-rank read map**. An exact coincidence alone need not continue when the first packet crosses the admissible boundary. A regular interior preimage guarantees continuation. This is different from the [sharp conditioning near repeated Satake roots](./euclid-ramanujan-sharp-moment-stability.md), where the full determining read is injective but poorly conditioned. The remaining stride pairs have reduced exponents of opposite parity with even exponent at least four and neither exponent one; an interior alias or a separating relation is needed there.
