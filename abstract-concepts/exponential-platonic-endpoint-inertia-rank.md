# The icosahedral gate: one order-five move sees all 16 directions

The [Platonic local trace gate](./exponential-platonic-local-trace-gates.md) computes the available primitive space V, modulo constants. The [dihedral endpoint law](https://github.com/eliottcassidy2000/math/blob/856ec57a1c91aaf8eee814cca7daac17b15de375/research/exponential-integral-laurent-dihedral-fiber-rank.md) asks how many available directions a marked same-image pair detects. Here is a fiber law for the finite Möbius quotient, including simultaneous critical fibers.

For algebraic finite t, select b_t with q(b_t)=t and let H_t be its stabilizer. Write each same-fiber ordered endpoint pair as (u b_t,v b_t) with u,v∈G. Absorb scalar coefficients into the admissible primitives A and put

    B_t = Σ (A∘v − A∘u) in V,
    P_t = |H_t|^(-1) Σ_(h∈H_t) (h pullback).

Then the sum of the resulting integrals is identically zero iff P_t B_t=0 at every selected t. The same criterion holds at any fixed nonzero algebraic parameter, by the previously established many-pole transfer. An added linear combination of exponentials of distinct algebraic rates cannot conceal any failure of this test.

## Proof at the critical leaf

For each m, let R_{m,A} be the rational primitive of q^m dA normalized to have mean zero on a fixed regular orbit above t₀ outside the selected set. This normalization is G-equivariant. The m-th combined moment is Σ_t R_{m,B_t}(b_t), and replacing B_t by P_t B_t does not change the evaluation, since H_t fixes b_t. This proves sufficiency.

For necessity, represent each R_{m,B_t}(b_t) by averaging the integrals of q^m dB_t from all points over t₀ to b_t. The representation works at every m by normalization, hence it represents the entire exponential function. Carry all these chains on the inverse image of a common star, with every selected t, every finite branch value and t₀ as leaves (choose the center in general position). If the entire function vanishes, the Cauchy transform of the pushed-forward densities has zero expansion at infinity and therefore zero jump across each open edge, as in the original jump argument.

At the open leaf edge toward a selected t, analytically continue the identically zero jump once around its leaf endpoint and average over the finite local monodromy. In each inverse cluster above the leaf, this replaces the branch densities by their average, multiplied by the sum of the signed chain coefficients in that cluster, up to a common edge sign. The coefficient sum is the boundary mass at the corresponding endpoint, since there is no other target edge at a leaf. It is zero in every cluster except the one containing b_t from the term attached to t. All other terms also have zero boundary there, cluster by cluster. There the averaged jump is the derivative in t of the inertia-averaged primitive P_t B_t on an inverse branch. Its vanishing forces that rational function to be constant on a germ and therefore globally. That is exactly P_t B_t=0 in V. This treats simultaneous critical fibers without assigning them artificial independent contours. Replacing endpoint labels by another representative in the same stabilizer coset does not change the averaged class.

## Exact icosahedral ranks

For the quotient with pole stabilizer order five, V is four copies of W, the four-dimensional standard representation from the action of A₅ on five letters. On a regular fiber (trivial stabilizer), the rank for b→g b is dim im(g−1). The fixed dimension on W is the number of permutation cycles of g minus one. Therefore:
- an order-five rotation sees all **16** directions;
- an order-two or order-three rotation sees **8**;
- the identity sees none.

At either finite critical value the inertia has order two or three and fixes exactly two coordinates in W after subtracting the constant line. So each such fiber sees at most **8**, and that rank is attained by a marked order-five move, because g−1 is invertible on V before applying P_t. The two finite critical fibers together give **16** with no possible cancellation between their marked visible parts. Any additional regular fibers give independent registers. All these ranks are linear over the algebraic numbers at a fixed nonzero algebraic parameter; no nonlinear independence is claimed.

For comparison, the tetrahedral regular order-three move sees its full two-dimensional gate and order two sees none. On the cubic regular fiber an order-four move sees all ten; the two order-two conjugacy classes (transpositions and double transpositions in S₄) see four and six respectively. The same order alone can therefore conceal the marked geometric type.
