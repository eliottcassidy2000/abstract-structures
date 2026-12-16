# Three adjacent Gilbreath apices with a wrong report and an erasure

In the [three-apex residue bank](https://github.com/eliottcassidy2000/abstract-structures/blob/25d372f54010e0cf5e24993e012119dc7d0ef0cb/abstract-concepts/gilbreath-three-apex-fano-circuits-and-one-error-budget.md), correcting one wrong slot and one marked erasure per row needs charged cut size at least four. Let k be the charged prefix count for that row.

For k≥5 the lower bound 2k from the charged singleton degrees is attained by the square of the cycle on all charged sites. Every nontrivial cut either crosses at least four base-cycle edges, or crosses exactly two. In the latter case one shore is a cyclic interval, and the length-two cycle edges supply at least two additional crossing edges (also when one shore is a singleton, since k≥5). Hence every nontrivial marked cut has size at least four.

Only the final row n=1 has k=4. A fifth site with label zero is necessary, because each charged site needs degree at least four. The optimum is the ten edges of K5: four charged degrees require sixteen incidences, while at most six edges can contribute two charged incidences. Extra seed padding makes the auxiliary prefix available without changing the three marked outputs.

The total is 2 times the summed charged population plus two. At depth 2^r, r≥2, this is 11·3^(r−1)+11 distinct reads, including 110 at depth eight and 2,684 at depth 64.

The independently concurrent [many-apex analysis](https://github.com/eliottcassidy2000/math/blob/1cd7278f656d3e097c4724df43fb6757753d2be6/research/gilbreath-joint-apex-pool-scaling-fractal-width.md) agrees on the noiseless depth-64 count (679) and studies growing target width. The formula here is a fault budget under the independent-row oracle, not a prime height bound.
