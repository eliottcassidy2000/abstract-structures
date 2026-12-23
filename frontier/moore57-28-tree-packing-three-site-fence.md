# Conditional Moore-57: the three-site deletion test is sharp through 113 edges

Suppose the degree-57 diameter-two Moore graph G exists. For an edge deletion set F, put D(T)=|{deleted edges touching T}|, counting an internal edge of T once. For |F|<=113, the graph G-F has 28 edge-disjoint spanning trees iff

    D(T) <= 29|T| - e_G(T)       for every 1 <= |T| <= 3.

Given the singleton and pair conditions, only triples inducing a path can add a constraint: their threshold is 85. There is a 114-edge deletion that passes all three-site tests but blocks the packing.

## Proof

The Nash-Williams–Tutte partition criterion gives exact necessity by making every vertex of T its own part and putting the rest in one part. In any partition into k>=2 parts S, its original slack is 28+sum_S (|delta(S)|/2-28). As shown in the [previous fence](./moore57-28-tree-packing-local-deletion-fence.md), every cut has size at least 57, so every summand is at least 1/2. If some partition fails after at most 113 deletions, slack is at most 112. Consequently every individual part has cut size at most 224. For any shore with smaller side s>=5, the Moore spectral bound gives |delta(S)|>=50s(1-s/3250)>224. Thus every part is either at most four sites or has complement at most four sites. The all-small alternative would force at least 813 parts and original slack greater than 112. Therefore there is a unique large part, with complement T of size at most four.

Refine every small part into individual sites. Splitting a part of size s<=4 adds at most binomial(s,2) crossing edges to the remaining graph but increases the required count by 28(s-1). Hence failure survives refinement. If |T|=4, girth five gives e_G(T)<=3, so its singleton partition has slack at least 113 and cannot fail. This proves sufficiency. Under the singleton budget a triple with no edge cannot violate its inequality. A triple with one edge can only violate if all three deletion degrees equal 29 with no internal deletion. The existing edge would then violate the pair test. The remaining triples are induced paths.

For sharpness choose a simple four-site path, induced by girth five. Delete 29,28,28,29 edges from its successive sites to the outside, leaving all internal edges intact. The endpoint pair is nonadjacent. Any triple of path sites with both endpoints has one edge and deleted degree sum 86, exactly the budget; other triples of path sites have sum 85 and at most two internal edges. A triple with an outside site has deleted degree sum at most 62. Hence all tests of size at most three pass. The four-site singleton partition has slack 113 and loses all 114 edges.

## Archive bridges

- [Moore-57 two matching carries](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/moore57-balanced-matchings-two-carry-parity-gate.md): a pair read cannot substitute for the first genuinely three-site constraint, just as distinct local matching digits must be tested separately.
- [Rooted tournament score-one defect](https://github.com/eliottcassidy2000/math/blob/c0a2facf0779b6f36664b35dff5cfd63cb8b550c/research/rooted-tournament-score-one-defect-and-regular-deletion-cuts.md): a local internal-edge budget sharply limits which rooted shapes can appear; here only paths cause the third and fourth transition.
- [Erdos 600 rectangular page capacity](https://github.com/eliottcassidy2000/math/blob/64c64f71c9245db5301ffb2a231ae264b88dc951/research/ramanujan_erdos600_full_cross_rectangular_page_capacity_20261213.md): the partition-to-singletons refinement replaces a global budget by a named finite local witness, without claiming a proof of the ambient conjecture.
