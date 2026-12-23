# Conditional Moore-57: census of all minimal packing obstructions through 114 deletions

Suppose the degree-57 Moore graph G exists, with N=3250. An inclusion-minimal deletion set F of size at most 114 obstructs 28 edge-disjoint spanning trees exactly as follows. Choose an induced tree T on t<=4 vertices. Leave every internal edge of T intact. At each v in T, independently delete exactly 30-deg_T(v) edges from v to the complement, and delete nothing else. The deletion set uniquely names T, and has size 28t+2.

Write B_j=binomial(57-j,30-j). The exact counts are:

| Deleted edges | Type | Count |
|---:|---|---|
| 30 | vertex | N B_0 |
| 58 | edge | N*57/2 B_1² |
| 86 | three-vertex path | N*binomial(57,2) B_1² B_2 |
| 114 | four-vertex path | N*57*56²/2 B_1² B_2² |
| 114 | three-leaf star | N*binomial(57,3) B_1³ B_3 |

## Proof

The [three-site fence](./moore57-28-tree-packing-three-site-fence.md) reduces every failing partition through 114 deletions to the singleton test on T of size at most four: change its slack bound to 113 and per-part cut bound to 226. The same spectral inequality excludes all smaller shore sizes at least five, and refinement of the remaining small parts only makes a failure stronger. If the induced T is disconnected one component already fails because both deleted incidences and induced edge counts add over components. Thus T is a tree by girth five. Inclusion-minimality forces exactly 29t-e(T)+1=28t+2 deletions, every one touching T.

For t=1 this is the star degree test. For t>1 set x_v=29-deg_F(v) and H=T minus its deleted internal edges. The full failure is x(T)=e(H)-1; every proper subset S satisfies x(S)>=e_H(S) since its singleton threshold is smaller than |F| and minimality rules out a smaller witness. If H were disconnected summing over components would contradict that equality. Therefore H=T, so no internal edge was deleted. Applying the proper-subset constraint to T minus each v gives x_v<=deg_T(v)-1. The sum of the bounds is t-2=x(T), forcing equality at every vertex.

Conversely, for any such F it remains to check proper subsets, including those that use outside vertices, to establish genuine inclusion-minimality. Every outside vertex has deletion degree at most t<=4. Any set S of at most four with an outside vertex therefore satisfies D(S)<=29(|S|-1)+4 for t>1, which is below 29|S|-e_G(S). If t=1 an outside vertex has deletion degree at most one, and the same conclusion holds for sets of size at least two with outside vertices even allowing the sole degree-30 vertex. For S properly contained in T, the slack is x(S)-e_T(S)=|delta_T(S)|-c(T[S])>=0. The full T is exactly one over its bound, so removing any deletion restores it. Thus the fenced characterization gives minimality. Every vertex in T has deletion degree at least 27 and all others at most four, so T is uniquely determined. Girth five makes every simple three-edge path induced and every ordered nonbacktracking walk of length three a simple path, giving the path and star counts.

## Archive comparisons

- [Anchored Moore ordinal ranks](https://github.com/eliottcassidy2000/math/commit/ee8fb23803050a83d76bec8c29c3e4cf6bea4fd3): a named incidence record recovers structural data that a coarse dimension does not. Here the deletion degrees recover the unique named tree.
- [Dyadic affine-rank tie budgets](https://github.com/eliottcassidy2000/math/commit/72812cda8386b9c90fc09b0164628e09e69e5e8c): the global constraint alone is weaker than the tight complement-of-one tests that force every coordinate budget.
- [Two-flat Smith erasures](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/weil-parity-cut-two-flat-omissions-and-downset-smith-law.md): overlapping observations cannot be counted independently. The tree census obtains a product only *after proving* no internal deletion remains, so the chosen outside edge sets are disjoint.

Conditional only; no Moore existence claim.
