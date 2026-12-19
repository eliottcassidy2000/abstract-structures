# A cubic tensor-loss dictionary: the cut needs its shore-size mark

Use the [cubic wiring identity](https://github.com/eliottcassidy2000/math/blob/2c41aeb23a44f3398a6abe386d0e4584887bef8c/research/gauss-wired-polarization-exact-cover-singleton-cost.md): for a cubic graph G with n vertices, the binary loss V is n/2−α(G), where α is the independence number. For a cut A|B let e_A and e_B count edges internal to its two shores, b(A,B)=e_A+e_B, and Δ=||A|−|B||. Then

    2V = min_(A|B) { b(A,B) − Δ/2 }.

Thus a cut-based dictionary can recover the exact loss, but only if it keeps the shore imbalance. Merely replacing the graph by its optimal unmarked cut loses information, even for triangle-free cubic graphs of the same size and girth.

## Identity

For every cut, covering the internal edges of A with at most e_A vertices extracts an independent set of size at least |A|−e_A; likewise for B. The maximum of these two expressions over all cuts equals α: the lower estimates never exceed α, and choosing a maximum independent set as one shore attains it. In a cubic graph,
    
    2(e_A−e_B)=3(|A|−|B|),
    max(|A|−e_A, |B|−e_B)=n/2−b(A,B)/2+Δ/4.

This gives the formula. Also, in an optimizing cut, any shore attaining the displayed maximum has only disjoint internal edges: if two internal edges shared a vertex, one deletion would cover both, giving an independent set larger than α. A maximum independent set shore shows that the identity does not require every minimizing cut to be a *maximum ordinary cut*.

## The unmarked budget and witnesses

Let b_* be the minimum unmarked number of internal edges, and η the minimum number of vertices whose deletion makes the graph bipartite. In every subcubic graph b_*=η. One direction is to delete one endpoint of each uncut edge of a maximum cut. For the other, color the bipartite remainder of a minimum deletion set and restore its deleted vertices one by one. Each has at most three already colored neighbors and can be colored to leave at most one bad edge. Every final bad edge is charged when its later endpoint is restored.

In the cubic setting the identity gives 2V≤b_*. Conversely putting a maximum independent set on one shore gives exactly 3V internal edges in its complement, so b_*≤3V. Both endpoints occur even in triangle-free cubic graphs:

* Petersen: V=1 from α=4 (the intersecting pairs of the five-symbol Kneser realization are a star or a triangle). It has twelve 5-cycles, four through each edge, so b_*≥3, and hence b_*=3. In the standard two-pentagon drawing, two cycles use no spokes and the ten others use two; four spokes cannot fit a 5-cycle. Edge-transitivity gives the four incidences per edge.
* The Möbius ladder on 2r vertices, for even r≥4: V=1 and b_*=2. An independent set of size r on the rim would have to alternate and would hit an opposite chord internally. The even vertices 0,2,...,r−2 together with r+1,r+3,...,2r−3 give size r−1. Alternating colors on each half-rim with opposite phases cuts every chord and fails only on the two seams.

For an explicit equal-size comparison, take two Petersen graphs plus two K₃,₃ components versus three eight-vertex Möbius ladders plus one cube. Both graphs are triangle-free cubic on 32 vertices, both have girth 4 and b_*=η=6, yet their losses are 2 and 3. This compares disconnected inputs and does not claim that the added mark is needed on every narrower connected family.

The [Erdős #151 repair metric](https://github.com/eliottcassidy2000/math/blob/main/research/erdos151-thin-optimum-palette-exact-repair-metric.md) provides the related distinction between witnessed repairs and coarse odd-cycle counts. The statement here is for the cubic tensor model, not a proof of the clique-coloring conjecture or an algorithm for unrestricted wiring.
