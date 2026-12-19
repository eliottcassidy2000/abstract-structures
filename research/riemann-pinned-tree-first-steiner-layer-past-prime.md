# The first excess above the prime: a closest pair on the marked tree

Use the [pinned tree layer formula](https://github.com/eliottcassidy2000/math/blob/59399409c1cdff3c9080ad18d4440c8894b1ae9b/research/weil-wired-prime-power-steiner-layers-and-star-law.md). Let the edge-leg capacity be P=p^a, a≥2, and put one required unit on each of p+1 distinct marked vertices. The other units are free. Let S be the subtree joining these marks, and let D be the shortest distance between any two of them.

**Exact minimum: |E(S)|+D.** This works also in the weighted cut-cost variant, with nonnegative edge weights and distances, replacing |E(S)| by its total weight.

The top layer costs at least the weight of S. For the next layer, delete every edge whose cut mass is a multiple of P/p, so the remaining forest consists of the charged edges at this layer, along with isolated vertices. The sum of unit counts in each forest component is a multiple of P/p: sum the outside branch masses across its deleted boundary and subtract from P. Each component meeting a mark has positive mass. Hence at most p such components exist. At least one must contain two of the p+1 marks, and every edge of the path between that pair is charged in this layer. Its cost is at least D.

Conversely pick a closest pair u,v. Give every other mark P/p units and split one P/p chunk between u,v as P/p² and (p−1)P/p². This satisfies all requirements and uses exactly P. Only the top and next layers can charge. The next layer charges exactly those cuts separating u from v, since only those two counts are nonmultiples of P/p and they sum to P/p. The resulting cost is the asserted total. At p=2 this gives the full geometry of the three-mark case at every depth: the extra charge is the shortest of the three pair distances, even when the three branches of their tripod have unequal length.

**General forest formula for capacity p².** For arbitrary frozen mark multiplicities on the tree, write m(C) for their sum on a component C. It suffices to work inside S: any mass outside S can be moved to its attachment to S without changing interior cut masses and only erases exterior charges. The top layer is then fixed. The remaining minimum is the cheapest spanning subforest F of S such that

    Σ_(components C of F) ceil(m(C)/p) ≤ p.

Necessity follows by taking F to be the actual lower-layer charged edges, as above. For sufficiency, give each component total mass p·ceil(m(C)/p), put any unused multiples of p in one component, and distribute its total to respect the marks. Every cut at an edge outside F is between unions of such components and has multiple-of-p mass. Thus the lower-layer price is at most the chosen cost; the converse forces equality at an optimal forest. The empty mark set has cost zero. This statement concerns pinned tree edges; it is a clustering problem on a fixed tree, not on an arbitrary graph.
