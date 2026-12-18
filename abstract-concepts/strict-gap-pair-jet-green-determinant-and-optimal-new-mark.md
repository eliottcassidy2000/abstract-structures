# Strict-gap Green determinants give exact marked design rules

The [strict-gap pair-jets](https://github.com/eliottcassidy2000/math/blob/000d6b9efd8856582d181a66025f8accc386ea41/research/tournament-clock-hyperbolic-pair-jet-precision-cycle.md) reduce after affine normalization to the periodic Green covariance G at marks of circumference L>0. Let g_i>0 be the consecutive log-energy gaps, whose sum is L. The precision has the exact directed difference factorization

    u^T G^(-1) u = Σ_i 2/(1−r_i²) (u_(i+1)−r_i u_i)²,    r_i=e^(−g_i),

with cyclic indices. Expand the squares: the off-diagonal for a gap is −2r_i/(1−r_i²)=−csch(g_i), and each diagonal is the sum of two adjacent coth terms. This is valid for two marks as well, with both gap contributions added on the same edge, and for one mark by evaluating the single cyclic term. The factorization distinguishes a closed ring from a one-sided chain: the cyclic difference operator has determinant of magnitude 1−∏r_i=1−e^(−L). Therefore

    det G = [∏_i sinh(g_i)]/[2(cosh(L)−1)].

The determinant for any principal subbank is given by the same formula after **adding** consecutive gaps across the omitted marks. In particular, the determinant ratio on adding a mark that splits a gap g into t and g−t is

    sinh(t) sinh(g−t) / sinh(g),

which is its Schur-complement variance conditioned on all existing marks. Its unique best placement within the gap is its midpoint, where the ratio is (1/2)tanh(g/2). Since this increases with g, the exact best augmentation for one more freely placed mark bisects a longest gap. Ties occur only between longest gaps.

The global design at fixed n and L is different: log sinh is strictly concave, so the determinant is uniquely maximized (up to rotation) by equal log-energy gaps. Greedy splitting is not globally optimal at all sample counts. For example, from a single mark greedy three gives gaps L/2,L/4,L/4 instead of equal thirds. The result concerns normalization of pair jets into the established strict-gap Green model, not an assumption of Gaussian masses or a reconstruction theorem for the underlying physical mass profile.