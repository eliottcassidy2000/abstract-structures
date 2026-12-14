# One doubled port repairs the odd noisy cut clock

The [single-representative newcomer theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/4702b2ed9e8370b39b2e01bca7c6ecb50b8bcaab/matrix-tournament/noisy-single-newcomer-probe-budget.md) gives D·ceil(m/2) queries with repetitions, for m cut states and required Hamming distance D=2s+e+1. The [unrestricted cell theorem](https://github.com/eliottcassidy2000/math/blob/ac07cad0b08561f2513aad2d78502f1e4d359fe0/research/tournament_marked_cut_clock_exact_error_erasure_batch_20261214.md) gives ceil(mD/2). Here is exactly what changes if just **one** old strong component has two representatives, with opposite newcomer contacts.

Let m=2k+1≥3. The remaining components each have just one representative. The doubled component may be any component with two available old vertices. If all components are singletons, it cannot be implemented with one newcomer without changing the old board. With repetitions it can alternatively be simulated by two newcomers agreeing off that component and disagreeing at it; never query both newcomers in the same triple.

**Theorem with repetitions.** The optimum is ceil(mD/2) for every D. In particular one doubled component achieves the unrestricted cell bound; no need to double every component.

**Theorem with distinct physical triples.** The optimum is
[
\begin{cases}
\lceil mD/2\rceil, & 1\le D\le k,\\
k^2+2k, & D=k+1,\\
\text{impossible}, & D>k+1 .
\end{cases}
]
Thus five cuts and one erroneous answer need eight distinct triples, not nine. Seven cuts at D=4 need fifteen distinct triples, against fourteen unrestricted cells.

## Boundary graph and lower bounds

An informative triple has opposite newcomer contacts on its two old representatives. Its binary answer changes at the two boundaries of those components. Between two cut states, Hamming distance is the number of queried chords crossing the corresponding contiguous interval. Each single-boundary cut must have degree at least D, giving the general ceil(mD/2) lower bound. The two representative choices at the doubled component do not create a second informative triple to the same ordinary neighbor: only one choice has the opposite contact. Thus a distinct probe graph is a subgraph of a complete bipartite graph on the ordinary components plus the universal doubled vertex. Distinct probes cannot attain D>k+1. At D=k+1 every ordinary vertex needs at least k ordinary vertices of the opposite color, so the two color classes have exactly k vertices each and all k²+2k available edges are necessary.

At this endpoint the entire graph works. For a cut whose side not containing the universal vertex has x vertices of one color and y of the other, its cut size is (k+1)(x+y)−2xy. At t=x+y this is at least (k+1)t−t²/2. On 1≤t≤2k the concave quadratic has minimum at an endpoint; integer rounding gives ≥k+1 (indeed t=1 has exactly k+1). This is stronger than checking only contiguous cuts.

## Construction at the unrestricted count

For odd D, start with the clean merged half-turn: take the opposite matching on m+1 circular boundaries and identify two adjacent boundaries. Contiguous cuts remain separated because their preimages are contiguous in the original circle. The graph is one length-two path and k−1 disjoint edges. Rotate it to put the doubled vertex at an *end* of the path. After removing this vertex, the remaining graph is a perfect matching, giving two balanced color classes on the ordinary vertices. Reserve that matching as M_0. For even D there is no initial matching; simply take any balanced coloring.

For each pair of distance units add a spanning cycle on the m vertices. Start with an alternating Hamiltonian cycle on the ordinary k+k vertices, and replace one opposite-color edge by the length-two path through the doubled vertex, using its appropriate representative at each end. Every spanning cycle separates every nontrivial cut by at least two edges. For k=1 the alternating two-vertex cycle is understood as two copies of the edge before insertion. This proves the repeat-allowed claim.

For distinct probes with D≤k, index the two ordinary color classes cyclically and let M_j match x_i to y_(i+j). Pair consecutive unused matchings: each union is one Hamiltonian cycle, because the difference of the shifts is 1. In each pair split one edge of the first matching. After j−1 cycles, the split edge must avoid the 2(j−1) used neighbors of the doubled vertex and, when D is odd, the one neighbor reserved in the clean bank. In a perfect matching each forbidden vertex blocks at most one edge. For j≤floor(D/2) and D≤k at least one edge remains. The cycles are otherwise edge disjoint, so all triples are distinct. Edge counts match the general lower bound.

**Finite check.** The construction was replayed over all 350 pairs (odd m=3,…,51, 1≤D≤(m+1)/2); every contiguous cut has the required crossing number and the edge counts match the formula. The all-size proof above is independent of the replay. Only the cyclic cut ambiguity is repaired; neither an entire unmarked matrix nor a global descent datum is inferred.
