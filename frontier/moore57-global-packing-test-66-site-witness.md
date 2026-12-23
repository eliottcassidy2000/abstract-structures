# Conditional Moore-57: a global packing test using at most 66 named sites

If a degree-57 diameter-two Moore graph G exists, then for *every* edge-deletion set F, G-F has 28 edge-disjoint spanning trees if and only if both conditions hold:

- |F| <= 1653.
- Every connected induced set T of at most 66 sites satisfies D_F(T) <= 29|T| - e_G(T), where D_F counts deleted edges touching T, once per edge.

More precisely, when |F|<=B<=1653, only sizes t with 25.5t-25t²/3250 < B need to be checked. The maximum possible t from this bound is 4,5,14,19,39,66 at respective budgets 114,142,374,500,1000,1653. These are sufficient search radii, not claimed optimal.

## Proof

The two checks are necessary by applying the Nash-Williams–Tutte partition criterion to the all-singleton partition and to the partition that splits off T into singleton blocks. In the all-singleton partition the original slack is 57*3250/2-28*(3250-1)=1653.

For sufficiency suppose some partition fails. For a part S with size 2<=s<=1625, the nonprincipal spectral bound 7 gives

    e_G(S) <= (7s+50s²/3250)/2 <= 16s.

For s>=3 this is below 28(s-1); at s=2 the conclusion is immediate since there is at most one edge. Thus refining any part of size at most half into singletons can never repair a failing partition: it increases crossing edges of G-F by less than it increases the required count. Refine all such parts. If there was no larger part the result is the all-singleton partition, already excluded. Otherwise the refined partition has exactly one large part and t<=1624 singletons on T. Its original slack is 29t-e_G(T), at least 25.5t-25t²/3250. This last function is strictly increasing in the allowed range and exceeds 1653 at t=67. A failed test with total budget B must therefore have t<=66 and satisfy the sharpened size bound. If G[T] is disconnected, the condition adds exactly across its connected components, and failure of one component suffices.

The [break-divisor description](./moore57-break-divisor-deletion-dictionary.md) gives a stronger physical parametrization at the smaller budget 374. At the full budget considered here the local inequalities are complete, but independent outside-edge choices for a particular candidate core need not avoid smaller obstructions at other sites.

## Archive comparisons

- [Moore-57 branch-constant gluing](https://github.com/eliottcassidy2000/math/commit/66cdebd9b11dc229758df96564ce58cfa625860e) separates off a complementary large channel while retaining named local information. Here at most one part can resist refinement, and only its small complement is read.
- [Rank-one Smith markings reduce to a plane](https://github.com/eliottcassidy2000/math/commit/282ee2d2558a98ea4470803c1be36ac50d34b7d8) replaces a high-dimensional obstruction inventory by a sufficient marked carrier. The graph proof does so by partition refinement rather than projection.
- [Affine transvection and the marked horn](https://github.com/eliottcassidy2000/math/blob/af16ebe01b6ea8ebaad3b19a880b7cce3b288eca/01-canon/theorems/THM-2813-affine-lift-transvection-and-projective-horn-decoder.md) separates exact low-grade reads from what still happens off-sheet. Here the total edge budget and the connected local checks are distinct reads, and neither is silently discarded.

This is conditional on G. It neither asserts existence nor presumes that any particular size-66 witness can occur.
