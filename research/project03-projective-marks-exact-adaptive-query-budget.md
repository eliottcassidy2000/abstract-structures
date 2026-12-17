# Reading a marked projective ray: exact adaptive cost

The [closed-palette construction](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3fb8666c0a2a81153f8288af02222553a453886/sources/project03-arbitrary-closed-projective-limit-palettes.md) allows arbitrary projective directions on a selected real side. Consider the finite inverse question on one designated primitive ray: for M=∏p^k, learn [P:Q] mod M using yes/no affine-gate reads. A read chooses a divisor d|M and a primitive mark (uα+v)/d, testing uP+vQ≡0 mod d. Exact minimum worst-case adaptive cost:
```
sum over p^k || M of [p + (k−1)(p−1)].
```
In particular, the 24 directions mod 12 need exactly **six** adaptive gate tests. At a single prime power p^k a nonadaptive bank needs exactly (p+1)p^(k−1)−1. These are noiseless membership tests on a designated ray, not membership in an entire infinite palette, numerical start-distance readings, sampled-time gates, or a construction of the Lean angle.

## What one read can see

For p^j, the primitive row (u,v) kills exactly the projective direction [−v:u]; a coordinate of the row is a unit and solves the linear equation. The level-one tree has p+1 children. Subsequent nodes each have p children: in a chart with a unit coordinate, normalize that coordinate to 1 and lift the other coordinate by one p-adic digit. At composite d CRT makes a query the product of one rooted cylinder in each involved prime tree, with unrestricted coordinates at omitted primes. Nonprimitive rows would not improve the result: divide the row and modulus by their common gcd to obtain the effective primitive gate.

## Algorithm and lower bound

Read one prime tree at a time, testing children until a yes or until just one child remains. The budgets p for the first level and p−1 for each deeper level suffice.

For the lower bound maintain a Cartesian set. Each prime coordinate is either fixed or is a nonempty set of full sibling subtrees at some node; normalize one remaining sibling by descending into it. At a node with m available children, assign potential m−1 plus the sum of (branching count−1) for the levels below it. A single leaf has potential zero. Start at the sum of the claimed prime contributions.

A proposed product query either contains the entire current Cartesian set, in which case answer yes and retain all, or one coordinate's cylinder does not contain its entire current factor. A disjoint cylinder allows an immediate no with no pruning. Otherwise, by nesting, it lies inside exactly one available child in that factor. Answer no and discard that one full child. This only shrinks the maintained set, is consistent with the no, and reduces its potential by exactly one, including when the last available sibling triggers a descent. All other factors can stay intact. Positive potential leaves at least two possible rays, so a joint CRT query cannot lower the worst-case cost below the sum.

In a single prime tree the fixed cylinders form a laminar family. With B distinct query cylinders each membership pattern is determined by its smallest containing queried cylinder, or by belonging to none, so there are at most B+1 patterns. Query all but one leaf for equality to achieve the bound. This argument doesn't claim the corresponding formula for nonadaptive CRT products.

## Check and boundary of the dictionary

Independent subset-mask minimax recursion confirms the adaptive counts for M=2,…,9: 2,3,3,5,5,7,4,5, respectively. Enumerate primitive pairs up to scalar units, create each distinct nontrivial gate mask, and use C(S)=min over actual splits of 1+max(C(S∩G),C(S minus G)), with singleton cost zero.

The projective gate forgets unit scale. No adaptive algorithm on the specified reads can distinguish two primitive representatives of the same projective class; [start alignment](https://github.com/eliottcassidy2000/absolute-shtuka/blob/ffe35efa1f95901cca2d287728665d5c7601d5f6/sources/weil-project03-affine-mark-start-alignment-scale.md) retains information that can distinguish them. Counting which ray recurs infinitely often in one real rotation requires an additional oracle or arithmetic input, even with a finite projective partition.

Fresh archive mechanisms:
* [Beatty–Pell address and carry](https://github.com/eliottcassidy2000/math/blob/3fc78eade57431864e843be125b9abfdfbd02fcd/07-reflections/beatty-pell-crossover-word-and-lrc-address-ledgers.md): the next p-adic digit is the missing address after a coarse read, not a refinement one can assume from a gate.
* [Lattice sign couplings](https://github.com/eliottcassidy2000/math/blob/3fc78eade57431864e843be125b9abfdfbd02fcd/05-knowledge/results/symmetry_growth_fibers_20261201/SIGNS.md): the binary coordinate has a real extra choice mod 4. In the gate tree that choice costs a further worst-case read even when the mod-2 direction is fixed.
* [Collatz Lyndon enumeration](https://github.com/eliottcassidy2000/math/blob/3fc78eade57431864e843be125b9abfdfbd02fcd/04-computation/experiments/golden_20261007_audits/B/b3_lyndon.out): quotienting by word rotation before testing an arithmetic condition is a separate operation. Here quotienting by units precedes gate tests; trying to recover that quotient's forgotten coordinate from its Boolean gates is impossible.
