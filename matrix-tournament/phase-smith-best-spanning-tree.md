# The best spanning-tree phase bank is an ordinary minimum spanning tree

The [persistence Smith formula](https://github.com/eliottcassidy2000/math/blob/0ddff526dfe47ad1415ec3cd5c449fe50c49b54e/research/satake_phase_smith_invariants_persistence_union_find_20261214.md) completely describes the finite ambiguity of any connected bank. It also gives an exact optimization with no prime factorization: **among banks using only a spanning tree of available reads, the smallest ambiguity is attained by Kruskal sorting the integer edge labels lcm(w_i,w_j)**. Here w_i are the positive trace indices divided by their common gcd.

For any chosen spanning tree T, every edge merges two components in each prime-valuation sweep. At prime p, the list of births removed by the elder rule comprises exactly all vertex valuations except one minimum, which is zero. The death heights are v_p(lcm(w_i,w_j)) on edges of T. Summing the Smith lifetimes and multiplying over the primes gives the exact formula
```
|ambiguity(T)| = ∏_{ij∈T} lcm(w_i,w_j) / ∏_i w_i.
```
Thus minimum ambiguity is a minimum sum of log edge labels. Kruskal only compares individual edge labels, so the logs need not be computed: integer lcm comparisons suffice. This optimizes the group order, not each invariant factor in divisibility order. For an available connected graph G, the volume of the best tree is at least the volume for G, since omitting relations cannot shrink the ambiguity.

**A simultaneous criterion.** For a fixed prime p, the exponent of the tree order is minimal precisely when the tree is minimum for the edge heights v_p(lcm(w_i,w_j)). To see the minimum, use any spanning tree selected by Kruskal at those heights. It has exactly the same merging events as G (nonmerging edges do not matter in the Smith calculation), so this minimum exponent equals that of G. Consequently a tree reproduces the *whole ambiguity group* of G iff it is simultaneously minimum at every prime: the character group of the tree injectively contains that of G (equivalently, the tree’s relation quotient surjects onto G’s) and equality of orders means no extra ambiguity. This is not guaranteed by minimizing the integer order over all trees.

**Small obstruction, with full bank injective.** Use the three weights 2,3,5 on a complete available graph. At the prime 2, the sublevel {3,5} forces edge 3–5, and the primes 3 and 5 force the other respective edges. Thus the full bank is injective and no tree is. The three edge labels are 6,10,15. The least tree order is 6·10/(2·3·5)=2. Choosing the more expensive trees gives orders 3 and 5. This shows exactly why optimizing integer cardinality does not produce a single tree optimal at each prime, even in the smallest possible cycle.

The result uses the phase-equation model, not Satake realizability or a noise guarantee. Its polynomial algorithm uses only gcd/lcm and ordinary spanning trees on the available pair graph.
