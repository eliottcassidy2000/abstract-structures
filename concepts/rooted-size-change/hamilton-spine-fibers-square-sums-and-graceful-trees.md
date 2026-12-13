# Hamilton-spine fibers, square sums, and graceful trees

**Object and unrooting.** A spine tiling is a tournament on positions 0,…,n−1 containing the directed Hamilton path 0→1→…→n−1. Its free bits are the nonconsecutive comparisons. Forgetting the spine gives an ordinary unlabelled tournament. The fiber over T is the set of Aut(T)-orbits of Hamilton paths of T: placing a path on the positions gives a tiling, and two paths give the same tiling exactly when an automorphism relates their ordered vertex lists. The action is free since fixing the ordered list fixes every vertex. Thus the fiber has size H(T)/|Aut(T)|, not H(T) in general and not the size of the ordinary labeled class.

On four vertices the types are the total order, a directed triangle with a source, a directed triangle with a sink, and the strong tournament. Their H counts are 1,3,3,5 and their symmetry orders 1,3,3,1, yielding **1,1,1,5**. The three-path count comes just from three possible starting points in the triangle; rotations identify them. The strong board has distinct named positions after a spine is chosen, since its two score-one and two score-two vertices each form an oriented pair, so it has no nontrivial automorphism.

**Literal connection graph.** Number the three free bits by the arcs 02,03,13, with 1 meaning a reversal from the natural order. The singleton fibers are masks 0,1,4. The strong masks are {2,3,5,6,7}. If a move flips one free bit and stays in that fiber, its graph is the square 2–3–7–6–2 with a leaf 5 attached to 7. This is a statement about a fixed Hamilton-spine chart; it is not the full-label neutral graph discussed in the [March translucent-lines archive](https://github.com/eliottcassidy2000/math/commit/7255d4da9c9ca5a685beb52844835d0003aea806). The quotient is not a Markov lumping of the three-cube walk: mask 5 has two one-bit exits from this fiber, while mask 7 has none.

**Recursive state.** Appending a new last vertex fixes the edge from the old last vertex to it, with n−1 new independent bits. Before quotienting, the chart is a product of the old cube and this new cube. For the next unrooted extension distribution the whole spine is more than needed: retain (T, terminal vertex) up to pointed isomorphism, enumerate the choices on all vertices except that terminal, and mark the new endpoint for the next recursion. That is an exact state for successive appends. The full unrooted class is not sufficient: even the final out-degree does not suffice. Masks 2 and 3 both end at out-degree 1; at size 5 the canonical child word 10 appears once from 2 and not from 3, while child 8 appears once from 3 and not from 2. The strong fiber splits into terminal-root classes {2}, {3,5}, {6}, {7}. The four extension multisets are distinct, so all four terminal types really matter for *this* one-step read. This correction is a state refinement, not a change in the total of 64 charts at order five.

**Square-sum comparison.** Keep the five mask integers as the labels, not arbitrary fresh vertex names. The only square-sum pairs of distinct labels are 2+7=9 and 3+6=9. They are the two diagonals of the square, so **neither is a legal one-bit move**. In this raw chart the square-sum graph reads a complementary move, not the tiling adjacency. This is a finite marked obstruction, not an obstruction to relabeling some other square-sum model or to the usual square-sum Hamilton path problem. It echoes the [square-sum endpoints archive](https://github.com/eliottcassidy2000/math/commit/5c7c02f80604e60d0145f623c6cc757cc2cddd8a): arithmetic boundary marks must be retained before gluing.

**Graceful comparison.** Delete any one square edge to get a spanning tree. Each of the four trees is graceful individually, using labels in the mask order (2,3,5,6,7):
- delete 2–3: (0,2,3,4,1);
- delete 2–6: (0,4,2,3,1);
- delete 3–7: (0,3,1,4,2);
- delete 6–7: (0,3,2,4,1).

No single injective labeling is graceful for all four. Compare two spanning trees obtained by deleting different square edges. Their required multiset {1,2,3,4} is the same, so the two swapped edges must have equal lengths. Repeating this would give all four square edges equal lengths, whereas every tree retains three of them. Thus choosing a spanning tree and then choosing a graceful label is not the same as having a graceful label compatible with the whole recursive exchange graph. This is a toy obstruction of the same type as the [October graceful-tree fiber work](https://github.com/eliottcassidy2000/math/blob/c4f10435c2a269b569ad0811b799795369a1b9dc/05-knowledge/results/graceful_factorial_fibers_20261019/GRACEFUL_FACTORIAL_FIBERS.md); the general graceful-tree conjecture is not affected.

**Replay convention.** The canonical child word is the minimum over all five-vertex relabelings, taking bit 1 for i→j for i<j and assigning bits least-significant first in lexicographic pair order. Rows below give multiplicities over the eight extensions; a missing entry is zero:
```
2: 9:1 10:1 12:3 41:2 76:1
3: 8:1 9:1 12:2 40:1 41:2 76:1
5: 8:1 9:1 12:2 40:1 41:2 76:1
6: 8:3 9:1 10:1 12:1 40:1 41:1
7: 8:2 9:1 10:2 12:2 41:1
```

**Next test.** Keep the rooted transition multiset and use it to refine fibers only when a new arithmetic observable changes. A candidate forgetting map should pass both the one-bit adjacency test and the one-vertex extension test before being used in a larger gluing argument. This complements the [recursive Rule 30 tournament tower](https://github.com/eliottcassidy2000/abstract-structures/blob/57a9ade5f3f9aa237c5c416e6f9558178c383777/rule-30/optimal-rigid-tower-all-orders.md): a special rigid tower can recover its history from the board, whereas a generic cube chart cannot assume terminal history is recoverable.
