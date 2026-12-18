# Pair-mask repair losses split by parity into matching and independence

For the [installed-coalition packing formula](https://github.com/eliottcassidy2000/abstract-structures/blob/e50e6baa42ab2fe11dd8d201c51b10c030b16cbc/abstract-concepts/singleton-sparse-join-hypergraph-exact-deficit.md), suppose only pairs and singletons are installed. Let G have n vertices and edges the installed pairs; put a=floor(d/2) at cover defect d. Let alpha be the independence number and nu_f the fractional matching number. Then

    M(2b)   = 2b(n−nu_f),
    M(2b+1) = 2b(n−nu_f)+alpha.

The exact worst shortfall stays M(a)−a. Thus when d is 0 or 1 modulo 4 the sharp loss is computable by matching, while when d is 2 or 3 modulo 4 it contains the full independent-set problem (for every fixed such d). This concerns the worst individual cover in the repeatable model, not the optimum cost of a specific verifier.

## Layer decomposition

The packing has 0≤x_v≤a and x_v+x_w≤a on edges. Set a=2b+e, e∈{0,1}, and I={v:x_v>b}, an independent set. For e=0 define y_v=x_v−b on I (1≤y_v≤b); for e=1 define y_v=x_v−b−1 on I (0≤y_v≤b). Every outside vertex starts at baseline b and must subtract at least the largest y of any neighbor in I. This follows directly by comparing x_v+x_w to a, and setting it equal to that constrained baseline produces no conflicts among outside vertices. With I_j={v∈I:y_v≥j}, the objective is at most

    bn + e|I| + Σ_(j=1)^b (|I_j|−|N(I_j)|).

Let delta=max over independent J of |J|−|N(J)|. This gives bn+e alpha+b delta as an upper bound. For equality, choose an independent set J attaining delta, and choose an independent I of size alpha containing it. Use y=b on J and zero on I without J for e=1; for e=0 use just J as the high set (the b=0 case is immediate). Every layer I_j then equals J.

Why can a critical J be extended to a maximum independent set? This is the critical-independent-set property studied by [Larson](https://math1um.github.io/Research/r04.pdf); here is the short matching proof. In the bipartite graph N(J) to J, any W⊆N(J) must have at least |W| neighbors in J. Otherwise deleting those neighbors from J would remove all W from its neighborhood and strictly increase the deficiency. Match N(J) into J by Hall. If S is any maximum independent set, matching sends S∩N(J) into J without S. Replacing S∩N[J] by all of J preserves independence and does not decrease the size, as required.

## Evaluate delta by bipartite matching

In the bipartite double cover of G the Hall deficiency on one side is max_U(|U|−|N(U)|), where U need not be independent. But J=U without N(U) is independent, has neighbors outside U, and has deficiency at least that of U. Hence the double cover has maximum matching of size n−delta. A fractional matching on G lifts to both orientations in that cover with twice its mass; symmetrizing a double-cover matching and projecting it back gives a fractional matching of half its mass. Bipartite matching integrality therefore gives n−delta=2 nu_f. Substituting in the objective proves the formulas. For odd a, knowing the answer gives alpha by subtracting the even term, so ordinary independent-set hardness applies.

For C_5, nu_f=5/2 and alpha=2, so at a=2b the value is 5b, and at a=2b+1 it is 5b+2. In contrast, a three-leaf star has nu_f=1 and alpha=3, giving M(a)=3a at either parity. Exact exhaustive search checked all labeled graphs with at most five vertices, for a=0,…,5, totaling 6,594 graph-budget pairs.
