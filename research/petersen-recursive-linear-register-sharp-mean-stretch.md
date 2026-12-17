# Nonlocal linear Petersen sections have an exact mean recursion cost

Use the alternating-port ring refinement of the [recursive Petersen register](https://github.com/eliottcassidy2000/math/blob/c94ee0d9e106e6f3da72c87dd993953536fcdcca/research/golden-geodesic-recursive-petersen-register-minimum-lifts.md). At depth r the pointwise minimum lift of an even Petersen word x has weight 3^r |x|. If one linear section must work for all words, the minimum **mean** lifted weight over the uniform original cycle space is exactly
```
(20·3^r − 5)/2.
```
This optimizes over arbitrary linear sections, including ones that read distant bridge bits, and not just locally linear sections. The ratio of mean weights to the pointwise-minimum mean is 4/3 − 1/(3·3^r). The same number is a lower bound on worst-case multiplicative stretch. This does not assert an exact finite-depth minimax result.

## Carry edge functionals, not a single shortest path

Every lifted edge in a linear section is a linear functional on the *original* cycle space. Its mean weight contribution is 1/2 if the functional is nonzero, and zero otherwise. At each intermediate stage write s for the number of nonzero edge functionals. At a vertex the incident functionals sum to zero (the even-word condition), and there are only three possibilities:
- zero active edges;
- two active edges with equal functional (rank one);
- three active edges with distinct nonzero functionals summing to zero (rank two).

Let n₁,n₂ count the latter two vertex types. Thus 2s=2n₁+3n₂. On the replacement ring the functionals stay constant across each spacer, so the ring can be read as arcs of length two between successive ports. At a port the two neighboring arc functionals differ by the old bridge functional, regardless of which input coordinates the section reads.

At a rank-one vertex at least one arc is nonzero. This bound is attained by carrying the common functional on a single short arc between the two active ports; at a three-port ring any pair is consecutive on the cyclic port list. At a rank-two vertex the three arc functionals are pairwise distinct (their pairwise sums are the three nonzero bridges), so at least two arcs are nonzero. This is attained by setting one arc to zero; the other two then carry distinct nonzero functionals. If exactly two arcs are nonzero, their common port is rank two and the other ports are rank one. If all three are nonzero, all three ports are rank two. Thus every old rank-two vertex produces **at least one** new rank-two vertex, no matter how nonlocal the section is.

The new support size s′ is at least s+2n₁+4n₂=3s+n₂ and n₂′≥n₂. Both inequalities can be attained simultaneously: use the local arc choices just described, and use zero on rings with no active bridges. The selector of which arc to zero is made from the fixed linear functionals, not from the particular input word, so the resulting section is linear.

Initially the Petersen graph has s=15 and n₂=10: every edge is on a cycle, and each pair of ports can occur as the incident pair of a cycle since deleting a vertex leaves a connected graph. Inducting gives s_r≥3s_(r−1)+10, attained with exactly ten rank-two vertices at every stage. This yields s_r=20·3^r−5 at the optimum and division by two gives the stated mean. For an arbitrary depth-r section the projections to intermediate depths are themselves linear sections, so the argument also bounds sections not built stage by stage.

The recursive state is two numbers for this objective, but only after preserving which edge functionals are equal or distinct locally. Pointwise shortest lifts and a linear section are genuinely different models. Nor does this transfer to the preprint's spherical write/read weights.
