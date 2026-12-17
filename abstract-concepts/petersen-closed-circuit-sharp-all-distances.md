# Petersen closed-circuit audits: exact budgets at every distance

Trusted pentagons leave five color marks summing to zero; only the quotient visible to closed circuits is targeted. The informative simple circuits read a pair sum at cost six (hexagon) or one color at cost eight (octagon). A nonagon repeats a pair read at higher cost. Repeated physical observations are allowed. This completes [Hardy's multiple-of-eight result](https://github.com/eliottcassidy2000/math/blob/72d6d05c0ac8ce08e4be2bf8339258a501a1c02b/research/hardy-petersen-closed-circuit-all-fault-slope.md).

If d=8k+r with 0≤r≤7, the optimal report counts and traversal costs are 15k and 100k, respectively, plus the following:

| r | Reports | Traversals |
|---:|---:|---:|
|0|0|0|
|1|4|22 (24 if k=0)|
|2|5|30|
|3|7|44|
|4|8|52|
|5|11|70|
|6|12|78|
|7|14|92|

Every pair of optima is attained simultaneously by a fixed bank over every additive abelian group. This does not recover the binary vertex cuts.

## Lower bounds

Restrict to the binary message subgroup of order 16 realized by mod-four edge phases in [Euler's circuit model](https://github.com/eliottcassidy2000/abstract-structures/blob/b4f2460d711528b9e9f993d4356d0057e1544397/research/petersen-closed-circuit-optimal-fault-and-traversal.md). To see realisability, lift the first four marks to halves, take the fifth half to be the negative of their sum, and put that half on every edge of its color. Pentagon sums vanish. The code is binary linear of dimension four, hence has length at least
`G(d)=d+ceil(d/2)+ceil(d/4)+ceil(d/8)`
by [Griesmer](https://doi.org/10.1147/rd.45.0532). One direct proof punctures the support of a lightest word of weight D≥d: every other coset modulo that word has a representative with at most floor(D/2) nonzero entries there. So puncturing leaves a dimension-three code of distance at least ceil(D/2); iterate. Here G(8k+r)=15k+G(r).

If N is the total number of informative reports and O the number of octagons, the five binary words of color weight four give N+O≥ceil(5d/2): each pair read detects two of those words and each singleton four. Traversal cost is therefore at least both 6G(d) and 4G(d)+2ceil(5d/2). Their maximum is exactly the displayed table.

## Attaining the table over every group

The full bank B of ten pair reads and five singleton reads has distance eight. For a nonzero mark pattern with s nonzero colors, s cannot be one. At s=2 the six cross pairs and two singleton reads give exactly eight, because the two marks sum to zero. At s=3 the six cross pairs and three singleton reads give at least nine. At s=4 there are at least eight hits, with equality only when the four marks share one order-two value: otherwise some within-support pair also hits. At s=5 there are at most six zero pair sums. Opposite unequal values give complete bipartite components, and equal nonzero two-torsion values give cliques. No clique can have size four, since four equal order-two marks would force the fifth zero. These cases show there are at least four pair hits and five singleton hits. In particular every distance-eight word in B has the same support of its readings as a binary even color word of weight two or four.

- For d=7 delete singleton 1 from B.
- For d=6 delete singleton 1, singleton 2, and pair 12 from B. Any distance-eight word hits at most two deleted coordinates, since the three forms are binary-dependent. Any other nonzero word hits at least nine in B and loses at most three.
- For d=5 delete singleton 3 as well from that distance-six bank.
- Distances one through four use [Euler's explicit small banks](https://github.com/eliottcassidy2000/abstract-structures/blob/b4f2460d711528b9e9f993d4356d0057e1544397/research/petersen-closed-circuit-optimal-fault-and-traversal.md). Their traversal costs are 24,30,44,52.
- At d=9 concatenate the distance-seven bank with the distance-two bank of five pair reads, costing 19 reports and 122 traversals. This saves two traversals over a full block plus a clean block.
- Concatenating adds minimum distances at least additively. Use full blocks for all remaining multiples of eight; all constructed costs match the lower bounds.

## Mechanism links

- [Thin-line saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/c5840c69512e3b4803c62138beeb506535a3e244/abstract-concepts/hexagon-saturation-with-thin-lines-pencil-matching.md) separates what can be removed while retaining the lift from what is free.
- [Affine Pascal reports and parity joins](https://github.com/eliottcassidy2000/abstract-structures/blob/75539c0fd2f5053a118000f8531ac8e5fc85f631/abstract-concepts/affine-pascal-graphic-tjoin-and-permanent.md) supply another setting where a short binary dependence decides an exact support budget.
- [Projective traversal frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/ee8d1f19cda2e5d6409c57ae5def26a60bd405ef/abstract-concepts/projective-plane-path-read-full-distance-frontier.md) separates the number of observations from their traversal weights; the distance-nine bank shows that independently optimizing each remainder is not always a cost-optimal lift.
