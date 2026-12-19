# An inverse-series certificate for marginal phase-reset positivity

Use the [polynomial model for marginal resets](https://github.com/eliottcassidy2000/math/blob/a0630e88a6ba38cd8a16ee9f21e2888393ab21ab/research/cauchy-marked-tower-four-modulus-phase-reset-obstruction.md): for each fractional phase, a reset profile has nonnegative polynomial weights and must be divisible by the least polynomial L containing every required nontrivial root. Each extra degree is one extra phase unit. Put pairwise coprime integer labels p_e≥2 on the edges of a simple graph with no isolated vertices, and take its vertex moduli M_v=∏_(e incident v)p_e. Let d=|E|−|V|>0.

**Separated edge theorem.** Let S consist of the d smallest edges, and put D=Σ_(e∈S)(p_e−1). If deleting S leaves a pseudoforest (at most one cycle per component), and every label on the remaining edges and every vertex modulus exceeds D+1, the exact positivity penalty is **D**. The unique optimal correcting polynomial up to positive scale is ∏_(e∈S)[p_e], where [m]=1+x+⋯+x^(m−1). The condition on the vertex moduli follows automatically if each vertex has a remaining edge.

This extends [the separated K₄ example](https://github.com/eliottcassidy2000/math/blob/59a248fe7546aca97d302d42b0eec8025a2801f4/research/weil-four-phase-resets-unbounded-k4-positivity-penalty.md) from two factors to arbitrary graph excess, and only needs the third label above p+q−1 in K₄. It does not assert optimality without the prescribed separation/graph condition.

## Lower bound and uniqueness from just an inverse prefix

Pairwise coprimality makes triple gcds one, and the pair gcds are the shared edge labels, so L=∏_v[M_v]/∏_e[p_e]. Therefore its power-series reciprocal at zero is

    1/L = (1−x)^(−d) ∏_e(1−x^{p_e}) / ∏_v(1−x^{M_v}).

Up through degree D+1, under separation this equals U=∏_(e∈S)[p_e]. In particular its coefficients are strictly positive from 0 to D and zero at D+1.

If N=LR is any nonnegative polynomial profile, trim any initial zeros by division by a monomial; normalized optimal profiles have N(0)>0. In R=(1/L)N, the coefficient at degree D is at least N(0)[x^D]U=N(0)>0. Thus deg R≥D. At equality, [x^(D+1)]R must vanish. Each of N's coefficients at degrees 1,…,D+1 enters that equation with a strictly positive coefficient from U. All must vanish, leaving R=N(0)U through degree D and hence everywhere. No sign assumption on R itself was made.

The same argument gives useful partial lower bounds without full separation. For any cutoff H not exceeding the smallest vertex modulus, let S_H={e:p_e<H}, with r=|S_H|. Through degree H−1 the reciprocal is ∏_(e∈S_H)[p_e]/(1−x)^(d−r). If r<d, every one of those H coefficients is positive, giving penalty at least H−1. If r=d, the bound is min(H−1,Σ_(e∈S_H)(p_e−1)). In particular a d-th smallest label not above the smallest vertex modulus already forces its value minus one, not merely the smallest label minus d.

## Upper bound as an endpoint assignment

After multiplying by U, the denominators of S disappear. A pseudoforest admits a distinct incident endpoint for every remaining edge: orient the unique cycle cyclically, then point tree edges away from their attachment; orient tree components away from a root. Dividing each vertex factor by the label assigned to it yields a positive geometric polynomial, since that label divides the modulus. Their product is LU, nonnegative as required.

For instance, on K₅ put the five small labels 2,3,5,7,11 on the five diagonals of a cyclic order and 29,31,37,41,43 on its side edges. The four incident labels give moduli (17458,29667,11470,31857,96965) in that cyclic order. The root-count span is 187214, the exact span is **187237**, and the unique correcting factor is [2][3][5][7][11]. Every step only uses marked graph incidence and nonnegative phase weights.
