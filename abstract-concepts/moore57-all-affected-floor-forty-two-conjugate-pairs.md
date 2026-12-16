# All-affected degree-57 Moore markings need at least 42 mixed matchings

**Conditional theorem.** Give each branch at a root of a hypothetical degree-57 Moore graph a balanced 28|28 marking. If every branch meets a mixed matching, there are at least 42 such matchings. This does not resolve existence.

We strengthen the [41-seam floor](https://github.com/eliottcassidy2000/math/blob/83d01babae62326507b8dfeb561df5cd3c33203f/research/ramanujan_moore57_39_and_40_seam_boundary.md). Let M=41, let A be the compression of the 7-eigenspace projector onto the 57 marked lines in the unit sign basis, and G=225(A−A²) its unscaled leakage Gram. The entries of A are rational: off-diagonals are signed normalized correlations divided by 15; the diagonal is 8/15. Thus tr(A)=152/5. As in the [weighted projector bound](https://github.com/eliottcassidy2000/abstract-structures/blob/528f2b08a37ded8901bf2265df7ec3f1c173f0bf/abstract-concepts/moore57-projector-forces-six-valent-mixed-branch.md), the ordinary support spectral radius obeys 164/9≤ρ²≤26. The lower bound is M(45−M)/9 and the upper bound is 2M−57+1. All distances d from eigenvalues of A to the nearest integer therefore satisfy d≤2/15 (since 225·(2/15)·(13/15)=26).

## Enough isolated pairs

A component attaining ρ has excess s=2e−n at least 18, by ρ²≤s+1. It has at most s+2 vertices by connectivity. Other exceptional components have at most 3(25−s) vertices total: any connected component of positive excess r has at most r+2≤3r vertices, and the global excess is 25. Consequently at least 2s−20≥16 vertices are in isolated pairs.

## Exact cancellation, not just small leakage

At an isolated-pair vertex the Gram matrix G is diagonal in its column, with eigenvalue γ=1−ρ₀² where ρ₀=a/14 is the correlation on the pair, |a|≤13. Consider the *entire* rational γ-eigenspace of G (possibly including other vertices). Since A commutes with G, the restriction of A is rational and satisfies X²−X+γ/225=0. Its discriminant is (10829+a²)/105². The numerator is strictly between 104² and 105², so the polynomial is irreducible over Q. Its two real conjugate roots occur with equal multiplicities. Exactly one root in each pair rounds to 1; their trace is also 1. Thus this entire eigenspace contributes **zero signed rounding error**. Remove each distinct γ arising from isolated pairs only once. All isolated-pair axes belong to the removed spaces.

The remaining eigenvalues must carry signed rounding discrepancy at least 2/5 in absolute value, because tr(A)=152/5 and the removed traces are integers. Their leakage trace is therefore at least 225·(13/15)·(2/5)=78. In particular the full trace is at least 78, and the total deficit from the support-degree budget 2M=82 is at most four. Each of the at least sixteen isolated-pair axes has degree budget one and actual leakage γ. Together they contribute at least 16−4=12 to the removed trace. This makes the full trace at least 90, contradicting 82.

The new point is exact algebraic cancellation. A primitive isolated pair supplies leakage, but its conjugate eigenspace cannot supply any of the net rounding discrepancy. The separate balanced bound with a clean branch is unaffected.
