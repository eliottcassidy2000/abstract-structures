# The determinant strip is a one-density Ferrers problem

Start from the [finite-strip model](https://github.com/eliottcassidy2000/math/blob/5f7eb6d033ba46c33fa2747c30c34fec5ff134ce/research/absolute-shtuka-projective-fixed-strip-two-row-optimum.md) and the [reduction of the escaping lattice case to finite strips](https://github.com/eliottcassidy2000/math/blob/5daf9d8fd0e182d888b9656ccb64092ac10459a7/research/absolute-shtuka-projective-global-compactness-cusp-reduction.md). There is a pointwise sorting operation that does not touch the logarithmic interaction at all.

For rows h=1,…,H let q_h(t) be the density in scaled slope t, with capacity φ(h), and let g=Σq_h, ∫g=1. The objective is
```
 ∬ g(t)g(s) log|t−s| dt ds + 2Σ_h log(h)∫q_h(t) dt.
```
Put S_j=Σ_(h≤j)φ(h), S_0=0 and
```
W_H(x)= 2Σ_(j=1)^H log(j) min(φ(j), max(0,x−S_(j−1))).
```
At fixed g(t), move mass from a higher occupied row to a lower unsaturated row at that very slope. The double integral is unchanged and the linear cost strictly declines. Thus the exact scalar problem uses 0≤g≤S_H, ∫g=1 and replaces the row cost by ∫W_H(g(t))dt. This is valid before any rearrangement. For a quantitative version write Q_j=Σ_(h≤j)q_h; the gain over a given configuration is exactly
```
2Σ_(j<H) log((j+1)/j) ∫ [ min(g,S_j)−Q_j ] dt.
```
This is summation by parts and every summand is nonnegative: no deficit in one row can cancel another.

By the independently proved centered-interval theorem each row of an optimizer can be taken saturated on a centered interval. The sorting argument now forces their widths to satisfy L_1≥L_2≥…≥L_H: if a higher interval protrudes past a lower one, transferring mass on the protrusion strictly improves the objective. Hence an optimal active set always consists of consecutive levels beginning at 1, and the only allowed nonzero heights of its scalar slope density are the cumulative totients S_1,…,S_H. This removes all support patterns with skipped levels and all but the sorted-width chamber. It does not impose equal row masses. For a centered minimizer the potential U(t)=∫g(s)log|t−s|ds satisfies U(L_h/2)+log(h)=λ on the positive rows, from paired endpoint variations of the row masses. Thus successive positive boundaries price exactly log((h+1)/h), rather than an unmarked average.

A floating-point reconnaissance using the original symmetric interval formula at H=3,4,8,14 found feasible values approximately −1.616621, −1.624763, −1.640686, −1.645213, all above the disk coefficient −1.647030. These are upper bounds for the finite-strip minima, **not** exclusions, and are not used in the reduction. The remaining analytic task is a uniform lower bound for the scalar problem with the cumulative-totient cost.

Three independent archive motifs: [Ferrers rigidity for tournament seams](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/05-knowledge/results/chanpak_ferrers_seams_20261115/README.md) suggested testing the sorted chamber; [septimal layer-cake transport](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/01-canon/theorems/THM-4372-lrc14-sharp-current-layer-cake-and-critical-fibre-transport.md) suggested pricing every prefix deficit separately; and [append-only tournament debt water filling](https://github.com/eliottcassidy2000/math/blob/79a098235882d070256c2142ea66f4c243511db2/research/tournament-fixed-debt-cooldown-closed-form-at-every-width.md) suggested exploiting lower-slot dominance without changing the observable. Here there is no tournament or shtuka asserted to realize the limiting energy.
