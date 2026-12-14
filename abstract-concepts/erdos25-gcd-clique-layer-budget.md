# Clique layers for the truncated Erdős #25 gcd budget

Start with [Kaczynski's truncated second moment](https://github.com/eliottcassidy2000/math/blob/4b7c8d7fdbcb36be707fb24e6a3d2dc465fea1ad/05-knowledge/results/kaczynski_erdos25_truncated_fractional_gcd_budget_20261214.md) and [Hadamard's conditional ownership theorem](https://github.com/eliottcassidy2000/math/blob/c3df7a21715148f2fca8aa4d7406b4f07a80e42a/research/erdos25-fractional-owner-and-conditioned-tail-budget.md). The truncation need not charge a worst-case low-label coefficient D: its effective price is a sum of clique-layer capacities.

## Inequality

In one projected prefix class write β for conditional Haar tail mass, A for the assigned arithmetic mass, L for the protected progression factor, and B_D for the weighted fractional ownership budget on labels d>D. On distinct rules let G_j have the compatible edges whose gcd label is at least j, and write ω_j for its clique number (take ω_j=1 if edgeless; infinity means reciprocal zero). For integer D≥1 define
```
C_D = Σ_(1≤j≤D) (1−1/ω_j).
```
The inherited inequality holds with C_D in place of D:
```
A² ≤ β[L(1+2B_D)A + C_D A²].
```
In fact the optimal coefficient for this low-edge step is the maximum of the full truncated weighted adjacency form on the probability simplex (supremum over finite supports for an infinite board), which can be smaller than C_D. No diagonal is included in this quadratic form: the earlier LA term already pays for it.

For the proof, if A>0 normalize the assigned masses to x_i=c_i/A. The ordered off-diagonal low part is exactly A² Σ_(j≤D) Σ_(i,j' an oriented edge of G_j) x_i x_j'. [Motzkin–Straus](https://doi.org/10.4153/CJM-1965-053-6) bounds each inner sum by 1−1/ω_j. One can see it by moving all the combined weight of a nonadjacent pair to the vertex with larger weighted neighborhood, without lowering the quadratic objective; repeat to a clique. The large-overlap and diagonal parts are unchanged. Thus whenever C_D β<1 we get A≤min(1,L(1+2B_D)β/(1−C_Dβ)). For limits fix the prefix first and use the inherited class-average criterion with this new bound. This is a density criterion, not general #25.

For a globally triangle-free noncoprime compatibility graph, C_D≤1+(D−1)/2. More generally sparse high layers can be cheap even when low layers are dense. This uses the *compatibility graph*, not an incidence graph of primes.

## Separation even after optimizing the old truncation

For arbitrarily large n, pick a much larger M, and encode K_(n,n) by one distinct ordinary prime in [.98M,M] per edge. The modulus at a vertex is the product of its incident edge primes and a fresh private prime. All residues are zero. Distinct vertex rules have gcd exactly their common edge prime across the bipartition, or 1 on the same side. Add two padding rules at distinct fresh primes in [1.30M,1.35M], also residue zero. The prime number theorem supplies these finite packets for large M; choose the private primes large enough that the total vertex-cylinder mass is at most .001/M. Then for large M, 1.47<Mβ<1.55.

At D=M there are no charged edges and C_M≤(M+1)/2, so the new bound is O(β), with constant independent of n. Any old admissible cutoff D' with D'β<1 is below .681M. At that cutoff all n² encoded edges cost 1−D'/d>.30 per unit of ownership. Each endpoint has a different label on every edge, so summing the constraints gives maximum vertex budget at least .15n. The old bound, even optimized over cutoffs, can be no better than min(1,(1+.30n)β) in the asymptotic L→1 setting. Taking M sufficiently large relative to n gives an unbounded factor between the two estimates. All moduli are distinct and use the original activation. These finite examples separate bounds, not densities.

## Connection to the packet price

[Weighted prime-packet guards](https://github.com/eliottcassidy2000/math/blob/dc161c7154121b23691e92b390dda336ad144f64/research/hadamard_erdos25_divisor_guard_weighted_turan_20261214.md) use a Turán graph or hypergraph to price a purchased guard cover. The clique layers here are a different use: they price the quadratic overlap that can be left **unbought**. One is a weighted edge selection problem and the other is a weighted adjacency bound. No equality of their prices is asserted.
