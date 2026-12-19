# The first excess above the prime: a closest pair on the marked tree

Use the [pinned tree layer formula](https://github.com/eliottcassidy2000/math/blob/59399409c1cdff3c9080ad18d4440c8894b1ae9b/research/weil-wired-prime-power-steiner-layers-and-star-law.md). Let the edge-leg capacity be P=p^a, a≥2, and put one required unit on each of p+1 distinct marked vertices. The other units are free. Let S be the subtree joining these marks, and let D be the shortest distance between any two of them.

**Exact minimum: |E(S)|+D.** This works also in the weighted cut-cost variant, with nonnegative edge weights and distances, replacing |E(S)| by its total weight.

The top layer costs at least the weight of S. For the next layer, delete every edge whose cut mass is a multiple of P/p, so the remaining forest consists of the charged edges at this layer, along with isolated vertices. The sum of unit counts in each forest component is a multiple of P/p: sum the outside branch masses across its deleted boundary and subtract from P. Each component meeting a mark has positive mass. Hence at most p such components exist. At least one must contain two of the p+1 marks, and every edge of the path between that pair is charged in this layer. Its cost is at least D.

Conversely pick a closest pair u,v. Give every other mark P/p units and split one P/p chunk between u,v as P/p² and (p−1)P/p². This satisfies all requirements and uses exactly P. Only the top and next layers can charge. The next layer charges exactly those cuts separating u from v, since only those two counts are nonmultiples of P/p and they sum to P/p. The resulting cost is the asserted total. At p=2 this gives the full geometry of the three-mark case at every depth: the extra charge is the shortest of the three pair distances, even when the three branches of their tripod have unequal length.

**General forest formula for capacity p².** For arbitrary frozen mark multiplicities on the tree, write m(C) for their sum on a component C. It suffices to work inside S: any mass outside S can be moved to its attachment to S without changing interior cut masses and only erases exterior charges. The top layer is then fixed. The remaining minimum is the cheapest spanning subforest F of S such that

    Σ_(components C of F) ceil(m(C)/p) ≤ p.

Necessity follows by taking F to be the actual lower-layer charged edges, as above. For sufficiency, give each component total mass p·ceil(m(C)/p), put any unused multiples of p in one component, and distribute its total to respect the marks. Every cut at an edge outside F is between unions of such components and has multiple-of-p mass. Thus the lower-layer price is at most the chosen cost; the converse forces equality at an optimal forest. The empty mark set has cost zero. This statement concerns pinned tree edges; it is a clustering problem on a fixed tree, not on an arbitrary graph.

## All depth levels: nested rounded components

One can keep the same exact forest language at arbitrary depth if one does not optimize the layers separately. Inside S choose nested spanning forests F_1⊆...⊆F_(a−1)⊆F_a=S, treating omitted edges as cuts. Let a level-zero component be a single vertex of demand m_v. Recursively assign each component C of F_j the minimum rounded demand

    D_j(C) = p^j ceil( (sum of D_(j−1)(C') over child components C' in C) / p^j ).

The chosen forests can bound all the actual charged supports (actual charge only on edges in F_j) if and only if D_a(S)≤P. Therefore the exact optimum is the minimum of the sum of forest weights over choices passing this single recursive root budget.

To see necessity, every omitted edge of F_j has zero cut mass mod p^j. Summing around a component implies its total is divisible by p^j. Inductively its mass is at least the rounded sum of child demands. To see sufficiency, start with the root total P and work downward. Distribute the surplus over the children's minimum demands in multiples of p^(j−1); one child can take all of it. Continue until individual counts are assigned. Each omitted edge joins unions of level-j components, so its cut mass really is divisible by p^j. Conversely every real allocation gives a nested family by using its actual charged supports. The rounded condition is a joint feasibility test for chosen forests, not a polynomial bound on searching over all possible forests.

**Two independent layer minima need not glue, even on a path of length two.** At P=8 put marked multiplicities (1,3,2) on the consecutive three vertices of an unweighted path. At scale 2 the cost can vanish: (2,4,2) works, and is the unique even allocation. It charges both edges at scale 4. At scale 4 the minimum cost is one edge: (1,3,4) achieves it and cost zero would require all three positive counts divisible by 4. This allocation charges one edge at scale 2. Thus the exact lower-layer frontier is (0,2) and (1,1), not (0,1). The separate minima underestimate the combined cost by one. Unlike the hexagon example where different local flow choices conflict, here the flow is forced once unit locations are chosen; the conflict is between nested component budgets for choosing those locations.
