# A mod-three configuration cut for the 52-move Moore overlap profile

This develops [Weil's marked-block parity example](https://github.com/eliottcassidy2000/math/blob/44546234eaa0f5f29dd5f9d121a61738540f7499/research/weil-moore-marked-block-parity-hole-in-first-pin-budget.md) using the distinction from [positive Ferrers packing](https://github.com/eliottcassidy2000/math/blob/0b8874a72b8ebfcccb9907263542bc3ddacea88b/research/determinant-cover-fixed-word-packing-saturation.md): a fractional match on individual contacts need not pack into actual marked rows if row compositions are omitted. The [published mixed second-moment screen](https://github.com/eliottcassidy2000/math/blob/ee05588ac39e03315e2d51ccc78d6e68cfa116b3/research/moore-57-52-pin-budget-second-moment-profile-screen.md) admits the numerical triple (52 moved, 771 survivors, largest block 6). The present example eliminates one explicit **block inventory** at that triple; it does not eliminate the triple.

## The inventory passes labeled pair coverage

Let B be a distinguished block of six of the 52 moved centers, with outside set O of size 46. A repeated deletion corresponds to a block; every pair of centers lies in exactly one block. A block other than B meets B in at most one center. Specify this stock:

| Class | Block size | Count |
|---|---:|---:|
| B itself | 6 | 1 |
| Meets B | 4 | 91 |
| Meets B | 2 | 3 |
| Disjoint from B | 6 | 50 |
| Disjoint from B | 4 | 2 |

All pair equations admit a **labeled fractional** solution: put weight one on B and distribute each other line's mass uniformly among its allowed subsets. The permutation group preserving B acts transitively on cross pairs and separately on outside pairs. Cross demand is exactly 6·46=276, supplied by 91·3+3. Outside demand is binom(46,2)=1035, supplied by 91·3+50·15+2·6. Inside pairs are supplied only by B. Therefore every named pair is covered with weight exactly one, not just the aggregate counts. The overlap charge is 5+276+50·5+2·3=537, so the survivor count associated to this formal stock is 3250−58·52+537=771. Replayed the published arithmetic screen with an assertion of this triple; it passes.

## The marked partition configuration polytope rejects it

For each vertex b in B, the outside portions of blocks through b must partition O. Here their sizes are 1 or 3. If x_b is the number of singleton outside portions, then 46−x_b must be divisible by three. Thus x_b≥1 and all six marked rows need a singleton. There are only three available. The earlier parity check cannot see it: all 94 meeting parts are odd, each row requires an even number of parts, and the aggregate parity permits five rows with 16 parts and one with 14. A single row is feasible on its own (15 triples and one singleton); the rows cannot jointly fit the stock.

This has a general configuration cut. For any modulus q and part cost c(a), every row of size R has a residue certificate: it must contain a multiset of permitted parts with total residue R mod q, and its cost is at least the shortest nonnegative cost to that residue in the directed q-cycle with steps a and cost c(a) (the graph is on the cyclic residue labels; a step may be a chord). Sum this bound over the named rows and compare with the fixed stock cost. One can use full size-R patterns instead for tighter cuts. Taking q=3, c(1)=1 and c(3)=0 gives the obstruction above. The cut is valid even for fractional mixtures of *integer row configurations*. What fails is the less constrained fractional relaxation that only covers pairs. This parallels why the positive Ferrers packing problem changes when the relative word or the row type is forgotten.

## Three archive lenses

- [Cayley–Dickson runner ledger](https://github.com/eliottcassidy2000/math/blob/d3a3e6670b4cdc93c4e582ef6e66e31aa59989c1/07-reflections/lrc-cayley-dickson-tower-s387.md): the order-18 example keeps the odd square payload after the first doubling level. Here conservation mod 2 leaves an authentic mod-3 capacity problem.
- [Waggly filling census](https://github.com/eliottcassidy2000/math/blob/ad83c4ccc67e4d30f092ff914b6e0c42c464c193/05-knowledge/results/waggly_completeness_s301.out): the order-six counts distinguish distance four from smaller quotient distances; a coarse reachability tally is not the same as an actual lift of the marked choices.
- [Primitive Hopf–Lie dictionary](https://github.com/eliottcassidy2000/math/blob/3072387c2551e6d235aeec693fc47966163f40af/05-knowledge/results/primitive_hopf_lie_bijection_20261020/PRIMITIVE_HOPF_LIE_BIJECTION.md): sign-even and even-degree are separate predicates, and a linear type correspondence does not supply a relabeling-equivariant local construction. Here symmetric fractional pair masses likewise do not give individual marked partitions.

All conclusions are conditional tests for a hypothetical Moore guard and do not alter the 52–56 imposed-pin interval, the observed-read result for Hoffman–Singleton, or the original sextic.
