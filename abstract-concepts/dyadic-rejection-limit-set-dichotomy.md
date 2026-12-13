# Dyadic Fourier rejection: only the full interval or a thin limit set

Start with the [wrapped-gamma finite-fibre proof](./dyadic-fourier-prefactors-wrapped-gamma-and-finite-fibres.md) and its [two-peak limit formula](https://github.com/eliottcassidy2000/math/blob/8eab3640b6f0c291f94250324cc031e9e544d0ac/research/gilbreath_two_peak_dyadic_phase_finite_fibres_20261213.md). Keep the cusp seam as a marked point, not just an upper bound on the number of preimages.

For rational peak angle θ/π with denominator h, write L=π/h. Let C be the rejection prefactor on the phase circle of circumference L, and F the ω-limit set of the doubling orbit of the value phase. The observable limiting set is C(F), by the existing Gaussian formula. Then:

1. **Exactly two phase fibres.** Every strictly intermediate value of C has exactly two phase preimages; the minimum and maximum each have one.
2. **Dimension is preserved.** For any compact F in the circle, dim_H C(F)=dim_H F.
3. **Dyadic dichotomy.** The limiting rejection set is either the whole closed prefactor interval or a compact set with Hausdorff dimension strictly below one (hence no interval). The first case holds exactly when the phase doubling orbit is dense. In the irrational examples the second case still has infinitely many limits by the prior theorem. This does not decide which case holds at the specified pair or 63:62 phases.

## Why the seam is not an extra extremum

Normalize so the sole cusp per period of the residue-averaged |cos| kernel K is at 0. Between the cusps it solves K''+K=0, is positive, and is symmetric about L/2. Consequently K'(s)>0 for 0<s<L/2 and K'(L−s)=−K'(s). If there is no quadratic phase, the prefactor is a translate and multiple of K and the assertion follows directly.

For nonzero quadratic phase, translate and reflect the observable as needed so C(u)=∫_0^L K(u+s)g(s)ds, up to a positive constant. Here g is the strictly decreasing wrapped gamma density in the earlier proof. Differentiating at the seam is allowed by the Lipschitz bound on K and absence of an atom at 0. Pairing s and L−s gives

    C'(0)=∫_0^(L/2) K'(s)[g(s)−g(L−s)]ds > 0.

The same type of seam is the one at which the source of C''+C is singular; translating or reflecting the variable changes no conclusions. The earlier cosine integrating factor gives at most two zeros of C' on the open period. Periodicity and nonconstancy give a maximum and minimum, neither at the seam, so there are exactly two. C is strictly monotone on the two complementary arcs. This proves the exact two-to-one statement. On compact subarcs avoiding the two extrema (and, if needed, the seam), restriction is bi-Lipschitz by a positive minimum for |C'|; globally C is Lipschitz. Countable compact exhaustion and removal of finitely many points prove dimension preservation.

## Why a proper phase limit set is thin

Doubling sends F onto itself, as in the earlier proof. If F contains any arc, an iterate of that arc covers the whole circle, hence F is the circle. If F is proper, choose a dyadic open interval of length 2^(−ell) in normalized circle coordinates that is disjoint from F. In the binary expansion of a point of F, the corresponding length-ell word cannot occur in any block aligned at offsets 0,ell,2ell,..., because those iterates stay in F. Dyadic endpoints can be set aside as a countable set. Covering by at most (2^ell−1)^k intervals of length 2^(−ell k) yields

    dim_H F ≤ log_2(2^ell−1)/ell < 1.

Finally the ω-limit is the whole circle iff the orbit is dense: one direction is immediate, and a dense orbit has every open arc visited infinitely often (removing finitely many points cannot remove density on the circle). Apply dimension preservation to finish. No conjecture about binary normality or prime inputs is used.
