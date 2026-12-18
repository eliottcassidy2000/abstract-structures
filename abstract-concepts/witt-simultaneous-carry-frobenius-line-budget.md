# When simultaneous Witt carries collapse to a single line

This is a local continuation of [Heraclitus's one-coordinate tensor-carry result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/585e57c6be2006213c30032574eabcb60a2293ea/sources/heraclitus-witt-higher-precision-exact-tensor-carry.md). The difference is that several new pure coordinate digits may be prescribed at once, and mixed **old** coefficients may be chosen jointly. It uses ordinary multiplication of probes (dual to the product rule), not Witt addition (dual to operator composition).

Let K have characteristic p, m=p^r, r≥1, H=K[y_1,...,y_n]/(y_i^(pm)), and let I be its augmentation ideal. Write D_{m e_i} for extraction of the coefficient of y_i^m. Fix a nonzero vector (a_i), and let f=Σ a_i D_{m e_i}+g, with g factoring through H/(y_i^m). The mixed carry rank is rank of (u,v)↦f(uv) on I×I. Set s=dim over K^m of the span of the a_i.

**Theorem.** The least mixed rank is between m−1 and s(m−1). It equals m−1 iff s=1. At p=2,r=1 the exact minimum is s. In particular over a perfect field all nonzero vectors have minimum m−1, not the sum of separate coordinate costs.

## Proof and classification of the sharp case

Define J_f={u in H: f(uv)=0 for all v in H}, an ideal, and B=H/J_f. The induced pairing on B is perfect by construction (the elementary apolar quotient). B is local with residue K, because H is local and J_f is proper. The image of I in B is its codimension-one maximal ideal q. Its orthogonal line is Ann_B(q): if f(bq)=0, then f((bx)v)=0 for all x in q and v in B, hence bx=0. The line lies in q as q≠0. Thus the mixed rank is exactly dim_K B−2.

Choose a coordinate y_j with a_j≠0; its mth power is nonzero in B. Its image is nilpotent, so 1,y_j,...,y_j^m are independent (a dependence could be factored by its smallest power with a unit remaining). Therefore dim B≥m+1. If equality holds then B=K[t]/t^(m+1) with t=y_j. Write y_i≡b_i t mod t². In characteristic p, y_i^m=b_i^m t^m, forcing a_i=b_i^m a_j. This holds even when the chosen old correction has terms of ordinary degree greater than m.

Conversely if those ratios are mth powers, substitute y_i=b_i t with b_j=1 in K[t]/t^(m+1) and apply a_j[t^m]. All degree-m mixed monomials are in the old box, since none contains a power y_i^m unless it is pure. All other monomials with any exponent ≥m vanish except the specified pure terms. This is a permitted lift with mixed rank m−1. All minimizers reaching m−1 factor through a line of length m+1 in precisely this way with the linear substitutions replaced by arbitrary t-polynomials with the same slopes and with the final linear functional allowed arbitrary lower moments and the prescribed nonzero top moment. Conversely such a substitution (normalized at y_j) gives an allowed minimal lift. Arbitrary products can be evaluated by multiplying in this same line, with no separate memory for each bracketing.

For general s, express a_i=Σ_{k=1}^s c_k b_{ki}^m in a K^m-basis c_k. Use the sum of the s line constructions c_k[t^m] with the corresponding substitutions. Subadditivity of tensor rank gives the upper bound.

## Exact first binary digit

For p=2,r=1, restricting I×I to (y_i) already gives a symmetric matrix M with diagonal (a_i). If its rank is R, choose a full-column matrix U whose columns span its image. Writing L for a left inverse of U, symmetry gives M=U(LML^T)U^T. Each diagonal entry is then a K²-linear combination of the R diagonal entries of LML^T, as the two off-diagonal contributions cancel. Therefore R≥s regardless of any higher old terms. The general upper bound gives equality. For example diag(1,u) over F_2(u) forces rank two even with an adjustable mixed coefficient. Over F_2(sqrt(u)) the same prescription costs one; choose f by the single line y_1=t, y_2=sqrt(u)t. Over any perfect characteristic-two field the one-dimensional choice has mixed coefficient sqrt(a_1a_2).

## What transfers

* [Gilbreath append tests](https://github.com/eliottcassidy2000/abstract-structures/blob/4e6d37d0352e6f3b5271907b8ba8c0cad80bdf1d/abstract-concepts/gilbreath-exit-apex-predictive-state-lower-bound.md) suggest identifying state by all future contexts. Here u and u' have the same future product outputs iff their difference lies in J_f. This is an exact common quotient for all later product tests, not just a rank statistic.
* [Heawood hexagon saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/25e95e9fc285537df6e9de9b2103663e0deedcf2/abstract-concepts/finite-linear-space-hexagon-cut-constant-saturation.md) similarly distinguishes what descends from what becomes possible after changing coefficients. Here the diagnostic is a ratio of Frobenius powers, not Smith torsion.
* [Neményi/Mac Lane](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md) separates coherence from effectivity. Multiplication in B coherently handles every parenthesization for a chosen carry. It does not give compatible choices of f on changing charts or Frobenius descent. The coefficient field jump above shows why a geometric-fiber rank alone cannot certify this step.

The local quotient uses the same elementary pairing as [divided-power apolar duality](https://www.sciencedirect.com/science/article/pii/S0022404904002853/pdf#page=13). Nothing here produces a coalgebra retraction, a simultaneous splitting for all coordinates, an absolute shtuka, or any claimed number-theoretic consequence of that construction.
