# Three flips distinguish four missing types from seven

Extend the [sharp two-flip result](https://github.com/eliottcassidy2000/math/blob/e34acb670fdfa0bfd1699083376e9f4a0dccec2e/research/deck-orientation-two-flip-sharp-four-missing-labels.md) and the [marked golden-norm cube](zeckendorf-golden-norm-marked-sheet-unimodular-probes.md). Select three words, within integer stock capacities, to attain prescribed coordinate sums. A hole is a fractionally feasible request with no integral solution.

- With arbitrary positive integer capacities at available words, at least **four absent types** are needed. At four, all holes are a coordinate three-face with the even tetrahedron left after normalizing the free coordinate sums to one, and zero must have capacity at least two.
- With **one copy of each available word**, at least **seven absent types** are needed, in every dimension. This is attained in dimension four and every larger dimension. The seven-deletion example already has full augmented integer lattice in dimension four.

## Normalize to disjoint masks

A coordinate with target 0 or 3 is fixed and restricts to a coordinate face. Complement every free coordinate with target 2, leaving q free coordinates all with target 1. An integer solution is now a partition of the q labels into three available masks, with empty masks repeated only if stock allows. Nonempty masks cannot repeat. Fractional solutions have total mass 3 and total size-weight q.

For q=0 feasibility simply requires three copies of the single face vertex. For q=1, the only fractional request is already integer (one single and two zeros). For q=2, write t for the mass on the full mask. The singleton amounts are 1−t each and the empty amount is 1+t. If both singletons are available, t=0 works whenever any fractional solution works; if either singleton is missing then t=1 is forced and the feasibility conditions are again integral.

## Empty present

For q≥4 there are at least seven complementary pairs of nonempty masks. Each missing type destroys at most one. An intact pair plus empty is an integral solution, so at most six deletions never hurt.

For q=3 there are three such pairs. If one survives, use it and empty. Otherwise the stock of proper nonempty masks sits in a choice of exactly one representative per pair. Including extra chosen representatives can only help fractional feasibility.
- If all three representatives are singletons, an integral solution exists when those three singletons are actually available. If one is unavailable, the corresponding coordinate can only be supplied by the full mask, forcing the other two selections to be empty.
- With two singleton representatives, the remaining proper pair-mask contains exactly the two named singleton coordinates. The third coordinate can only be supplied by the full mask, again forcing two empties.
- With one singleton representative, every proper nonempty mask contains that singleton's coordinate. Every nonempty selection, including full, uses that coordinate; feasibility again requires at least two units of empty mass and an available full mask.
- With zero singleton representatives, every nonempty mask has size at least two. An empty capacity of one therefore precludes fractional feasibility. If empty has capacity at least two and full survives, full plus two empties works. If full is absent and four words were deleted in the face, exactly the even tetrahedron remains: empty and all three doubletons. Put mass 3/2 on empty and 1/2 on each doubleton to get a fractional request; the total size 3 is odd, so an integral choice is impossible.

In particular a present empty word of capacity one never has a q=3 hole, regardless of how many other types were removed.

## Empty absent

For q≤3, fractional feasibility forces q=3 and all three singletons (each available mask has size at least one). For q=4, the same size argument forces at least two singletons and at least two units of singleton mass. With just two singletons, both have mass one and the complementary doubleton is forced. With three singletons, if no partition works, each of the three doubletons containing the unrepresented coordinate is absent: otherwise that doubleton and the other two singletons form a partition. Then each mask supplying the unrepresented coordinate has size at least three, and all other selections have size at least one. Fractional mass 3 would have total size at least 5, not 4. With all four singletons an integral solution exists unless all six doubletons are absent; that takes seven deletions including empty.

For q≥5 under at most six total deletions, write s for the number of deleted singleton types and k=q−s for the number left. A partition using two surviving singletons and their nonempty complement exists whenever binom(k,2)>5−s: different pairs need different complementary masks, and at most 5−s nonsingleton nonempty types are missing. The remaining cases are short:
- q≥7 always satisfies the count.
- q=6 and s=4,5: use one surviving singleton and split the other five coordinates into a doubleton and a tripleton. There are ten choices and at most one non-singleton deletion.
- q=5 and s=2,3,4: fix one surviving singleton and split its four-coordinate complement into two doubletons. There are three complementary pairings with disjoint stocks of pair types. When s≥3 there are at most two non-singleton deletions. For s=2, either a partition using two singletons works, or all three omissions must be the three required tripletons, leaving all doubletons intact.
- q=5 and s=5: without singletons the total size is at least 6 and fractional feasibility fails.

The four-deletion case is therefore exhausted by the normalized tetrahedron described above (except that with q=4 or higher and no empty, the proof already allows six).

## A sharp unit-stock example

In a four-cube delete empty and all six doubletons. Keep every singleton, every tripleton, and the full four-coordinate mask, one copy each. The all-ones target is met fractionally by mass 2/3 on each singleton and 1/3 on the full mask. Integer triples are impossible by size: three singletons have total size 3, while one tripleton and two nonempty words have size at least 5. The augmented integer lattice is full: singleton differences give every sum-zero direction, and differences with a singleton from a tripleton and from the full mask give coordinate-sum jumps 2 and 3. Embedding in a coordinate four-face gives the same hole in any larger dimension with only seven absent types.

The distinction is a capacity effect: the sparse norm orientation can exploit the same marked zero row twice, while a census drawing one seed of each type cannot. Nothing here asserts a four- or five-sheet geometric determinant cover.
