# Planar cycle codes have sharp small-tilt exponent ratio below two

The [weighted Elias bound](https://github.com/eliottcassidy2000/math/blob/0310b221891eb911d5c5b109639cef89b5dfcf98/research/parity-holder-nullity-weighted-elias-bassalygo.md) controls arbitrary weighted binary codes by check nullity. On graphic cycle codes with a planar realization there is a stronger bound, independent of nullity. This gives a geometric comparison for the exact correction versus the optimized Hölder correction, not a statement about prime signs.

Let C be the binary cycle space of a planar multigraph G, with positive edge costs, and let r=dim C≥1. Let d be its cheapest nonzero word cost and β its least support cost per dimension over nonzero subcodes. Then

    d/β ≤ 2r/(r+1).

This is sharp at each r. The proof keeps actual edge costs and works on every named shortening.

Indeed, shortening to a physical edge set S gives the cycle space of (V,S). Remove bridges and discard isolated vertices: no cycle word uses them, and this only reduces the total cost. Each remaining connected component is bridgeless and has positive cycle rank j_i. A plane embedding has j_i+1 faces by Euler's formula. Each facial boundary has at least one nonempty binary circulation: in a bridgeless plane graph an edge has different faces on its two sides, so the edges incident to any face form a nonempty even subgraph. This works also if its boundary repeats vertices, or contains a loop. Hence every face has cost at least d. Summing the facial costs counts each component edge exactly twice. If the shortening has total positive dimension j=Σ j_i, its cost is at least d(j+1)/2. Therefore d·j/a(S)≤2j/(j+1)≤2r/(r+1). A subcode can be replaced by the whole shortening on its support when minimizing β, so this proves the desired inequality.

For sharpness take r+1 parallel edges of cost one. Its cycle space is the even code, with d=2; the full support gives β≤(r+1)/r and the upper bound forces equality. If a simple planar graph is desired, replace each edge by a disjoint two-edge path and split the cost in half. That duplicates a generator column per path without changing any support cost; merging parallel generator types just recovers the original code. For r=1 the merge leaves a single nonzero type and both exponents agree.

There is a concrete nonplanar contrast. In K_(k,k), k≥3, with unit costs, d=4 and r=(k−1)², so d/β≥4(k−1)²/k², tending to four. Its cycle-code generator needs no zero or repeated columns: an edge occurring in no cycle would be a bridge, while two identical edge coordinates on every cycle would give a two-edge cut. Deleting any two edges of K_(k,k) leaves it connected for k≥3. Thus the contrast survives the simplification used in the abstract exponent bounds. At k=4 the ratio already exceeds two.

In the planar dual, the proof amounts to using every vertex star as a binary cut, with each physical edge charged exactly twice. It is the availability of that complete family of cuts, not an analogy to planar drawings of tournament tiles, that makes the bound work.
