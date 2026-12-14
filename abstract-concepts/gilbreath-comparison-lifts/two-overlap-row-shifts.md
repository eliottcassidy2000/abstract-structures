# Two marked residue overlaps can be paid by two difference rows

Extend the [single-overlap lift](https://github.com/eliottcassidy2000/math/commit/2a2e569ea4e4150543d29cd6b8385faf659ed030). Take n≥3 raw sites, with a fixed strict comparison chart. Suppose the only pairs with gcd of their site moduli greater than one are two adjacent pairs at raw steps i and j, with gcds g_i,g_j. Write G=lcm(g_i,g_j), and in the first-difference row let Δ be the number of positive steps minus negative steps between its entries i and j, in the chart's required directions. If gcd(Δ,gcd(g_i,g_j))=1, there is a positive realization of all chart signs and site residues whose span is at most
```
b_(n−1)−1 + binom(n,2)(G−1).
```
The smaller special case gcd(g_i,g_j)=1 needs no Δ condition and in fact costs only (n−1)(G−1) extra, since a single shift suffices. These are free integer lifts, not consecutive prime realizations. At larger n the polynomial surcharge can be much smaller than scaling the entire factorial-size chart by G.

## Two physical handles

Start with the unmarked comparison lift from the [boustrophedon height theorem](https://github.com/eliottcassidy2000/math/commit/fb39733366b102d119dfb46fb1bd388e6683a6b1). Raise its second-difference row uniformly by u≥0. All subsequent rows and signs stay put. Reconstruct the first-difference row by making its steps change by u in the prescribed signs. If S_k is the signed count of those steps from the left end up to entry k, then choose
```
d'_k = d_k + t + u(S_k−min S)
```
for t≥0. All d'_k stay positive, the prescribed chart is unchanged, and the difference between the two marked perturbations is uΔ. The raw signs multiply the adjacent differences by fixed ±1, so residue compatibility is a system asking for d'_i and d'_j in specified classes modulo g_i,g_j.

First choose u in 0,…,gcd(g_i,g_j)−1 so those two requested classes for the shift t agree modulo gcd(g_i,g_j); this is precisely the stated invertibility. Then choose t in 0,…,G−1 by CRT. The final common translation of the raw row meets all site residues because only the two marked pairs had nontrivial pairwise conditions.

The signed walk S has n−2 unit steps. Sorted heights above its minimum are at most 0,1,…,n−2 by the signed-walk order-statistic lemma. Therefore the increase in raw span is bounded by the sum of the first-difference increases:
```
(n−1)t + binom(n−1,2)u ≤ binom(n,2)(G−1).
```
If the gcds are coprime take u=0. If the two marked steps are consecutive, Δ=±1, so the two handles always work. For nonconsecutive steps the signed count can vanish; the criterion detects exactly when these particular two moves are unable to force arbitrary compatibility modulo a shared prime. It does not rule out a third-row move.
