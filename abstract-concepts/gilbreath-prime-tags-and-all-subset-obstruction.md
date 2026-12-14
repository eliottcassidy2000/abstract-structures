# Actual-prime Gilbreath tags and the limit of an unknown-subset sieve

Read with [complete triangles and odd phase marks](gilbreath-disjoint-triangles-odd-phase-colors.md) and the [archived one-direction hot-patch theorem](https://github.com/eliottcassidy2000/math/blob/486c9ac697dd2e4659dfa28f78b0569d7ce7d289/research/gilbreath_disjoint_staircase_odd_palette_obstructions_20261213.md). Keep three roles separate: interval address, comparison winner, and height. These are proved local statements, not wall persistence.

## Read an actual patch without prescribing its winners

For m≥2, H≥1 and any fixed odd squarefree wheel d, infinitely many blocks of m consecutive primes have a half-gap triangle whose cells exceed H, differ pairwise by more than H, and vanish mod d. A tagged squarefree modulus reads the source interval from one cell, or its comparison winner from that cell and its left parent.

Use [Lau, Theorem 1.5 and Definition 1.4](https://arxiv.org/html/2409.12819v2), r=2: from M=8m(m+2) candidate reduced classes modulo a squarefree Q, some increasing selection of m slots appears on infinitely many consecutive prime blocks. This is the distinct-slot case, not the shorter palette with repetition. Choose odd, distinct tag primes q_s>2(H+1)+1 off d. At q_s make slot s equal 1+2A, A=H+1, and every other slot equal 1; make all slots equal 1 mod d. CRT gives units modulo Q=d times the tag product.

Let F_ij be the cell from consecutive source primes P_i through P_j, inclusive. On a realized comparison branch it is (sum c_k P_k)/2, with sum c_k=0, support in [i,j] and extreme coefficients ±1. Each extreme comes from just one parent, so it survives irrespective of which parent wins. The tag at slot k reads A c_k; the first and last nonzero tags give the interval. Comparing different cells, some endpoint of one interval lies outside the other, and the difference reads ±A at that tag; likewise compare a cell with 0. The circular distance to 0 is A, proving both lower bounds. At the left endpoint the right parent contributes zero, so child equal to left-parent read means left wins, and child equal to its negative means right wins. Ties cannot occur on these patches. No full coefficient lift is needed for these reads.

Trial division verifies the consecutive block 25471, 25523, 25537. The half-gap triangle is 26, 7, 19. At tags (7,11,13) the cells read (5,4,0), (0,7,7), (5,8,6). The first coordinate confirms that the left parent wins. This example illustrates the read, not infinitude.

## No fixed mixed winner triangle survives every unknown subset of a large pool

Let m≥3 and s=ceil(log2(2m+1)). Suppose an ordered pool of distinct real numbers has at least
```
2(m-3)+1+(m-1)s
```
entries, and every m-subset, taken in order as prime-position inputs, has the same triangle of left/right/tie marks. Then that triangle is either entirely left-wins or entirely right-wins. Both cases are possible for arbitrarily large pools, by geometric gaps and reversal. We claim a sufficient threshold, not a sharp one.

Delete m−3 entries at each end. Every triple of the remaining core can be the first three entries of an m-subset by filling from the deleted right end. Thus every core triple has the same first comparator. It cannot be a tie: of four increasing entries, replacing the last member of the first triple while keeping its first two changes the right gap. (For m=3 the stated bound also has at least four entries.) Reverse the core if necessary to assume right wins for all triples. Write its entries c_0<c_1<..., and use the triple c_0,c_j,c_{j+1} to get c_{j+1}−c_0>2(c_j−c_0) for j≥1. Select c_0,c_s,...,c_((m−1)s). Its successive gaps grow by a factor greater than 2^s−1≥2m, because each new gap is greater than (2^s−1) times the span up to its left endpoint.

If successive positive gaps grow by a factor B≥2m, all of their ordinary forward differences through order m−2 are strictly positive. The last term of an order-t difference has coefficient 1; the absolute sum of earlier terms is at most the last term times (1+1/B)^t−1<1. Hence taking unsigned differences changes nothing, and every comparator wins right (the next signed difference is positive). If reversed, every comparator wins left. Since every m-subset was assumed to have the common mask, this determines it.

This locates a proof-strategy obstruction absent from the tag result. An arbitrary-subset existence theorem can still *give* mixed patterns, but once the pool is large enough, requiring the desired mixed pattern on **every** possible subset cannot force one. Prescribing a mixed actual-prime cone calls for control of which slots are occupied, or a further argument on the set of possible selections. The tag construction *reads* whichever selection and comparison branches actually occur; it does not choose them. Neither result says that a finite local patch can reach the prime-3 wall.


## Sharp threshold: just one extra slot

[Kaczynski's position-by-position proof](https://github.com/eliottcassidy2000/math/commit/8666861efb2896176180489fe90dcf709011d31f) replaces the earlier thinning bound by a near-linear one. In fact **m+1 slots suffice for every m≥3**, and this is sharp if the allowed marks are left, right and tie. The key is to bootstrap the *common shallower signs*, not to beat the worst-case total of many unrelated subtractions.

Restrict to any consecutive m+1 points x_0<...<x_m, and suppose all size-m choices give the same mark triangle. Their first and last consecutive size-m subsets place each shared triple at neighboring positions, forcing the first comparison row to have a single mark (automatic at m=3). Every consecutive triple of the m+1 pool is in one of those two subsets. If the mark is tie then the pool gaps are equal; deleting x_2 makes the initial triple x_0,x_1,x_3 unequal, contradiction. Reflect if needed so the mark is right. All consecutive pool gaps g_j=x_j−x_(j−1) now strictly increase.

Induct on the ordinary difference order k≥3 for the comparisons, with the first comparison row corresponding to k=2. In the prefix m-subset, suppose every shallower comparison is right. Its realized gaps and lower rows are the ordinary signed differences Δ^j x (ignoring the global factor 1/2). Nonnegative right-minus-left subtraction gives 0<Δ^(k−1)x_i≤g_(i+k−1): keep following the right parent back to the last gap in that interval. At any target with i+k≤m−1,
```
Δ^k x_i = Δ^(k−1)x_(i+1) − Δ^(k−1)x_i > −g_(i+k−1).
```
Now delete x_(i+k) from the full m+1 pool, so at that target only the last input changes, to x_(i+k+1). The new subset shares the already established shallower signs, so its signed comparator is again the ordinary kth difference. The terminal coefficient is +1 and adds g_(i+k+1)>g_(i+k−1). The new comparator is strictly positive. Its common mark therefore forces the same right win in the prefix and in every subset. Repeat at each position and depth. Reflection gives the left case.

At m slots, the all-subsets condition just checks a single subset: equally spaced inputs produce ties, and for m≥4 a gap tape starting 1,4,1 gives both signs immediately. So the exact threshold is m+1 including ties, or also m+1 for strict masks when m≥4; at m=3 a strict mask already has only one comparator. Tested all 349,504 gap tapes on m+1 slots with m=3..9 and gap alphabet {1,2,3,4}; every homogeneous subset family was consistent with the theorem. The proof does not rest on that replay.

## Sharp threshold: one spare entry

[Endpoint perturbation proves the optimal bound m+1](https://github.com/eliottcassidy2000/math/blob/d1c327d718a24b64a79285d2486c034f374dbcf1/research/gilbreath_one_spare_sharp_all_subset_winner_masks_20261214.md), superseding the sufficient bound above. Matching prefix/suffix masks make each comparison row constant. After orienting the first row to the right, replace the last prefix point by its next neighbor. Up to the first alleged non-right comparison, the right parent increases by exactly the added gap, while the opposite parent is unchanged and bounded by a smaller earlier gap. Three adaptively selected subsets suffice; four suffice if all selected in advance. This improves the unknown-subset obstruction, not the prime-tag occurrence theorem.

**Sharp audit.** The real-pool threshold is exactly m+1. [Independent one-cell proof](https://github.com/eliottcassidy2000/math/blob/9b14688e4decb8ad2c6e6a904f2e277b080bf589/research/gilbreath_unknown_subset_sharp_one_spare_entry_20261214.md) and [three-mask refinement](https://github.com/eliottcassidy2000/math/blob/3872e6302f1964e02025e1d99d253ecdf2247523/research/ramanujan_gilbreath_sharp_all_subset_three_mask_threshold_20261214.md): the two consecutive windows line up all comparisons on each row. A single near-end omission, chosen by the first-row direction, tests the last source coefficient in every row simultaneously. This gives a short forbidden triple of masks for a guarded selection language; it does not prescribe which slots a prime sieve realizes.
