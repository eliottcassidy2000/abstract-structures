# Projective-plane coalition banks: exact eventual integer shortfall

The [Fano-line shortfall proof](https://github.com/eliottcassidy2000/abstract-structures/blob/cd8ea0b597949e79bb7c40e8c6bd2a63fd88c2ab/abstract-concepts/sparse-verifier-hypergraph-sharp-transfer.md#exact-fano-budget-at-every-defect) extends to any finite projective plane of order q. Put v=q²+q+1. For integer budget b write b=(q+1)a+j with 0≤j≤q. Let M(b) be the maximum total of nonnegative integer point weights, with each line weighing at most b. This computes the worst sharp verifier shortfall as M(b)−b, at b=floor(D/2).

For j=0, M(b)=va. For 1≤j≤q,
```
M(b) ≤ va+(q+1)j−q.
```
Equality always holds for a≥q−j, in every projective plane. In PG(2,q) it holds for **every a≥1** (and in particular every b≥q+1). At a=0 equality holds exactly when the plane has a maximal arc of degree j, including the trivial cases j=1 and j=q. Thus at large budgets the defect depends only on the plane order; at the first residue strip it can detect incidence geometry.

## The modular upper bound

Write W=va+w for the total weight. Summing the line inequalities gives w≤qj. For j=0 this proves the claim, attained by uniform weight a.

Suppose 1≤j≤q and w is strictly above the claimed bound. Then w=qj−s with 0≤s<q−j. Let e_L be the nonnegative integer slack of line L. Their sum is j+(q+1)s. Over the q+1 lines through point P the summed slack is (q+1)b−W−q u_P, where u_P is its weight: every other point is counted once and P is counted q+1 times. Modulo q this is j+s, which lies between 1 and q−1. Every point therefore requires pencil slack at least j+s. Counting back by lines would give
```
(q+1)(j+(q+1)s) ≥ v(j+s).
```
The left minus right is q(s−qj)<0. This contradiction proves the bound.

## Equality and construction in the same marked chart

At the claimed value put t=q+1−j. The pencil slack formula becomes q(a+1−u_P). Thus z_P=a+1−u_P is an integer in [0,a+1], every line has z-weight at least t, and the total z-weight is exactly (q+1)t. Conversely every such weighted blocking multiset gives an attaining u.

Take z to be the incidence sum of t lines with multiplicity. Every line meets each of these, so its weight is at least t. Choosing the same line t times works once a+1≥t. In PG(2,q) select t of the q affine lines y=mx+m² indexed by m in F_q. Their infinite points are distinct, and through an affine point the parameter m solves a monic quadratic. Thus no point is on more than two selected lines, so a≥1 suffices. This proof uses the same points in all pencil reductions, not independent line-by-line rounding.

When a=0, equality makes u a 0–1 set. If a line contains a selected point, that point has total pencil slack zero, so the line is full at j. Every line therefore meets the set in 0 or j points. Conversely any nonempty set with this property has 1+(q+1)(j−1)=(q+1)j−q points, by counting the lines through a selected point, and attains the bound. For example, a nontrivial such arc requires j to divide q: lines through an external point partition the arc into j-sets. At q=3,j=2 the bound 5 cannot be attained at a=0, and a four-point quadrangle attains 4; at a=1 the exact value is 18. This is a concrete transition from marked finite geometry to an eventual law.

This is an exact finite matching and positivity model for the marked gluing discussion, not a claim about absolute shtuka existence or actual prime dynamics.
