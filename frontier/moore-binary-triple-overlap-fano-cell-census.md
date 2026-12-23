# Exact Fano cell census for three maximally intersecting Moore boundary words

Let G be an odd-degree diameter-two Moore graph with d=2m−1. Take three distinct minimum binary A-kernel words S_1,S_2,S_3, each of size 2m, with pairwise intersections of size m. Use the [minimum-word characterization](https://github.com/eliottcassidy2000/math/commit/9c2e9da2db8203882994e9a49751e4f4313d76c2): a minimum carrier is independent and all outside neighbor loads are 0 or 2. Write t=|S_1∩S_2∩S_3|.

The complete census of vertices adjoining the union is as follows. Label the union by its nonzero membership types in F_2³. The four odd-weight classes O={100,010,001,111} have size t each; the three nonzero even-weight classes E have size m−t each.
- For each type a, exactly binom(|a|,2) cells adjoin a same-type pair and no other labeled vertex.
- The all-even Fano line E contributes (m−t)² three-neighbor cells.
- Each of the other six Fano lines contributes t(m−t) three-neighbor cells.
- Exactly t(2t−m) four-neighbor cells adjoin one site of each of the four odd classes. If t>0, every labeled site in O has exactly 2t−m such neighbors.

In particular t is either zero or at least ceil(m/2). The total number of labeled and adjacent sites is (5m²+3m+t²+t)/2. At hypothetical degree 57 this is 2146+t(t+1)/2 with t=0 or 15≤t≤29. The endpoints are the [algebraic three-shore triangle](https://github.com/eliottcassidy2000/math/commit/938a49aa4e394a4c5f564b05688bfff3b5638db9) and the [four-shore common-core sunflower](moore-minimum-binary-sunflower-transversal-design.md); the formula is also valid for intermediate triple overlap, if realized.

## Proof

Each original word and each symmetric difference of a pair is minimum. Every two nonzero membership types, even if disjoint in their nonzero coordinates, are supported together by some original word or pair difference. The entire labeled union is therefore independent.

At an outside vertex, let B_i be the set of its labeled neighbors in S_i. Each |B_i| and each |B_i symmetric-difference B_j| is zero or two. Thus the distinct nonempty B_i are two-sets which pairwise meet in a single point. Their shapes classify the possible lists of labeled-neighbor membership types:
- One distinct nonempty two-set gives a repeated type pair.
- Two distinct two-sets, or three distinct in a triangle, give three distinct nonzero types whose XOR is zero, i.e. a Fano line.
- Three distinct two-sets through one point give four odd types, all different.

The empty load is possible too, and there are no other lists. Every pair of sites of different types has a unique common neighbor. For two even types it must be on the all-even line. For an odd and an even type it must be on their mixed line, proving the stated line counts. Any two odd types have a unique mixed line, so their t² pairs split between that line's t(m−t) cells and the four-neighbor cells. At a fixed site of an odd type the same subtraction of m−t from t proves the per-site claim. Same-type pairs cannot occur in any list except the two-neighbor one. These counts and the 3m+t labeled vertices sum to the displayed total.

All conclusions are conditional on G and the three words. In particular, this does not assert intermediate values of t occur or exclude a degree-57 graph.
