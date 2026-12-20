# Packed BSD anchor choices are a weighted cut, with a certified interaction tail

This extends [the six-pattern first-defect result](https://github.com/eliottcassidy2000/math/blob/f58c79ac79029d37dbcd1f3673b2426fd48782bc/research/lagrange-bsd-multi-anchor-first-defect-six-per-block.md) for the all-prime log-Vandermonde model. It describes the coupling between choices left after the single-interval reduction. It does not identify the manuscript's endpoints.

Take ordered disjoint intervals I_i with low packed points x_(i,r) and slack d_i; their high pack is the translation by d_i. Anchors and linear heights contribute terms on one interval at a time. For i<j and a low pair of points let D=y−x. The binary high/low mixed difference of that pair is
```
J = log[D(D+d_j−d_i)/((D−d_i)(D+d_j))]
  = log[1 + d_i d_j/((D−d_i)(D+d_j))].
```
It is positive if both choices are nontrivial. Sum over all point pairs to get J_ij. After putting constants and single-block terms into fields, the remaining score is Σ J_ij s_i s_j. Using 2s_i s_j=s_i+s_j−|s_i−s_j| turns minimization into weighted MaxCut with vertex fields, not into a minimum cut by independently reversing names. Indeed making all mixed differences nonpositive would require opposite name choices on every edge of the complete interaction graph, impossible on three nontrivial intervals. This is a representation statement, not a hardness claim for the special geometric weights. For singleton options {1,2},{4,5},{7,8}, the adjacent edge weights J are log(9/8) and the outer one is log(36/35).

## Fixed-range certificate for both packed and defective minima

For each ranked point keep its low packed position as reference. Any admissible choice, including all six possible defective patterns, moves this point right by α in [0,d_i]. For another ranked point in block j moved by β, the residual after removing the two unary changes is
```
log(D+β−α)−log(D−α)−log(D+β)+log(D)
= integral_{0≤u≤α, 0≤v≤β} (D+v−u)^(-2) du dv.
```
Thus every long-range residual lies between zero and its value at the two high packs. Drop only residuals for j−i>R, retaining the unary terms from **all** distances. Put T_R=Σ_{j−i>R} J_ij. Then every configuration's score lies between its truncated score and that score plus T_R. Both tail endpoints really occur on packed configurations (all low, all high). In particular:

- A truncated packed winner whose lead over the next distinct packed configuration exceeds T_R is the unique full packed winner.
- For any fixed number b of defects, the true difference between the b-defect minimum and the packed minimum differs from the truncated difference by at most T_R, not 2T_R. Apply this with b=1 to certify a lower bound on the robustness margin.
- If each interval has at most m points, slack at most d, and distance between intervals i,j is ≥σ(j−i), then T_R≤n m² d²/(σ² R) for R≥1, by summing the integral bound and the inverse-square tail.

The range-R calculation keeps only the last R interval states, and a defect count if needed. An ordinary packed block has two states; including the defective menu gives at most eight. The DP evaluates scores in O(n(b+1)R·8^(R+1)) arithmetic operations after precomputing one- and two-block tables; an optional second-best field gives the packed uniqueness certificate. When the fields are logs of rationals, exact comparison is by products. Numerical control: 126,648 scores on 600 finite singleton fixtures with floating logs, 535 uniquely certified packed winners. The inequalities above are exact and do not rely on this control.

## Three archive connections

- [Erdős #592 shift-graph MaxCut](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/05-knowledge/results/gauss_erdos592_shift_graph_exact_maxcut_odd_inversion_defect_20261212.md) turns named tournament pair choices into an explicit cut cost; here the cut weights instead come from an exact cross-ratio and the complete triangle prevents a min-cut gauge.
- [Tournament clock hidden mixed masses](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/tournament-clock-hidden-mass-mixed-jet-order.md) isolates interaction by subtracting lower-order reads. Here the two unary reads must stay in the truncated score; only the true mixed residual has inverse-square decay.
- [Petersen triangle stitches](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/petersen_fifteen_triangle_stitches_and_ternary_simplex_20261213.md) keeps a named inter-fiber transport instead of independently closing each fiber. Here keeping the last R named block choices plays that role, and the tail gives an explicit condition for safely forgetting the rest.
