# Free relay sites for a named prefix predicate

Contiguous XORs are graph edges between prefix positions. In the short dyadic dropout window the target predicate is a disjoint family of pair equalities, and every cut separating a named pair must have ≥D edges to survive distance demand D. With K endpoints, K even, the optimum is KD/2 if D<K. Once D≥K, there are not enough distinct edges among endpoints, so a clique plus D−K+1 free relays costs binom(K,2)+K(D−K+1). Each relay is joined to all endpoints, with no relay-to-relay reads. If D exceeds the total site count minus one, distinct reads are impossible.

The marks being asked for and the auxiliary sites that make them reliable are distinct. The proof uses singleton cut bounds and counts which queried edges can contribute twice. Do not carry the formula over to mixed prime separators or arbitrary XORs without rechecking the allowed probes.

[Exact proof](https://github.com/eliottcassidy2000/math/blob/e48cba39835b388fc4223d40753e8a0c1b4d7800/research/gilbreath-dyadic-dropout-distinct-interval-fault-relays.md).