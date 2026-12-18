# Exact 10-of-16 phase-bank minimax for every convex gap cost

[The power-two threshold](https://github.com/eliottcassidy2000/absolute-shtuka/blob/5ab920c0d2093db104234b040fb7c0367b68fcd8/sources/project-zeros-phase-erasure-sharp-power-two-and-monotone-curvature.md) showed that contiguous erasures cease to be worst below quadratic cost, without classifying the optimum there. For 10 cyclic positions chosen from 16, with two deletions, write

- X = (4,4,2,2,1,1,1,1), the scattered profile;
- Y = (5,2,2,2,2,1,1,1), the contiguous profile.

For every convex function f, the minimax cost is the larger of the summed f-costs on X and Y. For every strictly convex f, the optimal words are exactly the 25 rooted gap words made of six twos and four ones with no cyclic 222. Up to rotation/reflection they form three classes, represented by 1122122122, 1212122122, and 1212212122. In particular the original balanced bank stays minimax for every power p>1; it is the maximizing deletion, not the minimizing bank, that changes at p=2.

## Hand proof

Recall that for equally long vectors of equal sum, dominance of all sorted prefix sums implies dominance of summed convex cost, strict for strictly convex cost unless the sorted lists coincide.

If the cyclic word has three consecutive gaps of sum at least 6, merge them using both deletions. Balancing the seven remaining parts shows that its profile dominates (6,2,2,2,1,1,1,1), which strictly majorizes both X and Y. For a larger first part the comparison with that vector only strengthens: move units from the most balanced remainder toward the largest part.

Otherwise every triple of neighboring gaps has sum at most 5. There can be no gap at least 4. A gap 3 has ones immediately before and after it. If there are at least two threes, merge the block 1,3,1 around one of them; another 3 remains. If there is just one 3, the word has four twos and five ones. Without adjacent twos, its five nonones would strictly alternate with ones, producing a triple 2,1,3 of sum 6. Hence an adjacent pair of twos exists; it extends to a triple of sum 5 not containing the 3. In either case the attack produces a 5 and a separate 3, so its profile dominates (5,3,2,2,1,1,1,1), which strictly majorizes both X and Y. Thus none of the excluded words minimizes any strictly convex cost.

The remaining words have six twos, four ones, and no cyclic 222. There are at least two disjoint pairs 22: at most four runs can hold six twos, and each run has length at most two. Merge two such pairs to get X. The largest three-gap sum is 5, so a contiguous attack gives Y. Every contiguous attack with three-gap sum less than 5 is dominated by Y, since transferring units from untouched twos into the largest part takes its profile to Y. Every scattered attack is dominated by X: the two merged parts are at most 4 each, and the rest at most 2; prefix sums through positions 1–4 are bounded by those of X, and at position 5 or higher use the sum 16 and positive remaining parts. This proves optimality for every convex f.

For the count, mark one of the four ones and write the lengths of the four following runs of twos; they are bounded by two and sum to six. The possibilities are permutations of (2,2,2,0) or (2,2,1,1): ten ordered tuples. With the mark in any of the ten index slots and four ways to mark each resulting word, there are 25 words. The second multiset has two cyclic/reflection classes (the length-one runs touch or are opposite), giving the three indicated orbits.

## Archive crosswalk

- [Connected 6-uniform census](https://github.com/eliottcassidy2000/math/blob/9df5801f0611ec34405a84f5c90a7820ffff63c2/04-computation/b_connected_6uniform.txt): count shaped objects only after retaining the combinatorial relation; here the rooted count and orbit count differ.
- [Residual runner compression](https://github.com/eliottcassidy2000/math/blob/f9d08f0980049bf06e1072c6ad3ccee5a5265197/01-canon/theorems/THM-4307-lrc14-endpoint-595-support-threshold-residual-hypergraph-compression.md): a coarse size cutoff is not the final certificate; the named surviving interval pattern decides the comparison.
- [Tournament modular-tree inverse](https://github.com/eliottcassidy2000/math/blob/62430ddb33e685494ae50f00d05e24c837bb3e02/01-canon/theorems/THM-4803-intransitivity-is-the-relation-modulo-its-modular-tree-and-a000568-from-the-prime-cycle-index-census.md): an observer can preserve extrema and still lose structure; here all three orbits give the same convex worst-case envelope.

This is a finite shared-input gap theorem, not cross-prime reconstruction.
