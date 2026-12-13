# Four marked labels distinguish the rare noncube corrections

Start with [the rare noncube chronology card](gilbreath-rare-noncube-chronology-fiber-asymptotics.md) and the [archived matching cubes](https://github.com/eliottcassidy2000/math/commit/6bc3ba2662f5ccbb54e297fbb7033de3210e2aa2). In the new carrier a fiber is the permutation component obtained by swapping adjacent positions only when their labels are neighbors on a path or cycle.

**Certification.** A contiguous three-label interval produces nonsquare adjacent moves, so its fiber is not a cube. If no such interval is visible, exactly two contiguous four-label orders can expose a triple by flipping one of two initially disjoint swap pairs: relative orders 2143 and 3412. Without either event the original disjoint pairs are closed under all flips and give the entire cube.

**Finite correction, sampling orders:** the path defect probability is 6/n−26/n²+O(n⁻³); the cycle gives 6/n−14/n²+O(n⁻³). The four-label mark contributes +2/n² in both. Contiguous but unmarked four-sets overcount. Sampling fibers uniformly is a different question.

**Scope.** These are abstract swap graphs, not prime-occurrence statistics or a numerical apex shape. A path is the literal consecutive-amplitude swap alphabet; a cycle is an abstract comparison.

[Proof and exact checks on math/main](https://github.com/eliottcassidy2000/math/commit/8fa30d07ad51f292ec3488f03609e381e71d1235).
