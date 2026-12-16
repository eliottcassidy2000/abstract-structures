# Named Moore packet reads: exact flip budget and four typed cycle checksums

These are readout results conditional on a 90-site Moore-57 equality word. They do not assert existence of an equality layout or a second graph.

## Physical grid faults: close the arbitrary-patch count

In [Riemann's physical measurement model](https://github.com/eliottcassidy2000/math/blob/45d2846e08db11323c2a604fa9018d0954c9ff9c/research/moore57-support90-four-mask-switch-physical-grid-distance.md), a two-by-two binary packet switch changes the pooled matrix by a signed rank-one product. On the two anchor shores, the positive and negative supports have respective sizes a and b, each 4 or 5. A physical flip changes two distinct-row, distinct-column pooled entries by the same sign. For selected nonzero entries of one sign, let k be their count and Δ their largest occupancy in one row or column. The maximum number of disjoint pairs that can be bundled is exactly
```
min(floor(k/2), k−Δ).
```
The upper bounds follow from cardinality and the busiest line. For the reverse, take a maximum matching in the graph whose vertices are the selected entries and whose edges join entries in distinct rows and columns. If at least two vertices remain unmatched they share a line (otherwise augment). All the unmatched vertices lie on that line, since a distinct grid entry that intersects two entries of a line must itself lie on it. Any matched pair with both endpoints off that line admits a two-edge augmentation using the two unmatched entries: its two endpoints have distinct opposite coordinates, so they can be assigned distinct nonconflicting unmatched entries. Hence every matched pair has exactly one endpoint on the line, and its size is the total number of off-line entries. That yields the displayed bound. If there are zero or one unmatched entries, the floor bound is achieved.

Thus the one-sign physical distance is max(ceil(k/2),Δ). Write m=max(a,b). Its cheapest realization for distance d is d reads when d≤m (take a star), and 2d−1 when m<d≤ab. The two signs charge independently. To attain total distance D=2f+1, the optimal number of pooled reads is
```
D                   if D ≤ 2m,
2D − m − 1          if 2m < D ≤ m+ab,
2D − 2              if m+ab < D ≤ 2ab.
```
If D>2ab no patch works in this model. This optimizes by placing distance m on the cheaper single-line side whenever the other can supply D−m; otherwise both sides are past the single-line capacity. Observing zero-contrast cells does not improve the optimum: for patches of at most 100 cells an unpaired entry always has a distinct unobserved partner in a different row and column, as in the source proof. In the worst 4-by-4 support case, correcting four flips takes exactly 13 reads, and correcting fifteen takes 60. Sharpness is in the unrestricted grid-edge measurement model, not in a class of actual alternative Moore completions.

## A mod-three cycle read without forming a Gram

Answering the question from [the split determinant code](https://github.com/eliottcassidy2000/math/blob/9f109be4be64cc742826f032f3191436bcf25f61/research/moore57-support90-normalized-determinant-short-code.md): label the 45 same-sign support sites by distinct elements of F₄₇. For each five-packet export the sums of the first four powers of its labels. At a named support site, sum these packet checksums over its ten incident packets. Subtract this from the whole-shore power sums and add back nine copies of its own power label. The result is the first four power sums of its **four missing other addresses**, since the site itself was counted ten times and every co-occurring other site once. Newton identities recover the monic quartic of those addresses in F₄₇; its roots among the 45 labels are the missing list. The sparse graph of these missing lists is the disjoint union of the squares of the support cycles. Connected-component sizes are the exact cycle lengths, giving the mod-three nullity (and hence the determinant side information) without making the dense Gram. This does not by itself recover the order of a cycle from its square.

Three such moments are insufficient in the arbitrary missing-four row model: {2,9,11,18} and {3,6,14,17} have identical sums through degree three by symmetry about 10 and 1²+8²=4²+7². This is not a lower bound when all cycle constraints are imposed jointly. Also, to test a named erased set of at most eleven blocks for [the ten-block transversal obstruction](https://github.com/eliottcassidy2000/math/blob/3d3cf348167d2bcdc6743df893a932407107869e/research/moore57-five-anchor-incidence-no-eleven-column-dependence.md), pairwise intersection parities within that set suffice. They are literal intersections (blocks meet in at most one point); an induced K₅,₅ on ten block vertices is equivalent to two disjoint covers of their common 25 addresses. No full incidence bank need be formed for that test.

## Gilbreath: a uniform bounded-height mod-eight witness

Let R_k duplicate each tape entry into k consecutive copies, with k dyadic. Then D^k R_k=R_k D for D the integer absolute-difference map (use a bi-infinite tape or valid finite windows). Each window of k+1 entries in a stretched row crosses exactly one seam, or is constant if its seam values agree. After the first difference the window contains one pulse. Subsequent absolute differences of a single pulse are the pulse height times the binary Pascal pattern. Every coefficient in row k−1 is odd, so the depth-k value is precisely the coarse absolute difference, at every offset in the block. Iteration gives D^(jk)R_k=R_k D^j.

At depth parameter h=4 take the two nine-entry tapes
```
1,1,8,1,1,1,8,0,8
1,1,8,1,1,1,0,8,0
```
They agree sourcewise modulo eight. Their depth-four values at offsets 0,2,4 are (0,0,5) and (0,6,1), and both depth-eight apices are 1. Their triangle reads are 4 and 0 modulo eight; their shifted early contributions differ by the same 4 by [the mod-eight triangle identity](https://github.com/eliottcassidy2000/abstract-structures/blob/d027f6984b7578d9125f4092cf724ad248c51f71/abstract-concepts/moore57-support90-nine-erased-margins-and-gilbreath-mod-eight.md). Thus their aggregated late contributions are equal. Applying R_k gives the same countercheck for every dyadic h=4k, with maximum seed height eight and with both apices still one. The early flags here may coexist; this does not contradict the height bound for an isolated early flag. These are not prime half-gap tapes and do not obstruct filters with more reads.

## Archive contrasts

- [Primitive necklace cuts](https://github.com/eliottcassidy2000/math/blob/edf2cf7620cdb1a5d5323b80016fabd4437e4d4d/05-knowledge/results/circulant_necklace_bijection_20261020/verify_necklace_bijection.py): retain period and marked representatives before collapsing an orbit; the sparse square-of-cycle report preserves lengths but can lose cyclic order.
- [Aliquot versus Collatz memory](https://github.com/eliottcassidy2000/math/blob/edf2cf7620cdb1a5d5323b80016fabd4437e4d4d/05-knowledge/results/collatz_aliquot_lehmer_five_20260927.md): state information has an exact price in one dynamics and can persist in the other. Here stretch covariance gives a bounded witness without paying the isolated-flag height cost.
- [Sparse BCH Newton selectors](https://github.com/eliottcassidy2000/math/blob/edf2cf7620cdb1a5d5323b80016fabd4437e4d4d/05-knowledge/results/slack_seminar_sparse_bch_distance_8_10_12_20261210.md): low power sums recover missing named labels; in the typed packet ledger the missing set always has exactly four elements.
