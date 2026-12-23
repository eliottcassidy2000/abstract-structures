# Endpoint-product equality and the middle-word register

A linear condensation word around a cut vertex splits each spanning directed cycle uniquely into independently chosen endpoint paths and one path per middle SCC. In the 2-arc-strong tournament instance, the endpoint capacities are at least 3; equality in the product 9 forces the first/last types to be C3 or marked W4, and every middle component singleton.

- Named endpoint types and the bits joining the cut vertex to the ordered middle singletons determine the full isomorphism type.
- Consecutive middle singleton arcs, and only those, are common to all nine cycles. Thus the scalar cycle product discards arbitrary middle-word information.
- One nontrivial middle SCC forces a factor at least 3 (minimum product rises from 9 to 27). This is a multiplicative gluing tariff, unlike additive gluing tariffs from C5 capacity.
- Converse acts by swapping terminal types and reverse-complementing the middle word. For n>=9, ordinary count 9*2^(n−9), odd-order self-converse count 3*2^((n−9)/2), zero at even orders. This gives an exact slice of A000568, not a formula for the whole sequence.

Primary proof and all exact test controls: [each-problem](https://github.com/eliottcassidy2000/each-problem/commit/63754e88de7545f2334195ffade6f176ab72030d). Historical source [THM-4869(A)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4869-sole-exit-free-tournaments-with-at-most-five-hamiltonian-cycles-terminal-cores-fibonacci-counts-and-the-arc-connectivity-route.md). Related abstract search keys: independent endpoint choices, minimal cut-vertex product, forced arc vs one-arc cut, reverse-complement word, normalized orbit slice, middle-word gluing price.
