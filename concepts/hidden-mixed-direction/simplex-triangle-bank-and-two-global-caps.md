# Full simplex banks: small clocks with triangles, or 2d+1 caps

Two reductions of the [3d genuine-doubling bank](https://github.com/eliottcassidy2000/abstract-structures/blob/744074b7952dd7a576f8dbaaaa618a8cb9d646d9/concepts/hidden-mixed-direction/sparse-doubling-caps-force-a-full-simplex.md) and the [signed-star 3d−1 bank](https://github.com/eliottcassidy2000/math/blob/fe94af4115598eeab0a6cc4552113bb982874146/research/nemenyi-arithmetic-tensor-simplex-3d-minus-one-star-bank.md). On (Z/n)^d, d≥3, m≥d+1, the only nonconcentrated solutions are still translates of (m−d)δ₀+Σδₑᵢ and its inversion. All deficit caps are the exact target deficits, not fitted numerical thresholds.

## Small clocks: d+ceil(3(d−1)/2)+1 caps for odd n≥4m−3

Use the d axes and directed pair forms axᵢ+xⱼ with a=m−1, whose local rules are in the 3d proof. Construct a connected union of directed triangles. For odd d take triangles 0→1→2→0, 0→3→4→0, and so on. For even d first construct on d−1 vertices, then add 1→(d−1)→0 reusing 0→1. The arrow count is ceil(3(d−1)/2).

Every directed triangle is either wholly active or wholly inactive. Each active triangle is monochromatic in sign: a minority sign would have to name the same atom as both opposite-sign neighbors, which is forbidden by the edge between those neighbors. Overlapping triangles propagate both conditions. A single sum cap forbids all remaining collisions by the convex merger test in the 3d proof. For d=3 the sum is redundant, giving six. No pair support is repeated, and the sum has full support distinct from every axis and arrow.

More generally, conditional on every axis being active, a fixed choice of signs on any arrow graph is feasible exactly when no same-sign edge has endpoints in the same connected component of the crossing-edge graph. A crossing edge forces its endpoints to name one atom; those components can take distinct atoms, since m≥d+1. This gives an exact graph test for the sign-synchronization part without the final sum.

## Large clocks: 2d+1 caps for odd n>10m(A+d)², A=2md²

Adapt [Euclid’s two global tournament-coloring registers](https://github.com/eliottcassidy2000/math/blob/bec129d5cd7428b54d7042724f76f25d92647bd6/research/euclid-orbit-caps-two-global-registers-for-tournament-colorings.md), but make their dummy the first simplex coordinate and tighten both thresholds all the way to the simplex. Use d axis caps, d−1 arrows i→0, and caps at A x₀±Σ_{i>0}xᵢ. If the root is inactive, all axes are inactive. Otherwise invert so its sign is +. Positive leaves do not use the root atom; negative leaves must use it. Some leaves may be inactive.

Put b=d−1, let r be the number of negative leaves and t the number of positive leaves, with positive occupancy counts cⱼ summing to t. In the minus form the lifted positions are A+r and −cⱼ; in the plus form they are A−r and cⱼ, with zeros as needed. For a projected list y, the integer quadratic deficit is mΣy²−(Σy)². For each form, both its actual deficit and target deficit, after division by (2π/n)², differ from their respective integer quadratic deficits by <1/4. This follows from the cosine remainder bound binom(m,2)(2π/n)²(A+d)^4/12. Thus strict integer differences transfer with room to spare.

The minus target has quadratic deficit (m−1)A²+2Ab+mb−b². If r≥1, the minus deficit is at least (m−1)(A+r)², since the leftover term is 2(A+r)t + mΣcⱼ²−t²≥0. This exceeds target: m−1≥b+1 and the leading difference is at least 2A, while the other target correction is ≤mb. So r=0. If t<b, the plus deficit is ≥(m−1)A²−2At−t². Subtract the plus target (m−1)A²−2Ab+mb−b² to get at least 2A−mb>0. Thus t=b. At r=0,t=b, a repeated positive leaf atom increases the quadratic deficit in either form by m(Σcⱼ²−b)>0. This excludes repetitions without a third global cap. Conversely every translated or inverted simplex passes by construction.

The two full-support forms would be scalar multiples only if −1 fixed A modulo n, which it does not. Different support separates them from all other forms. Doubling preserves support for odd n, and all target magnitudes are nonzero. The general lower bound is still d+1.

## Connections

- [Tournament transitive-block partitions](https://github.com/eliottcassidy2000/math/blob/bef620c4e78b824b3867ff823e1fadeb104eb1ea/research/riemann-orbit-caps-read-hypergraph-and-tournament-colorings.md): here triangles synchronize **signs**, rather than testing transitivity of a block; those are different uses of the same support.
- [Rooted cycle observations](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/rooted-cycle-observations): the skew, root-to-leaf aggregate distinguishes wrong signs from inactive coordinates without observing each pair.
- [Integral-lattice gluing](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/marked-integral-lattice): crossing edges impose genuine equality, so a path of crossing edges can contradict a single inequality.
- [Native Gilbreath cut counts](https://github.com/eliottcassidy2000/math/blob/eb5656fde6a075d02d0998270d5c6184b6daef83/research/hardy-gilbreath-native-cut-counts-unimodular-orbit-selectors.md): the quadratic term charges repeated native marks, which Boolean support alone cannot do. No arithmetic hypothesis forcing this register on actual prime gaps has been proved.
