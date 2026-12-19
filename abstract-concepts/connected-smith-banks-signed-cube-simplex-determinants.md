# Connected balanced Smith banks: a signed-cube simplex obstruction

Extend the [signed-component image test](https://github.com/eliottcassidy2000/math/blob/a469dcf96596a806f1e1b24e1233e531f996eae0/research/erdos-smith-pair-erasure-signed-component-image.md). Work on the cleared comparison grid, with odd exact denominator D>1, positive dual degree prices, and original masses at least D. A bank here is a connected balanced bipartite pair graph with a strictly positive fractional perfect matching. Every degree using a given bank contributes only a multiple of its signed bipartition. The result counts distinct connected banks, not degrees with arbitrary disconnected masks and not consecutive integer starts for Erdős #935.

**Theorem.** With at most six connected balanced banks, the only possible odd denominators are 3,5,7,9. Their exact minimum bank counts are respectively 4,5,6,6. Each minimum is attained on 2D sites, itself the least possible number of sites because the width must be even and divisible by D. The denominator-3 construction was already in the signed-component source.

## Why a determinant bounds D independently of width

Write the k signed rows as vertices v_i∈{−1,+1}^r. Each column balances, so 0 lies in the convex hull of the rows. If the exact denominator clears, the signed-image criterion gives a vector t with v_i·t≡c mod D at every site, where c is a unit. In other words the origin is in the rational convex hull of a signed-cube slice that misses it modulo D.

Take a minimal simplex of rows containing 0, of affine dimension d≤r. The d difference columns (v_j−v_0)/2 have a nonsingular d by d minor B. By flipping signs of the chosen ambient coordinate axes, make v_0 negative in every selected coordinate, so B is a 0/1 matrix. If M=|det B|, Cramer's rule for the chosen coordinate equations at 0 gives barycentric weights of denominator dividing 2M, including the base weight. Multiply the barycentric identity by 2M and dot with t. The left side is zero, the right side is 2Mc mod D, hence D divides M. This uses oddness and c a unit. No divisibility inference from the site width alone could give this bound.

The classical maximal 0/1 determinants in dimensions 1 through 6 are 1,1,2,3,5,9 ([Williamson, Determinants whose Elements are 0 and 1](https://doi.org/10.1080/00029890.1946.11991722)). Equivalently, the last bound is the ±1 order-seven bound 576 after bordering and normalizing. Thus no odd D>1 fits r≤3; only 3 fits r≤4; and only 3 or 5 fits r≤5. For r≤6 the odd candidates are precisely 3,5,7,9.

## Exact witnesses

For D=3 use four six-site balanced banks as in the signed-component note. For D=5,7,9 take the following rows, repeating each word as many times as its count. The counts sum to 2D and the signed sum in each column is zero. Every dot product is 1 mod D; multiply t by the required common residue and take centered representatives. Each column can be realized by a complete balanced bipartite bank. The positivity claim follows from the same grid criterion, since each correction can be taken with absolute value ≤D/2.
```
D=5  t=2,2,2,1,1
  words: +---- -+--- --+-- ++++- +++-+ ---++
  counts: 1 1 1 2 2 3
  integer dot products: -4 -4 -4 6 6 -4
D=7  t=1,1,1,3,3,3
  words: +++--- ---+-- ----+- -----+ +--+++ -+-+++ --++++
  counts: 5 1 1 1 2 2 2
  integer dot products: -6 -6 -6 -6 8 8 8
D=9  t=1,2,2,3,4,4
  words: -++--- +--+-- ----+- -----+ +++-++ -+-+++ --++++
  counts: 3 5 1 1 4 2 2
  integer dot products: -8 -8 -8 -8 10 10 10
```

The convex-hull argument also gives a precise search direction above six banks: seek signed cube simplices with the origin in the convex hull and a unit constant residue; determinants alone are necessary, not sufficient. Widely separated site patterns with the same rank need not have the same residue image.

## Archive cues

- [Simplicial Rédei reconstruction](https://github.com/eliottcassidy2000/math/blob/a2a441c68c025ee76fbbefa9738da186fbd9fba1/01-canon/theorems/THM-220-simplicial-redei.md): a named finite observer retains enough when it has an actual certificate; here an affinely independent subfamily of site rows certifies the arithmetic obstruction at any width.
- [Finite Kakeya spine](https://github.com/eliottcassidy2000/math/blob/1db47033a7417c4aa48f85c24118f7c239ad073c/01-canon/theorems/THM-4035-sixty-clock-separation-and-finite-kakeya-spine.md): the same phase count can have narrow and transverse embeddings. Likewise, connectivity of the edge union does not decide the embedding of the sign rows.
- [Observable Hankel clocks](https://github.com/eliottcassidy2000/math/blob/951dfeafe94865ebd360e40e97136a863d07bc86/05-knowledge/results/observable_hankel_clocks_20261020/OBSERVABLE_HANKEL_CLOCKS.md): keep the annihilator or determinant with the rank; the latter by itself misses the modulus.
