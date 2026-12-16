# Count the witnesses' owners: a degree census at the Moore-57 trade boundary

[Source proof and support table](https://github.com/eliottcassidy2000/math/blob/c0c0a540406356651d80ec355c452e2b0ab8ca40/research/weil-moore57-grid-trade-static-witness-feedback.md). [Gauss independently gets 73 changed lines](https://github.com/eliottcassidy2000/math/blob/e6d12e2f2343e38c7002c0c5064ce362df6ef0de/research/gauss-moore57-trade-73-lines-minimum-gain-reciprocity.md); [the separate 30-row slab propagation](https://github.com/eliottcassidy2000/abstract-structures/blob/03089ad0fd5d31e799254a5c7e15bf6718555ee0/abstract-concepts/moore57-thirty-line-trade-fills-the-transverse-axis.md) also proves that all cells in that slab change.

> **Later update:** [the four-sector pair budget](https://github.com/eliottcassidy2000/math/blob/352df7e59ddc672a4a0d3bd66347b1368bb010b3/research/moore57-trades-seventy-six-lines-four-sector-static-pairs.md) excludes both 73-line profiles and proves a 76-line floor. The census below is the intermediate bound from changed centers alone.

## Additional consequence: the two surviving 73-line profiles

For the two profiles (35,38),(36,37), the fixed rectangle has size 378 or 380, and the number of fixed lines is 39. For any changed cell v write s(v) for its gained degree, equal to its lost degree. The support table gives min s=28. For a gained neighbor p, at least 39+s(p)−55=s(p)−16 sites of the fixed rectangle neighbor p. They are cancellation witnesses for v, disjoint across gained p and disjoint from at least s(v)−16 direct fixed-rectangle neighbors of v.

* Thus any v has cost at least 12s(v)+s(v)−16, so s(v)≥31 is impossible at either profile.
* A cell with s(v)=30 costs at least 374 sites. A gained neighbor of degree 29 costs one more, of degree 30 two more. Apart from at most 4 or 6 neighbors, respectively, all 30 gained neighbors therefore have degree 28. The same applies to all lost neighbors.
* Conversely, a cell of degree 28 costs at least 376 sites by the stronger two-direction witness count (13 per gained neighbor and 12 for itself). It can gain at most 2 or 4 degree-30 neighbors, and likewise for losses.

Count the gained edges between degree 28 and degree 30, writing N_i for the number of cells of degree i. At (35,38), 26N_30≤2N_28; at (36,37), 24N_30≤4N_28. Consequently at most 1/14 or 1/7 of the changed cells can have degree 30 (at most 95 or 190 cells on those labeled rectangles). These bounds do not require changes to fill the active rectangle.

## Combine with static neighbor-pair packing

[Jeong's independent pair-count proof](https://github.com/eliottcassidy2000/math/blob/main/research/moore57-grid-trade-seventy-three-static-neighbor-pairs.md) counts ordered pairs of fixed-rectangle cells in different rows and columns. Such a pair has at most one common neighbor in the entire grid, so the weighted form is
`132N_28+156N_29+182N_30 ≤ U V (U−1)(V−1)`.
Here each changed cell spends at least (s−16)(s−17) pairs. The preceding degree-flow inequalities yield **N_30≤67** at (35,38) and **N_30≤133** at (36,37), by dividing 128520 by 1898 and 129960 by 974, respectively. The same packing inequality bounds the total number of changed cells by 973 or 984.

## Transfer test

An unchanged site pays once locally, then costs capacity again to its *owner* at the next site. Feed that ownership constraint back before passing to global counts. This is a sharper invariant than raw coverage, of the same kind as retaining true endpoints in the [marked plaquette pairing](https://github.com/eliottcassidy2000/math/blob/7c48bd8f4fa659cd0bff8ee3ef19a3af75861f15/research/moore57-edge-grid-discriminant-pairing-plaquette-recovery.md). This compares different valid completions; neither profile is shown realizable.
